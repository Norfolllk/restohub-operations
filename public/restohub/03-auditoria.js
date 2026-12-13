
/* =====================================================================
   Auditoría integral (RF-16 / RNF-15)
   · Todo cambio de datos, acceso, exportación y documento queda registrado.
   · Los registros van encadenados con una huella: si alguien altera o borra uno, la verificación falla.
   · Captura automática: se comparan los datos antes/después de cada acción, así ningún módulo queda sin seguimiento.
   ===================================================================== */
const AUD = { seq: 5000, base: null, rec: [], actor: null, seeding: true };
const A_LABEL = { 'sesión': 'Sesiones y accesos', seguridad: 'Seguridad', precio: 'Matriz de precios', plato: 'Platos', receta: 'Recetas', insumo: 'Insumos', canal: 'Canales', local: 'Locales', parametro: 'Parámetros', usuario: 'Usuarios', pedido: 'Pedidos', inventario: 'Inventario', presupuesto: 'Presupuesto', rrhh: 'Recursos humanos', asistencia: 'Asistencia', permiso: 'Permisos', calendario: 'Calendario', operacion: 'Operaciones', orden: 'Órdenes de trabajo', respaldo: 'Respaldo', licencia: 'Licencia', perfil: 'Perfil', 'exportación': 'Exportaciones', documento: 'Documentos', cliente: 'Clientes', pago: 'Pagos', plan: 'Planes', mensaje: 'Mensajes', soporte: 'Soporte', 'instalación': 'Instalaciones' };
const A_ACC = { crear: 'Crear', editar: 'Editar', eliminar: 'Eliminar', estado: 'Estado', acceso: 'Acceso', seguridad: 'Seguridad', exportar: 'Exportar', documento: 'Documento', sistema: 'Sistema' };
const A_SEV = { info: ['Normal', ''], warn: ['Atención', 'warn'], crit: ['Crítico', 'bad'] };
const A_REF = { precio: 'matriz', plato: 'platos', receta: 'insumos', insumo: 'insumos', canal: 'canales', local: 'parametros', parametro: 'parametros', usuario: 'usuarios', pedido: 'pedidos', inventario: 'inventario', presupuesto: 'presupuesto', rrhh: 'rrhh', asistencia: 'asistencia', permiso: 'permisos', calendario: 'calendario', operacion: 'operaciones', orden: 'ordenes', respaldo: 'respaldo', licencia: 'licencia', perfil: 'perfil' };
const A_REF_P = { cliente: 'p_clientes', licencia: 'p_licencias', pago: 'p_pagos', plan: 'p_planes', mensaje: 'p_mensajes' };
/* ---- huella (cyrb53, solo demostración; en la app real: HMAC-SHA-256 en el servidor) ---- */
function aHash(s) { let h1 = 0xdeadbeef, h2 = 0x41c6ce57; for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); h1 = Math.imul(h1 ^ c, 2654435761); h2 = Math.imul(h2 ^ c, 1597334677); } h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909); h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909); return (h2 >>> 0).toString(16).padStart(8, '0') + (h1 >>> 0).toString(16).padStart(8, '0'); }
const aBody = r => [r.prev, r.id, +r.fecha, r.usuario, r.rol, r.origen, r.entidad, r.accion, r.detalle, r.sev].join('|');
function aSeal(r, prev) { r.prev = prev; r.hash = aHash(aBody(r)); return r; }
function aVerify(arr) { let prev = 'GENESIS'; for (let i = arr.length - 1; i >= 0; i--) { const r = arr[i]; if (r.prev !== prev || r.hash !== aHash(aBody(r))) return { ok: false, n: arr.length, bad: r }; prev = r.hash; } return { ok: true, n: arr.length, bad: null }; }
/* ---- clasificación ---- */
const aRolDe = u => { const x = S.usuarios.find(y => y.usuario === u); return x ? x.rol : ({ super: 'super', dev: 'dev', cliente: 'cliente' })[u] || '—'; };
const aOrigen = (rol, log) => ({ admin_local: 'Restaurante', operador: 'Restaurante', cliente: 'Cliente', super: 'Propietario', dev: 'Desarrollo' })[rol] || (log === 'pAudit' ? 'Portal' : 'Sistema');
function aAccion(ent, det) {
  if (ent === 'seguridad') return 'seguridad'; if (ent === 'sesión') return 'acceso'; if (ent === 'exportación') return 'exportar'; if (ent === 'documento') return 'documento';
  if (/elimin|borrad|quitad/i.test(det)) return 'eliminar'; if (/^(creado|creada|fila creada|registrad|agregad|emitid|nuevo|nueva)|\bcre(ó|ado|ada)\b/i.test(det)) return 'crear';
  if (/activad|desactivad|suspend|reactiv|aprob|rechaz|revoc|renovad|estado/i.test(det)) return 'estado'; return 'editar';
}
function aSev(ent, acc, det) {
  if (['parametro', 'usuario', 'respaldo', 'licencia', 'seguridad'].includes(ent) && (['eliminar', 'estado', 'seguridad'].includes(acc) || /restaur|bloque|contraseña|clave|rol /i.test(det))) return 'crit';
  if (acc === 'eliminar' || /fall|rechaz|sin conexión|venc|tardanza|inactividad|sin permiso|intento|manipul/i.test(det)) return 'warn'; return 'info';
}
function aLog(log, o) {
  const arr = S[log], u = S.user, actor = o.usuario != null ? o.usuario : (u ? u.usuario : 'sistema');
  const rol = o.rol != null ? o.rol : (u && actor === u.usuario ? u.rol : aRolDe(actor));
  const acc = o.accion || aAccion(o.entidad, o.detalle);
  const rec = { id: ++AUD.seq, fecha: o.fecha || new Date(), usuario: actor, rol, origen: o.origen || aOrigen(rol, log), entidad: o.entidad, accion: acc, detalle: o.detalle, sev: o.sev || aSev(o.entidad, acc, o.detalle), ref: o.ref || null };
  aSeal(rec, arr.length ? arr[0].hash : 'GENESIS'); arr.unshift(rec); AUD.rec.push({ e: rec.entidad, t: Date.now(), ex: !!o.explicit }); if (AUD.rec.length > 300) AUD.rec.splice(0, 100);
  if (rec.sev === 'crit' && !AUD.seeding) { try { pushNotif('alert', 'Auditoría: ' + rec.detalle, log === 'audit' ? 'auditoria' : 'p_auditoria', log === 'audit' ? ['admin_local'] : ['super']); } catch (e) { } }
  return rec;
}
const aDest = (rol, ent) => rol === 'super' || rol === 'dev' ? ['pAudit'] : rol === 'cliente' ? (['usuario', 'licencia', 'pago', 'equipo'].includes(ent) ? ['pAudit', 'audit'] : ['pAudit']) : ['audit'];
/** Registro explícito (compatible con el audit(entidad, detalle) de siempre) */
function audit(entidad, detalle, o) {
  o = o || {}; const rol = S.user ? S.user.rol : '—'; let rec;
  aDest(rol, entidad).forEach(l => { rec = aLog(l, Object.assign({ entidad, detalle, explicit: true }, o)); });
  aRebase(); return rec;
}
/** Intentos de acceso, bloqueos y accesos denegados */
function aSecurity(usuario, detalle, sev) {
  const rol = aRolDe(usuario), logs = ['super', 'dev', 'cliente'].includes(rol) ? ['pAudit'] : ['audit'];
  if (sev === 'crit' && !logs.includes('pAudit')) logs.push('pAudit');
  logs.forEach(l => aLog(l, { usuario: usuario || '—', rol, entidad: 'seguridad', accion: 'seguridad', detalle, sev: sev || 'warn', explicit: true })); aRebase();
}
/* ---- captura automática de cambios ---- */
const A_SKIP = new Set(['foto', 'hist', 'contacto', 'ultimoLatido', 'perfil']);
const A_REP = (k, v) => A_SKIP.has(k) ? undefined : (k === 'msgs' && Array.isArray(v) ? v.length : v);
const A_TRACK = [
  { k: 'platos', mod: 'plato', noun: 'Plato', name: o => o.nombre }, { k: 'insumos', mod: 'insumo', noun: 'Insumo', name: o => o.nombre }, { k: 'receta', mod: 'receta', noun: 'Receta', lab: i => (S.platos.find(x => String(x.id) === i) || { nombre: 'plato ' + i }).nombre },
  { k: 'canales', mod: 'canal', noun: 'Canal', name: o => o.nombre }, { k: 'locales', mod: 'local', noun: 'Local', name: o => o.nombre }, { k: 'params', mod: 'parametro', noun: 'Parámetros' },
  { k: 'precios', mod: 'precio', noun: 'Precio', name: o => { const p = S.platos.find(x => x.id === o.platoId), c = S.canales.find(x => x.id === o.canalId); return (p ? p.nombre : '#' + o.platoId) + ' / ' + (c ? c.nombre : '#' + o.canalId); } },
  { k: 'usuarios', mod: 'usuario', noun: 'Usuario', name: o => o.usuario },
  { k: 'pedidos', mod: 'pedido', noun: 'Pedido', name: o => '#' + o.num }, { k: 'compras', mod: 'inventario', noun: 'Compra', name: o => '#' + o.num }, { k: 'movs', mod: 'inventario', noun: 'Movimiento de stock', name: o => (S.insumos.find(i => i.id === o.insumoId) || { nombre: '#' + o.insumoId }).nombre + ' ' + o.tipo },
  { k: 'stock', mod: 'inventario', noun: 'Stock', lab: i => (S.insumos.find(x => String(x.id) === i) || { nombre: 'insumo ' + i }).nombre }, { k: 'mermas', mod: 'inventario', noun: 'Merma', name: o => (S.insumos.find(i => i.id === o.insumoId) || { nombre: '#' + o.insumoId }).nombre }, { k: 'proveedores', mod: 'inventario', noun: 'Proveedor' },
  { k: 'presCats', mod: 'presupuesto', noun: 'Categoría de presupuesto', name: o => o.nombre }, { k: 'gastos', mod: 'presupuesto', noun: 'Gasto', name: o => o.concepto },
  { k: 'empleados', mod: 'rrhh', noun: 'Empleado', name: o => o.nombres + ' ' + o.apellidos }, { k: 'horarios', mod: 'rrhh', noun: 'Horario', lab: i => { const e = S.empleados.find(x => String(x.id) === i); return e ? e.nombres + ' ' + e.apellidos : 'empleado ' + i; } }, { k: 'jornada', mod: 'rrhh', noun: 'Jornada' }, { k: 'tolerancia', mod: 'rrhh', noun: 'Tolerancia de tardanza' },
  { k: 'asistencia', mod: 'asistencia', noun: 'Asistencia', lab: i => { const e = S.empleados.find(x => String(x.id) === i); return e ? e.nombres + ' ' + e.apellidos : 'empleado ' + i; } }, { k: 'fichajes', mod: 'asistencia', noun: 'Marcación', lab: i => { const e = S.empleados.find(x => String(x.id) === i); return e ? e.nombres + ' ' + e.apellidos : 'empleado ' + i; } }, { k: 'solicitudes', mod: 'permiso', noun: 'Permiso', name: o => (S.empleados.find(e => e.id === o.empId) || { nombres: '#' + o.empId, apellidos: '' }).nombres + ' (' + o.tipo + ')' },
  { k: 'eventos', mod: 'calendario', noun: 'Evento', name: o => o.titulo }, { k: 'turno', mod: 'operacion', noun: 'Turno' }, { k: 'checks', mod: 'operacion', noun: 'Lista de apertura/cierre' },
  { k: 'incidencias', mod: 'operacion', noun: 'Incidencia', name: o => o.tipo + ': ' + String(o.desc).slice(0, 30) }, { k: 'equipos', mod: 'operacion', noun: 'Equipo', name: o => o.nombre },
  { k: 'ordenes', mod: 'orden', noun: 'Orden de trabajo', name: o => o.num + ' ' + o.titulo },
  { k: 'clientes', mod: 'cliente', noun: 'Cliente', name: o => o.nombre, sc: 'portal' }, { k: 'licencias', mod: 'licencia', noun: 'Licencia', name: o => (cliDe(o.clienteId) || { nombre: '#' + o.clienteId }).nombre, sc: 'portal' },
  { k: 'pagos', mod: 'pago', noun: 'Pago', name: o => (cliDe(o.clienteId) || { nombre: '#' + o.clienteId }).nombre + ' ' + o.plan, sc: 'portal' }, { k: 'planes', mod: 'plan', noun: 'Plan', name: o => o.nombre, sc: 'portal' },
  { k: 'mensajes', mod: 'mensaje', noun: 'Mensaje', name: o => o.nombre + ' · ' + o.asunto, sc: 'portal' }, { k: 'clienteTickets', mod: 'soporte', noun: 'Ticket', name: o => o.id + ' ' + String(o.asunto).slice(0, 36), sc: 'portal' },
];
const aSnap = () => { const o = {}; A_TRACK.forEach(t => { o[t.k] = JSON.stringify(S[t.k] === undefined ? null : S[t.k], A_REP); }); return o; };
const aRebase = () => { AUD.base = aSnap(); };
const aFmt = v => v == null ? '—' : typeof v === 'boolean' ? (v ? 'sí' : 'no') : typeof v === 'number' ? String(v).replace('.', ',') : typeof v === 'object' ? '…' : /^\d{4}-\d\d-\d\dT/.test(v) ? fdt(new Date(v)) : (v.length > 34 ? v.slice(0, 32) + '…' : v);
function aFields(a, b, p) { const out = []; p = p || ''; if (a === b) return out; if (a && b && typeof a === 'object' && typeof b === 'object') { new Set([...Object.keys(a), ...Object.keys(b)]).forEach(k => out.push(...aFields(a[k], b[k], p ? p + '.' + k : k))); } else out.push({ f: p || 'valor', a, b }); return out; }
let aLab = null;
const aJoin = ch => ch.slice(0, 5).map(c => `${aLab ? aLab(c.f) : c.f}: ${aFmt(c.a)} → ${aFmt(c.b)}`).join('; ') + (ch.length > 5 ? ` (+${ch.length - 5} más)` : '');
const aName = (t, o) => { try { return t.name ? t.name(o) : '#' + o.id; } catch (e) { return '#' + (o && o.id); } };
function aDiff(t, A, B) {
  aLab = t.lab ? (f => { const p = f.split('.'); p[0] = t.lab(p[0]); return p.join('.'); }) : null;
  const out = [], objArr = x => Array.isArray(x) && x.some(i => i && typeof i === 'object');
  if (Array.isArray(A) || Array.isArray(B)) {
    A = A || []; B = B || [];
    if (objArr(A) || objArr(B)) {
      const hasId = [...A, ...B].every(i => i && i.id !== undefined), key = (i, ix) => hasId ? String(i.id) : 'i' + ix;
      const ma = new Map(A.map((i, ix) => [key(i, ix), i])), mb = new Map(B.map((i, ix) => [key(i, ix), i]));
      mb.forEach((v, k) => { if (!ma.has(k)) out.push({ accion: 'crear', det: `${t.noun}: creó «${aName(t, v)}»` }); else { const ch = aFields(ma.get(k), v); if (ch.length) out.push({ accion: ch.some(c => c.f === 'estado' || c.f === 'activo') ? 'estado' : 'editar', det: `${t.noun} «${aName(t, v)}»: ${aJoin(ch)}` }); } });
      ma.forEach((v, k) => { if (!mb.has(k)) out.push({ accion: 'eliminar', det: `${t.noun}: eliminó «${aName(t, v)}»` }); });
    } else { B.filter(x => !A.includes(x)).forEach(x => out.push({ accion: 'crear', det: `${t.noun}: agregó «${x}»` })); A.filter(x => !B.includes(x)).forEach(x => out.push({ accion: 'eliminar', det: `${t.noun}: quitó «${x}»` })); }
  } else { const ch = aFields(A, B); if (ch.length) out.push({ accion: 'editar', det: `${t.noun}: ${aJoin(ch)}` }); }
  return out;
}
function aEmit(t, e, actor) {
  const now = Date.now(); if (AUD.rec.some(r => r.ex && r.e === t.mod && now - r.t < 2500)) return;
  const rol = actor ? actor.rol : '—'; let user = actor ? actor.usuario : 'sistema', origen = null;
  if (!actor && t.mod === 'mensaje') { user = 'visitante'; origen = 'Sitio web'; }
  const ref = t.sc === 'portal' ? A_REF_P[t.mod] : A_REF[t.mod];
  const logs = t.sc === 'portal' ? (rol === 'cliente' && ['licencia', 'pago'].includes(t.mod) ? ['pAudit', 'audit'] : ['pAudit']) : (rol === 'super' || rol === 'dev' ? ['pAudit'] : rol === 'cliente' ? (t.mod === 'usuario' ? ['audit', 'pAudit'] : ['pAudit']) : ['audit']);
  logs.forEach(l => aLog(l, { usuario: user, rol, origen, entidad: t.mod, accion: e.accion, detalle: e.det, ref }));
}
function aFlush() {
  if (!AUD.base || AUD.seeding) return; const cur = aSnap(), u = S.user || AUD.actor;
  A_TRACK.forEach(t => { if (cur[t.k] === AUD.base[t.k]) return; let evs = []; try { evs = aDiff(t, JSON.parse(AUD.base[t.k] || 'null'), JSON.parse(cur[t.k] || 'null')); } catch (e) { }
    if (evs.length > 6) evs = [{ accion: 'editar', det: `${t.noun}: ${evs.length} registros modificados (por ejemplo, ${evs[0].det})` }]; evs.forEach(e => aEmit(t, e, u)); });
  AUD.base = cur;
}
/* ---- pantallas ---- */
const aRef = (a, scope) => a.ref && scope !== 'cli' ? a.ref : (scope === 'cli' ? A_REF_C[a.entidad] : scope === 'rest' ? A_REF[a.entidad] : A_REF_P[a.entidad]) || null;
const aSevBadge = s => badge(A_SEV[s || 'info'][0], A_SEV[s || 'info'][1]);
const aDia = d => ymd(d);
function aDetalle(a, scope) {
  const rows = [['Registro', '#' + a.id], ['Fecha y hora', fdt(a.fecha)], ['Usuario', a.usuario + (a.rol && a.rol !== '—' ? ' · ' + (ROLNAME[a.rol] || a.rol) : '')], ['Origen', a.origen], ['Módulo', A_LABEL[a.entidad] || a.entidad], ['Acción', A_ACC[a.accion] || a.accion], ['Severidad', A_SEV[a.sev || 'info'][0]], ['Detalle (antes → después)', a.detalle], ['Huella', a.hash], ['Huella del registro anterior', a.prev]];
  const ref = aRef(a, scope), ok = ref && visibleRoutes().some(r => r.id === ref);
  const m = openModal({ title: 'Registro de auditoría #' + a.id, size: 'lg', body: simpleTable(['Campo', 'Valor'], rows.map(r => h('tr', null, h('th', { scope: 'row', text: r[0], style: 'width:34%' }), h('td', { text: String(r[1]), style: r[0] === 'Huella' || r[0].startsWith('Huella') ? 'font-family:monospace' : '' })))),
    buttons: [{ label: 'Cerrar', value: true }].concat(ok ? [{ label: 'Ir al registro', kind: 'primary', icon: 'link', onclick: () => { go(ref); return true; } }] : []) });
  return m;
}
function aActividad(scope, opt) {
  opt = opt || {}; const rg = { d: '', h: '' };
  const base = () => (scope === 'rest' ? S.audit : scope === 'cli' ? aLogCli() : S.pAudit).filter(a => (!opt.ents || opt.ents.includes(a.entidad)) && (!opt.orig || opt.orig.includes(a.origen)) && (!opt.pred || opt.pred(a)));
  const rows = () => base().filter(a => (!rg.d || aDia(a.fecha) >= rg.d) && (!rg.h || aDia(a.fecha) <= rg.h));
  const uniq = f => [...new Set(base().map(f))].filter(Boolean).sort((x, y) => String(x).localeCompare(String(y), 'es'));
  const filters = [{ id: 'u', label: 'Usuario', options: () => uniq(a => a.usuario).map(v => ({ value: v, label: v })), match: (a, v) => a.usuario === v }];
  if (scope !== 'rest') filters.push({ id: 'o', label: 'Origen', options: () => uniq(a => a.origen).map(v => ({ value: v, label: v })), match: (a, v) => a.origen === v });
  filters.push({ id: 'e', label: 'Módulo', options: () => uniq(a => a.entidad).map(v => ({ value: v, label: A_LABEL[v] || v })), match: (a, v) => a.entidad === v },
    { id: 'a', label: 'Acción', options: () => uniq(a => a.accion).map(v => ({ value: v, label: A_ACC[v] || v })), match: (a, v) => a.accion === v },
    { id: 's', label: 'Severidad', options: () => ['crit', 'warn', 'info'].map(v => ({ value: v, label: A_SEV[v][0] })), match: (a, v) => (a.sev || 'info') === v });
  let g; const dt = (id, label, key) => h('div', { class: 'field' }, h('label', { for: id, text: label }), h('input', { id, type: 'date', onchange: e => { rg[key] = e.target.value; g.refresh(); } }));
  const csv = () => csvOut('auditoria.csv', ['N.º', 'Fecha', 'Usuario', 'Rol', 'Origen', 'Módulo', 'Acción', 'Severidad', 'Detalle', 'Huella'], g.data().map(a => [a.id, fdt(a.fecha), a.usuario, a.rol, a.origen, A_LABEL[a.entidad] || a.entidad, A_ACC[a.accion] || a.accion, A_SEV[a.sev || 'info'][0], a.detalle, a.hash]));
  g = gridTable({ label: 'Registro de auditoría', search: a => [a.detalle, a.entidad, a.usuario, a.accion, a.origen].join(' '), filters, rows, size: 10,
    tools: [dt('ad_d', 'Desde', 'd'), dt('ad_h', 'Hasta', 'h'), h('div', { class: 'field' }, h('label', { text: ' ', style: 'visibility:hidden' }), h('button', { class: 'btn', type: 'button', onclick: csv }, ic('download'), 'Exportar CSV'))],
    cols: [{ t: 'Fecha', get: a => fdt(a.fecha), sort: a => +a.fecha, cls: 'nowrap' }, { t: 'Usuario', render: a => h('span', null, h('b', { text: a.usuario }), h('small', { class: 'muted', style: 'display:block', text: scope === 'rest' ? (a.rol && a.rol !== '—' ? (ROLNAME[a.rol] || a.rol) : '') : (scope === 'cli' && a.rol && a.rol !== '—' ? (ROLNAME[a.rol] || a.rol) : a.origen) })), get: a => a.usuario, sort: a => a.usuario },
      { t: 'Módulo', render: a => h('span', null, badge(A_LABEL[a.entidad] || a.entidad, 'info'), h('small', { class: 'muted', style: 'display:block;margin-top:2px', text: A_ACC[a.accion] || a.accion })), get: a => a.entidad }, { t: 'Detalle', get: a => a.detalle, cls: 'wrap' }, { t: 'Nivel', render: a => aSevBadge(a.sev), get: a => a.sev }, { t: '', render: a => actBtn('eye', 'Ver registro #' + a.id, () => aDetalle(a, scope)) }] });
  return h('div', null, h('p', { class: 'muted', style: 'margin-top:0', text: opt.help || 'Cada fila muestra quién, qué cambió y cuándo. Usa los filtros o el buscador; abre un registro para ver el antes → después y la huella.' }), g.el);
}
function aBarras(items, max) { return h('div', { style: 'display:grid;gap:8px' }, ...items.map(([t, n]) => h('div', { style: 'display:grid;grid-template-columns:150px 1fr 38px;gap:10px;align-items:center' }, h('span', { text: t, style: 'overflow:hidden;text-overflow:ellipsis;white-space:nowrap' }), h('div', { style: 'background:var(--c-primary-soft);border-radius:999px;height:12px;overflow:hidden' }, h('div', { style: `width:${Math.max(4, Math.round(n / max * 100))}%;height:100%;background:linear-gradient(90deg,var(--c-primary),var(--c-acc));border-radius:999px` })), h('b', { text: String(n), style: 'text-align:right' })))); }
function aResumen(scope) {
  const log = scope === 'rest' ? S.audit : scope === 'cli' ? aLogCli() : S.pAudit, d7 = Date.now() - 7 * 864e5, r7 = log.filter(a => +a.fecha >= d7);
  const fall = r7.filter(a => a.entidad === 'seguridad').length, crit = r7.filter(a => a.sev === 'crit').length, us = new Set(r7.map(a => a.usuario)).size;
  const cnt = f => { const m = {}; r7.forEach(a => { const k = f(a); m[k] = (m[k] || 0) + 1; }); return Object.entries(m).sort((x, y) => y[1] - x[1]); };
  const dias = [...Array(7)].map((_, i) => { const d = new Date(Date.now() - (6 - i) * 864e5), k = aDia(d); return [d.toLocaleDateString('es-EC', { weekday: 'short', day: 'numeric' }), log.filter(a => aDia(a.fecha) === k).length]; });
  const mod = cnt(a => A_LABEL[a.entidad] || a.entidad).slice(0, 7), usu = cnt(a => a.usuario).slice(0, 6), maxd = Math.max(1, ...dias.map(x => x[1]));
  const crits = log.filter(a => a.sev === 'crit').slice(0, 5);
  return h('div', null,
    h('div', { class: 'grid g4' }, kpi({ label: 'Eventos (7 días)', icon: 'history', value: String(r7.length), tone: 't-info', sub: `${log.length} en total` }), kpi({ label: 'Usuarios activos', icon: 'users', value: String(us), sub: 'con actividad en 7 días' }),
      kpi({ label: 'Eventos críticos', icon: 'alert', value: String(crit), tone: crit ? 't-warn' : 't-ok', sub: crit ? 'Revísalos abajo' : 'Sin eventos críticos' }), kpi({ label: 'Alertas de seguridad', icon: 'shield', value: String(fall), tone: fall ? 't-warn' : 't-ok', sub: 'intentos fallidos o sin permiso' })),
    h('div', { class: 'grid g2', style: 'margin-top:16px' },
      h('section', { class: 'card' }, h('h2', { text: 'Actividad por día' }), h('div', { style: 'display:flex;align-items:flex-end;gap:10px;height:130px;margin-top:12px' }, ...dias.map(([t, n]) => h('div', { style: 'flex:1;text-align:center' }, h('div', { style: `height:${Math.max(4, Math.round(n / maxd * 100))}px;background:linear-gradient(180deg,var(--c-acc),var(--c-primary));border-radius:8px 8px 0 0` }), h('b', { text: String(n), style: 'display:block' }), h('small', { class: 'muted', text: t }))))),
      h('section', { class: 'card' }, h('h2', { text: 'Por módulo' }), mod.length ? aBarras(mod, mod[0][1]) : h('p', { class: 'muted', text: 'Sin actividad en 7 días.' }))),
    h('div', { class: 'grid g2', style: 'margin-top:16px' },
      h('section', { class: 'card' }, h('h2', { text: 'Por usuario' }), usu.length ? aBarras(usu, usu[0][1]) : h('p', { class: 'muted', text: 'Sin actividad.' })),
      h('section', { class: 'card' }, h('h2', { text: 'Últimos eventos críticos' }), crits.length ? simpleTable(['Fecha', 'Usuario', 'Detalle'], crits.map(a => h('tr', null, h('td', { class: 'nowrap', text: fdt(a.fecha) }), h('td', { text: a.usuario }), h('td', { text: a.detalle })))) : h('p', { class: 'muted', text: 'Nada crítico registrado.' }))));
}
const A_COV = {
  rest: [['sesión', 'Inicios y cierres de sesión, cierre por inactividad'], ['seguridad', 'Intentos fallidos, bloqueos, pantallas sin permiso, token de licencia rechazado'], ['precio', 'PVP, comisión, promoción, filas nuevas y utilidad masiva'], ['plato', 'Alta, edición, activación y baja de platos'], ['receta', 'Insumos y cantidades de cada receta'], ['insumo', 'Costos de compra y unidades'], ['canal', 'Canales y comisiones'], ['local', 'Locales'], ['parametro', 'IVA, umbrales y moneda'], ['usuario', 'Altas, roles, activación y claves (también los cambios de la Gerencia)'], ['pedido', 'Pedidos y su estado'], ['inventario', 'Compras, movimientos, mermas, stock y proveedores'], ['presupuesto', 'Gastos y categorías de presupuesto'], ['rrhh', 'Empleados, horarios, jornadas y tolerancia'], ['asistencia', 'Marcaciones de ingreso y salida'], ['permiso', 'Solicitudes de permiso y su resolución'], ['calendario', 'Eventos del calendario'], ['operacion', 'Turnos, listas, incidencias y equipos'], ['orden', 'Órdenes de trabajo y bitácora'], ['respaldo', 'Copias manuales, automáticas y restauraciones'], ['licencia', 'Sincronización con el servidor, activación y estado de la licencia'], ['perfil', 'Cambios de perfil y de contraseña'], ['exportación', 'Descargas de CSV, Excel y PDF'], ['documento', 'Documentos imprimibles generados']],
  portal: [['cliente', 'Altas, cambios y bajas de clientes'], ['licencia', 'Emisión, renovación, suspensión, equipo vinculado y contacto de las instalaciones'], ['pago', 'Registro, verificación y pagos hechos por el cliente'], ['plan', 'Planes y precios'], ['mensaje', 'Mensajes que llegan del sitio web y su gestión'], ['soporte', 'Tickets que abren los clientes y sus respuestas'], ['usuario', 'Cambios de usuarios que hace la Gerencia del cliente'], ['sesión', 'Inicios y cierres de sesión de propietario, desarrollador y clientes'], ['seguridad', 'Intentos fallidos, bloqueos y accesos sin permiso'], ['exportación', 'Descargas de CSV, Excel y PDF'], ['documento', 'Documentos imprimibles generados'], ['instalación', 'Instalaciones sin conexión y vínculos de equipo']],
};
function aCobertura(scope) {
  const log = scope === 'rest' ? S.audit : S.pAudit, visible = new Set(visibleRoutes().map(r => r.id));
  const rows = A_COV[scope].map(([m, que]) => { const ev = log.filter(a => a.entidad === m), ref = scope === 'rest' ? A_REF[m] : A_REF_P[m];
    return h('tr', null, h('td', null, h('b', { text: A_LABEL[m] || m })), h('td', { class: 'muted', text: que }), h('td', { class: 'num', text: String(ev.length) }), h('td', { class: 'nowrap', text: ev[0] ? fdt(ev[0].fecha) : '—' }), h('td', null, badge(ev.length ? 'Con seguimiento' : 'Sin actividad aún', ev.length ? 'ok' : '')), h('td', null, ref && visible.has(ref) ? actBtn('link', 'Ir a ' + (A_LABEL[m] || m), () => go(ref)) : null)); });
  const cov = A_COV[scope].filter(([m]) => log.some(a => a.entidad === m)).length;
  return h('div', null, h('p', { class: 'muted', style: 'margin-top:0', text: `Todos los módulos están conectados al registro: cualquier cambio de datos se detecta automáticamente comparando el antes y el después de cada acción, aunque el módulo no tenga una línea de auditoría propia. Con actividad hasta ahora: ${cov} de ${A_COV[scope].length}.` }), simpleTable(['Módulo', 'Qué se registra', 'Eventos', 'Último', 'Estado', ''], rows));
}
function aIntegridad(scope) {
  const log = scope === 'rest' ? S.audit : S.pAudit, out = h('div'), demo = h('div');
  const run = () => { const v = aVerify(log); out.replaceChildren(h('div', { class: 'card', style: 'margin-top:12px;border-left:6px solid ' + (v.ok ? 'var(--c-ok)' : 'var(--c-bad)') }, h('h3', { text: v.ok ? 'Cadena íntegra' : 'Se detectó una alteración' }), h('p', { text: v.ok ? `Se verificaron ${v.n} registros: cada huella coincide con su contenido y con el registro anterior. Verificado el ${fdt(new Date())}.` : `El registro #${v.bad.id} no coincide con su huella. Alguien lo modificó o faltan registros anteriores.` }))); };
  const prueba = () => { const c = log.map(r => Object.assign({}, r)); if (!c.length) return; const k = Math.floor(c.length / 2); c[k].detalle += ' (alterado)'; const v = aVerify(c); demo.replaceChildren(h('div', { class: 'card', style: 'margin-top:12px;border-left:6px solid var(--c-acc)' }, h('p', { text: `Demostración sobre una copia: se cambió el texto del registro #${c[k].id}. Resultado de la verificación: ${v.ok ? 'no detectó nada (¡error!)' : 'ALTERACIÓN DETECTADA en el registro #' + v.bad.id + '.'} Los datos reales no se tocaron.` }))); };
  run();
  return h('div', null, h('p', { class: 'muted', style: 'margin-top:0', text: 'Cada registro guarda la huella del anterior, como una cadena. Si se edita, se borra o se inserta algo en medio, la verificación falla. En la app real la huella la calcula el servidor (HMAC) y la tabla es de solo inserción.' }),
    h('div', { class: 'actions' }, h('button', { class: 'btn primary', type: 'button', onclick: run }, ic('shield'), 'Verificar ahora'), h('button', { class: 'btn', type: 'button', onclick: prueba }, ic('alert'), 'Probar detección de alteración (demostración)')), out, demo);
}
function aRestaurante() {
  const log = S.audit, d7 = Date.now() - 7 * 864e5, r7 = log.filter(a => +a.fecha >= d7), m = {}; log.forEach(a => { (m[a.entidad] = m[a.entidad] || []).push(a); });
  const c = cliDe(licDe(S.license.licId).clienteId), crit = log.filter(a => a.sev === 'crit').slice(0, 8);
  return h('div', null, h('p', { class: 'muted', style: 'margin-top:0', text: `Supervisión de la instalación de ${c.nombre} (equipo ${licDe(S.license.licId).equipo}). El propietario ve cuánta actividad hay y los eventos críticos; el detalle operativo del restaurante lo ve solo su administrador.` }),
    h('div', { class: 'grid g4' }, kpi({ label: 'Eventos (7 días)', icon: 'history', value: String(r7.length), tone: 't-info', sub: `${log.length} en total` }), kpi({ label: 'Usuarios activos', icon: 'users', value: String(new Set(r7.map(a => a.usuario)).size), sub: 'del restaurante' }), kpi({ label: 'Eventos críticos', icon: 'alert', value: String(log.filter(a => a.sev === 'crit').length), tone: 't-warn', sub: 'en total' }), kpi({ label: 'Último contacto', icon: 'sync', value: S.license.ultimoLatido ? fdt(S.license.ultimoLatido) : '—', sub: 'con el servidor' })),
    h('div', { class: 'grid g2', style: 'margin-top:16px' }, h('section', { class: 'card' }, h('h2', { text: 'Actividad por módulo' }), simpleTable(['Módulo', 'Eventos', 'Último'], Object.entries(m).sort((x, y) => y[1].length - x[1].length).map(([k, v]) => h('tr', null, h('td', { text: A_LABEL[k] || k }), h('td', { class: 'num', text: String(v.length) }), h('td', { class: 'nowrap', text: fdt(v[0].fecha) }))))),
      h('section', { class: 'card' }, h('h2', { text: 'Eventos críticos del restaurante' }), crit.length ? simpleTable(['Fecha', 'Usuario', 'Detalle'], crit.map(a => h('tr', null, h('td', { class: 'nowrap', text: fdt(a.fecha) }), h('td', { text: a.usuario }), h('td', { text: a.detalle })))) : h('p', { class: 'muted', text: 'Sin eventos críticos.' }))));
}
function viewAuditoria() {
  return h('div', null, pageHead('Auditoría', 'Quién hizo qué, cuándo y desde dónde. Cambios de datos, accesos, exportaciones y documentos quedan registrados y encadenados: no se pueden editar ni borrar.'),
    tabsView([{ label: 'Resumen', render: () => aResumen('rest') }, { label: 'Actividad', render: () => aActividad('rest') }, { label: 'Accesos y seguridad', render: () => aActividad('rest', { ents: ['sesión', 'seguridad'], help: 'Inicios y cierres de sesión, intentos fallidos, bloqueos y accesos a pantallas sin permiso.' }) }, { label: 'Cobertura por módulo', render: () => aCobertura('rest') }, { label: 'Integridad', render: () => aIntegridad('rest') }]));
}
function viewPAuditoria() {
  return h('div', null, pageHead('Auditoría', 'Todo lo que pasa en el portal: tus cambios, lo que hacen los clientes, lo que reportan las instalaciones y los accesos. Registros encadenados, sin edición ni borrado.'),
    tabsView([{ label: 'Resumen', render: () => aResumen('portal') }, { label: 'Actividad del portal', render: () => aActividad('portal', { orig: ['Propietario', 'Desarrollo', 'Portal', 'Sistema'] }) }, { label: 'Clientes y licencias', render: () => aActividad('portal', { ents: ['cliente', 'licencia', 'pago', 'plan', 'mensaje', 'soporte', 'usuario', 'instalación'], help: 'Clientes, licencias, pagos, planes, mensajes y tickets, incluido lo que hacen los clientes y lo que reportan sus instalaciones.' }) },
      { label: 'Restaurante vinculado', render: aRestaurante }, { label: 'Accesos y seguridad', render: () => aActividad('portal', { ents: ['sesión', 'seguridad'], help: 'Accesos de propietario, desarrollador y clientes; intentos fallidos y bloqueos.' }) }, { label: 'Cobertura por módulo', render: () => aCobertura('portal') }, { label: 'Integridad', render: () => aIntegridad('portal') }]));
}
/* ---- enlaces con licencia, descargas y documentos ---- */
(function () {
  const dl = downloadFile, db = downloadBlob;
  downloadFile = function (n) { audit('exportación', 'Descargó el archivo ' + n); return dl.apply(this, arguments); };
  downloadBlob = function (n) { audit('exportación', 'Descargó el archivo ' + n); return db.apply(this, arguments); };
  const sl = syncLicense; syncLicense = function () {
    const L = S.license, antes = L.estado + '|' + L.dias, l = licDe(L.licId), r = sl.apply(this, arguments), hoy = L.estado + '|' + L.dias;
    if (l && !AUD.seeding) { const cambio = antes.split('|')[0] !== L.estado, c = cliDe(l.clienteId);
      if (cambio) audit('licencia', `Sincronización con el servidor: la licencia pasó a «${L.estado}» (${L.dias} días)`, { usuario: S.user ? S.user.usuario : 'sistema', sev: ['suspendida', 'vencida'].includes(L.estado) ? 'crit' : 'info', mirror: 1 });
      const last = AUD.lastContact || 0; if (cambio || Date.now() - last > 12 * 36e5) { AUD.lastContact = Date.now(); aLog('pAudit', { usuario: 'instalación', rol: '—', origen: 'Instalación', entidad: 'licencia', accion: 'sistema', detalle: `Contacto de ${c.nombre} (equipo ${l.equipo || '—'}): licencia ${L.estado}, ${L.dias} días`, ref: 'p_licencias', explicit: true }); } aRebase(); }
    return r;
  };
  const sn = simularSinContacto; simularSinContacto = function (d) { sn.apply(this, arguments); const l = licDe(S.license.licId); audit('licencia', `Simulación: ${d} días sin contacto con el servidor${d > 15 ? ' → solo lectura' : ''}`, { sev: d > 15 ? 'warn' : 'info' }); if (d > 15 && l) aLog('pAudit', { usuario: 'instalación', rol: '—', origen: 'Instalación', entidad: 'instalación', accion: 'sistema', detalle: `Sin conexión: ${cliDe(l.clienteId).nombre} lleva ${d} días sin contacto`, sev: 'warn', ref: 'p_licencias', explicit: true }); };
  const at = activarToken; activarToken = function (v) { const m = at.apply(this, arguments), l = S.licencias.find(x => x.token === v); if (m) aSecurity(S.user ? S.user.usuario : '—', 'Token de licencia rechazado: ' + m, 'warn'); else if (l) aLog('pAudit', { usuario: S.user ? S.user.usuario : '—', rol: S.user ? S.user.rol : '—', entidad: 'licencia', accion: 'estado', detalle: `Instalación vinculada: ${cliDe(l.clienteId).nombre} en ${l.equipo}`, ref: 'p_licencias', explicit: true }); return m; };
})();
/* ---- arranque: sellar los registros de ejemplo y activar la captura ---- */
['audit', 'pAudit'].forEach(log => { const arr = S[log]; let prev = 'GENESIS'; for (let i = arr.length - 1; i >= 0; i--) { const r = arr[i], rol = aRolDe(r.usuario); Object.assign(r, { id: ++AUD.seq, rol, origen: aOrigen(rol, log), accion: aAccion(r.entidad, r.detalle) }); r.sev = aSev(r.entidad, r.accion, r.detalle); aSeal(r, prev); prev = r.hash; } });
AUD.base = aSnap(); AUD.seeding = false;
['click', 'change', 'submit', 'keydown'].forEach(ev => document.addEventListener(ev, () => { AUD.actor = S.user || null; setTimeout(aFlush, 150); setTimeout(aFlush, 900); }, true));
setInterval(aFlush, 2000);

