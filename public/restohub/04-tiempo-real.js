/* Sincronización en tiempo real entre portales abiertos (pestañas/ventanas del mismo navegador).
   Fase A: sin base de datos; usa BroadcastChannel. En la Fase B se reemplaza por la base de datos. */
(function () {
  if (!('BroadcastChannel' in window)) return;
  const LOCAL = new Set(['user', 'route', 'lastId', 'navCerrado', 'rail', 'flowHide', 'failed', 'lockUntil']);
  const ch = new BroadcastChannel('restohub-datos');
  const yo = Math.random().toString(36).slice(2);
  let aplicando = false, pendiente = null, ultimo = '';
  function datos() {
    const o = {};
    for (const k of Object.keys(S)) { if (LOCAL.has(k)) continue; try { o[k] = structuredClone(S[k]); } catch (e) { /* no clonable */ } }
    try { o.__aud = { seq: AUD.seq }; } catch (e) {}
    return o;
  }
  function firma(o) { try { return JSON.stringify(o, (k, v) => (typeof v === 'string' && v.length > 200 ? v.length + v.slice(-40) : v)); } catch (e) { return String(Math.random()); } }
  function enviar(tipo) {
    const o = datos(), f = firma(o);
    if (tipo === 'estado' && f === ultimo) return;
    ultimo = f; ch.postMessage({ tipo, de: yo, o });
  }
  function aplicar(o) {
    if (o.__aud) { try { AUD.seq = Math.max(AUD.seq, o.__aud.seq); } catch (e) {} delete o.__aud; }
    for (const k of Object.keys(o)) S[k] = o[k];
    ultimo = firma(datos());
    try { AUD.base = aSnap(); } catch (e) {}
    aplicando = true; try { render(); } finally { aplicando = false; }
  }
  const escribiendo = () => { const a = document.activeElement; return a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) && a.type !== 'button'; };
  document.addEventListener('focusout', () => setTimeout(() => { if (pendiente && !escribiendo()) { const p = pendiente; pendiente = null; aplicar(p); } }, 0));
  ch.onmessage = ev => {
    const m = ev.data; if (!m || m.de === yo) return;
    if (m.tipo === 'hola') { enviar('respuesta'); return; }
    if (escribiendo()) { pendiente = m.o; return; }
    aplicar(m.o);
  };
  const original = window.render;
  window.render = function () { const r = original.apply(this, arguments); if (!aplicando) setTimeout(() => enviar('estado'), 0); return r; };
  ultimo = firma(datos());
  ch.postMessage({ tipo: 'hola', de: yo });
})();
