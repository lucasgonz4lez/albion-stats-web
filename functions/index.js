// Albion Stats · web pública: la portada (/) en el idioma del visitante. Ver vault/08-idiomas.md.
// Solo corre para «/» (Cloudflare Pages Functions); /en/ y /pt/ son páginas fijas y nunca redirigen.
// Orden: 1) ?lang=es|en|pt (lo eligió en el selector: se guarda un año en la cookie «idioma»),
//        2) esa cookie, 3) el idioma del navegador (Accept-Language); si no es ninguno de los nuestros, inglés.
// Sin Accept-Language (Googlebot no la manda) o si es un robot (vistas previas de Discord, WhatsApp…): español.
const PAGINAS = { es: '/', en: '/en/', pt: '/pt/' };
const PARECIDOS = { ca: 'es', gl: 'es', eu: 'es' }; // catalán, gallego y euskera → español
const ROBOT = /bot|crawl|spider|slurp|facebookexternalhit|whatsapp|telegram|discord|slack|preview/i;
const UN_AÑO = 60 * 60 * 24 * 365;

function delNavegador(cabecera) {
  if (!cabecera) return null;
  const pedidos = cabecera.split(',').map((parte, i) => {
    const [etiqueta, ...params] = parte.trim().split(';');
    const q = params.map(p => p.trim()).find(p => p.startsWith('q='));
    return { base: etiqueta.trim().toLowerCase().split('-')[0], q: q ? Number(q.slice(2)) : 1, i };
  }).filter(p => p.base && p.base !== '*' && p.q > 0)
    .sort((a, b) => b.q - a.q || a.i - b.i);
  if (!pedidos.length) return null;
  for (const { base } of pedidos) {
    const idioma = PARECIDOS[base] || base;
    if (Object.hasOwn(PAGINAS, idioma)) return idioma;
  }
  return 'en';
}

function deLaCookie(request) {
  const m = (request.headers.get('Cookie') || '').match(/(?:^|;\s*)idioma=(es|en|pt)(?:;|$)/);
  return m ? m[1] : null;
}

function ir(destino, extra = {}) {
  return new Response(null, {
    status: 302,
    headers: { Location: destino, 'Cache-Control': 'private, no-store', Vary: 'Accept-Language, Cookie', ...extra },
  });
}

export async function onRequest({ request, next }) {
  if (request.method !== 'GET' && request.method !== 'HEAD') return next();
  const elegido = new URL(request.url).searchParams.get('lang');
  if (elegido && Object.hasOwn(PAGINAS, elegido)) {
    return ir(PAGINAS[elegido], { 'Set-Cookie': `idioma=${elegido}; Path=/; Max-Age=${UN_AÑO}; SameSite=Lax; Secure` });
  }
  const robot = ROBOT.test(request.headers.get('User-Agent') || '');
  const idioma = deLaCookie(request) || (robot ? null : delNavegador(request.headers.get('Accept-Language')));
  if (idioma && idioma !== 'es') return ir(PAGINAS[idioma]);
  const res = await next();
  const out = new Response(res.body, res);
  out.headers.set('Vary', 'Accept-Language, Cookie');
  return out;
}
