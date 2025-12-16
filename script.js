const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
  sections.forEach(sec => {
    const top = sec.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) {
      sec.style.opacity = 1;
      sec.style.transform = 'translateY(0)';
    }
  });
});

// Ativar a primeira seção ao carregar
window.addEventListener('load', () => {
  sections[0].style.opacity = 1;
  sections[0].style.transform = 'translateY(0)';
});
