// ملف main.js: يحتوي على الأكواد التفاعلية مثل الفلترة والتحقق و Dark Mode

// main.js - تفاعلية بسيطة: فلترة، تحقق نموذج، حفظ تفضيلات
document.addEventListener('DOMContentLoaded', function(){

  // Contact form validation (bootstrap alerts)
  const contactForm = document.getElementById('contactForm');
  if(contactForm){
    contactForm.addEventListener('submit', function(e){
      e.preventDefault();
      const name = contactForm.querySelector('[name=name]').value.trim();
      const email = contactForm.querySelector('[name=email]').value.trim();
      const message = contactForm.querySelector('[name=message]').value.trim();
      const alerts = document.getElementById('contactAlert');
      if(!name || !email || !message){
        alerts.innerHTML = '<div class="alert alert-danger">الرجاء تعبئة جميع الحقول المطلوبة.</div>';
        return;
      }
      // basic email regex
      const re = /^\S+@\S+\.\S+$/;
      if(!re.test(email)){
        alerts.innerHTML = '<div class="alert alert-danger">الرجاء إدخال بريد إلكتروني صحيح.</div>';
        return;
      }
      alerts.innerHTML = '<div class="alert alert-success">تم إرسال الرسالة بنجاح. شكراً لتواصلكم!</div>';
      contactForm.reset();
    });
  }

  // Simple filtering on events page
  const filterInput = document.getElementById('filterInput');
  if(filterInput){
    filterInput.addEventListener('input', function(){
      const q = this.value.toLowerCase();
      document.querySelectorAll('.event-card').forEach(card=>{
        const title = card.querySelector('.event-title').textContent.toLowerCase();
        const cat = card.getAttribute('data-category').toLowerCase();
        if(title.includes(q) || cat.includes(q)){
          card.style.display = '';
        } else card.style.display = 'none';
      });
    });
  }

  // Category buttons
  document.querySelectorAll('.cat-btn').forEach(btn=>{
    btn.addEventListener('click', function(){
      const cat = this.getAttribute('data-cat');
      document.querySelectorAll('.event-card').forEach(card=>{
        if(cat === 'all' || card.getAttribute('data-category') === cat) card.style.display='';
        else card.style.display='none';
      });
    });
  });

});

// Dark mode toggle
const toggleDark = document.getElementById('toggleDark');
if(toggleDark){
  toggleDark.addEventListener('click', ()=>{
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
  });
  if(localStorage.getItem('darkMode')==='true'){
    document.body.classList.add('dark-mode');
  }
}

// Scroll-to-top button
const scrollBtn = document.getElementById('scrollTopBtn');
if(scrollBtn){
  window.addEventListener('scroll', ()=>{
    if(document.documentElement.scrollTop > 100){scrollBtn.style.display='block';}
    else scrollBtn.style.display='none';
  });
  scrollBtn.addEventListener('click', ()=>{
    window.scrollTo({top:0, behavior:'smooth'});
  });
}
