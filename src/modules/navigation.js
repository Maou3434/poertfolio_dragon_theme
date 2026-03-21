/**
 * Navigation Module
 * Handles navbar scroll effects and mobile menu toggling.
 */

export function initNavbar() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  const onScroll = () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

export function initMobileMenu() {
  const btn = document.getElementById('menu-toggle');
  const menu = document.getElementById('mobile-menu');
  if (!btn || !menu) return;

  btn.addEventListener('click', () => {
    menu.classList.toggle('open');
    const icon = btn.querySelector('.material-symbols-outlined');
    if (menu.classList.contains('open')) {
      icon.textContent = 'close';
    } else {
      icon.textContent = 'menu';
    }
  });
}
