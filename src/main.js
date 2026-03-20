/* ============================================
   DRAKONIS — Main Entry Point
   ============================================ */

import './styles/main.css';
import { ParticleSystem } from './particles.js';

// ── Wait for DOM ──
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initScrollReveal();
  initSmoothScroll();
  initMobileMenu();
  initParticles();
  initParallax();
});

// ── Navbar scroll behavior ──
function initNavbar() {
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

// ── Scroll-triggered reveal (IntersectionObserver) ──
function initScrollReveal() {
  const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
  if (!revealEls.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.1,
      rootMargin: '0px 0px -40px 0px'
    }
  );

  revealEls.forEach(el => observer.observe(el));
}

// ── Smooth scroll for anchor links ──
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // Close mobile menu if open
        const mobileMenu = document.getElementById('mobile-menu');
        if (mobileMenu) mobileMenu.classList.remove('open');
      }
    });
  });
}

// ── Mobile menu toggle ──
function initMobileMenu() {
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

// ── Particle system ──
function initParticles() {
  const ps = new ParticleSystem('hero-particles');
  if (ps.canvas) {
    ps.start();
  }
}

// ── Hero parallax on mousemove ──
function initParallax() {
  const hero = document.querySelector('.hero');
  const heroImg = document.querySelector('.hero__bg-img');
  if (!hero || !heroImg) return;

  hero.addEventListener('mousemove', (e) => {
    const rect = hero.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    heroImg.style.transform = `scale(1.05) translate(${x * -10}px, ${y * -10}px)`;
  });

  hero.addEventListener('mouseleave', () => {
    heroImg.style.transform = 'scale(1.05) translate(0, 0)';
    heroImg.style.transition = 'transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
    setTimeout(() => {
      heroImg.style.transition = '';
    }, 800);
  });
}
