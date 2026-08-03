const menuButton = document.querySelector('.menu-button');
const navigation = document.querySelector('.nav');
const navigationLinks = document.querySelectorAll('.nav a');
const newsletterForm = document.querySelector('.newsletter-form');
const formMessage = document.querySelector('.form-message');
const faqButtons = document.querySelectorAll('.faq-item button');
const filterButtons = document.querySelectorAll('.filter-button');
const productCards = document.querySelectorAll('.product-card');
const showMoreButton = document.querySelector('#show-more');
const catalogMessage = document.querySelector('.catalog-message');
const detailButtons = document.querySelectorAll('.product-detail');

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

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const selectedCategory = button.dataset.filter;
    filterButtons.forEach((item) => {
      const isSelected = item === button;
      item.classList.toggle('active', isSelected);
      item.setAttribute('aria-pressed', String(isSelected));
    });
    productCards.forEach((card) => {
      const matches = selectedCategory === 'all' || card.dataset.category === selectedCategory;
      card.hidden = !matches;
      if (matches && selectedCategory !== 'all') card.classList.add('revealed');
      if (selectedCategory === 'all' && card.classList.contains('product-extra')) {
        card.classList.toggle('revealed', showMoreButton.getAttribute('aria-expanded') === 'true');
      }
    });
    showMoreButton.hidden = selectedCategory !== 'all';
    catalogMessage.textContent = selectedCategory === 'all' ? '' : `Mostrando ${selectedCategory}: ${document.querySelectorAll(`.product-card[data-category="${selectedCategory}"]`).length} piezas.`;
  });
});

showMoreButton.addEventListener('click', () => {
  const isExpanded = showMoreButton.getAttribute('aria-expanded') === 'true';
  document.querySelectorAll('.product-extra').forEach((card) => card.classList.toggle('revealed', !isExpanded));
  showMoreButton.setAttribute('aria-expanded', String(!isExpanded));
  showMoreButton.textContent = isExpanded ? 'Ver más piezas' : 'Ver menos';
});

detailButtons.forEach((button) => {
  button.addEventListener('click', () => {
    catalogMessage.textContent = `${button.dataset.product}: selecciona “Consultar” para recibir disponibilidad y asesoría personalizada.`;
  });
});
