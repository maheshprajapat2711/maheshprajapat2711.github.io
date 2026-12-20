/**
 * MAHESH PRAJAPAT — PORTFOLIO
 * Interactions: nav, reveal-on-scroll, counters, typed text, hero canvas, back-to-top
 */
(() => {
  'use strict';

  const header = document.getElementById('site-header');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const backToTop = document.getElementById('backToTop');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* -------------------- Header scroll state -------------------- */
  function updateHeader() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 10);
  }

  /* -------------------- Mobile nav -------------------- */
  function openNav() {
    if (!navToggle || !navMenu) return;
    navToggle.classList.add('is-open');
    navMenu.classList.add('is-open');
    navToggle.setAttribute('aria-expanded', 'true');
    navToggle.setAttribute('aria-label', 'Close menu');
    document.body.classList.add('nav-open');
  }

  function closeNav() {
    if (!navToggle || !navMenu) return;
    navToggle.classList.remove('is-open');
    navMenu.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Open menu');
    document.body.classList.remove('nav-open');
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.contains('is-open');
      if (isOpen) closeNav();
      else openNav();
    });

    // Close when a nav link is clicked
    navMenu.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener('click', () => {
        closeNav();
      });
    });

    // Close on Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navMenu.classList.contains('is-open')) {
        closeNav();
        navToggle.focus();
      }
    });

    // Close when clicking outside
    document.addEventListener('click', (e) => {
      if (!navMenu.classList.contains('is-open')) return;
      const withinHeader = header && header.contains(e.target);
      if (!withinHeader) closeNav();
    });

    // Reset on resize to desktop
    let resizeTimer;
    window.addEventListener('resize', () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        if (window.innerWidth > 980) {
          closeNav();
        }
      }, 100);
    });
  }

  /* -------------------- Smooth scroll with header offset -------------------- */
  function getHeaderOffset() {
    return header ? header.offsetHeight + 20 : 80;
  }

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - getHeaderOffset();
      window.scrollTo({
        top: Math.max(top, 0),
        behavior: prefersReduced.matches ? 'auto' : 'smooth'
      });

      // Update hash without jump
      history.pushState(null, '', targetId);
    });
  });

  /* -------------------- Active nav link on scroll -------------------- */
  const sections = Array.from(document.querySelectorAll('section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.nav__link[href^="#"]'));

  function updateActiveLink() {
    const offset = getHeaderOffset() + 120;
    let currentId = '';

    sections.forEach((section) => {
      const top = section.offsetTop;
      const bottom = top + section.offsetHeight;
      if (window.scrollY + offset >= top && window.scrollY + offset < bottom) {
        currentId = section.id;
      }
    });

    navLinks.forEach((link) => {
      const isActive = link.getAttribute('href') === `#${currentId}`;
      link.classList.toggle('is-active', isActive);
    });
  }

  /* -------------------- Back to top -------------------- */
  function updateBackToTop() {
    if (!backToTop) return;
    backToTop.classList.toggle('is-visible', window.scrollY > 600);
  }

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReduced.matches ? 'auto' : 'smooth'
      });
    });
  }

  /* -------------------- Scroll handler (throttled via rAF) -------------------- */
  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(() => {
      updateHeader();
      updateBackToTop();
      updateActiveLink();
      ticking = false;
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });

  /* -------------------- Reveal on scroll -------------------- */
  const revealElements = Array.from(document.querySelectorAll('.reveal'));

  function showReveal(el) {
    el.classList.add('is-visible');
  }

  if (prefersReduced.matches) {
    revealElements.forEach(showReveal);
  } else if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          showReveal(entry.target);
          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach(showReveal);
  }

  /* -------------------- Count-up metrics -------------------- */
  const counters = Array.from(document.querySelectorAll('[data-count]'));

  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-count'), 10);
    if (!Number.isFinite(target)) return;

    if (prefersReduced.matches) {
      el.textContent = String(target);
      return;
    }

    const duration = 1600;
    const start = performance.now();

    function tick(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.round(eased * target);
      el.textContent = String(value);
      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        el.textContent = String(target);
      }
    }

    requestAnimationFrame(tick);
  }

  if (counters.length > 0) {
    if (prefersReduced.matches || !('IntersectionObserver' in window)) {
      counters.forEach(animateCounter);
    } else {
      const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.4 });

      counters.forEach((el) => counterObserver.observe(el));
    }
  }

  /* -------------------- Typed terminal text -------------------- */
  const typedTarget = document.getElementById('typedText');
  const phrases = [
    'building intelligent products',
    'shipping reliable backends',
    'turning ideas into systems',
    'solving real problems'
  ];

  function startTyping() {
    if (!typedTarget) return;
    if (prefersReduced.matches) {
      typedTarget.textContent = phrases[0];
      return;
    }

    let phraseIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let hold = 0;

    function step() {
      const current = phrases[phraseIndex];

      if (!deleting) {
        charIndex++;
        typedTarget.textContent = current.slice(0, charIndex);
        if (charIndex === current.length) {
          hold++;
          if (hold > 28) { // pause at full word
            deleting = true;
            hold = 0;
          }
          setTimeout(step, 70);
          return;
        }
        setTimeout(step, 42 + Math.random() * 28);
      } else {
        charIndex--;
        typedTarget.textContent = current.slice(0, Math.max(0, charIndex));
        if (charIndex <= 0) {
          deleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
          setTimeout(step, 350);
          return;
        }
        setTimeout(step, 22);
      }
    }

    // small initial delay
    setTimeout(step, 800);
  }

  /* -------------------- Hero canvas: subtle network nodes -------------------- */
  function initHeroCanvas() {
    const canvas = document.getElementById('heroCanvas');
    if (!canvas) return;
    if (prefersReduced.matches) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles = [];
    let rafId = null;
    let running = false;

    const config = {
      density: 0.000055, // particles per pixel
      maxParticles: 90,
      minParticles: 28,
      linkDistance: 150,
      mouseLinkDistance: 180,
      baseSpeed: 0.18,
      dotRadius: 1.6
    };

    const mouse = { x: null, y: null, active: false };

    function resize() {
      const rect = canvas.getBoundingClientRect();
      width = Math.floor(rect.width);
      height = Math.floor(rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function createParticles() {
      const area = width * height;
      const count = Math.max(config.minParticles, Math.min(config.maxParticles, Math.round(area * config.density)));
      particles = [];
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * config.baseSpeed,
          vy: (Math.random() - 0.5) * config.baseSpeed,
          r: config.dotRadius + Math.random() * 1.1,
          a: 0.35 + Math.random() * 0.45
        });
      }
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);

      // Update positions
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < -20) p.x = width + 20;
        if (p.x > width + 20) p.x = -20;
        if (p.y < -20) p.y = height + 20;
        if (p.y > height + 20) p.y = -20;
      }

      // Draw links
      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < config.linkDistance) {
            const alpha = (1 - dist / config.linkDistance) * 0.22;
            ctx.beginPath();
            ctx.strokeStyle = `rgba(120, 170, 200, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }

        // Mouse proximity links
        if (mouse.active && mouse.x !== null && mouse.y !== null) {
          const dxm = p1.x - mouse.x;
          const dym = p1.y - mouse.y;
          const distM = Math.sqrt(dxm * dxm + dym * dym);
          if (distM < config.mouseLinkDistance) {
            const alpha = (1 - distM / config.mouseLinkDistance) * 0.28;
            ctx.beginPath();
            ctx.strokeStyle = `rgba(94, 234, 212, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }
      }

      // Draw particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        ctx.beginPath();
        ctx.fillStyle = `rgba(150, 200, 220, ${p.a})`;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // A few accent dots
      for (let i = 0; i < particles.length; i += 9) {
        const p = particles[i];
        ctx.beginPath();
        ctx.fillStyle = 'rgba(94, 234, 212, 0.55)';
        ctx.arc(p.x, p.y, 1.1, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function loop() {
      if (!running) return;
      draw();
      rafId = window.requestAnimationFrame(loop);
    }

    function start() {
      if (running) return;
      running = true;
      rafId = window.requestAnimationFrame(loop);
    }

    function stop() {
      running = false;
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    function handleVisibility() {
      if (document.hidden) stop();
      else start();
    }

    function handleMouseMove(e) {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    }

    function handleMouseLeave() {
      mouse.active = false;
      mouse.x = null;
      mouse.y = null;
    }

    // init
    resize();
    createParticles();
    start();

    // events
    let resizeRaf = null;
    window.addEventListener('resize', () => {
      if (resizeRaf) window.cancelAnimationFrame(resizeRaf);
      resizeRaf = window.requestAnimationFrame(() => {
        const oldW = width;
        const oldH = height;
        resize();
        // Only recreate particles on meaningful size change
        if (Math.abs(oldW - width) > 80 || Math.abs(oldH - height) > 80) {
          createParticles();
        }
      });
    });

    document.addEventListener('visibilitychange', handleVisibility);

    // Mouse tracking on the hero area
    const hero = document.querySelector('.hero');
    if (hero) {
      hero.addEventListener('mousemove', handleMouseMove, { passive: true });
      hero.addEventListener('mouseleave', handleMouseLeave, { passive: true });
    }
  }

  /* -------------------- Email compose links -------------------- */
  function initEmailLinks() {
    const emailLinks = document.querySelectorAll('a[href^="https://mail.google.com/mail/"]');

    emailLinks.forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        // Navigate in the current tab so popup blockers cannot stop the compose action.
        window.location.assign(link.href);
      });
    });
  }

  /* -------------------- Footer year -------------------- */
  function setYear() {
    const yearEl = document.getElementById('footerYear');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  /* -------------------- Init -------------------- */
  function init() {
    updateHeader();
    updateBackToTop();
    updateActiveLink();
    setYear();
    initEmailLinks();
    startTyping();
    initHeroCanvas();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
