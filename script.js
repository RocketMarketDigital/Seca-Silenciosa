/* ================= SCROLL SUAVE PARA CTA ================= */
document.querySelectorAll('a[href^="#"], a.btn').forEach(link => {
  link.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href && href.startsWith('#')) {
      e.preventDefault();
      document.querySelector(href).scrollIntoView({
        behavior: 'smooth'
      });
    }
  });
});

/* ================= ANIMAÇÃO AO ROLAR ================= */
const animatedElements = document.querySelectorAll('.card, .benefits li');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.2 });

animatedElements.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'all 0.6s ease';
  observer.observe(el);
});

/* ================= BOTÃO FLUTUANTE MOBILE ================= */
const floatingBtn = document.createElement('a');
floatingBtn.href = 'https://wa.me/5571993003735?text=Oi,%20quero%20emagrecer%20e%20receber%20o%20guia';
floatingBtn.innerText = 'Começar Agora';
floatingBtn.style.position = 'fixed';
floatingBtn.style.bottom = '15px';
floatingBtn.style.left = '50%';
floatingBtn.style.transform = 'translateX(-50%)';
floatingBtn.style.background = '#22c55e';
floatingBtn.style.color = '#020617';
floatingBtn.style.padding = '15px 30px';
floatingBtn.style.borderRadius = '50px';
floatingBtn.style.fontWeight = '600';
floatingBtn.style.textDecoration = 'none';
floatingBtn.style.boxShadow = '0 10px 25px rgba(34,197,94,0.4)';
floatingBtn.style.zIndex = '999';
floatingBtn.style.display = 'none';
floatingBtn.style.transition = '0.3s';

document.body.appendChild(floatingBtn);

/* Mostrar botão apenas no mobile após rolar */
function handleFloatingButton() {
  if (window.innerWidth <= 768 && window.scrollY > 400) {
    floatingBtn.style.display = 'block';
  } else {
    floatingBtn.style.display = 'none';
  }
}

window.addEventListener('scroll', handleFloatingButton);
window.addEventListener('resize', handleFloatingButton);

/* ================= MICRO ANIMAÇÃO CTA ================= */
floatingBtn.addEventListener('mouseenter', () => {
  floatingBtn.style.transform = 'translateX(-50%) scale(1.05)';
});

floatingBtn.addEventListener('mouseleave', () => {
  floatingBtn.style.transform = 'translateX(-50%) scale(1)';
});

/* ================= DELAY DE ATENÇÃO (CONVERSÃO) ================= */
setTimeout(() => {
  if (window.innerWidth <= 768) {
    floatingBtn.style.display = 'block';
  }
}, 8000);

