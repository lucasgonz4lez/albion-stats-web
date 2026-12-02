// Combinar con las dos rutinas de refinado, sin el filtro «varias rutinas»
export default async (ev, shot, sleep, go) => {
  const nav = async cat => { await ev(`document.querySelector('.side-item[data-cat="${cat}"]').click()`); await sleep(1500); };
  const waitFor = async (expr, ms = 60000) => { const t = Date.now(); while (Date.now() - t < ms) { if (await ev(expr)) return true; await sleep(1000); } return false; };
  await go('http://localhost:8765/index.html'); await sleep(5000);
  await nav('suggest');
  await ev(`(() => { for (const i of document.querySelectorAll('#plSgProds input')) { if ((i.value === 'refine') !== i.checked) { i.checked = i.value === 'refine'; i.dispatchEvent(new Event('change', {bubbles:true})); } } })()`);
  await sleep(500); await ev(`document.querySelector('[data-plsgrun]').click()`);
  await waitFor(`document.querySelectorAll('[data-pladdsg]').length > 2`, 150000); await sleep(1500);
  const list = JSON.parse(await ev(`JSON.stringify([...document.querySelectorAll('[data-pladdsg]')].map(b => [b.dataset.pladdsg, b.closest('tr').querySelector('td:nth-child(2)')?.innerText.split('\\n')[0]]))`));
  for (const re of [/Tablones/, /Lingotes/]) { const x = list.find(([, n]) => re.test(n || '')); if (x) { await ev(`document.querySelector('[data-pladdsg="${x[0]}"]').click()`); await sleep(1200); } }
  await nav('routines'); await ev(`document.querySelector('[data-plrun]').click()`); await sleep(30000);
  await nav('combine');
  await ev(`(() => { const c = document.getElementById('plCb_multi'); if (c.checked) { c.checked = false; c.dispatchEvent(new Event('change', {bubbles:true})); } })()`); await sleep(500);
  await ev(`document.querySelector('[data-plcbrun]').click()`);
  await waitFor(`document.querySelectorAll('[data-plcbadd]').length > 0 || /No entra|Nada/.test(document.getElementById('plCbStatus')?.innerText || '')`, 120000); await sleep(3000);
  await ev(`window.scrollTo(0,0)`);
  await shot('shots/plan-combinar');
  console.log('combinar:', await ev(`document.getElementById('plCbStatus')?.innerText.slice(0,200)`), await ev(`document.querySelectorAll('#plCbTable tr').length`));
};
