// Combinar (desde la 3.4.0): con materiales apuntados a mano en Almacenamiento, busca y abre el detalle de la primera
// opción. Cierra la conexión con el medidor y vacía órdenes y cofres: la captura no lleva datos del juego del usuario.
export default async (ev, shot, sleep, go) => {
  const nav = async cat => { await ev(`document.querySelector('.side-item[data-cat="${cat}"]').click()`); await sleep(1500); };
  const waitFor = async (expr, ms = 60000) => { const t = Date.now(); while (Date.now() - t < ms) { if (await ev(expr)) return true; await sleep(1000); } return false; };
  await go('http://localhost:8765/index.html'); await sleep(5000);
  await ev(`dpsSource && dpsSource.close(); localStorage.removeItem(ORD_KEY); ord = ORD_EMPTY(); ordPages = null; ordSave()`);
  await ev(`(() => {
    plan.store = [{ key: 'a', id: 'T4_PLANKS_LEVEL1@1', qty: 8000, city: 'Fort Sterling', cost: 0 }, { key: 'b', id: 'T6_METALBAR_LEVEL1@1', qty: 350, city: 'Thetford', cost: 0 }];
    plSave();
  })()`);
  await nav('combine');
  await ev(`(() => { const c = document.getElementById('plCb_multi'); if (c.checked) { c.checked = false; c.dispatchEvent(new Event('change', {bubbles:true})); } })()`); await sleep(500);
  await ev(`document.querySelector('[data-plcbrun]').click()`);
  await waitFor(`document.querySelectorAll('[data-plcbopen]').length > 0 || /ninguna|No tienes|Nada/.test(document.getElementById('plCbStatus')?.innerText || '')`, 180000); await sleep(2000);
  console.log('estado:', await ev(`document.getElementById('plCbStatus')?.innerText.slice(0, 200)`), 'opciones:', await ev(`document.querySelectorAll('[data-plcbopen]').length`));
  await ev(`window.scrollTo(0,0)`); await sleep(500);
  await Promise.race([shot('shots/plan-combinar-lista'), sleep(20000)]);
  await ev(`document.querySelector('[data-plcbopen]')?.click()`); await sleep(1200);
  await ev(`document.querySelector('.pl-cb-opt.on')?.scrollIntoView({ block: 'start' }); window.scrollBy(0, -90)`); await sleep(800);
  console.log('detalle:', await ev(`document.querySelector('.pl-cb-detail')?.innerText.replace(/\\n+/g, ' | ').slice(0, 900)`));
  console.log('lista:', await ev(`[...document.querySelectorAll('.pl-cb-opt')].map(r => r.innerText.replace(/\\s+/g, ' ').trim()).join(' || ')`));
  await Promise.race([shot('shots/plan-combinar'), sleep(20000)]);
};
