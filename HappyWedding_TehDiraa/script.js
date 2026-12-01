(() => {
  'use strict';

  const cfg = typeof WEDDING_CONFIG !== 'undefined' ? WEDDING_CONFIG : null;
  if (!cfg) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // DOM References
  const body = document.body;
  const openingSection = document.getElementById('opening-surprise');
  const mainContent = document.getElementById('main-content');
  const envelope = document.getElementById('surprise-envelope');
  const openBtn = document.getElementById('open-surprise-btn');
  const floatingControls = document.getElementById('floating-controls');
  const musicToggleBtn = document.getElementById('music-toggle-btn');
  const musicLabel = document.getElementById('music-label');
  const backToTopBtn = document.getElementById('back-to-top-btn');
  const bgMusic = document.getElementById('bg-music');

  // State
  let isOpened = false;
  let isMusicPlaying = false;
  let hasTypedGreeting = false;
  let hasCelebratedFinal = false;
  let activeLightboxIndex = 0;

  // ==========================================================================
  // 1. RENDER CONTENT FROM config.js
  // ==========================================================================
  function renderContent() {
    document.title = `${cfg.opening.scriptTitle} — ${cfg.recipientName}`;

    // Section 1: Opening
    setText('opening-script-title', cfg.opening.scriptTitle);
    setText('opening-recipient-prefix', cfg.opening.recipientPrefix);
    setText('opening-recipient-name', cfg.recipientName);
    setText('open-btn-label', cfg.opening.buttonText);
    setText('opening-hint', cfg.opening.hintText);
    setText(
      'envelope-card-names',
      `${cfg.couple.bride} ${cfg.couple.connector} ${cfg.couple.groom}`
    );
    setText('envelope-card-date', cfg.weddingDate);

    // Section 2: Hero
    setText('hero-eyebrow', cfg.hero.eyebrow);
    setText('hero-main-title', cfg.hero.mainTitle);
    setText('couple-bride', cfg.couple.bride);
    setText('couple-connector', cfg.couple.connector);
    setText('couple-groom', cfg.couple.groom);
    setText('hero-wedding-date', cfg.weddingDate);
    setText('hero-subtitle', cfg.hero.subtitle);
    setText('scroll-hint-text', cfg.hero.scrollHint);

    // Section 3: Personal Greeting
    setText('greeting-section-label', cfg.greeting.sectionLabel);
    setText('greeting-sign', cfg.greeting.signatureSmall);
    const greetingBody = document.getElementById('greeting-body');
    if (greetingBody) {
      greetingBody.innerHTML = '';
      cfg.greeting.paragraphs.forEach((paragraph) => {
        const p = document.createElement('p');
        p.textContent = paragraph;
        greetingBody.appendChild(p);
      });
    }

    // Section 4: Personal Memory Gallery (4 Polaroids)
    setText('gallery-section-label', cfg.gallery.sectionLabel);
    setText('gallery-title', cfg.gallery.title);
    setText('gallery-subtitle', cfg.gallery.subtitle);
    renderGallery();

    // Section 5: A Personal Letter
    setText('letter-section-label', cfg.letter.sectionLabel);
    setText('letter-title', cfg.letter.title);
    setText('letter-salutation', cfg.letter.salutation);
    const letterBody = document.getElementById('letter-body');
    if (letterBody) {
      letterBody.innerHTML = '';
      cfg.letter.paragraphs.forEach((paragraph) => {
        const p = document.createElement('p');
        p.textContent = paragraph;
        letterBody.appendChild(p);
      });
    }

    // Section 6: My Prayers For You
    setText('prayers-section-label', cfg.prayers.sectionLabel);
    setText('prayers-title', cfg.prayers.title);
    setText('prayers-subtitle', cfg.prayers.subtitle);
    renderPrayers();

    // Section 7: Final Message
    setText('final-quote', `"${cfg.finalMessage.quote}"`);
    setText('final-wish', cfg.finalMessage.wish);
    setText('signature-prefix', cfg.finalMessage.closingPrefix);
    setText('signature-name', cfg.senderName);
    setText(
      'footer-note',
      `Hadiah digital pribadi dari ${cfg.senderName} untuk ${cfg.recipientName} • ${cfg.weddingDate}`
    );

    // Audio Setup (never autoplayed before user interaction)
    if (bgMusic && cfg.music?.src) {
      bgMusic.src = cfg.music.src;
      bgMusic.volume = typeof cfg.music.volume === 'number' ? cfg.music.volume : 0.45;
    }
  }

  function setText(id, value) {
    const el = document.getElementById(id);
    if (el && value !== undefined && value !== null) {
      el.textContent = value;
    }
  }

  function renderGallery() {
    const grid = document.getElementById('polaroid-grid');
    if (!grid) return;
    grid.innerHTML = '';

    cfg.gallery.memories.slice(0, 4).forEach((item, index) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'polaroid-card reveal-on-scroll';
      card.style.transitionDelay = `${index * 90}ms`;
      card.setAttribute('aria-label', `Perbesar foto: ${item.caption}`);

      card.innerHTML = `
        <div class="polaroid-photo-wrap">
          <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.alt || item.caption)}" loading="lazy" />
          <span class="polaroid-zoom-badge">Klik untuk perbesar</span>
        </div>
        <div class="polaroid-meta">
          <span class="polaroid-tag">${escapeHtml(item.tag || `Memory 0${index + 1}`)}</span>
          <p class="polaroid-caption">${escapeHtml(item.caption)}</p>
        </div>
      `;

      card.addEventListener('click', () => openLightbox(index));
      grid.appendChild(card);
    });
  }

  function renderPrayers() {
    const grid = document.getElementById('prayers-grid');
    if (!grid) return;
    grid.innerHTML = '';

    const icons = {
      sun: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`,
      rings: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="9.5" cy="13.5" r="5"/><circle cx="14.5" cy="10.5" r="5"/></svg>`,
      shield: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
      home: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/></svg>`,
      flower: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="2.5"/><path d="M12 3a2.5 2.5 0 0 1 2.5 2.5c0 1.4-2.5 4-2.5 4s-2.5-2.6-2.5-4A2.5 2.5 0 0 1 12 3z"/><path d="M12 21a2.5 2.5 0 0 1-2.5-2.5c0-1.4 2.5-4 2.5-4s2.5 2.6 2.5 4A2.5 2.5 0 0 1 12 21z"/><path d="M3 12a2.5 2.5 0 0 1 2.5-2.5c1.4 0 4 2.5 4 2.5s-2.6 2.5-4 2.5A2.5 2.5 0 0 1 3 12z"/><path d="M21 12a2.5 2.5 0 0 1-2.5 2.5c-1.4 0-4-2.5-4-2.5s2.6-2.5 4-2.5A2.5 2.5 0 0 1 21 12z"/></svg>`,
      heart: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`
    };

    cfg.prayers.items.forEach((prayer, index) => {
      const card = document.createElement('div');
      card.className = 'prayer-card reveal-on-scroll';
      card.style.transitionDelay = `${index * 70}ms`;
      card.innerHTML = `
        <div class="prayer-icon" aria-hidden="true">${icons[prayer.icon] || icons.heart}</div>
        <p class="prayer-text">${escapeHtml(prayer.text)}</p>
      `;
      grid.appendChild(card);
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // ==========================================================================
  // 2. OPENING ENVELOPE & AUDIO INTERACTION
  // ==========================================================================
  function handleOpenSurprise() {
    if (isOpened) return;
    isOpened = true;

    if (openBtn) {
      openBtn.disabled = true;
    }

    if (envelope) {
      envelope.classList.add('is-open');
    }

    // Start background music ONLY after user click interaction
    startMusic();

    // Launch celebratory confetti
    launchConfettiBurst(95);

    const openDelay = prefersReducedMotion ? 150 : 1150;
    const fadeDuration = prefersReducedMotion ? 100 : 750;

    setTimeout(() => {
      if (mainContent) {
        mainContent.hidden = false;
      }
      body.classList.remove('is-locked');

      if (openingSection) {
        openingSection.classList.add('is-leaving');
      }

      if (floatingControls) {
        floatingControls.classList.add('is-visible');
        floatingControls.setAttribute('aria-hidden', 'false');
      }

      initScrollObservers();
      window.scrollTo({ top: 0, behavior: 'auto' });

      setTimeout(() => {
        if (openingSection) {
          openingSection.classList.add('is-hidden');
        }
      }, fadeDuration);
    }, openDelay);
  }

  if (openBtn) {
    openBtn.addEventListener('click', handleOpenSurprise);
  }

  if (envelope) {
    envelope.addEventListener('click', handleOpenSurprise);
    envelope.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleOpenSurprise();
      }
    });
  }

  // ==========================================================================
  // 3. BACKGROUND MUSIC CONTROL
  // ==========================================================================
  function updateMusicUI(playing) {
    isMusicPlaying = playing;
    if (!musicToggleBtn || !musicLabel) return;
    musicToggleBtn.classList.toggle('is-playing', playing);
    musicToggleBtn.setAttribute('aria-pressed', String(playing));
    musicLabel.textContent = playing ? 'Musik: ON' : 'Musik: OFF';
  }

  function startMusic() {
    if (!bgMusic || !bgMusic.src) return;
    const playPromise = bgMusic.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => updateMusicUI(true))
        .catch(() => updateMusicUI(false));
    } else {
      updateMusicUI(true);
    }
  }

  function toggleMusic() {
    if (!bgMusic || !bgMusic.src) return;
    if (isMusicPlaying) {
      bgMusic.pause();
      updateMusicUI(false);
    } else {
      startMusic();
    }
  }

  if (musicToggleBtn) {
    musicToggleBtn.addEventListener('click', toggleMusic);
  }

  // ==========================================================================
  // 4. SCROLL REVEAL, TYPING ANIMATION & BACK TO TOP
  // ==========================================================================
  function initScrollObservers() {
    const revealEls = document.querySelectorAll('.reveal-on-scroll');

    if (!('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
      startTypingGreeting();
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -32px 0px' }
    );

    revealEls.forEach((el) => revealObserver.observe(el));

    // Typing animation trigger on Section 3
    const greetingSection = document.getElementById('personal-greeting');
    if (greetingSection) {
      const typingObserver = new IntersectionObserver(
        (entries, observer) => {
          if (entries[0].isIntersecting) {
            startTypingGreeting();
            observer.disconnect();
          }
        },
        { threshold: 0.28 }
      );
      typingObserver.observe(greetingSection);
    }

    // Soft confetti trigger on Section 7
    const finalSection = document.getElementById('final-message');
    if (finalSection) {
      const finalObserver = new IntersectionObserver(
        (entries, observer) => {
          if (entries[0].isIntersecting && !hasCelebratedFinal) {
            hasCelebratedFinal = true;
            launchConfettiBurst(60);
            observer.disconnect();
          }
        },
        { threshold: 0.3 }
      );
      finalObserver.observe(finalSection);
    }
  }

  function startTypingGreeting() {
    if (hasTypedGreeting) return;
    hasTypedGreeting = true;

    const target = document.getElementById('typed-greeting-text');
    const cursor = document.getElementById('typing-cursor');
    if (!target) return;

    const chars = Array.from(cfg.greeting.typedHeadline);

    if (prefersReducedMotion) {
      target.textContent = cfg.greeting.typedHeadline;
      if (cursor) cursor.classList.add('is-done');
      return;
    }

    let i = 0;
    const typeNext = () => {
      if (i < chars.length) {
        target.textContent += chars[i];
        i += 1;
        setTimeout(typeNext, 65);
      } else if (cursor) {
        setTimeout(() => cursor.classList.add('is-done'), 1400);
      }
    };
    typeNext();
  }

  // Back to Top Button visibility & action
  window.addEventListener(
    'scroll',
    () => {
      if (!backToTopBtn || !isOpened) return;
      backToTopBtn.classList.toggle('is-shown', window.scrollY > 360);
    },
    { passive: true }
  );

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  }

  const celebrateAgainBtn = document.getElementById('celebrate-again-btn');
  if (celebrateAgainBtn) {
    celebrateAgainBtn.addEventListener('click', () => {
      launchConfettiBurst(85);
    });
  }

  // ==========================================================================
  // 5. PHOTO GALLERY LIGHTBOX
  // ==========================================================================
  const lightbox = document.getElementById('gallery-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTag = document.getElementById('lightbox-tag');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxCloseBtn = document.getElementById('lightbox-close-btn');
  const lightboxPrevBtn = document.getElementById('lightbox-prev-btn');
  const lightboxNextBtn = document.getElementById('lightbox-next-btn');

  function openLightbox(index) {
    if (!lightbox) return;
    activeLightboxIndex = index;
    updateLightboxSlide();
    lightbox.hidden = false;
    body.style.overflow = 'hidden';
    if (lightboxCloseBtn) lightboxCloseBtn.focus();
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    body.style.overflow = '';
  }

  function updateLightboxSlide() {
    const items = cfg.gallery.memories.slice(0, 4);
    if (!items.length) return;
    const item = items[activeLightboxIndex];
    if (lightboxImg) {
      lightboxImg.src = item.src;
      lightboxImg.alt = item.alt || item.caption;
    }
    if (lightboxTag) {
      lightboxTag.textContent = item.tag || `Memory 0${activeLightboxIndex + 1}`;
    }
    if (lightboxCaption) {
      lightboxCaption.textContent = item.caption;
    }
  }

  function stepLightbox(delta) {
    const total = Math.min(cfg.gallery.memories.length, 4);
    activeLightboxIndex = (activeLightboxIndex + delta + total) % total;
    updateLightboxSlide();
  }

  if (lightboxCloseBtn) lightboxCloseBtn.addEventListener('click', closeLightbox);
  if (lightboxPrevBtn) lightboxPrevBtn.addEventListener('click', () => stepLightbox(-1));
  if (lightboxNextBtn) lightboxNextBtn.addEventListener('click', () => stepLightbox(1));

  document.querySelectorAll('[data-close-lightbox]').forEach((el) => {
    el.addEventListener('click', closeLightbox);
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox || lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') stepLightbox(-1);
    if (e.key === 'ArrowRight') stepLightbox(1);
  });

  // ==========================================================================
  // 6. FLOATING FLOWERS & PETALS CANVAS
  // ==========================================================================
  function initFloatingFlowers() {
    const canvas = document.getElementById('floating-flowers-canvas');
    if (!canvas || prefersReducedMotion) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const resize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resize, { passive: true });

    const petalColors = [
      'rgba(198, 166, 107, 0.24)',
      'rgba(232, 216, 197, 0.55)',
      'rgba(255, 253, 248, 0.7)',
      'rgba(216, 191, 152, 0.35)'
    ];

    const count = width < 640 ? 12 : 20;
    const particles = Array.from({ length: count }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: 6 + Math.random() * 8,
      speedY: 0.32 + Math.random() * 0.45,
      swayAmp: 0.4 + Math.random() * 0.8,
      swayFreq: 0.008 + Math.random() * 0.012,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.012,
      phase: Math.random() * Math.PI * 2,
      isFlower: idx % 3 === 0,
      color: petalColors[idx % petalColors.length]
    }));

    function drawPetal(p) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.fillStyle = p.color;

      if (p.isFlower) {
        for (let k = 0; k < 5; k++) {
          ctx.rotate((Math.PI * 2) / 5);
          ctx.beginPath();
          ctx.ellipse(0, p.size * 0.52, p.size * 0.28, p.size * 0.52, 0, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = 'rgba(198, 166, 107, 0.35)';
        ctx.beginPath();
        ctx.arc(0, 0, p.size * 0.2, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.moveTo(0, -p.size * 0.7);
        ctx.quadraticCurveTo(p.size * 0.65, 0, 0, p.size * 0.7);
        ctx.quadraticCurveTo(-p.size * 0.65, 0, 0, -p.size * 0.7);
        ctx.fill();
      }

      ctx.restore();
    }

    function tick() {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.y += p.speedY;
        p.phase += p.swayFreq;
        p.x += Math.sin(p.phase) * p.swayAmp;
        p.angle += p.spin;

        if (p.y > height + 24) {
          p.y = -24;
          p.x = Math.random() * width;
        }
        if (p.x > width + 24) p.x = -24;
        if (p.x < -24) p.x = width + 24;

        drawPetal(p);
      }
      requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }

  // ==========================================================================
  // 7. CONFETTI BURST ANIMATION
  // ==========================================================================
  const confettiPieces = [];
  let confettiAnimating = false;

  function launchConfettiBurst(amount = 70) {
    if (prefersReducedMotion) return;
    const canvas = document.getElementById('confetti-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ['#C6A66B', '#E8D8C5', '#FFFDF8', '#D8BC86', '#B08E50'];
    const originX = canvas.width * 0.5;
    const originY = canvas.height * 0.42;

    for (let i = 0; i < amount; i++) {
      const spread = (Math.random() - 0.5) * Math.PI * 1.4;
      const speed = 3 + Math.random() * 7;
      confettiPieces.push({
        x: originX + (Math.random() - 0.5) * 90,
        y: originY + (Math.random() - 0.5) * 40,
        vx: Math.sin(spread) * speed,
        vy: -Math.cos(spread) * speed - 2.2,
        w: 6 + Math.random() * 6,
        h: 4 + Math.random() * 4,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.16,
        alpha: 1,
        color: colors[i % colors.length]
      });
    }

    if (!confettiAnimating) {
      confettiAnimating = true;
      renderConfetti(canvas, ctx);
    }
  }

  function renderConfetti(canvas, ctx) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = confettiPieces.length - 1; i >= 0; i--) {
      const c = confettiPieces[i];
      c.x += c.vx;
      c.y += c.vy;
      c.vy += 0.14;
      c.vx *= 0.99;
      c.rot += c.vRot;
      c.alpha -= 0.007;

      if (c.alpha <= 0 || c.y > canvas.height + 30) {
        confettiPieces.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.globalAlpha = Math.max(0, c.alpha);
      ctx.translate(c.x, c.y);
      ctx.rotate(c.rot);
      ctx.fillStyle = c.color;
      ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
      ctx.restore();
    }

    if (confettiPieces.length > 0) {
      requestAnimationFrame(() => renderConfetti(canvas, ctx));
    } else {
      confettiAnimating = false;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  // Initialize
  renderContent();
  initFloatingFlowers();
})();
