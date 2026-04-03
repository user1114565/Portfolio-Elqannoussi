// DARKFRAME — main.js

document.addEventListener('DOMContentLoaded', () => {

  // ── TYPED TEXT ──
  const typed = document.getElementById('typedText');
  if (typed) {
    const phrases = [
      'Étudiant BTS SIO — Option SISR',
      'Administration Systèmes & Réseaux',
      'Passionné de cybersécurité',
      'Lycée La Martinière Duchère, Lyon',
    ];
    let pi = 0, ci = 0, deleting = false;
    function typeLoop() {
      const current = phrases[pi];
      if (!deleting) {
        typed.textContent = current.slice(0, ci + 1);
        ci++;
        if (ci === current.length) {
          deleting = true;
          setTimeout(typeLoop, 2200);
          return;
        }
      } else {
        typed.textContent = current.slice(0, ci - 1);
        ci--;
        if (ci === 0) {
          deleting = false;
          pi = (pi + 1) % phrases.length;
        }
      }
      setTimeout(typeLoop, deleting ? 40 : 70);
    }
    typeLoop();
  }

  // ── SKILL BARS ──
  const skillBars = document.querySelectorAll('.skill-bar-fill');
  if (skillBars.length) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const bar = entry.target;
          bar.style.width = bar.dataset.width + '%';
          observer.unobserve(bar);
        }
      });
    }, { threshold: 0.3 });
    skillBars.forEach(b => observer.observe(b));
  }

  // ── NAV TOGGLE ──
  const toggle = document.getElementById('navToggle');
  const navLinks = document.querySelector('.nav-links');
  if (toggle && navLinks) {
    toggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
  }

  // ── NAV SCROLL STYLE ──
  const nav = document.getElementById('mainNav');
  if (nav) {
    window.addEventListener('scroll', () => {
      nav.style.background = window.scrollY > 50
        ? 'rgba(4,6,13,0.98)'
        : 'rgba(4,6,13,0.9)';
    });
  }

  // ── SP ACCORDION ──
  document.querySelectorAll('.sp-card-header').forEach(h => {
    h.addEventListener('click', () => {
      const card = h.closest('.sp-card');
      card.classList.toggle('open');
    });
  });

  // ── SCROLL REVEAL ──
  const reveals = document.querySelectorAll('.card, .ap-card, .mission-card, .veille-card, .timeline-item');
  if (reveals.length) {
    const revealObs = new IntersectionObserver(entries => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          entry.target.style.transitionDelay = (i * 0.05) + 's';
          entry.target.classList.add('revealed');
          revealObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    reveals.forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px)';
      el.style.transition = 'opacity .5s ease, transform .5s ease';
      revealObs.observe(el);
    });
  }
  // Add revealed class CSS inline
  const style = document.createElement('style');
  style.textContent = '.revealed { opacity: 1 !important; transform: translateY(0) !important; }';
  document.head.appendChild(style);

  // ── HIGHLIGHT ACTIVE NAV ──
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

});
