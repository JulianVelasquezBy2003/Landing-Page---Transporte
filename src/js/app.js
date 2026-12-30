  // Reveal on scroll
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if(e.isIntersecting) { e.target.classList.add('visible'); }
    });
  }, { threshold: 0.12 });
  reveals.forEach(el => observer.observe(el));

  // Form submit → WhatsApp
  document.querySelector('.form-submit').addEventListener('click', () => {
    const name   = document.querySelectorAll('input')[0].value;
    const phone  = document.querySelectorAll('input')[1].value;
    const dest   = document.querySelector('select').value;
    const msg    = document.querySelector('textarea').value;
    const text   = `Hola, soy ${name||'un cliente'}. ${dest ? 'Destino: '+dest+'.' : ''} ${msg}`;
    window.open(`https://wa.me/51922071234?text=${encodeURIComponent(text)}`, '_blank');
  });