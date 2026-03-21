/* ============================================
   DRAKONIS — Main Entry Point
   ============================================ */

import './styles/main.css';
import { ParticleSystem } from './particles.js';
import { initNavbar, initMobileMenu } from './modules/navigation.js';
import { initScrollReveal, initSmoothScroll, initParallax } from './modules/animations.js';

// ── Wait for DOM ──
document.addEventListener('DOMContentLoaded', () => {
  // Navigation
  initNavbar();
  initMobileMenu();

  // Animations & Interactions
  initScrollReveal();
  initSmoothScroll();
  initParallax();

  // Systems
  initParticles();
});

/**
 * Initialize Particle System
 */
function initParticles() {
  const ps = new ParticleSystem('hero-particles');
  if (ps.canvas) {
    ps.start();
  }
}
