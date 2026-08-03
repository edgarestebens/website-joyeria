const menuButton = document.querySelector('.menu-button');
const navigation = document.querySelector('.nav');
const navigationLinks = document.querySelectorAll('.nav a');
const newsletterForm = document.querySelector('.newsletter-form');
const formMessage = document.querySelector('.form-message');
const faqButtons = document.querySelectorAll('.faq-item button');

menuButton.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
});

navigationLinks.forEach((link) => {
  link.addEventListener('click', () => {
    navigation.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Abrir menú');
  });
});

newsletterForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const email = newsletterForm.email.value.trim();

  if (!email || !newsletterForm.email.validity.valid) {
    formMessage.textContent = 'Por favor, escribe un correo electrónico válido.';
    newsletterForm.email.focus();
    return;
  }

  formMessage.textContent = '¡Gracias! Pronto recibirás nuestras novedades.';
  newsletterForm.reset();
});

document.querySelector('#year').textContent = new Date().getFullYear();

faqButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const item = button.closest('.faq-item');
    const isOpen = item.classList.toggle('open');
    button.setAttribute('aria-expanded', String(isOpen));
  });
});
