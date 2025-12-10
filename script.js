// main.js — reveal-on-scroll, nav toggle, counter, form handling & hero slider
document.addEventListener('DOMContentLoaded', function () {
  // Mobile nav toggle
  const navToggle = document.getElementById('navToggle');
  if (navToggle) {
    navToggle.addEventListener('click', () => {
      const nav = document.querySelector('.main-nav');
      if (!nav) return;
      nav.style.display = (nav.style.display === 'flex') ? '' : 'flex';
      nav.style.flexDirection = 'column';
      nav.style.gap = '10px';
    });
  }

  // Reveal on scroll
  const reveals = document.querySelectorAll('.reveal');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        // start counter if inside
        const num = e.target.querySelectorAll('[data-target]');
        num.forEach(n => {
          if (!n.dataset.started) {
            startCount(n);
            n.dataset.started = 'true';
          }
        });
      }
    });
  }, { threshold: 0.12 });

  reveals.forEach(r => obs.observe(r));

  // Reveal group children smoothly
  document.querySelectorAll('.reveal-group').forEach(group => {
    const items = group.querySelectorAll('.reveal');
    items.forEach((it, i) => it.style.transitionDelay = (i * 0.06) + 's');
  });

  // Hero counters
  document.querySelectorAll('.num').forEach(n => {
    const parent = n.closest('.hero') || n.closest('.section');
    if (parent) {
      const heroObs = new IntersectionObserver((entries) => {
        entries.forEach(en => {
          if (en.isIntersecting && !n.dataset.started) {
            startCount(n);
            n.dataset.started = 'true';
          }
        });
      }, { threshold: 0.2 });
      heroObs.observe(parent);
    }
  });

  // Quote button smooth scroll to contact
  document.querySelectorAll('.btn.primary').forEach(b => {
    if (b.getAttribute('href') === '#contact') {
      b.addEventListener('click', (e) => {
        e.preventDefault();
        const quoteSection = document.querySelector('#contact');
        if (quoteSection) quoteSection.scrollIntoView({ behavior: 'smooth' });
      });
    }
  });

  // Simple form handler
  const quoteForm = document.getElementById('quoteForm');
  if (quoteForm) {
    quoteForm.addEventListener('submit', (ev) => {
      ev.preventDefault();
      showToast('Request sent! We will contact you shortly.');
      quoteForm.reset();
      document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' });
    });
  }

  // Show toast
  function showToast(msg) {
    const t = document.createElement('div');
    t.className = 'site-toast';
    t.textContent = msg;
    Object.assign(t.style, {
      position: 'fixed',
      right: '20px',
      bottom: '20px',
      background: 'var(--accent)',
      color: '#fff',
      padding: '10px 14px',
      borderRadius: '8px',
      boxShadow: '0 8px 30px rgba(0,0,0,0.15)',
      zIndex: 9999
    });
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 3000);
  }

  // Counter animation
  function startCount(el) {
    const target = +el.getAttribute('data-target') || 0;
    let current = 0;
    const step = Math.max(1, Math.floor(target / 80));
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        el.textContent = target;
        clearInterval(timer);
      } else {
        el.textContent = current;
      }
    }, 18);
  }

  // HERO IMAGE SLIDER SMOOTH (NO BLANK)
  const hero = document.getElementById('hero');
  if (hero) {
    const images = [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1505691723518-36a5ac3be353?auto=format&fit=crop&w=1600&q=80'
    ];
    let index = 0;

    // initial background
    hero.style.backgroundImage = `url('${images[0]}')`;

    setInterval(() => {
      index = (index + 1) % images.length;
      const nextImage = images[index];

      const overlay = document.createElement('div');
      overlay.style.backgroundImage = `url('${nextImage}')`;
      overlay.style.position = 'absolute';
      overlay.style.top = '0';
      overlay.style.left = '0';
      overlay.style.width = '100%';
      overlay.style.height = '100%';
      overlay.style.backgroundSize = 'cover';
      overlay.style.backgroundPosition = 'center';
      overlay.style.transition = 'opacity 1s ease-in-out';
      overlay.style.opacity = '0';
      overlay.style.zIndex = '1';

      hero.appendChild(overlay);

      requestAnimationFrame(() => {
        overlay.style.opacity = '1';
      });

      setTimeout(() => {
        hero.style.backgroundImage = `url('${nextImage}')`;
        hero.removeChild(overlay);
      }, 1000);
    }, 5000);
  }

  // Residential page "Request Quote" button scroll
  const quoteBtnRes = document.getElementById('requestQuoteRes');
  if (quoteBtnRes) {
    quoteBtnRes.addEventListener('click', () => {
      // Navigate to home page first if not already there
      if (window.location.pathname.endsWith('index.html')) {
        const quoteSection = document.querySelector('#contact');
        if (quoteSection) {
          quoteSection.scrollIntoView({ behavior: 'smooth' });
        }
      } else {
        // Redirect to home page with anchor
        window.location.href = 'index.html#contact';
      }
    });
  }
  

  document.addEventListener('DOMContentLoaded', function () {
  // Residential Hero Slider
  const resHero = document.getElementById('resHero');
  if (resHero) {
    const resImages = [
      'https://images.unsplash.com/photo-1505691723518-36a5ac3be353?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1600&q=80'
    ];

    let resIndex = 0;
    resHero.style.backgroundImage = `url('${resImages[0]}')`;

    setInterval(() => {
      resIndex = (resIndex + 1) % resImages.length;
      resHero.style.backgroundImage = `url('${resImages[resIndex]}')`;
    }, 5000);
  }

  // Residential Request Quote Button
  const quoteBtnRes = document.getElementById('requestQuoteRes');
  if (quoteBtnRes) {
    quoteBtnRes.addEventListener('click', () => {
      if (window.location.pathname.endsWith('index.html')) {
        const quoteSection = document.querySelector('#contact');
        if (quoteSection) quoteSection.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.location.href = 'index.html#contact';
      }
    });
  }
});

});
