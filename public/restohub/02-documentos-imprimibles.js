
/* ============ Generador de documentos imprimibles (RestoHub) ============
   Reutiliza S y los helpers globales. Genera HTML en la familia visual de
   las plantillas (tokens RestoHub), lo abre en una ventana nueva y lanza Imprimir. */
(function () {
  const CSS = ":root{--p:#1f9d94;--pd:#0b5d5b;--ps:#dcefe9;--a:#e8a33d;--as:#fbeccb;--ai:#6b4208;--bg:#f3eee2;--sf:#fffdf8;--tx:#1b2a28;--mu:#5a6865;--bd:#ddd5c3;--ser:'Iowan Old Style','Palatino Linotype',Palatino,Georgia,serif;--san:'Segoe UI',system-ui,-apple-system,Roboto,sans-serif;--mono:ui-monospace,'Cascadia Mono',Consolas,monospace;--sh:0 1px 2px rgba(16,35,31,.05),0 10px 26px -14px rgba(16,35,31,.28)}"
    + "@page{size:A4;margin:12mm}*{box-sizing:border-box}"
    + "body{font-family:var(--san);color:var(--tx);font-size:12px;line-height:1.5;margin:0;background:var(--bg);padding:20px}"
    + ".hoja{max-width:800px;margin:0 auto;background:var(--sf);padding:26px 30px;border-radius:14px;box-shadow:var(--sh);border:1px solid var(--bd)}"
    + ".cab{display:flex;justify-content:space-between;align-items:flex-start;gap:14px;flex-wrap:wrap;border-bottom:2px solid var(--pd);padding-bottom:14px}"
    + ".marca{display:flex;align-items:center;gap:11px}"
    + ".bm{width:38px;height:38px;border-radius:9px;background:#fff;display:grid;place-items:center;position:relative;flex:none;overflow:hidden}"
    + ".bm img{width:100%;height:100%;object-fit:contain;display:block}"
    + ".mn{font-family:var(--ser);font-weight:700;font-size:16px;color:var(--pd);line-height:1.1}"
    + ".mt{font-size:8.5px;letter-spacing:.13em;text-transform:uppercase;color:var(--mu);font-weight:700;margin-top:3px}"
    + ".ed{font-size:10.5px;color:var(--mu);margin-top:5px;line-height:1.55}.ed strong{color:var(--tx)}"
    + ".doc{text-align:right;min-width:200px}"
    + ".etq{font-family:var(--mono);font-size:9.5px;letter-spacing:.08em;text-transform:uppercase;color:var(--ai);background:var(--as);padding:3px 9px;border-radius:999px;display:inline-block}"
    + ".doc h1{font-family:var(--ser);font-size:18px;margin:7px 0 2px;color:var(--pd)}"
    + ".folio{font-family:var(--mono);font-size:11px;color:var(--mu)}.meta{font-size:10.5px;color:var(--mu);margin-top:2px}"
    + "h3{font-family:var(--ser);color:var(--pd);font-size:12.5px;margin:15px 0 7px;display:flex;align-items:center;gap:8px}"
    + "h3::before{content:'';width:4px;height:14px;background:var(--a);border-radius:2px}"
    + "table{width:100%;border-collapse:collapse;font-size:11.5px}"
    + ".datos td{padding:6px 8px;border-bottom:1px solid var(--bd)}.datos .lbl{color:var(--mu);font-size:10.5px;text-transform:uppercase;letter-spacing:.03em;width:26%;font-weight:700}.datos tr:last-child td{border-bottom:none}"
    + ".items th,.items td{border:1px solid var(--bd);padding:7px 9px;text-align:left;vertical-align:top}"
    + ".items th{background:var(--ps);color:var(--pd);font-family:var(--ser);font-weight:700;font-size:10.5px;text-transform:uppercase;letter-spacing:.02em}"
    + ".num{text-align:right;font-family:var(--mono);font-variant-numeric:tabular-nums}"
    + ".borde{border:1px solid var(--bd);border-radius:10px;padding:10px 14px;margin-top:6px;background:var(--ps)}"
    + ".fila{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap}.fila>div{flex:1;min-width:150px}"
    + ".k{color:var(--mu);font-size:10.5px;font-weight:700}"
    + ".totwrap{display:flex;justify-content:flex-end;margin-top:12px}.tot{width:290px}"
    + ".tot td{border:none;padding:6px 4px;font-size:11.5px}.tot tr:not(.gran) td{border-bottom:1px solid var(--bd)}"
    + ".tot .gran td{background:var(--a);color:var(--ai);font-family:var(--ser);font-size:16px;font-weight:700;padding:10px 12px;border:none}"
    + ".tot .gran td:first-child{border-radius:8px 0 0 8px}.tot .gran td:last-child{border-radius:0 8px 8px 0}"
    + ".nota{margin-top:16px;border:1px dashed var(--a);border-radius:10px;padding:10px 14px;background:var(--as);font-size:11.5px}.nota strong{color:var(--ai)}"
    + ".firma{display:flex;justify-content:space-between;gap:16px;margin-top:44px;text-align:center;flex-wrap:wrap}"
    + ".firma>div{flex:1;min-width:170px;border-top:1px solid var(--tx);padding-top:7px;font-size:11px}"
    + ".fn{font-family:var(--ser);font-weight:700;color:var(--pd)}"
    + ".pie{margin-top:20px;font-size:9.5px;color:var(--mu);text-align:center;border-top:1px solid var(--bd);padding-top:10px}"
    + ".pie code{font-family:var(--mono);color:var(--pd)}"
    + ".clave{font-family:var(--mono);font-size:11px;word-break:break-all;color:var(--pd)}"
    + ".qrimg{width:132px;height:132px;object-fit:contain;border:1px solid var(--bd);border-radius:10px;background:#fff;image-rendering:pixelated}"
    + ".monto{font-family:var(--ser);font-size:24px;font-weight:700;color:var(--pd);margin-top:4px}"
    + ".declara{border:1px solid var(--bd);border-radius:10px;padding:12px 14px;margin-top:8px;background:var(--ps);font-size:11.5px}"
    + "@media(max-width:640px){body{padding:10px}.hoja{padding:16px;border-radius:12px}.cab{flex-direction:column}.doc{text-align:left}.datos .lbl{width:40%}.totwrap{justify-content:stretch}.tot{width:100%}.firma{flex-direction:column;align-items:center}}"
    + "@media print{body{background:#fff;padding:0}.hoja{box-shadow:none;border:none;padding:0;max-width:none;border-radius:0}}";

  const esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); };
  const usd = function (n) { return 'USD ' + money(n || 0); };
  const pad = function (n) { return 'INS-' + String(n).padStart(2, '0'); };
  const r2 = function (x) { return Calc.round2(x || 0); };
  const brand = function () { return '<div class="marca"><div class="bm" aria-hidden="true"><img src="' + LOGO + '" alt=""></div><div><div class="mn">RestoHub</div><div class="mt">Gestión de restaurantes</div></div></div>'; };
  function emisor() { const l = (S.locales && S.locales[0]) || {}; return { razon: 'RestoHub', ruc: '1792456789001', dir: (l.direccion || 'Av. Amazonas N24-15') + ', ' + (l.ciudad || 'Quito'), tel: l.telefono || '02 555 0100', email: 'facturacion@restohub.example' }; }
  function wrap(o) {
    const E = o.emisor;
    const emisorHtml = E ? '<div class="ed"><strong>' + esc(E.razon) + '</strong><br>RUC: ' + esc(E.ruc) + '<br>' + esc(E.dir) + '<br>Telf: ' + esc(E.tel) + ' · ' + esc(E.email) + '</div>' : '';
    const docHead = '<div class="cab"><div>' + brand() + emisorHtml + '</div><div class="doc"><span class="etq">' + esc(o.etq) + '</span><h1>' + esc(o.title) + '</h1><div class="folio">' + o.folio + '</div>' + (o.meta || []).map(function (m) { return '<div class="meta">' + m + '</div>'; }).join('') + '</div></div>';
    return '<!doctype html><html lang="es"><head><meta charset="utf-8"><title>' + esc(o.title) + '</title><style>' + CSS + '</style></head><body><div class="hoja">' + docHead + o.sections.join('') + '</div></body></html>';
  }
  const sec = function (t) { return '<h3>' + esc(t) + '</h3>'; };
  const datos = function (rows) { return '<table class="datos">' + rows.map(function (r) { return '<tr><td class="lbl">' + esc(r[0]) + '</td><td>' + r[1] + '</td></tr>'; }).join('') + '</table>'; };
  function row(cells) { return '<tr>' + cells.map(function (c) { return '<td class="' + (c[1] || '') + '">' + c[0] + '</td>'; }).join('') + '</tr>'; }
  function items(heads, rows) {
    const th = heads.map(function (x) { const a = Array.isArray(x); return '<th class="' + ((a ? x[1] : '') || '') + '">' + esc(a ? x[0] : x) + '</th>'; }).join('');
    return '<table class="items"><thead><tr>' + th + '</tr></thead><tbody>' + rows.join('') + '</tbody></table>';
  }
  function tot(rows) { return '<div class="totwrap"><table class="tot">' + rows.map(function (r) { return '<tr' + (r[2] ? ' class="gran"' : '') + '><td>' + r[0] + '</td><td class="num">' + r[1] + '</td></tr>'; }).join('') + '</table></div>'; }
  const borde = function (inner) { return '<div class="borde">' + inner + '</div>'; };
  const fila = function (pairs) { return '<div class="fila">' + pairs.map(function (p) { return '<div><span class="k">' + esc(p[0]) + ':</span> ' + p[1] + '</div>'; }).join('') + '</div>'; };
  const firma = function (pairs) { return '<div class="firma">' + pairs.map(function (p) { return '<div><span class="fn">' + esc(p[0]) + '</span><br>' + esc(p[1]) + '</div>'; }).join('') + '</div>'; };
  const pie = function (t) { return '<div class="pie">' + t + '</div>'; };
  const notaLic = '<div class="nota"><strong>Nota:</strong> este recibo acredita el pago de la suscripción a <strong>RestoHub</strong> y no constituye un comprobante tributario electrónico.</div>';
  function digits(n, seed) { let s = '', x = (seed | 0) || 7; for (let i = 0; i < n; i++) { x = (x * 1103515245 + 12345) & 0x7fffffff; s += String(x % 10); } return s; }

  function norm(x) {
    if (!x) x = S.licencias[0];
    if (x.monto != null) { const l = licDe(x.clienteId); return { cli: cliDe(x.clienteId), plan: x.plan, monto: x.monto, medio: x.medio || 'Transferencia', estado: x.estado || 'Confirmado', fecha: x.fecha || new Date(), fin: l ? l.fin : null, id: x.id }; }
    const pl = S.planes.find(function (p) { return p.nombre === x.plan; }) || {};
    return { cli: cliDe(x.clienteId), plan: x.plan, monto: pl.precio || 0, medio: 'Transferencia', estado: 'Confirmado', fecha: x.inicio || new Date(), fin: x.fin, id: x.id };
  }

  function reciboVenta(p) {
    const t = totalPedido(p), c = canalDe(p.canalId), E = emisor();
    const rows = p.items.map(function (it) { const x = precioPedido(it[0], p.canalId); return row([[esc(planta(it[0]) ? planta(it[0]).nombre : '')], [String(it[1]), 'num'], [money(x.cli), 'num'], [money(x.cli * it[1]), 'num']]); });
    return wrap({ etq: 'Recibo de venta', title: 'Recibo', folio: 'N.º ' + esc(p.num) + ' · ' + esc(fdate(p.fecha)), sections: [
      sec('Datos del cliente') + datos([['Cliente', esc(p.cliente)], ['Contacto', '—'], ['Identificación', '—'], ['Canal / mesa', esc(c ? c.nombre : '—')]]),
      sec('Detalle de la venta') + items(['Producto', ['Cant.', 'num'], ['P. Unit.', 'num'], ['Subtotal', 'num']], rows),
      tot([['Forma de pago', 'Efectivo'], ['Atendido por', esc(S.user ? S.user.nombre : '—')], ['TOTAL', usd(t.cli), true]]),
      '<div class="nota"><strong>Nota:</strong> este recibo corresponde a una venta de mostrador y <strong>no constituye un comprobante tributario electrónico</strong>.</div>',
      firma([[E.razon, 'Emisor'], ['Recibí conforme', p.cliente]]),
      pie('RestoHub · Quito, Ecuador · Recibo <code>' + esc(p.num) + '</code>')
    ] });
  }
  function guiaRemision(p) {
    const E = emisor();
    const rows = p.items.map(function (it) { return row([[pad(it[0])], [esc(planta(it[0]) ? planta(it[0]).nombre : '')], [String(it[1]), 'num'], ['UND']]); });
    const f1 = fila([['Fecha de inicio del transporte', fdt(p.fecha)], ['Motivo del traslado', 'Entrega de pedido a cliente']]);
    const f2 = fila([['Identificación', '—'], ['Dirección', '—'], ['Contacto', '—']]);
    const f3 = fila([['Punto de partida', esc(E.dir)], ['Punto de llegada', 'Destino del cliente']]);
    const f4 = fila([['Transportista', 'Transportes Andina (RUC 1792223334001)'], ['Vehículo / placa', 'PBX-1234'], ['Chofer', 'Luis Zambrano']]);
    return wrap({ etq: 'Guía de remisión', title: 'GUÍA DE REMISIÓN', folio: 'N.º ' + esc(p.num) + ' · ' + esc(fdate(p.fecha)), meta: ['Comprobante que sustenta: ' + esc(p.num)], emisor: E, sections: [
      borde(f1),
      sec('Destinatario') + borde('<div><strong>' + esc(p.cliente) + '</strong></div><div style="margin-top:6px">' + f2 + '</div>'),
      sec('Datos del traslado') + borde(f3) + borde(f4),
      sec('Detalle de bienes transportados') + items(['Cód.', 'Descripción', ['Cantidad', 'num'], 'Unidad'], rows),
      firma([[E.razon, 'Emisor / Remitente'], ['Transportes Andina', 'Transportista'], ['Recibí conforme', p.cliente]]),
      pie('RestoHub · Quito, Ecuador · Guía <code>' + esc(p.num) + '</code>')
    ] });
  }
  function aceptacion(p) {
    const E = emisor();
    const rows = p.items.map(function (it) { return row([[pad(it[0])], [esc(planta(it[0]) ? planta(it[0]).nombre : '')], [String(it[1]), 'num'], ['UND']]); });
    return wrap({ etq: 'Aceptación de entrega', title: 'Acta de aceptación conforme', folio: 'N.º ' + esc(p.num) + ' · ' + esc(fdate(p.fecha)), sections: [
      sec('Datos de la entrega') + datos([['Cliente', esc(p.cliente)], ['Identificación', '—'], ['Pedido / guía', esc(p.num)], ['Fecha de entrega', fdt(p.fecha)], ['Lugar de entrega', esc(E.dir)]]),
      sec('Bienes / servicios entregados') + items(['Cód.', 'Descripción', ['Cant.', 'num'], 'Unidad'], rows),
      '<div class="declara">El cliente declara haber <strong>recibido a satisfacción</strong> los bienes y/o servicios descritos, verificando su cantidad, calidad y estado conforme a lo acordado, y no tener reclamos pendientes sobre esta entrega.</div>',
      firma([[E.razon, 'Entregado por'], ['Recibí conforme', p.cliente]]),
      pie('RestoHub · Quito, Ecuador · Aceptación <code>' + esc(p.num) + '</code>')
    ] });
  }

  function ocTotal(o) { return o.lineas.reduce(function (a, l) { return a + l.cant * l.costo; }, 0); }
  function ordenCompra(o) {
    const E = emisor(), sub = ocTotal(o), iva = r2(sub * S.params.iva), total = sub + iva;
    const rows = o.lineas.map(function (l, i) { const ins = insumoDe(l.insumoId) || {}; return row([[String(i + 1)], [pad(l.insumoId)], [esc(ins.nombre || '')], [String(l.cant), 'num'], [esc(ins.unidad || '')], [money(l.costo, 4), 'num'], [money(l.cant * l.costo), 'num']]); });
    const fProv = fila([['RUC', '—'], ['Dirección', '—'], ['Contacto', '—']]);
    const fCond = fila([['Forma de pago', 'Crédito 30 días'], ['Plazo de entrega', '48 horas'], ['Lugar de entrega', esc(E.dir)]]);
    return wrap({ etq: 'Orden de compra', title: 'ORDEN DE COMPRA', folio: 'N.º ' + esc(o.num) + ' · ' + esc(fdate(o.fecha)), meta: ['Forma de pago: Crédito 30 días'], emisor: E, sections: [
      sec('Proveedor') + borde('<div><strong>' + esc(o.proveedor) + '</strong></div><div style="margin-top:6px">' + fProv + '</div>'),
      sec('Detalle') + items(['N.º', 'Cód.', 'Descripción', ['Cant.', 'num'], 'Unidad', ['P. Unit.', 'num'], ['Total', 'num']], rows),
      tot([['Subtotal', usd(sub)], ['IVA ' + Math.round(S.params.iva * 100) + ' %', usd(iva)], ['TOTAL', usd(total), true]]),
      sec('Condiciones') + borde(fCond),
      firma([[E.razon, 'Comprador (autorizado)'], [o.proveedor, 'Proveedor (acepta)']]),
      pie('RestoHub · Quito, Ecuador · Orden de compra <code>' + esc(o.num) + '</code>')
    ] });
  }
  function recepcionInv(o) {
    const E = emisor();
    const rows = o.lineas.map(function (l) { const ins = insumoDe(l.insumoId) || {}; return row([[pad(l.insumoId)], [esc(ins.nombre || '')], [String(l.cant), 'num'], [String(l.cant), 'num'], [esc(ins.unidad || '')], ['Conforme']]); });
    return wrap({ etq: 'Recepción de inventario', title: 'Acta de recepción', folio: 'N.º REC-' + esc(o.num) + ' · ' + esc(fdate(new Date())), sections: [
      sec('Datos de la recepción') + datos([['Proveedor', esc(o.proveedor)], ['RUC', '—'], ['Comprobante / guía', esc(o.num)], ['Recibido por', esc(S.user ? S.user.nombre : '—')], ['Bodega', 'Bodega principal']]),
      sec('Bienes recibidos') + items(['Cód.', 'Descripción', ['Cant. pedida', 'num'], ['Cant. recibida', 'num'], 'Unidad', 'Estado'], rows),
      sec('Observaciones') + borde('Mercadería recibida conforme a lo solicitado.'),
      firma([[o.proveedor, 'Entrega'], [S.user ? S.user.nombre : 'Bodega', 'Recibe (bodega)'], ['Administración', 'Autoriza']]),
      pie('RestoHub · Quito, Ecuador · Recepción <code>' + esc(o.num) + '</code>')
    ] });
  }
  function recepcionMP(ent) {
    const o = ent && ent.lineas ? ent : null;
    const prov = o ? o.proveedor : 'Varios proveedores', comp = o ? o.num : '—';
    const rows = o
      ? o.lineas.map(function (l) { const ins = insumoDe(l.insumoId) || {}; return row([[pad(l.insumoId)], [esc(ins.nombre || '')], [String(l.cant), 'num'], [esc(ins.unidad || '')], ['—'], ['—'], ['Conforme']]); })
      : S.insumos.slice(0, 6).map(function (i) { return row([[pad(i.id)], [esc(i.nombre)], [String(i.cant), 'num'], [esc(i.unidad)], ['—'], ['—'], ['Conforme']]); });
    const fQ = fila([['Temperatura de recepción', '4 °C'], ['Cumple especificación', 'Sí'], ['Responsable de calidad', esc(S.user ? S.user.nombre : '—')]]);
    return wrap({ etq: 'Recepción de materia prima', title: 'Recepción de insumos', folio: 'N.º MP-' + esc(comp) + ' · ' + esc(fdate(new Date())), sections: [
      sec('Datos de la recepción') + datos([['Proveedor', esc(prov)], ['RUC', '—'], ['Comprobante / guía', esc(comp)], ['Recibido por', esc(S.user ? S.user.nombre : '—')], ['Bodega', 'Bodega principal']]),
      sec('Insumos recibidos') + items(['Cód.', 'Insumo', ['Cant.', 'num'], 'Unidad', 'Lote', 'Vence', 'Calidad'], rows),
      sec('Control de calidad') + borde(fQ),
      sec('Observaciones') + borde('Producto recibido en buen estado.'),
      firma([[prov, 'Entrega'], [S.user ? S.user.nombre : 'Bodega', 'Recibe (bodega)'], ['Calidad', 'Control de calidad']]),
      pie('RestoHub · Quito, Ecuador · Recepción de materia prima')
    ] });
  }

  function solicitudPedido() {
    const low = S.insumos.filter(function (i) { const s = S.stock[i.id]; return s && s.stock < s.minimo; });
    const list = (low.length ? low : S.insumos).slice(0, 8);
    const rows = list.map(function (i) { const s = S.stock[i.id] || {}; const sug = Math.max(1, Math.ceil(((s.minimo || 0) - (s.stock || 0)) || i.cant)); return row([[pad(i.id)], [esc(i.nombre)], [String(sug), 'num'], [esc(i.unidad)], ['Stock ' + (s.stock || 0) + ' / mín ' + (s.minimo || 0)]]); });
    return wrap({ etq: 'Solicitud de pedido', title: 'Solicitud', folio: 'N.º SOL-' + esc(fdate(new Date()).replace(/\//g, '')) + ' · ' + esc(fdate(new Date())), meta: ['Prioridad: Alta'], sections: [
      sec('Solicitante') + datos([['Nombre', esc(S.user ? S.user.nombre : '—')], ['Área / cargo', esc(S.user ? (S.user.rol || '') : '')], ['Teléfono', '—'], ['Fecha requerida', esc(fdate(addDays(3)))], ['Proveedor sugerido', 'Avícola San José']]),
      sec('Detalle solicitado') + items(['Cód.', 'Insumo / descripción', ['Cantidad', 'num'], 'Unidad', 'Observación'], rows),
      sec('Justificación') + borde('Reposición de insumos por debajo del stock mínimo.'),
      firma([[S.user ? S.user.nombre : 'Solicitante', 'Solicita'], ['Administración', 'Revisa'], ['Gerencia', 'Aprueba']]),
      pie('RestoHub · Uso interno · Solicitud de pedido')
    ] });
  }

  function reciboPago(x) {
    const v = norm(x), cli = v.cli || {};
    const vig = v.fin ? fdate(v.fecha) + ' → ' + fdate(v.fin) : '—';
    const r1 = row([['Suscripción plan <strong>' + esc(v.plan) + '</strong>'], [esc(vig)], ['1', 'num'], [usd(v.monto), 'num'], [usd(v.monto), 'num']]);
    return wrap({ etq: 'Recibo de pago', title: 'Recibo', folio: 'N.º REC-' + esc(v.id || '') + ' · ' + esc(fdate(v.fecha)), sections: [
      sec('Datos del cliente') + datos([['Cliente', '<strong>' + esc(cli.nombre || '') + '</strong>'], ['Contacto', esc(cli.contacto || '—')], ['Correo', esc(cli.correo || '—')], ['Teléfono', esc(cli.telefono || '—')], ['Ciudad', esc(cli.ciudad || '—')]]),
      sec('Detalle del pago') + items(['Concepto', 'Vigencia', ['Cant.', 'num'], ['P. Unit.', 'num'], ['Subtotal', 'num']], [r1]),
      tot([['Forma de pago', esc(v.medio)], ['Comprobante', '—'], ['Estado', esc(v.estado)], ['TOTAL', usd(v.monto), true]]),
      notaLic,
      firma([['RestoHub', 'Emisor'], ['Recibí conforme', cli.contacto || 'Cliente']]),
      pie('RestoHub · Quito, Ecuador · Recibo de pago')
    ] });
  }
  function factura(x) {
    const v = norm(x), cli = v.cli || {}, E = emisor();
    const total = v.monto, sub = r2(total / (1 + S.params.iva)), iva = r2(total - sub), tasa = Math.round(S.params.iva * 100), sec9 = String(v.id || 1).padStart(9, '0');
    const r1 = row([['1'], ['LIC-' + esc(String(v.plan || '').toUpperCase())], ['Suscripción plan <strong>' + esc(v.plan) + '</strong> (licencia de software)'], ['1', 'num'], [money(sub), 'num'], ['0,00', 'num'], [money(sub), 'num']]);
    const f1 = fila([['Fecha de emisión', esc(fdate(v.fecha))], ['Clave de acceso', '<code class="clave">' + digits(49, v.id || 1) + '</code>']]);
    const f2 = fila([['Identificación', '—'], ['Dirección', esc(cli.ciudad || '—')], ['Contacto', esc(cli.contacto || '—')]]);
    return wrap({ etq: 'Comprobante electrónico', title: 'FACTURA', folio: 'N.º 001-002-' + sec9, meta: ['Autorización: ' + digits(49, (v.id || 1) + 7), 'Ambiente: Producción'], emisor: E, sections: [
      borde(f1),
      sec('Datos del contribuyente') + borde('<div><strong>' + esc(cli.nombre || '') + '</strong></div><div style="margin-top:6px">' + f2 + '</div>'),
      sec('Detalle') + items(['N.º', 'Código', 'Descripción', ['Cant.', 'num'], ['P. Unit.', 'num'], ['Desc.', 'num'], ['Total', 'num']], [r1]),
      tot([['Subtotal 0 %', '0,00'], ['Subtotal gravado', money(sub)], ['IVA ' + tasa + ' %', money(iva)], ['Descuento total', '0,00'], ['Forma de pago', esc(v.medio)], ['TOTAL', usd(total), true]]),
      firma([[E.razon, 'Emisor'], ['Recibí conforme', cli.nombre || 'Cliente']]),
      pie('RestoHub · Quito, Ecuador · Verificación SRI: <code>https://srienlinea.sri.gob.ec</code>')
    ] });
  }
  function proforma(x) {
    const v = norm(x), cli = v.cli || {}, E = emisor();
    const sub = v.monto, iva = r2(sub * S.params.iva), total = sub + iva, tasa = Math.round(S.params.iva * 100), val = fdate(addDays(15));
    const r1 = row([['1'], ['Plan ' + esc(v.plan) + ' · licencia de software'], ['1', 'num'], [usd(sub), 'num'], ['0,00', 'num'], [usd(sub), 'num']]);
    const fC = fila([['Forma de pago', 'Transferencia'], ['Tiempo de entrega', '3 a 5 días laborables'], ['Validez de la oferta', esc(val)]]);
    return wrap({ etq: 'Proforma', title: 'Proforma', folio: 'N.º PRO-' + esc(v.id || '') + ' · ' + esc(fdate(new Date())), meta: ['Válida hasta: ' + esc(val)], emisor: E, sections: [
      sec('Datos del cliente') + datos([['Cliente', '<strong>' + esc(cli.nombre || '') + '</strong>'], ['Identificación', '—'], ['Contacto', esc(cli.contacto || '—')], ['Correo', esc(cli.correo || '—')], ['Dirección', esc(cli.ciudad || '—')]]),
      sec('Detalle de la oferta') + items(['N.º', 'Descripción', ['Cant.', 'num'], ['P. Unit.', 'num'], ['Desc.', 'num'], ['Total', 'num']], [r1]),
      tot([['Subtotal', usd(sub)], ['Descuento', '0,00'], ['IVA ' + tasa + ' %', usd(iva)], ['TOTAL', usd(total), true]]),
      sec('Condiciones') + borde(fC),
      '<div class="nota"><strong>Nota:</strong> esta proforma es una oferta de precios y <strong>no constituye un comprobante de venta</strong> ni un documento tributario.</div>',
      firma([['RestoHub', 'Emisor'], ['Aceptado por el cliente', cli.nombre || 'Cliente']]),
      pie('RestoHub · Quito, Ecuador · Proforma')
    ] });
  }
  function transferencia(x) {
    const v = norm(x), cli = v.cli || {};
    const f = fila([['Monto', '<span class="monto">' + usd(v.monto) + '</span>'], ['Estado', 'Verificado'], ['Verificado por', esc(S.user ? S.user.nombre : '—')], ['Autorización banco', digits(8, v.id || 1)]]);
    return wrap({ etq: 'Verificación de transferencia', title: 'Verificación de pago', folio: 'N.º TRF-' + esc(v.id || '') + ' · ' + esc(fdate(v.fecha)), sections: [
      sec('Datos del pago') + datos([['Cliente', '<strong>' + esc(cli.nombre || '') + '</strong>'], ['Concepto', 'Suscripción plan ' + esc(v.plan)], ['Banco origen', 'Banco Pichincha'], ['Cuenta origen', '****-****-4321'], ['Banco destino', 'Banco Guayaquil'], ['Cuenta destino', '****-****-9988'], ['Referencia', 'TRF-' + esc(v.id || '')], ['Fecha y hora', fdt(v.fecha)]]),
      sec('Monto verificado') + borde(f),
      '<div class="nota"><strong>Nota:</strong> esta verificación confirma la acreditación de la transferencia. <strong>No reemplaza al comprobante tributario</strong> emitido por el banco.</div>',
      firma([['RestoHub', 'Emisor'], [S.user ? S.user.nombre : 'Verificado', 'Verificado por']]),
      pie('RestoHub · Quito, Ecuador · Verificación de transferencia')
    ] });
  }
  function pagoQR(x) {
    const v = norm(x), cli = v.cli || {};
    const qr = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="132" height="132" viewBox="0 0 21 21"><rect width="21" height="21" fill="#fff"/><rect x="1" y="1" width="6" height="6" fill="#0b5d5b"/><rect x="14" y="1" width="6" height="6" fill="#0b5d5b"/><rect x="1" y="14" width="6" height="6" fill="#0b5d5b"/><rect x="9" y="9" width="3" height="3" fill="#0b5d5b"/><rect x="14" y="14" width="6" height="6" fill="#e8a33d"/></svg>');
    const f = fila([['Monto', '<span class="monto">' + usd(v.monto) + '</span><div class="k" style="margin-top:8px">Verificado por</div><div>' + esc(S.user ? S.user.nombre : '—') + '</div>'], ['Código QR', '<img class="qrimg" src="' + qr + '" alt="QR">']]);
    return wrap({ etq: 'Pago QR', title: 'Comprobante de pago', folio: 'N.º QR-' + esc(v.id || '') + ' · ' + esc(fdate(v.fecha)), sections: [
      sec('Datos del pago') + datos([['Cliente', '<strong>' + esc(cli.nombre || '') + '</strong>'], ['Concepto', 'Suscripción plan ' + esc(v.plan)], ['Entidad QR', 'Banco Pichincha · QR Simple'], ['Referencia', 'QR-' + esc(v.id || '')], ['Fecha y hora', fdt(v.fecha)], ['Estado', 'Confirmado']]),
      sec('Monto y código') + borde(f),
      '<div class="nota"><strong>Nota:</strong> este comprobante acredita el pago realizado por QR. <strong>No constituye un comprobante tributario electrónico.</strong></div>',
      firma([['RestoHub', 'Emisor'], ['Recibí conforme', cli.nombre || 'Cliente']]),
      pie('RestoHub · Quito, Ecuador · Pago QR')
    ] });
  }
  function notaCredito(x) {
    const v = norm(x), cli = v.cli || {}, E = emisor();
    const sub = r2(v.monto / (1 + S.params.iva)), iva = r2(v.monto - sub), tasa = Math.round(S.params.iva * 100), sec9 = String(v.id || 1).padStart(9, '0');
    const r1 = row([['1'], ['LIC-' + esc(String(v.plan || '').toUpperCase())], ['Ajuste suscripción plan <strong>' + esc(v.plan) + '</strong>'], ['1', 'num'], [money(sub), 'num'], [money(sub), 'num']]);
    const f1 = fila([['Fecha de emisión', esc(fdate(v.fecha))], ['Comprobante que modifica', 'Factura 001-002-' + sec9]]);
    const f2 = fila([['Identificación', '—'], ['Dirección', esc(cli.ciudad || '—')], ['Contacto', esc(cli.contacto || '—')]]);
    return wrap({ etq: 'Comprobante electrónico', title: 'NOTA DE CRÉDITO', folio: 'N.º 001-002-' + sec9, meta: ['Ambiente: Producción'], emisor: E, sections: [
      borde(f1),
      sec('Datos del contribuyente') + borde('<div><strong>' + esc(cli.nombre || '') + '</strong></div><div style="margin-top:6px">' + f2 + '</div>'),
      sec('Detalle') + items(['N.º', 'Código', 'Descripción', ['Cant.', 'num'], ['P. Unit.', 'num'], ['Total', 'num']], [r1]),
      sec('Motivo') + borde('Devolución / ajuste de la suscripción.'),
      tot([['Subtotal', usd(sub)], ['IVA ' + tasa + ' %', usd(iva)], ['TOTAL', usd(v.monto), true]]),
      firma([[E.razon, 'Emisor'], ['Recibí conforme', cli.nombre || 'Cliente']]),
      pie('RestoHub · Quito, Ecuador · Nota de crédito')
    ] });
  }
  function egreso(x) {
    const v = norm(x), cli = v.cli || {};
    const f = fila([['Monto', '<span class="monto">' + usd(v.monto) + '</span>'], ['Forma de pago', esc(v.medio)], ['Referencia', 'EGR-' + esc(v.id || '')]]);
    return wrap({ etq: 'Comprobante de egreso', title: 'Comprobante de egreso', folio: 'N.º EGR-' + esc(v.id || '') + ' · ' + esc(fdate(v.fecha)), sections: [
      sec('Beneficiario') + datos([['Nombre', '<strong>' + esc(cli.nombre || '') + '</strong>'], ['RUC / CI', '—'], ['Concepto', 'Pago de suscripción plan ' + esc(v.plan)], ['Comprobante que sustenta', '—']]),
      sec('Valor pagado') + borde(f),
      '<div class="nota"><strong>Nota:</strong> este comprobante respalda el egreso de caja/banco. <strong>No es un comprobante tributario.</strong></div>',
      firma([['Administración', 'Elaborado por'], ['Gerencia', 'Aprobado por'], [cli.nombre || 'Beneficiario', 'Recibí conforme']]),
      pie('RestoHub · Quito, Ecuador · Comprobante de egreso')
    ] });
  }
  function estadoCuenta(c) {
    const cli = c || S.clientes[0];
    const pgs = S.pagos.filter(function (p) { return p.clienteId === cli.id; }).slice().sort(function (a, b) { return a.fecha - b.fecha; });
    const totalfact = pgs.reduce(function (a, p) { return a + p.monto; }, 0);
    let saldo = totalfact;
    const rows = pgs.map(function (p) { saldo -= p.monto; return row([[esc(fdate(p.fecha))], ['REC-' + p.id], ['Suscripción ' + esc(p.plan)], ['', 'num'], [money(p.monto), 'num'], [money(saldo), 'num']]); });
    const pagado = totalfact;
    return wrap({ etq: 'Estado de cuenta', title: 'Estado de cuenta', folio: 'Cliente N.º ' + esc(cli.id) + ' · ' + esc(fdate(new Date())), sections: [
      sec('Cliente') + datos([['Nombre', '<strong>' + esc(cli.nombre) + '</strong>'], ['Identificación', '—'], ['Contacto', esc(cli.contacto || '—')], ['Correo', esc(cli.correo || '—')], ['Período', 'Suscripción vigente']]),
      sec('Movimientos') + items(['Fecha', 'Documento', 'Concepto', ['Débito', 'num'], ['Crédito', 'num'], ['Saldo', 'num']], rows),
      tot([['Total facturado', usd(totalfact)], ['Total pagado', usd(pagado)], ['SALDO', usd(Math.max(0, totalfact - pagado)), true]]),
      '<div class="nota"><strong>Nota:</strong> este estado de cuenta es informativo y <strong>no constituye un comprobante tributario</strong>.</div>',
      pie('RestoHub · Quito, Ecuador · Estado de cuenta de <code>' + esc(cli.nombre) + '</code>')
    ] });
  }
  function rolPagos(e) {
    const emp = e || S.empleados[0], E = emisor();
    const sueldo = emp.costo || 400, iess = r2(sueldo * 0.0945), neto = r2(sueldo - iess);
    const rows = [row([['Sueldo base'], [money(sueldo), 'num'], ['', 'num']]), row([['Aporte personal IESS (9,45 %)'], ['', 'num'], [money(iess), 'num']])];
    return wrap({ etq: 'Rol de pagos', title: 'Rol de pagos', folio: 'N.º RP-' + esc(emp.id) + ' · ' + esc(fdate(new Date())), emisor: E, sections: [
      sec('Datos del empleado') + datos([['Empleado', '<strong>' + esc(emp.nombres + ' ' + emp.apellidos) + '</strong>'], ['Cédula', esc(emp.cedula)], ['Cargo', esc(emp.cargo)], ['Días trabajados', '30']]),
      sec('Ingresos y descuentos') + items(['Concepto', ['Ingreso', 'num'], ['Descuento', 'num']], rows),
      tot([['Total ingresos', usd(sueldo)], ['Total descuentos', usd(iess)], ['NETO A PAGAR', usd(neto), true]]),
      '<div class="nota"><strong>Nota:</strong> los aportes al IESS y demás descuentos legales se calculan en la app real según la tabla vigente.</div>',
      firma([[emp.nombres + ' ' + emp.apellidos, 'Recibí conforme'], [E.razon, 'Empleador']]),
      pie('RestoHub · Quito, Ecuador · Rol de pagos')
    ] });
  }

  function retencion(ent) {
    const E = emisor();
    let name = '', base = 0, label = 'servicio';
    if (ent && ent.lineas) { name = ent.proveedor || 'Proveedor'; base = ent.lineas.reduce(function (a, l) { return a + l.cant * l.costo; }, 0); label = 'bienes'; }
    else { const v = norm(ent); name = v.cli ? v.cli.nombre : 'Proveedor'; base = v.monto; label = v.plan ? ('suscripción plan ' + v.plan) : 'servicio'; }
    const ret = r2(base * 0.02);
    const r1 = row([['Renta 2% · ' + esc(label)], [money(base), 'num'], ['2,00', 'num'], [money(ret), 'num']]);
    const f1 = fila([['Fecha de emisión', esc(fdate(new Date()))], ['Comprobante que sustenta', '—']]);
    return wrap({ etq: 'Comprobante de retención', title: 'COMPROBANTE DE RETENCIÓN', folio: 'N.º 001-002-' + String((ent && ent.id) || 1).padStart(9, '0'), meta: ['Ambiente: Producción'], emisor: E, sections: [
      borde(f1),
      sec('Sujeto retenido') + borde('<div><strong>' + esc(name) + '</strong></div><div style="margin-top:6px">' + fila([['RUC', '—'], ['Dirección', '—']]) + '</div>'),
      sec('Impuestos retenidos') + items(['Impuesto', ['Base imponible', 'num'], ['%', 'num'], ['Valor retenido', 'num']], [r1]),
      tot([['TOTAL RETENIDO', usd(ret), true]]),
      firma([[E.razon, 'Agente de retención'], [name, 'Sujeto retenido']]),
      pie('RestoHub · Quito, Ecuador · Comprobante de retención')
    ] });
  }

  function reporte(opts) {
    const kpis = (opts.kpis || []).length ? '<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:12px 0">' + opts.kpis.map(function (k) { return '<div class="borde" style="background:var(--ps)"><div class="k">' + esc(k[0]) + '</div><div style="font-family:var(--ser);font-size:20px;font-weight:700;color:var(--pd)">' + esc(k[1]) + '</div></div>'; }).join('') + '</div>' : '';
    const numIdx = {};
    const heads = (opts.head || []).map(function (h, i) { const isObj = h && typeof h === 'object'; const t = isObj ? h.t : h; const isNum = isObj && h.num; if (isNum) numIdx[i] = true; return '<th class="' + (isNum ? 'num' : '') + '">' + esc(t) + '</th>'; }).join('');
    const rows = (opts.rows || []).map(function (r) { return '<tr>' + r.map(function (c, i) { return '<td class="' + (numIdx[i] ? 'num' : '') + '">' + esc(c) + '</td>'; }).join('') + '</tr>'; }).join('');
    const table = '<table class="items"><thead><tr>' + heads + '</tr></thead><tbody>' + rows + '</tbody></table>';
    const sections = [];
    if (opts.subtitle) sections.push('<p class="muted" style="margin:0 0 4px">' + esc(opts.subtitle) + '</p>');
    if (kpis) sections.push(kpis);
    sections.push(table);
    if (opts.note) sections.push('<div class="nota">' + esc(opts.note) + '</div>');
    return wrap({ etq: opts.etq || 'Informe', title: opts.title || 'Informe', folio: opts.folio || fdt(new Date()), emisor: emisor(), sections: sections });
  }

  function build(tipo, ent) {
    switch (tipo) {
      case 'recibo_venta': return reciboVenta(ent);
      case 'guia_remision': return guiaRemision(ent);
      case 'aceptacion_entrega': return aceptacion(ent);
      case 'orden_compra': return ordenCompra(ent);
      case 'recepcion_inventario': return recepcionInv(ent);
      case 'recepcion_materia_prima': return recepcionMP(ent);
      case 'solicitud_pedido': return solicitudPedido();
      case 'recibo_pago': return reciboPago(ent);
      case 'factura': return factura(ent);
      case 'proforma': return proforma(ent);
      case 'verificacion_transferencia': return transferencia(ent);
      case 'pago_qr': return pagoQR(ent);
      case 'nota_credito': return notaCredito(ent);
      case 'comprobante_egreso': return egreso(ent);
      case 'comprobante_retencion': return retencion(ent);
      case 'estado_cuenta': return estadoCuenta(ent);
      case 'rol_pagos': return rolPagos(ent);
      default: throw new Error('Documento desconocido');
    }
  }

  function openDoc(html) {
    try { var tt = /<title>([^<]*)<\/title>/i.exec(html); audit('documento', 'Generó: ' + (tt ? tt[1].replace(/&amp;/g, '&') : 'documento imprimible')); } catch (e) { }
    const w = window.open('', '_blank');
    if (!w) { toast('Permite las ventanas emergentes para generar el documento.', 'error'); return; }
    w.document.open(); w.document.write(html); w.document.close();
    setTimeout(function () { try { w.focus(); w.print(); } catch (e) { } }, 450);
  }

  const MAP = {
    pedido: [['recibo_venta', 'Recibo de venta'], ['guia_remision', 'Guía de remisión'], ['aceptacion_entrega', 'Aceptación conforme']],
    compra: [['orden_compra', 'Orden de compra'], ['recepcion_inventario', 'Recepción de inventario'], ['recepcion_materia_prima', 'Recepción de materia prima'], ['comprobante_retencion', 'Comprobante de retención']],
    insumos: [['solicitud_pedido', 'Solicitud de pedido'], ['recepcion_materia_prima', 'Recepción de materia prima']],
    pago: [['recibo_pago', 'Recibo de pago'], ['factura', 'Factura (RIDE)'], ['verificacion_transferencia', 'Verificación de transferencia'], ['pago_qr', 'Comprobante QR'], ['nota_credito', 'Nota de crédito'], ['comprobante_egreso', 'Comprobante de egreso'], ['comprobante_retencion', 'Comprobante de retención']],
    licencia: [['recibo_pago', 'Recibo de pago'], ['factura', 'Factura (RIDE)'], ['proforma', 'Proforma']],
    plan: [['proforma', 'Proforma']],
    cliente: [['estado_cuenta', 'Estado de cuenta']],
    miPago: [['recibo_pago', 'Recibo de pago'], ['factura', 'Factura (RIDE)']],
    rrhh: [['rol_pagos', 'Rol de pagos']]
  };

  function menu(scope, ent) {
    if (S.user && S.user.rol === 'cliente' && scope !== 'miPago') { toast('Ese documento no está disponible para tu rol.', 'error'); return; }
    if (!ent) {
      if (scope === 'pedido') ent = S.pedidos.slice().sort(function (a, b) { return b.fecha - a.fecha; })[0];
      else if (scope === 'compra') ent = S.compras.slice(-1)[0];
      else if (scope === 'pago') ent = S.pagos[0];
      else if (scope === 'licencia') ent = S.licencias[0];
      else if (scope === 'plan') ent = S.planes[0];
      else if (scope === 'cliente') ent = S.clientes[0];
    }
    const list = MAP[scope] || [];
    let sel = null;
    const grid = h('div', { class: 'grid', style: 'grid-template-columns:repeat(auto-fill,minmax(min(220px,100%),1fr));gap:8px' });
    if (scope === 'rrhh') { sel = h('select', { 'aria-label': 'Empleado' }); S.empleados.forEach(function (e) { sel.append(h('option', { value: e.id }, e.nombres + ' ' + e.apellidos)); }); }
    const body = h('div', null, scope === 'rrhh' ? h('div', { class: 'field', style: 'margin-bottom:10px' }, h('label', { text: 'Empleado' }), sel) : null, grid);
    const m = openModal({ title: 'Generar documento', size: '', body: body, buttons: [{ label: 'Cerrar', value: true }] });
    list.forEach(function (pair) {
      const tipo = pair[0], label = pair[1];
      grid.append(h('button', {
        class: 'btn', type: 'button', style: 'justify-content:flex-start', onclick: function () {
          try { let e = ent; if (scope === 'rrhh') e = S.empleados.find(function (x) { return x.id === +sel.value; }); openDoc(build(tipo, e)); }
          catch (err) { toast('No se pudo generar: ' + err.message, 'error'); }
          m.close();
        }
      }, ic('clip'), label));
    });
  }

  window.DOCS = { build: build, openDoc: openDoc, menu: menu, report: reporte };
})();

