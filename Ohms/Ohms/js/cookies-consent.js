// cookies-consent.js
document.addEventListener("DOMContentLoaded", () => {
  const banner = document.querySelector('.cookie-consent-banner');
  const acceptBtn = document.querySelector('.accept-all');
  const customizeBtn = document.querySelector('.customize');
  const modal = document.getElementById('cookie-preferences');
  const backdrop = document.getElementById('cookie-backdrop');
  const saveBtn = document.querySelector('.save-preferences');
  const cancelBtn = document.querySelector('.cancel-preferences');

  // Mostrar banner si no hay consentimiento
  if (!localStorage.getItem('cookieConsent')) {
    banner.style.display = 'flex';
  }

  // Aceptar todas las cookies
  acceptBtn?.addEventListener('click', () => {
    localStorage.setItem('cookieConsent', JSON.stringify({
      analytics: true,
      ads: true,
      timestamp: new Date().toISOString()
    }));
    banner.style.display = 'none';
    $.notifyBar({
      html: "¡Todas las cookies han sido aceptadas!",
      delay: 2000
    });
  });

  // Abrir modal de personalización
  customizeBtn?.addEventListener('click', () => {
    modal.classList.remove('hidden');
    backdrop.classList.remove('hidden');
  });

  cancelBtn?.addEventListener('click', () => {
    modal.classList.add('hidden');
    backdrop.classList.add('hidden');
  });

  backdrop?.addEventListener('click', () => {
    modal.classList.add('hidden');
    backdrop.classList.add('hidden');
  });

  // Guardar preferencias personalizadas
  saveBtn?.addEventListener('click', () => {
    const analytics = document.getElementById('analytics-toggle')?.checked;
    const ads = document.getElementById('ads-toggle')?.checked;

    localStorage.setItem('cookieConsent', JSON.stringify({
      analytics,
      ads,
      timestamp: new Date().toISOString()
    }));

    banner.style.display = 'none';
    modal.classList.add('hidden');
    backdrop.classList.add('hidden');

    $.notifyBar({
      html: "Preferencias guardadas correctamente.",
      delay: 2000
    });
  });
});