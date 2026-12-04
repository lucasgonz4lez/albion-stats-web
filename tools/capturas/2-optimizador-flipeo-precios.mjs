// Capturas para la web pública (2/2): optimizador → calculadora, Fabricación, Flipeo, Precios, Oportunidades y Plan
export default async (ev, shot, sleep, go) => {
  const nav = async cat => { await ev(`document.querySelector('.side-item[data-cat="${cat}"]').click()`); await sleep(1500); };
  const view = async v => { await ev(`[...document.querySelectorAll('[data-view="${v}"]')].find(b => b.offsetParent)?.click()`); await sleep(1200); };
  const waitFor = async (expr, ms = 60000) => { const t = Date.now(); while (Date.now() - t < ms) { if (await ev(expr)) return true; await sleep(1000); } return false; };
  const top = () => ev(`window.scrollTo(0,0); document.querySelectorAll('main, .content, #content').forEach(e => e.scrollTop = 0)`);
  await go('http://localhost:8765/index.html');
  // Sin datos del juego del usuario: se corta la conexión con su medidor y se vacían órdenes y cofres (2026-12-03)
  await sleep(3000); await ev(`dpsSource && dpsSource.close(); localStorage.removeItem(ORD_KEY); ord = ORD_EMPTY(); ordPages = null; ordSave()`);
  await sleep(6000);

  // Refinado: optimizador → clic en el primero → calculadora con ese caso
  await nav('materials'); await view('opt'); await ev(`document.getElementById('optRun').click()`);
  await waitFor(`document.querySelectorAll('#optTable tbody tr').length > 3`, 45000); await sleep(2000);
  await ev(`document.querySelector('#optTable tbody tr').click()`); await sleep(5000); await top();
  await shot('shots/refinado-calc'); 
  console.log('calc:', await ev(`document.querySelector('.calc-tabs, #tabs')?.innerText?.slice(0,80) || ''`));

  // Oportunidades (panel) desde Refinado
  await ev(`document.getElementById('oppBtn').click()`); await sleep(3000);
  console.log('scrollX', await ev(`JSON.stringify([scrollX, document.documentElement.scrollWidth, innerWidth])`));
  await shot('shots/oportunidades');
  await ev(`document.getElementById('oppBtn').click()`); await sleep(800);

  // Fabricación › Optimizador con Buscar
  await nav('items'); await view('opt'); await ev(`document.getElementById('ioRun').click()`);
  await waitFor(`document.querySelectorAll('#ioTable tbody tr').length > 3 && document.querySelectorAll('#featGrid > *').length > 0`, 90000); await sleep(3000); await top();
  await shot('shots/fabricacion-opt');

  // Flipeo con mínimo 50.000
  await nav('flip');
  await ev(`(() => { const i = document.getElementById('flMin'); i.value = 50000; i.dispatchEvent(new Event('input', {bubbles:true})); i.dispatchEvent(new Event('change', {bubbles:true})); })()`);
  await sleep(15000); await top();
  await shot('shots/flipeo');

  // Precios: objeto con mucho movimiento
  await nav('prices');
  await ev(`(() => { const i = document.getElementById('mkSearch'); i.value = 'tablas de pino'; i.dispatchEvent(new Event('input', {bubbles:true})); })()`); await sleep(1500);
  console.log('mk:', await ev(`[...document.querySelectorAll('#mkResults [data-id]')].slice(0,4).map(b => b.dataset.id + ' ' + b.textContent.trim()).join(' | ')`));
  await ev(`document.querySelector('#mkResults [data-id]')?.click()`); await sleep(9000); await top();
  await shot('shots/precios');

  // Plan › Sugerencias: buscar y añadir las dos primeras como rutinas
  await nav('suggest'); await ev(`document.querySelector('[data-plsgrun]').click()`);
  await waitFor(`document.querySelectorAll('[data-pladdsg]').length > 1`, 120000); await sleep(2000); await top();
  await shot('shots/plan-sugerencias');
  await ev(`document.querySelector('[data-pladdsg="0"]').click()`); await sleep(1000);
  await ev(`document.querySelector('[data-pladdsg]')?.click()`); await sleep(1000);

  // Plan › Rutinas: Buscar (precios e historial)
  await nav('routines'); await ev(`document.querySelector('[data-plrun]').click()`);
  await sleep(25000); await top();
  await shot('shots/plan-rutinas');
  // + Paso 2 de la primera rutina (si lo hay)
  const hasNext = await ev(`!!document.querySelector('[data-plex^="next:"]')`);
  if (hasNext) {
    await ev(`document.querySelector('[data-plex^="next:"]').click()`);
    await sleep(25000);
    await shot('shots/plan-paso2');
  }
  console.log('plan:', await ev(`JSON.stringify({routines: document.querySelectorAll('[data-plrt]').length, next: ${hasNext}, ex: document.querySelectorAll('[data-plexadd]').length})`));
  // Resumen
  await ev(`document.querySelector('[data-plexclose]')?.click()`); await sleep(800);
  await ev(`document.querySelector('[data-plstep="sum"]')?.click()`); await sleep(2500);
  await shot('shots/plan-resumen');

  // Plan › Combinar
  await nav('combine'); await ev(`document.querySelector('[data-plcbrun]').click()`);
  await sleep(30000); await top();
  await shot('shots/plan-combinar');

  // Inicio: actualizar ahora
  await nav('home'); await ev(`document.getElementById('hmRun')?.click()`); await sleep(20000); await top();
  await shot('shots/inicio');
};
