// Almacenamiento y Órdenes con DATOS DE EJEMPLO (2026-12-03, el usuario eligió «Ejemplo, marcado como tal»): cofres,
// inventario, una isla y órdenes simuladas como si llegaran del medidor, con objetos reales del juego y su precio de
// hoy en la API (Martlock). Corta la conexión con el medidor del usuario: no sale nada suyo. La web dice que es un
// ejemplo en el pie de cada captura.
export default async (ev, shot, sleep, go) => {
  // Los iconos vienen de render.albiononline.com con carga diferida: se fuerzan y se espera a que lleguen
  const icons = async () => { await ev(`document.querySelectorAll('img').forEach(i => { i.loading = 'eager'; })`); for (let k = 0; k < 15; k++) { if (await ev(`[...document.querySelectorAll('img')].filter(i => i.offsetParent && !i.complete).length === 0`)) break; await sleep(1000); } await sleep(800); };
  const nav = async cat => { await ev(`document.querySelector('.side-item[data-cat="${cat}"]').click()`); await sleep(1500); };
  await go('http://localhost:8765/index.html'); await sleep(3000);
  await ev(`dpsSource && dpsSource.close(); localStorage.removeItem(ORD_KEY); ord = ORD_EMPTY(); ordPages = null; ordSave()`);
  await ev(`tbIndex()`); await sleep(4000);
  const r = await ev(`(async () => {
    const ids = ['T4_PLANKS_LEVEL1@1', 'T5_METALBAR', 'T6_LEATHER', 'T4_WOOD_LEVEL1@1', 'T6_2H_BOW', 'T5_BAG', 'T6_ARMOR_PLATE_SET1', 'T5_HEAD_LEATHER_SET2',
      'T4_PLANKS', 'T5_CLOTH', 'T5_HIDE', 'T4_HIDE', 'T5_ORE'];
    const idx = {}; ITEM_INDEX.forEach((row, i) => { const id = row.split('|')[0]; if (ids.includes(id) && idx[id] == null) idx[id] = i; });
    const res = await fetch('https://europe.albion-online-data.com/api/v2/stats/prices/' + ids.join(',') + '?locations=Martlock,Fort%20Sterling&qualities=1');
    const rows = await res.json();
    const px = {}, buy = {};
    for (const x of rows) { if (x.sell_price_min > 0 && !(px[x.item_id] <= x.sell_price_min)) px[x.item_id] = x.sell_price_min; if (x.buy_price_max > (buy[x.item_id] || 0)) buy[x.item_id] = x.buy_price_max; }
    const it = (id, n, q = 1) => [idx[id], n, q, px[id] || null];
    const send = m => dpsSource.onmessage({ data: JSON.stringify(m) });
    const now = Date.now(), H = 3600e3, ISLA = '@ISLAND@00000000-0000-4000-8000-000000000001';
    send({ t: 'zoneinfo', ts: now - 5 * H, zone: ISLA, kind: 'ISLAND-PLAYER-FOREST-0001a', owner: 'Ejemplo', from: '4000' });
    send({ t: 'tab', ts: now - 3 * H, guid: 'e1', zone: '3007', name: 'Materiales', guild: false, slots: 48, items: [it('T4_PLANKS_LEVEL1@1', 2400), it('T5_METALBAR', 600), it('T6_LEATHER', 180), it('T4_WOOD_LEVEL1@1', 5000)] });
    send({ t: 'tab', ts: now - 2 * H, guid: 'e2', zone: '3007', name: 'Equipo', guild: false, slots: 48, items: [it('T6_2H_BOW', 1, 2), it('T5_BAG', 2), it('T6_ARMOR_PLATE_SET1', 1), it('T5_HEAD_LEATHER_SET2', 1, 3)] });
    send({ t: 'tab', ts: now - 4 * H, guid: 'e3', zone: '4301', name: '@BUILDINGS_T1_BANK', guild: false, slots: 48, items: [it('T4_PLANKS', 1000), it('T5_CLOTH', 300)] });
    send({ t: 'tab', ts: now - 5 * H, guid: 'e4', zone: ISLA, name: '@BUILDINGS_T1_BANK', guild: false, slots: 48, items: [it('T5_HIDE', 800)] });
    send({ t: 'inv', ts: now - 20 * 60e3, guid: 'inv', zone: '3008', slots: 48, items: [it('T4_HIDE', 120)] });
    // Órdenes en Martlock: una lista hace 6 h y otra ahora (se han llenado 3.000 maderas y se vendió el arco); una cancelada
    const exp = new Date(now + 20 * 24 * H).toISOString().slice(0, 19);
    const o = (id, item, type, amount, price, q = 1) => ({ id, item: item.replace(/@\\d$/, ''), e: Number((/@(\\d)$/.exec(item) || [0, 0])[1]), q, price, amount, type, expires: exp, finished: false, loc: null });
    const b = id => buy[id] || Math.round((px[id] || 100) * 0.8), s = id => px[id] || 100;
    const reqA = n => o(9001, 'T4_WOOD_LEVEL1@1', 'request', n, b('T4_WOOD_LEVEL1@1')), reqB = o(9002, 'T5_ORE', 'request', 1500, b('T5_ORE'));
    const offA = o(9101, 'T6_2H_BOW', 'offer', 1, s('T6_2H_BOW'), 2), offB = o(9102, 'T5_BAG', 'offer', 2, s('T5_BAG')), offC = o(9103, 'T6_ARMOR_PLATE_SET1', 'offer', 1, s('T6_ARMOR_PLATE_SET1'));
    send({ t: 'myorders', ts: now - 6 * H, op: 94, zone: '3008', orders: [reqA(5000), reqB] });
    send({ t: 'myorders', ts: now - 6 * H + 5, op: 94, zone: '3008', orders: [offA, offB, offC] });
    ordFlush();
    send({ t: 'myorders', ts: now - 30 * 60e3, op: 94, zone: '3008', orders: [reqA(2000), reqB], abort: false });
    send({ t: 'myorders', ts: now - 30 * 60e3 + 5, op: 94, zone: '3008', orders: [offB, offC] });
    ordFlush();
    send({ t: 'myorders', ts: now - 10 * 60e3, op: 94, zone: '3008', orders: [reqA(2000)], abort: true });
    send({ t: 'myorders', ts: now - 10 * 60e3 + 5, op: 94, zone: '3008', orders: [offB, offC], abort: true });
    ordFlush();
    send({ t: 'claim', ts: now - 25 * 60e3, op: 493, zone: '3008', items: [[idx['T4_WOOD_LEVEL1@1'], 3000, 1]] });
    return JSON.stringify({ idx, px, buy });
  })()`);
  console.log('datos:', r);
  await nav('store'); await sleep(2000);
  await ev(`document.querySelector('[data-plstcity="Martlock"]')?.click()`); await sleep(800);
  await ev(`window.scrollTo(0, 0)`); await sleep(500);
  console.log('almacen:', await ev(`$('plVaults').innerText.replace(/\\n+/g, ' | ').slice(0, 700)`));
  await icons(); await Promise.race([shot('shots/almacenamiento'), sleep(20000)]);
  // Órdenes: desde «Tus órdenes en el juego» para que salgan compra, venta y lo reclamado
  await nav('orders'); await sleep(2500);
  await ev(`(() => { const e = $('ordStatus'); window.scrollTo(0, e.getBoundingClientRect().top + scrollY - 120); })()`); await sleep(4000);
  await icons(); await Promise.race([shot('shots/ordenes'), sleep(30000)]);
};
