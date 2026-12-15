
// Анимация появления блоков
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.section,.tile,.steps article').forEach(el => {
  el.classList.add('reveal');
  observer.observe(el);
});

// Эффект искр при нажатии
document.addEventListener('click', event => {
  for (let i = 0; i < 4; i++) {
    const s = document.createElement('span');
    s.className = 'spark';
    s.textContent = '✦';
    s.style.left = (event.clientX + (Math.random() * 34 - 17)) + 'px';
    s.style.top = (event.clientY + (Math.random() * 34 - 17)) + 'px';
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 800);
  }
});

// Отправка заявки в WhatsApp
const booking = document.querySelector('#booking');

if (booking) {
  booking.addEventListener('submit', e => {
    e.preventDefault();

    const data = new FormData(booking);

    const msg = [
      'Здравствуйте! Хочу записаться в студию «Умный кролик».',
      `Имя: ${data.get('name') || 'не указано'}`,
      `Телефон: ${data.get('phone') || 'не указан'}`,
      `Направление: ${data.get('direction') || 'не указано'}`,
      `Комментарий: ${data.get('comment') || 'нет'}`
    ].join('\n');

    const whatsappNumber = '79956721345';
    const whatsappURL =
      'https://wa.me/' + whatsappNumber + '?text=' + encodeURIComponent(msg);

    window.open(whatsappURL, '_blank');
  });
}

// Контакты студии
const contacts = {
  whatsapp: 'https://wa.me/79956721345',
  telegram: 'https://t.me/snowwyess',
  max: 'https://max.ru/'
};

// Кролик-помощник
const rabbitHelper = document.createElement('a');

rabbitHelper.className = 'rabbit-helper';
rabbitHelper.href = 'contacts.html';

rabbitHelper.innerHTML = `
  <span class="rabbit-bubble">
    Тук-тук! Запишись на занятие 💗
  </span>
  <span class="rabbit-character">
    🐰
    <span class="rabbit-pencil">✏️</span>
  </span>
`;

document.body.appendChild(rabbitHelper);
