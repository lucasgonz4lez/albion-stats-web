export default async (ev, shot, sleep, go, send) => {
  await go('http://127.0.0.1:9450/'); await sleep(1000); await ev("window.__css = '.top{backdrop-filter:none!important}'");
  await ev(`document.documentElement.style.scrollBehavior = 'auto'; document.head.insertAdjacentHTML('beforeend', '<style>' + (window.__css || '') + '</style>'); document.querySelectorAll('img[loading=lazy]').forEach(i => i.loading = 'eager')`); await sleep(2500);
  const h = await ev('document.documentElement.scrollHeight');
  for (let y = 900, i = 1; y < h; y += 1800, i++) {
    await ev(`window.scrollTo(0, ${y})`); await sleep(500);
    const r = await Promise.race([shot(`web/v-${i}`).then(() => 1), new Promise(res => setTimeout(() => res(0), 15000))]);
    console.log('vista', i, y, r ? 'ok' : 'sin respuesta');
  }
};
