/* Simple JS for a student project: navigation active state, form validation, gallery filter */

(function(){
  // Active nav link
  const path = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  document.querySelectorAll('.nav a').forEach(a=>{
    const href = (a.getAttribute('href') || '').toLowerCase();
    if(href === path) a.classList.add('active');
  });

  // Contact form validation (no backend)
  const form = document.querySelector('#contactForm');
  if(form){
    const alertBox = document.querySelector('#formAlert');
    const okBox = document.querySelector('#formSuccess');

    form.addEventListener('submit', (e)=>{
      e.preventDefault();
      alertBox.style.display = 'none';
      okBox.style.display = 'none';

      const name = form.querySelector('[name="name"]').value.trim();
      const email = form.querySelector('[name="email"]').value.trim();
      const msg = form.querySelector('[name="message"]').value.trim();

      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      if(name.length < 2 || !emailOk || msg.length < 10){
        alertBox.textContent = 'تأكد من إدخال اسم صحيح + بريد إلكتروني صحيح + رسالة لا تقل عن 10 أحرف.';
        alertBox.style.display = 'block';
        return;
      }

      okBox.textContent = 'تم إرسال رسالتك (تجريبيًا). شكرًا لتواصلك معنا!';
      okBox.style.display = 'block';
      form.reset();
    });
  }

  // Gallery filter
  const chips = document.querySelectorAll('[data-filter]');
  const items = document.querySelectorAll('[data-cat]');
  if(chips.length && items.length){
    chips.forEach(ch=>{
      ch.addEventListener('click', ()=>{
        chips.forEach(c=>c.classList.remove('active'));
        ch.classList.add('active');

        const f = ch.getAttribute('data-filter');
        items.forEach(it=>{
          const cat = it.getAttribute('data-cat');
          it.style.display = (f === 'all' || f === cat) ? '' : 'none';
        });
      });
    });
  }
})();