/* =====================================================================
   Gerencia · Auditoría
   Solo lectura. Reúne lo que le importa al titular de la licencia:
   · lo que hace el equipo del restaurante (administrador y operador),
   · lo que hace la propia Gerencia,
   · lo que pasa con su licencia, pagos y soporte,
   · accesos y seguridad.
   Usa el mismo registro encadenado del resto del sistema (no guarda nada propio).
   ===================================================================== */
const A_REF_C = { licencia: 'c_licencia', pago: 'c_pagos', plan: 'c_planes', usuario: 'c_usuarios', soporte: 'c_soporte', precio: 'c_precios', perfil: 'c_perfil', documento: 'c_docs' };
const aRelCli = a => { const c = cliActual() || {}; return !!a && (a.usuario === 'cliente' || a.rol === 'cliente' || a.origen === 'Cliente' || !!(c.nombre && a.detalle && String(a.detalle).indexOf(c.nombre) >= 0)); };
/** Registro que ve la Gerencia: todo el del restaurante + lo suyo del portal, sin duplicados (lo que se refleja en ambos logs) */
function aLogCli() {
  const all = [...S.audit, ...S.pAudit.filter(aRelCli)].sort((a, b) => +b.fecha - +a.fecha), out = [];
  all.forEach(a => { if (!out.some(b => b.usuario === a.usuario && b.entidad === a.entidad && b.detalle === a.detalle && Math.abs(+b.fecha - +a.fecha) < 3000)) out.push(a); });
  return out;
}
function aIntegridadCli() {
  const out = h('div'), run = () => { const r = aVerify(S.audit), p = aVerify(S.pAudit), ok = r.ok && p.ok;
    out.replaceChildren(h('div', { class: 'card', style: 'margin-top:12px;border-left:6px solid ' + (ok ? 'var(--c-ok)' : 'var(--c-bad)') }, h('h3', { text: ok ? 'Los registros están íntegros' : 'Se detectó una alteración' }),
      h('p', { text: ok ? `Registro de tu restaurante: ${r.n} registros verificados, cada huella coincide con su contenido y con el registro anterior. Registro del portal: sin alteraciones. Verificado el ${fdt(new Date())}.` : 'Alguno de los registros no coincide con su huella. Avisa al proveedor desde Soporte.' }))); };
  run();
  return h('div', null, h('p', { class: 'muted', style: 'margin-top:0', text: 'Cada registro guarda la huella del anterior, como una cadena. Si alguien edita o borra uno, esta verificación lo detecta. Tú no puedes cambiar los registros, y nadie más desde la aplicación.' }),
    h('div', { class: 'actions' }, h('button', { class: 'btn primary', type: 'button', onclick: run }, ic('shield'), 'Verificar ahora')), out);
}
function viewClienteAuditoria() {
  return h('div', null, pageHead('Auditoría', 'Quién hizo qué, cuándo y desde dónde en tu restaurante y en tu cuenta. Solo lectura: los registros no se pueden editar ni borrar.'),
    tabsView([
      { label: 'Resumen', render: () => aResumen('cli') },
      { label: 'Toda la actividad', render: () => aActividad('cli') },
      { label: 'Equipo del restaurante', render: () => aActividad('cli', { pred: a => a.rol === 'admin_local' || a.rol === 'operador', help: 'Lo que hacen el administrador y el operador: precios, platos, pedidos, inventario, personal y más.' }) },
      { label: 'Mis acciones', render: () => aActividad('cli', { pred: a => a.usuario === 'cliente', help: 'Todo lo que hiciste tú como Gerencia: usuarios, pagos, soporte, descargas y accesos.' }) },
      { label: 'Licencia y facturación', render: () => aActividad('cli', { ents: ['licencia', 'pago', 'plan', 'soporte', 'instalación'], help: 'Tu licencia, los pagos, los tickets de soporte y el contacto de tu instalación con el servidor.' }) },
      { label: 'Accesos y seguridad', render: () => aActividad('cli', { ents: ['sesión', 'seguridad'], help: 'Inicios y cierres de sesión, intentos fallidos, bloqueos y accesos sin permiso.' }) },
      { label: 'Integridad', render: aIntegridadCli }]));
}
