// Repaso del 2026-12-03: Cocina con los iconos ya cargados y Flipeo sin mínimo de beneficio (con 50.000 salía vacío)
export default async (ev, shot, sleep, go) => {
  const nav = async cat => { await ev(`document.querySelector('.side-item[data-cat="${cat}"]').click()`); await sleep(1500); };
  const view = async v => { await ev(`[...document.querySelectorAll('[data-view="${v}"]')].find(b => b.offsetParent)?.click()`); await sleep(1200); };
  const icons = async () => { await ev(`document.querySelectorAll('img').forEach(i => { i.loading = 'eager'; })`); for (let k = 0; k < 20; k++) { if (await ev(`[...document.querySelectorAll('img')].filter(i => i.offsetParent && !i.complete).length === 0`)) break; await sleep(1000); } await sleep(1000); };
  const top = () => ev(`window.scrollTo(0,0)`);
  await go('http://localhost:8765/index.html');
  await sleep(3000); await ev(`dpsSource && dpsSource.close(); localStorage.removeItem(ORD_KEY); ord = ORD_EMPTY(); ordPages = null; ordSave()`); await sleep(5000);
  await nav('food'); await view('opt'); await ev(`document.getElementById('foRun')?.click()`); await sleep(20000); await top();
  await icons(); await Promise.race([shot('shots/cocina-opt'), sleep(30000)]);
  console.log('cocina:', await ev(`document.querySelector('#foStatus, .opt-status')?.innerText || ''`));
  await nav('flip');
  await ev(`(() => { const i = document.getElementById('flMin'); i.value = 0; i.dispatchEvent(new Event('input', {bubbles:true})); i.dispatchEvent(new Event('change', {bubbles:true})); })()`);
  await sleep(20000); await top(); await icons();
  console.log('flip:', await ev(`document.querySelector('#catFlip p:nth-of-type(2), #flStatus')?.innerText || ''`));
  await Promise.race([shot('shots/flipeo'), sleep(30000)]); await sleep(2000);
};
