// newsletter.js
document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector('.subscribe-form');
  const emailInput = form?.querySelector('input[type="email"]');
  const button = form?.querySelector('.subscribe-button');

  if (!form || !emailInput || !button) return;

  button.addEventListener('click', (e) => {
    e.preventDefault();
    const email = emailInput.value.trim();

    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
      $.notifyBar({
        html: "Por favor, ingresa un correo válido.",
        cls: "error",
        delay: 3000
      });
      return;
    }

    // Simulación de envío
    $.notifyBar({
      html: "¡Gracias por suscribirte!",
      cls: "success",
      delay: 2000
    });

    emailInput.value = '';
  });
});