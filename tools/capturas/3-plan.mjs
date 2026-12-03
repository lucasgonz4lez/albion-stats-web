// Capturas del Plan con rutinas de refinado: sugerencias, rutina por pasos, paso 2, combinar e inicio
export default async (ev, shot, sleep, go) => {
  const nav = async cat => { await ev(`document.querySelector('.side-item[data-cat="${cat}"]').click()`); await sleep(1500); };
  const waitFor = async (expr, ms = 60000) => { const t = Date.now(); while (Date.now() - t < ms) { if (await ev(expr)) return true; await sleep(1000); } return false; };
  const top = () => ev(`window.scrollTo(0,0)`);
  await go('http://localhost:8765/index.html');
  // Sin datos del juego del usuario: se corta la conexión con su medidor y se vacían órdenes y cofres (2026-12-03)
  await sleep(3000); await ev(`dpsSource && dpsSource.close(); ord = ORD_EMPTY(); ordPages = null; ordSave()`);
  await sleep(5000);

  // Sugerencias: solo refinado
  await nav('suggest');
  await ev(`(() => { for (const i of document.querySelectorAll('#plSgProds input')) { if ((i.value === 'refine') !== i.checked) { i.checked = i.value === 'refine'; i.dispatchEvent(new Event('change', {bubbles:true})); } } })()`);
  await sleep(500);
  await ev(`document.querySelector('[data-plsgrun]').click()`);
  await waitFor(`document.querySelectorAll('[data-pladdsg]').length > 2`, 150000); await sleep(2000); await top();
  await shot('shots/plan-sugerencias');
  const rows = await ev(`JSON.stringify([...document.querySelectorAll('[data-pladdsg]')].map(b => [b.dataset.pladdsg, b.closest('tr').querySelector('td:nth-child(2)')?.innerText.split('\\n')[0]]))`);
  console.log('sugerencias:', rows);
  const list = JSON.parse(rows);
  const pick = re => list.find(([, n]) => re.test(n || ''));
  const a = pick(/Tablones/), b = pick(/Lingotes/);
  for (const x of [a, b].filter(Boolean)) { await ev(`document.querySelector('[data-pladdsg="${x[0]}"]').click()`); await sleep(1200); }
  console.log('añadidas:', JSON.stringify([a, b]));

  // Rutinas: Buscar
  await nav('routines'); await ev(`document.querySelector('[data-plrun]').click()`);
  await sleep(30000); await top();
  await shot('shots/plan-rutinas');
  // + Paso 2 de la primera rutina: sugerencias automáticas con lo que sale
  if (await ev(`!!document.querySelector('[data-plex^="next:"]')`)) {
    await ev(`document.querySelector('[data-plex^="next:"]').click()`);
    await waitFor(`document.querySelectorAll('[data-plexadd]').length > 0`, 120000); await sleep(2000);
    await ev(`document.querySelector('[data-plexadd]').closest('section, .pl-ex, .card, div').scrollIntoView({block: 'start'})`); await sleep(500);
    await ev(`window.scrollBy(0, -140)`); await sleep(500);
    await shot('shots/plan-paso2');
    // Añade la primera opción como paso 2 y enseña la tarjeta de ese paso
    await ev(`document.querySelector('[data-plexadd]').click()`); await sleep(20000);
    await ev(`document.querySelector('[data-plstep="2"]')?.click()`); await sleep(2500);
    await ev(`document.querySelector('[data-plstep="2"]')?.scrollIntoView({block: 'center'})`); await ev(`window.scrollBy(0, 180)`); await sleep(800);
    await shot('shots/plan-paso2-tarjeta');
  }
  console.log('plan:', await ev(`JSON.stringify({ex: document.querySelectorAll('[data-plexadd]').length, steps: [...document.querySelectorAll('[data-plstep]')].map(b => b.innerText.replace(/\\n/g,' ')).slice(0,6)})`));

  // Combinar
  await nav('combine'); await ev(`document.querySelector('[data-plcbrun]').click()`);
  await sleep(40000); await top();
  await shot('shots/plan-combinar');
  console.log('combinar:', await ev(`document.getElementById('plCbStatus')?.innerText.slice(0,200)`));

  // Inicio
  await nav('home'); await ev(`document.getElementById('hmRun')?.click()`); await sleep(25000); await top();
  await shot('shots/inicio');
};
