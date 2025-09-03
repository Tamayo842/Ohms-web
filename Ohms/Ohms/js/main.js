// main.js
document.addEventListener("DOMContentLoaded", () => {
  console.log("Sitio cargado y listo");

  // 1. Menú móvil
  const menuButton = document.querySelector('.menu-button');
  const mainNav = document.querySelector('.main-nav');

  if (menuButton && mainNav) {
    menuButton.addEventListener('click', () => {
      mainNav.classList.toggle('show');
    });
  }

  // 2. Clase .js-enabled para estilos condicionales
  document.body.classList.add('js-enabled');

  // 3. Inicializar lightbox para videos
  if (typeof lity !== 'undefined') {
    document.querySelectorAll('a[href*="youtube"], a[href*="vimeo"]').forEach(link => {
      link.setAttribute('data-lity', '');
    });
  }

  // 4. Detectar si el navegador es antiguo
  const isOldIE = () => {
    return navigator.appName === 'Microsoft Internet Explorer' &&
           navigator.appVersion.match(/MSIE ([^\.]+)/) &&
           parseInt(navigator.appVersion.match(/MSIE ([^\.]+)/)[1], 10) <= 8;
  };

  if (isOldIE()) {
    document.body.classList.add('no-moving-parts');
  }
});