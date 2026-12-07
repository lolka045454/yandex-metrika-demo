// Мобильное меню
const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');

menuToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

mainNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

// Фильтрация карточек направлений
const filterButtons = document.querySelectorAll('.filter');
const destinationCards = document.querySelectorAll('.destination-card');
const emptyMessage = document.querySelector('.filter-empty');

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    const category = button.dataset.filter;
    filterButtons.forEach(item => item.classList.remove('active'));
    button.classList.add('active');

    let visibleCount = 0;
    destinationCards.forEach(card => {
      const visible = category === 'all' || card.dataset.category === category;
      card.hidden = !visible;
      if (visible) visibleCount++;
    });
    emptyMessage.hidden = visibleCount > 0;
  });
});

// Демонстрационная форма подписки (без отправки данных на сервер)
const subscribeForm = document.querySelector('#subscribe-form');
const formMessage = document.querySelector('.form-message');

subscribeForm.addEventListener('submit', event => {
  event.preventDefault();
  const email = document.querySelector('#email');
  if (!email.checkValidity()) {
    email.reportValidity();
    return;
  }
  formMessage.textContent = 'Спасибо! Форма работает в демонстрационном режиме.';
  subscribeForm.reset();
});
