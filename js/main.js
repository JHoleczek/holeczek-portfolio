// ==========================================================================
// Holeczek — portfolio data + interactions
// ==========================================================================

/**
 * Edytuj tę listę, żeby dodać / podmienić realne projekty.
 * video: ścieżka do pliku wideo (np. "assets/video/rolki-01.mp4") — zostaw
 * null, dopóki nie masz gotowego materiału; wtedy w lightboxie pokaże się
 * placeholder.
 */
const SECTIONS = [
  {
    id: 'montaz',
    label: 'MONTAŻ / MOTION DESIGN',
    subtitle: 'Dźwięk, obraz i ruch złożone w spójną całość.',
    items: [
      {
        type: 'Rolki biznesowe',
        year: '2026',
        title: 'ROLKI',
        tags: ['montaż', 'motion-design', 'sfx'],
        video: null,
      },
      {
        type: 'Rolki biznesowe',
        year: '2026',
        title: 'ROLKI',
        tags: ['montaż', 'motion-design', 'sfx'],
        video: null,
      },
      {
        type: 'Rolki biznesowe',
        year: '2026',
        title: 'ROLKI',
        tags: ['montaż', 'motion-design', 'sfx'],
        video: null,
      },
    ],
  },
  {
    id: 'grafika',
    label: 'GRAFIKA',
    subtitle: 'Dźwięk, obraz i ruch złożone w spójną całość.',
    items: [
      {
        type: 'Rolki biznesowe',
        year: '2026',
        title: 'UI/UX',
        tags: ['montaż', 'motion-design', 'sfx'],
        video: null,
      },
      {
        type: 'Rolki biznesowe',
        year: '2026',
        title: 'BRANDING',
        tags: ['montaż', 'motion-design', 'sfx'],
        video: null,
      },
      {
        type: 'Rolki biznesowe',
        year: '2026',
        title: 'DTP',
        tags: ['montaż', 'motion-design', 'sfx'],
        video: null,
      },
    ],
  },
];

// flatten for lightbox prev/next navigation, keep section label per item
const PROJECTS = SECTIONS.flatMap((section) =>
  section.items.map((item) => ({ ...item, sectionLabel: section.label }))
);

// --------------------------------------------------------------------------
// render portfolio
// --------------------------------------------------------------------------

function renderPortfolio() {
  const root = document.getElementById('portfolio-root');
  const frag = document.createDocumentFragment();
  let globalIndex = 0;

  SECTIONS.forEach((section) => {
    const sectionEl = document.createElement('div');
    sectionEl.className = 'portfolio-section';

    sectionEl.innerHTML = `
      <div class="portfolio-section__head reveal" data-reveal>
        <div class="portfolio-section__title-row">
          <div class="section-marker" aria-hidden="true"></div>
          <h2 class="portfolio-section__title">${section.label}</h2>
        </div>
        <p class="portfolio-section__subtitle">${section.subtitle}</p>
      </div>
    `;

    section.items.forEach((item) => {
      const projectIndex = globalIndex;
      globalIndex += 1;

      const itemEl = document.createElement('article');
      itemEl.className = 'portfolio-item reveal';
      itemEl.setAttribute('data-reveal', '');
      itemEl.setAttribute('data-reveal-delay', String((projectIndex % 3) * 80));

      itemEl.innerHTML = `
        <div class="portfolio-item__type">
          <span>${item.type}</span>
          <span>${item.year}</span>
        </div>
        <h3 class="portfolio-item__client">${item.title}</h3>
        <div class="portfolio-item__tags">
          ${item.tags.map((tag) => `<span class="pill">${tag}</span>`).join('')}
        </div>
        <div class="portfolio-item__grid"></div>
      `;

      const grid = itemEl.querySelector('.portfolio-item__grid');
      for (let i = 0; i < 4; i += 1) {
        const thumb = document.createElement('button');
        thumb.type = 'button';
        thumb.className = 'thumb';
        thumb.setAttribute('data-open-project', String(projectIndex));
        thumb.setAttribute('aria-label', `Otwórz projekt ${item.title} — kadr ${i + 1}`);
        thumb.innerHTML = `
          <span class="thumb__pattern" aria-hidden="true"></span>
          <span class="thumb__index" aria-hidden="true">0${i + 1}</span>
          <span class="thumb__overlay" aria-hidden="true">
            <span class="play-icon"><span></span></span>
          </span>
        `;
        grid.appendChild(thumb);
      }

      sectionEl.appendChild(itemEl);
    });

    frag.appendChild(sectionEl);
  });

  root.appendChild(frag);
}

