/* ========================================================
   SOGZ — Award-Winning Cinematic Portfolio Scripts
   ======================================================== */

(() => {
  'use strict';

  /* ── PRELOADER (Counter Animation) ───────────────────── */
  const preloader   = document.getElementById('preloader');
  const counter     = document.getElementById('preloaderCounter');
  const barFill     = document.getElementById('preloaderBar');
  let loadProgress  = 0;
  let loadTarget    = 0;
  let loadDone      = false;

  const updateCounter = () => {
    if (loadDone) return;
    loadProgress += (loadTarget - loadProgress) * 0.08;
    const rounded = Math.round(loadProgress);
    if (counter) counter.textContent = rounded;
    if (barFill) barFill.style.width = rounded + '%';
    if (rounded < 100) {
      requestAnimationFrame(updateCounter);
    } else {
      loadDone = true;
      if (counter) counter.textContent = '100';
      if (barFill) barFill.style.width = '100%';
      setTimeout(() => {
        preloader.classList.add('done');
      }, 400);
    }
  };

  // Start loading immediately — don't wait for window.load
  const steps = [
    { target: 25, delay: 0 },
    { target: 50, delay: 300 },
    { target: 70, delay: 600 },
    { target: 85, delay: 1000 },
    { target: 100, delay: 1400 },
  ];
  steps.forEach(s => {
    setTimeout(() => { loadTarget = s.target; }, s.delay);
  });
  requestAnimationFrame(updateCounter);

  /* ── SMOOTH SCROLL (Lenis-like) ──────────────────────── */
  // Native smooth scroll with enhanced feel
  const smoothScrollTo = (target, offset = 0) => {
    const el = typeof target === 'string' ? document.querySelector(target) : target;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  };

  /* ── CUSTOM CURSOR ───────────────────────────────────── */
  const dot      = document.getElementById('cursorDot');
  const ring     = document.getElementById('cursorRing');
  const cursorTx = document.getElementById('cursorText');
  let mx = 0, my = 0, rx = 0, ry = 0, tx = 0, ty = 0;

  if (window.matchMedia('(pointer:fine)').matches) {
    document.addEventListener('mousemove', e => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.left = mx + 'px';
      dot.style.top  = my + 'px';
    });

    const animCursor = () => {
      rx += (mx - rx) * 0.12;
      ry += (my - ry) * 0.12;
      tx += (mx - tx) * 0.09;
      ty += (my - ty) * 0.09;
      ring.style.left = rx + 'px';
      ring.style.top  = ry + 'px';
      cursorTx.style.left = tx + 'px';
      cursorTx.style.top  = (ty - 32) + 'px';
      requestAnimationFrame(animCursor);
    };
    animCursor();

    // Hover states
    const hoverSel = 'a, button, .filter-btn, .equip-badge, input, textarea, select';
    const viewSel  = '.bento-item, .cat-row';

    document.addEventListener('mouseover', e => {
      if (e.target.closest(viewSel)) {
        ring.classList.add('hover');
        cursorTx.classList.add('show');
        cursorTx.textContent = e.target.closest('.cat-row') ? 'Explore' : 'View';
      } else if (e.target.closest(hoverSel)) {
        ring.classList.add('hover');
      }
    });
    document.addEventListener('mouseout', e => {
      if (e.target.closest(viewSel) || e.target.closest(hoverSel)) {
        ring.classList.remove('hover');
        cursorTx.classList.remove('show');
      }
    });
  }

  /* ── NAVBAR ──────────────────────────────────────────── */
  const navbar     = document.getElementById('navbar');
  const floatingBtn = document.getElementById('floatingContact');

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    navbar.classList.toggle('scrolled', y > 80);
    if (floatingBtn) floatingBtn.classList.toggle('show', y > 600);
  }, { passive: true });

  /* ── MOBILE MENU ─────────────────────────────────────── */
  const navToggle  = document.getElementById('navToggle');
  const mobileMenu = document.getElementById('mobileMenu');

  navToggle.addEventListener('click', () => {
    const opening = !mobileMenu.classList.contains('open');
    navToggle.classList.toggle('active');
    mobileMenu.classList.toggle('open');
    document.body.style.overflow = opening ? 'hidden' : '';
  });

  document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      mobileMenu.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  /* ── NAV SMOOTH SCROLL ───────────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const href = a.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      smoothScrollTo(target, navbar.offsetHeight);
    });
  });

  /* ── SCROLL REVEAL ───────────────────────────────────── */
  const reveals = document.querySelectorAll('.reveal-on-scroll');
  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -60px 0px' });

  reveals.forEach((el, i) => {
    el.style.transitionDelay = `${(i % 5) * 0.08}s`;
    revealObs.observe(el);
  });

  /* ── HERO PARALLAX ───────────────────────────────────── */
  const heroVideo   = document.getElementById('heroVideo');
  const heroContent = document.querySelector('.hero-content');
  const heroFrame   = document.querySelector('.hero-frame');

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    const vh = window.innerHeight;
    if (y > vh) return;

    const ratio = y / vh;
    if (heroVideo)   heroVideo.style.transform = `scale(${1.05 + ratio * 0.08}) translateY(${y * 0.15}px)`;
    if (heroContent) {
      heroContent.style.transform = `translateY(${y * 0.2}px)`;
      heroContent.style.opacity   = 1 - ratio * 1.2;
    }
    if (heroFrame) heroFrame.style.opacity = 1 - ratio * 2;
  }, { passive: true });


  /* ── PORTFOLIO LIGHTBOX ──────────────────────────────── */
  const lightbox      = document.getElementById('lightbox');
  const lbImg         = document.getElementById('lightboxImg');
  const lbCat         = document.getElementById('lightboxCat');
  const lbTitle       = document.getElementById('lightboxTitle');
  const lbDesc        = document.getElementById('lightboxDesc');
  const lbClose       = document.getElementById('lightboxClose');
  const lbPrev        = document.getElementById('lightboxPrev');
  const lbNext        = document.getElementById('lightboxNext');
  const lbCurrent     = document.getElementById('lightboxCurrent');
  const lbTotal       = document.getElementById('lightboxTotal');
  const cards         = document.querySelectorAll('.bento-item');
  let currentIdx      = 0;

  const pad2 = n => String(n).padStart(2, '0');

  if (lbTotal) lbTotal.textContent = pad2(cards.length);

  const getCardData = card => ({
    src:   card.querySelector('img')?.src.replace('w=800', 'w=1400').replace('w=900', 'w=1400') || '',
    alt:   card.querySelector('img')?.alt || '',
    cat:   card.querySelector('.bento-cat')?.textContent || '',
    title: card.querySelector('.bento-title')?.textContent || '',
    desc:  card.querySelector('.bento-type')?.textContent || ''
  });

  const openLB = idx => {
    currentIdx = idx;
    const d = getCardData(cards[idx]);
    lbImg.src = d.src;
    lbImg.alt = d.alt;
    lbCat.textContent   = d.cat;
    lbTitle.textContent = d.title;
    lbDesc.textContent  = d.desc;
    if (lbCurrent) lbCurrent.textContent = pad2(idx + 1);
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const closeLB = () => {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  };

  const navLB = dir => {
    currentIdx = (currentIdx + dir + cards.length) % cards.length;
    openLB(currentIdx);
  };

  cards.forEach((c, i) => {
    c.addEventListener('click', () => openLB(i));
  });

  if (lbClose) lbClose.addEventListener('click', closeLB);
  if (lbPrev)  lbPrev.addEventListener('click', () => navLB(-1));
  if (lbNext)  lbNext.addEventListener('click', () => navLB(1));
  if (lightbox) lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLB(); });

  document.addEventListener('keydown', e => {
    if (!lightbox?.classList.contains('open')) return;
    if (e.key === 'Escape')     closeLB();
    if (e.key === 'ArrowLeft')  navLB(-1);
    if (e.key === 'ArrowRight') navLB(1);
  });

  /* ── LIGHTBOX TOUCH SWIPE (Mobile) ───────────────────── */
  if (lightbox) {
    let touchStartX = 0;
    let touchStartY = 0;
    let touchEndX = 0;

    lightbox.addEventListener('touchstart', e => {
      touchStartX = e.changedTouches[0].screenX;
      touchStartY = e.changedTouches[0].screenY;
    }, { passive: true });

    lightbox.addEventListener('touchend', e => {
      touchEndX = e.changedTouches[0].screenX;
      const diffX = touchStartX - touchEndX;
      const diffY = Math.abs(touchStartY - e.changedTouches[0].screenY);
      // Only swipe if horizontal movement is dominant
      if (Math.abs(diffX) > 50 && diffY < 100) {
        if (diffX > 0) navLB(1);   // swipe left = next
        else           navLB(-1);  // swipe right = prev
      }
    }, { passive: true });
  }

  /* ── CATEGORY FILTERS ────────────────────────────────── */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const catRows    = document.querySelectorAll('.cat-row');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const f = btn.dataset.filter;

      catRows.forEach(row => {
        const match = f === 'all' || row.dataset.cat === f;
        row.classList.toggle('hidden', !match);
      });
    });
  });

  // Prevent default on cat-row links
  catRows.forEach(r => r.addEventListener('click', e => e.preventDefault()));

  /* ── STAT COUNTER ────────────────────────────────────── */
  const statNums    = document.querySelectorAll('.stat-number');
  let statsCounted  = false;

  const countUp = el => {
    const target   = parseInt(el.dataset.target);
    const duration = 2200;
    const start    = performance.now();
    const ease     = t => 1 - Math.pow(1 - t, 5);

    const tick = now => {
      const p = Math.min((now - start) / duration, 1);
      el.textContent = Math.floor(ease(p) * target);
      if (p < 1) requestAnimationFrame(tick);
      else el.textContent = target;
    };
    requestAnimationFrame(tick);
  };

  const statsObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !statsCounted) {
        statsCounted = true;
        statNums.forEach(el => countUp(el));
      }
    });
  }, { threshold: 0.3 });

  const aboutSection = document.getElementById('about');
  if (aboutSection) statsObs.observe(aboutSection);

  /* ── CONTACT FORM ────────────────────────────────────── */
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const wrap = form.parentElement;
      wrap.innerHTML = `
        <div class="form-success">
          <i class="fa-solid fa-check-circle"></i>
          <h3>Message Sent</h3>
          <p>Thank you! I'll get back to you within 24 hours.</p>
        </div>
      `;
    });
  }

  /* ── MARQUEE DUPLICATION ─────────────────────────────── */
  const marquee = document.querySelector('.marquee-content');
  if (marquee) marquee.innerHTML += marquee.innerHTML;

  /* ── MAGNETIC HOVER (Desktop) ────────────────────────── */
  if (window.matchMedia('(pointer:fine)').matches) {
    document.querySelectorAll('.hero-cta, .form-submit, .floating-contact, .lightbox-nav, .lightbox-close').forEach(el => {
      el.addEventListener('mousemove', e => {
        const r = el.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2;
        const y = e.clientY - r.top  - r.height / 2;
        el.style.transform += ` translate(${x * 0.12}px, ${y * 0.12}px)`;
      });
      el.addEventListener('mouseleave', () => {
        el.style.transform = el.style.transform.replace(/translate\([^)]+\)/g, '');
      });
    });
  }

  /* ── TILT ON PORTFOLIO CARDS (Desktop) ───────────────── */
  if (window.matchMedia('(pointer:fine)').matches) {
    cards.forEach(card => {
      const img = card.querySelector('.bento-img');
      if (!img) return;

      card.addEventListener('mousemove', e => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top)  / r.height;
        const rotX = (y - 0.5) * -6;
        const rotY = (x - 0.5) * 6;
        img.style.transform = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
      });

      card.addEventListener('mouseleave', () => {
        img.style.transform = '';
        img.style.transition = 'transform .6s cubic-bezier(.16,1,.3,1)';
        setTimeout(() => { img.style.transition = ''; }, 600);
      });
    });
  }

  /* ── MOBILE CATEGORY CARD PARALLAX ───────────────────── */
  if (window.matchMedia('(max-width:768px)').matches) {
    const catCards = document.querySelectorAll('.cat-row');

    const catParallax = () => {
      catCards.forEach(card => {
        const r = card.getBoundingClientRect();
        const vh = window.innerHeight;
        if (r.top < vh && r.bottom > 0) {
          const progress = (vh - r.top) / (vh + r.height);
          const imgEl = card.querySelector('.cat-row-img img');
          if (imgEl) {
            const yShift = (progress - 0.5) * -20;
            imgEl.style.transform = `scale(1.08) translateY(${yShift}px)`;
          }
        }
      });
      requestAnimationFrame(catParallax);
    };
    catParallax();
  }

})();
