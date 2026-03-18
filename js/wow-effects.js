/**
 * wow-effects.js
 * A collection of premium visual effects for the portfolio.
 * All effects are scoped so they can be easily removed if needed.
 */

(function () {
  'use strict';

  /* =====================================================
   * 1. SCROLL PROGRESS BAR
   * A thin gradient line at the top of the page that shows
   * how far the user has scrolled.
   * ===================================================== */
  function initScrollProgressBar() {
    const bar = document.createElement('div');
    bar.id = 'wow-scroll-progress';
    bar.style.cssText = `
      position: fixed;
      top: 0; left: 0;
      height: 4px;
      width: 0%;
      background: linear-gradient(90deg, #3498db, #df3062, #f5b935, #4bac3f);
      z-index: 99999;
      transition: width 0.1s ease;
      border-radius: 0 2px 2px 0;
    `;
    document.body.prepend(bar);

    window.addEventListener('scroll', () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      bar.style.width = progress + '%';
    }, { passive: true });
  }

  /* =====================================================
   * 2. HERO PROFILE IMAGE TILT
   * A 3D tilt effect on the hero profile image when hovering,
   * while keeping the floating animation active.
   * ===================================================== */
  function initHeroImageTilt() {
    const container = document.querySelector('#hero .profile-container');
    if (!container) return;

    container.style.willChange = 'transform';

    container.addEventListener('mousemove', (e) => {
      // Pause the floating CSS animation while tilting
      container.style.animationPlayState = 'paused';

      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const rotX = ((y - cy) / cy) * -12;
      const rotY = ((x - cx) / cx) * 12;

      container.style.transition = 'transform 0.1s ease';
      container.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(1.04)`;
    });

    container.addEventListener('mouseleave', () => {
      // Resume the floating animation smoothly
      container.style.transition = 'transform 0.5s ease';
      container.style.transform = 'perspective(900px) rotateX(0) rotateY(0) scale(1)';
      setTimeout(() => {
        container.style.animationPlayState = 'running';
        container.style.transition = '';
      }, 500);
    });
  }

  /* =====================================================
   * 3. 3D TILT ON CARDS
   * A tilt effect on service cards when hovering, creating a
   * premium 3D "interactive" feel without any library.
   * ===================================================== */
  function initCardTilt() {
    const cards = document.querySelectorAll('.service-card, .contact-card, .stats-item, .portfolio-item');

    cards.forEach(card => {
      card.style.willChange = 'transform';
      card.style.transition = 'transform 0.1s ease, box-shadow 0.2s ease';

      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const cx = rect.width / 2;
        const cy = rect.height / 2;
        const rotX = ((y - cy) / cy) * -8;
        const rotY = ((x - cx) / cx) * 8;

        card.style.transform = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(1.02)`;
        card.style.boxShadow = `${rotY * -1}px ${rotX * 1}px 30px rgba(52,152,219,0.15)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(800px) rotateX(0) rotateY(0) scale(1)';
        card.style.boxShadow = '';
      });
    });
  }

  /* =====================================================
   * 4. RIPPLE CLICK EFFECT
   * A coloured ripple at the point of every click,
   * cycling through the brand palette.
   * ===================================================== */
  function initRippleEffect() {
    const rippleColors = ['rgba(52,152,219,0.4)', 'rgba(223,48,98,0.4)', 'rgba(245,185,53,0.4)', 'rgba(75,172,63,0.4)'];
    let rippleColorIndex = 0;

    document.addEventListener('click', (e) => {
      const ripple = document.createElement('span');
      const size = 80;
      ripple.style.cssText = `
        position: fixed;
        border-radius: 50%;
        width: ${size}px; height: ${size}px;
        left: ${e.clientX - size / 2}px;
        top: ${e.clientY - size / 2}px;
        background: ${rippleColors[rippleColorIndex % rippleColors.length]};
        pointer-events: none;
        z-index: 99998;
        animation: wowRippleAnim 0.6s ease-out forwards;
      `;
      document.body.appendChild(ripple);
      rippleColorIndex++;
      setTimeout(() => ripple.remove(), 700);
    });

    // Inject the ripple keyframe once
    const style = document.createElement('style');
    style.id = 'wow-ripple-style';
    style.textContent = `
      @keyframes wowRippleAnim {
        from { transform: scale(0); opacity: 1; }
        to   { transform: scale(3); opacity: 0; }
      }
    `;
    document.head.appendChild(style);
  }

  /* =====================================================
   * 5. ANIMATED GRADIENT TEXT HEADINGS
   * Section titles (h2) get a flowing rainbow gradient on hover.
   * ===================================================== */
  function initGradientHeadings() {
    const style = document.createElement('style');
    style.id = 'wow-gradient-headings';
    style.textContent = `
      @keyframes wowGradientShift {
        0%   { background-position: 0% 50%; }
        50%  { background-position: 100% 50%; }
        100% { background-position: 0% 50%; }
      }
      .section-title h2 {
        transition: all 0.4s ease;
      }
      .section-title h2:hover {
        background: linear-gradient(135deg, #3498db, #df3062, #f5b935, #4bac3f, #9b59b6);
        background-size: 300% 300%;
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
        animation: wowGradientShift 3s ease infinite;
      }
    `;
    document.head.appendChild(style);
  }

  /* =====================================================
   * 6. PROFILE IMAGE SPINNING BORDER
   * A colourful rotating conic-gradient ring around the
   * hero section profile picture.
   * ===================================================== */
  function initSpinningBorderHero() {
    const container = document.querySelector('#hero .profile-container');
    if (!container) return;

    const ring = document.createElement('div');
    ring.id = 'wow-spin-ring';
    ring.style.cssText = `
      position: absolute;
      inset: -6px;
      border-radius: 36px;
      background: conic-gradient(from 0deg, #3498db, #df3062, #f5b935, #4bac3f, #3498db);
      z-index: 0;
      animation: wowSpin 4s linear infinite;
      opacity: 0.85;
    `;

    // Mask so only the border shows
    const mask = document.createElement('div');
    mask.id = 'wow-spin-mask';
    mask.style.cssText = `
      position: absolute;
      inset: 4px;
      background: #ffffff;
      border-radius: 30px;
      z-index: 1;
    `;

    // Inject spin keyframe
    const style = document.createElement('style');
    style.id = 'wow-spin-style';
    style.textContent = `@keyframes wowSpin { to { transform: rotate(360deg); } }`;
    document.head.appendChild(style);

    container.style.isolation = 'isolate';
    container.prepend(mask);
    container.prepend(ring);

    // Make sure the profile background and image are on top of the ring/mask
    const profileBg = container.querySelector('.profile-background');
    const profileImg = container.querySelector('.profile-image');
    if (profileBg) profileBg.style.zIndex = '2';
    if (profileImg) profileImg.style.zIndex = '3';
  }

  /* =====================================================
   * INIT ALL
   * ===================================================== */
  function init() {
    initScrollProgressBar();
    initHeroImageTilt();
    initGradientHeadings();
    // Tilt and ripple run after page is loaded for reliable DOM access
    initCardTilt();
    initRippleEffect();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Re-apply tilt on dynamic content (AOS animations introduce new elements)
  window.addEventListener('load', initCardTilt);

})();
