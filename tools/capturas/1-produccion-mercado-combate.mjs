// Capturas para la web pública (1/2): Producción, Mercado, Combate, Personaje
const BLUR = `<style id="redact">.dps-name span, #dpsStatus b, #fameStatus b { filter: blur(6px); }</style>`;
export default async (ev, shot, sleep, go) => {
  const nav = async cat => { await ev(`document.querySelector('.side-item[data-cat="${cat}"]').click()`); await sleep(1500); };
  const view = async (root, v) => { await ev(`[...document.querySelectorAll('[data-view="${v}"]')].find(b => b.offsetParent)?.click()`); await sleep(1200); };
  const waitFor = async (expr, ms = 60000) => { const t = Date.now(); while (Date.now() - t < ms) { if (await ev(expr)) return true; await sleep(1000); } return false; };
  await go('http://localhost:8765/index.html');
  // Sin datos del juego del usuario: se corta la conexión con su medidor y se vacían órdenes y cofres (2026-12-03)
  await sleep(3000); await ev(`dpsSource && dpsSource.close(); localStorage.removeItem(ORD_KEY); ord = ORD_EMPTY(); ordPages = null; ordSave()`);
  await sleep(6000);
  await ev(`document.head.insertAdjacentHTML('beforeend', ${JSON.stringify(BLUR)})`);

  // Refinado › Calculadora (la pestaña por defecto)
  await nav('materials'); await view(0, 'calc'); await sleep(4000);
  await shot('shots/refinado-calc');
  // Refinado › Optimizador
  await view(0, 'opt'); await ev(`document.getElementById('optRun').click()`);
  await waitFor(`document.querySelectorAll('#catMaterials table tbody tr, #optResults tr, .opt-results tr').length > 3`, 45000); await sleep(3000);
  await shot('shots/refinado-opt');
  // Fabricación › Optimizador (Destacados arriba)
  await nav('items'); await view(0, 'opt'); await sleep(8000);
  await shot('shots/fabricacion-opt');
  // Cocina › Optimizador
  await nav('food'); await view(0, 'opt'); await sleep(8000);
  await shot('shots/cocina-opt');
  // Mercado › Flipeo
  await nav('flip'); await sleep(15000);
  await shot('shots/flipeo');
  // Mercado › Precios: un objeto
  await nav('prices'); await sleep(2500);
  await ev(`(() => { const i = document.getElementById('mkSearch'); i.value = 'bastón de escarcha'; i.dispatchEvent(new Event('input', {bubbles:true})); })()`); await sleep(1500);
  await ev(`document.querySelector('#mkResults [data-id]')?.click()`); await sleep(9000);
  await shot('shots/precios');
  // Combate
  await nav('dps'); await sleep(5000);
  await shot('shots/medidor');
  await nav('fame'); await sleep(3000);
  await shot('shots/fama');
  // Personaje
  await nav('specs'); await sleep(1500);
  await shot('shots/especializaciones');
  // Oportunidades (panel de la cabecera)
  await nav('home'); await sleep(1000);
  await ev(`document.getElementById('oppBtn').click()`); await sleep(2500);
  await shot('shots/oportunidades');
  console.log(await ev(`JSON.stringify({opp: document.getElementById('oppCount').textContent, live: document.querySelector('.live')?.textContent})`));
};
