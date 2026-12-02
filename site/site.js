// Albion Stats · web pública: amplía las capturas en una ventana (sin JS, el enlace abre la imagen).
const zoom = document.getElementById('zoom');
const zoomImg = zoom.querySelector('img');
document.addEventListener('click', e => {
  const a = e.target.closest('a[data-zoom]');
  if (!a || !zoom.showModal) return;
  e.preventDefault();
  zoomImg.src = a.getAttribute('href');
  zoomImg.alt = a.querySelector('img')?.alt || '';
  zoom.showModal();
});
// Se cierra con la ×, con Escape (lo hace el navegador) o pulsando fuera de la imagen
zoom.addEventListener('click', e => { if (e.target !== zoomImg) zoom.close(); });
zoom.addEventListener('close', () => { zoomImg.removeAttribute('src'); });