// --------------------------------------------------------------------------
// scroll reveal
// --------------------------------------------------------------------------

function initReveal() {
  const targets = document.querySelectorAll('[data-reveal]');

  targets.forEach((el) => {
    const delay = el.getAttribute('data-reveal-delay');
    if (delay) el.style.setProperty('--reveal-delay', `${delay}ms`);
  });

  if (!('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
  );

  targets.forEach((el) => observer.observe(el));

  // IntersectionObserver only fires on a threshold *crossing*. An instant,
  // non-animated jump (hash deep-link, End key, scrollIntoView({behavior:
  // "instant"})) can move a target from "below the fold" to "already
  // scrolled past" between two frames without ever crossing the threshold,
  // so it never gets revealed. A rAF-throttled scroll/resize sweep catches
  // anything IO's edge-triggering missed.
  let sweepQueued = false;
  function sweep() {
    sweepQueued = false;
    document.querySelectorAll('[data-reveal]:not(.is-visible)').forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        el.classList.add('is-visible');
        observer.unobserve(el);
      }
    });
  }
  function queueSweep() {
    if (sweepQueued) return;
    sweepQueued = true;
    requestAnimationFrame(sweep);
  }
  window.addEventListener('scroll', queueSweep, { passive: true });
  window.addEventListener('resize', queueSweep);
  queueSweep();
}

// --------------------------------------------------------------------------
// lightbox / video overlay
// --------------------------------------------------------------------------

function initLightbox() {
  const lightbox = document.getElementById('lightbox');
  const videoWrap = lightbox.querySelector('.lightbox__video-wrap');
  const videoEl = document.getElementById('lb-video');
  const categoryEl = document.getElementById('lb-category');
  const titleEl = document.getElementById('lb-title');
  const tagsEl = document.getElementById('lb-tags');
  const indexEl = document.getElementById('lb-index');
  const totalEl = document.getElementById('lb-total');

  totalEl.textContent = String(PROJECTS.length);

  let currentIndex = 0;
  let lastFocused = null;

  function paint() {
    const project = PROJECTS[currentIndex];

    categoryEl.textContent = project.sectionLabel;
    titleEl.textContent = project.title;
    indexEl.textContent = String(currentIndex + 1);

    tagsEl.innerHTML = project.tags
      .map((tag) => `<span class="pill">${tag}</span>`)
      .join('');

    videoEl.pause();
    videoEl.removeAttribute('src');
    videoEl.load();

    if (project.video) {
      videoEl.src = project.video;
      videoWrap.classList.add('has-video');
      videoEl.play().catch(() => {});
    } else {
      videoWrap.classList.remove('has-video');
    }
  }

  function open(index) {
    currentIndex = index;
    lastFocused = document.activeElement;
    paint();
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    lightbox.querySelector('.lightbox__close').focus();
  }

  function close() {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    videoEl.pause();
    if (lastFocused) lastFocused.focus();
  }

  function step(delta) {
    currentIndex = (currentIndex + delta + PROJECTS.length) % PROJECTS.length;
    paint();
  }

  document.addEventListener('click', (e) => {
    const opener = e.target.closest('[data-open-project]');
    if (opener) {
      open(Number(opener.getAttribute('data-open-project')));
      return;
    }
    if (e.target.closest('[data-open-reel]')) {
      open(0);
      return;
    }
    if (e.target.closest('[data-close-lightbox]')) {
      close();
      return;
    }
    if (e.target.closest('[data-lb-prev]')) {
      step(-1);
      return;
    }
    if (e.target.closest('[data-lb-next]')) {
      step(1);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('is-open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
  });
}

// --------------------------------------------------------------------------
// init
// --------------------------------------------------------------------------

document.getElementById('year').textContent = new Date().getFullYear();

renderPortfolio();
initReveal();
initLightbox();
