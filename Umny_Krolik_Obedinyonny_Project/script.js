const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, {threshold: 0.12});
document.querySelectorAll('.section,.tile,.steps article').forEach(el => {
  el.classList.add('reveal');
  observer.observe(el);
});
document.addEventListener('click', event => {
  for (let i=0; i<4; i++) {
    const s=document.createElement('span');
    s.className='spark'; s.textContent='✦';
    s.style.left=(event.clientX+(Math.random()*34-17))+'px';
    s.style.top=(event.clientY+(Math.random()*34-17))+'px';
    document.body.appendChild(s);
    setTimeout(()=>s.remove(),800);
  }
});

const booking=document.querySelector('#booking');
if(booking){
 booking.addEventListener('submit',e=>{
  e.preventDefault();
  const data=new FormData(booking);
  const msg=[`Здравствуйте! Меня зовут ${data.get('name')}.`,`Телефон: ${data.get('phone')}.`,`Направление: ${data.get('direction')}.`,`Комментарий: ${data.get('comment')||'нет'}.`].join(' ');
  alert('Заявка подготовлена. Перед публикацией настройте номер WhatsApp в script.js.');
  // Замените 70000000000 на действующий номер WhatsApp в международном формате без плюса.
  // location.href='https://wa.me/70000000000?text='+encodeURIComponent(msg);
 });
}

// Создаём кролика-помощника
const rabbitHelper = document.createElement('a');

rabbitHelper.className = 'rabbit-helper';
rabbitHelper.href = 'contacts.html';
rabbitHelper.target = '_blank';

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
