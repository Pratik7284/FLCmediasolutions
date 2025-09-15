// simple nav toggle & modal utilities shared across pages
function toggleNav(){
    const links = document.querySelector('.nav-links');
    if(!links) return;
    if(getComputedStyle(links).display === 'none') links.style.display='flex'; else links.style.display='none';
  }
  
  function openModal(selector){
    const el = document.querySelector(selector);
    if(!el) return;
    el.classList.add('open');
  }
  function closeModal(e){
    if(!e || (e.target && e.target.classList && e.target.classList.contains('modal'))){
      document.querySelectorAll('.modal.open').forEach(m=>m.classList.remove('open'));
    }
  }
  function submitForm(e){
    if(e) e.preventDefault();
    alert('Thanks! Your message has been received — we will get back to you.');
    const f = document.getElementById('contactForm');
    if(f) f.reset();
  }
  window.addEventListener('keydown', (ev)=>{
    if(ev.key === 'Escape') document.querySelectorAll('.modal.open').forEach(m=>m.classList.remove('open'));
  });
  