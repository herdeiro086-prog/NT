document.addEventListener('DOMContentLoaded', () => {
  // 1. CONTROLE DO MENU HAMBÚRGUER
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');

  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('active');
      menuToggle.setAttribute('aria-expanded', isOpen);
    });
  }

  // 2. CONTROLE DO CARROSSEL (AUTOPLAY + BOTÕES)
  const track = document.querySelector('.carousel-track');
  const prevBtn = document.querySelector('.carousel-btn.prev');
  const nextBtn = document.querySelector('.carousel-btn.next');

  if (!track) return;

  let autoPlayInterval;

  function getScrollAmount() {
    const firstItem = track.querySelector('.carousel-item');
    if (!firstItem) return 240;
    const gap = parseFloat(getComputedStyle(track).gap) || 24;
    return firstItem.offsetWidth + gap;
  }

  function slideNext() {
    const isAtEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 5;
    if (isAtEnd) {
      track.scrollTo({ left: 0, behavior: 'smooth' });
    } else {
      track.scrollBy({ left: getScrollAmount(), behavior: 'smooth' });
    }
  }

  function slidePrev() {
    if (track.scrollLeft <= 5) {
      track.scrollTo({ left: track.scrollWidth, behavior: 'smooth' });
    } else {
      track.scrollBy({ left: -getScrollAmount(), behavior: 'smooth' });
    }
  }

  function startAutoPlay() {
    stopAutoPlay();
    autoPlayInterval = setInterval(slideNext, 3000);
  }

  function stopAutoPlay() {
    clearInterval(autoPlayInterval);
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      slideNext();
      startAutoPlay();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      slidePrev();
      startAutoPlay();
    });
  }

  startAutoPlay();

  track.addEventListener('mouseenter', stopAutoPlay);
  track.addEventListener('mouseleave', startAutoPlay);
  track.addEventListener('touchstart', stopAutoPlay, { passive: true });
  track.addEventListener('touchend', startAutoPlay);
});
const btnMenu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');

  btnMenu.addEventListener('click', () => {
    const aberto = nav.classList.toggle('ativo');
    btnMenu.setAttribute('aria-expanded', aberto);
  });
  
