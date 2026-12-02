// Uso: SCRATCH=<dir> node cdp2.mjs <puerto> ./script.mjs <ancho> <alto>
import { spawn } from 'node:child_process';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
const [port, script, w = '1400', h = '900'] = process.argv.slice(2);
const SCRATCH = process.env.SCRATCH || '.';
const prof = mkdtempSync(join(SCRATCH, 'prof-'));
const chrome = spawn('chromium', ['--headless=new', `--remote-debugging-port=${port}`, '--password-store=basic', `--user-data-dir=${prof}`,
  '--no-first-run', '--no-default-browser-check', '--disable-gpu', `--window-size=${w},${h}`, 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
let target;
for (let i = 0; i < 50; i++) {
  try { const l = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); target = l.find(t => t.type === 'page'); if (target) break; } catch {}
  await sleep(200);
}
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise(r => ws.addEventListener('open', r));
let id = 0; const pending = new Map(); const errors = [];
ws.addEventListener('message', e => {
  const m = JSON.parse(e.data);
  if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
  if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
});
const send = (method, params = {}) => new Promise(r => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
await send('Runtime.enable'); await send('Page.enable');
await send('Emulation.setDeviceMetricsOverride', { width: +w, height: +h, deviceScaleFactor: 1, mobile: false });
const ev = async expr => {
  const r = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true });
  if (r.result?.exceptionDetails) throw new Error(r.result.exceptionDetails.exception?.description || r.result.exceptionDetails.text);
  return r.result?.result?.value;
};
const go = async url => { await send('Page.navigate', { url }); await sleep(2500); };
const shot = async name => { const r = await send('Page.captureScreenshot', { format: 'png' }); writeFileSync(join(SCRATCH, `${name}.png`), Buffer.from(r.result.data, 'base64')); };
try { const mod = await import(pathToFileURL(resolve(script)).href); await mod.default(ev, shot, sleep, go, send); }
catch (e) { console.log('FALLO DEL SCRIPT:', e.message); }
console.log(errors.length ? 'errores JS: ' + JSON.stringify(errors, null, 1) : 'errores JS: ninguno');
ws.close(); chrome.kill(); await sleep(300);
try { rmSync(prof, { recursive: true, force: true }); } catch {}
process.exit(0);
