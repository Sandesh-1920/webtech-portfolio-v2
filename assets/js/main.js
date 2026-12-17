
(function () {
  'use strict';

  // =========================================================
  // PORTFOLIO PAGES
  // =========================================================

  const SITE_PAGES = [
    {
      title: 'Home',
      url: 'index.html',
      keywords: 'avani timmanagoudar roll no 109 usn 01fe25bcs012 division a web tech portfolio full stack',
      desc: 'Main portfolio landing page.'
    },
    {
      title: 'About Me',
      url: 'about-me.html',
      keywords: 'about me avani cse department bio sql git',
      desc: 'Academic details and full-stack background.'
    },
    {
      title: 'Learning',
      url: 'learning.html',
      keywords: 'learning technologies responsive web design react node express sql',
      desc: 'Overview of web technologies.'
    },
    {
      title: 'Learning - HTML',
      url: 'learning/html.html',
      keywords: 'html structure attributes lists forms links images',
      desc: 'HTML fundamentals and examples.'
    },
    {
      title: 'Learning - CSS',
      url: 'learning/css.html',
      keywords: 'css styling colors fonts borders margins',
      desc: 'CSS styling techniques and examples.'
    },
    {
      title: 'Learning - JavaScript',
      url: 'learning/javascript.html',
      keywords: 'javascript variables functions loops dom',
      desc: 'JavaScript concepts and projects.'
    },
    {
      title: 'Learning - Node.js',
      url: 'learning/node-js.html',
      keywords: 'node express mysql api crud',
      desc: 'Node.js architecture and REST API.'
    },
    {
      title: 'Learning - React.js',
      url: 'learning/react-js.html',
      keywords: 'react components jsx state props hooks',
      desc: 'React.js concepts and applications.'
    },
    {
      title: 'Assignments',
      url: 'assignments.html',
      keywords: 'assignments evaluation travel booking apartment management',
      desc: 'Course assignments overview.'
    },
    {
      title: 'Evaluation 1',
      url: 'assignments/evaluation-1.html',
      keywords: 'evaluation 1 travel package booking portal',
      desc: 'Online Travel Package Booking Portal.'
    },
    {
      title: 'Eval 2',
      url: 'assignments/eval-2.html',
      keywords: 'eval 2 apartment maintenance node express mysql',
      desc: 'Apartment Maintenance Management Application.'
    },
    {
      title: 'Skills',
      url: 'skills.html',
      keywords: 'skills html css javascript node react sql',
      desc: 'Technical skills and web development.'
    },
    {
      title: 'Projects',
      url: 'projects.html',
      keywords: 'projects result analysis react modules',
      desc: 'Result Analysis using React.'
    },
    {
      title: 'Contact',
      url: 'contact.html',
      keywords: 'contact email avani timmanagoudar',
      desc: 'Contact information and email.'
    }
  ];

  // =========================================================
  // ROOT PATH DETECTION
  // =========================================================

  const path = window.location.pathname;

  const inferredPrefix =
    path.includes('/learning/') ||
    path.includes('/assignments/')
      ? '../'
      : '';

  const rootPrefix =
    typeof window.PORTFOLIO_ROOT === 'string'
      ? window.PORTFOLIO_ROOT
      : inferredPrefix;

  // =========================================================
  // STICKY HEADER
  // =========================================================

  const header = document.querySelector('.site-header');

  if (header) {
    const updateScroll = () => {
      header.classList.toggle('scrolled', window.scrollY > 24);
    };

    window.addEventListener('scroll', updateScroll, {
      passive: true
    });

    updateScroll();
  }

  // =========================================================
  // DROPDOWN NAVIGATION
  // =========================================================

  const dropdownToggles =
    document.querySelectorAll('.dropdown-toggle');

  dropdownToggles.forEach((toggle) => {
    const parent = toggle.closest('.nav-item');

    if (!parent) return;

    toggle.setAttribute('aria-haspopup', 'true');
    toggle.setAttribute('aria-expanded', 'false');

    toggle.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopPropagation();

      const isOpen = parent.classList.contains('open');

      document.querySelectorAll('.nav-item.open').forEach((item) => {
        item.classList.remove('open');

        const link = item.querySelector('.dropdown-toggle');

        if (link) {
          link.setAttribute('aria-expanded', 'false');
        }
      });

      if (!isOpen) {
        parent.classList.add('open');
        toggle.setAttribute('aria-expanded', 'true');
      }
    });

    toggle.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        parent.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.focus();
      }
    });
  });

  document.addEventListener('click', () => {
    document.querySelectorAll('.nav-item.open').forEach((item) => {
      item.classList.remove('open');

      const toggle = item.querySelector('.dropdown-toggle');

      if (toggle) {
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  });

  // =========================================================
  // MOBILE MENU
  // =========================================================

  const mobileBtn =
    document.querySelector('.mobile-menu-btn');

  const navLinks =
    document.querySelector('.nav-links');

  if (mobileBtn && navLinks) {

    mobileBtn.setAttribute('aria-expanded', 'false');

    mobileBtn.addEventListener('click', (event) => {
      event.stopPropagation();

      const isOpen =
        navLinks.classList.toggle('mobile-open');

      mobileBtn.setAttribute(
        'aria-expanded',
        String(isOpen)
      );
    });

    // Close mobile menu after clicking a navigation link
    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {

        if (!link.classList.contains('dropdown-toggle')) {
          navLinks.classList.remove('mobile-open');

          mobileBtn.setAttribute('aria-expanded', 'false');
        }
      });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', (event) => {
      if (
        !navLinks.contains(event.target) &&
        !mobileBtn.contains(event.target)
      ) {
        navLinks.classList.remove('mobile-open');
        mobileBtn.setAttribute('aria-expanded', 'false');
      }
    });

    // Close menu using Escape
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        navLinks.classList.remove('mobile-open');
        mobileBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // =========================================================
  // SEARCH MODAL
  // =========================================================

  const searchBtn =
    document.querySelector('.search-btn');

  if (searchBtn) {

    const overlay = document.createElement('div');

    overlay.className = 'search-overlay';

    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', 'Search portfolio');

    overlay.innerHTML = `
      <div class="search-modal">

        <div class="search-input-wrap">

          <svg width="18" height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#64748b"
            stroke-width="2">

            <circle cx="11" cy="11" r="8"></circle>

            <line
              x1="21"
              y1="21"
              x2="16.65"
              y2="16.65">
            </line>

          </svg>

          <input
            type="search"
            id="portfolio-search-input"
            aria-label="Search portfolio"
            placeholder="Search pages, projects, skills, Roll No, USN..."
          />

          <button
            type="button"
            class="search-close-btn"
            aria-label="Close search">
            &times;
          </button>

        </div>

        <ul
          class="search-results"
          id="portfolio-search-results">
        </ul>

      </div>
    `;

    document.body.appendChild(overlay);

    const input =
      overlay.querySelector('#portfolio-search-input');

    const resultsList =
      overlay.querySelector('#portfolio-search-results');

    const closeBtn =
      overlay.querySelector('.search-close-btn');

    // Search results
    const renderResults = (query) => {

      const q = query.trim().toLowerCase();

      const matches = q
        ? SITE_PAGES.filter((page) =>
            page.title.toLowerCase().includes(q) ||
            page.keywords.toLowerCase().includes(q) ||
            page.desc.toLowerCase().includes(q)
          )
        : SITE_PAGES;

      resultsList.replaceChildren();

      if (!matches.length) {

        const li = document.createElement('li');

        li.textContent = 'No matching pages found.';

        li.style.padding = '14px 18px';
        li.style.color = '#475569';

        resultsList.appendChild(li);

        return;
      }

      matches.forEach((page) => {

        const li = document.createElement('li');

        const link = document.createElement('a');

        link.href = rootPrefix + page.url;

        const title = document.createElement('div');

        title.className = 'search-result-title';
        title.textContent = page.title;

        const description = document.createElement('div');

        description.className = 'search-result-desc';
        description.textContent = page.desc;

        link.appendChild(title);
        link.appendChild(description);

        li.appendChild(link);

        resultsList.appendChild(li);
      });
    };

    const openSearch = () => {

      overlay.classList.add('open');

      renderResults('');

      input.focus();
    };

    const closeSearch = () => {

      overlay.classList.remove('open');

      searchBtn.focus();
    };

    searchBtn.addEventListener('click', openSearch);

    closeBtn.addEventListener('click', closeSearch);

    input.addEventListener('input', (event) => {
      renderResults(event.target.value);
    });

    overlay.addEventListener('click', (event) => {

      if (event.target === overlay) {
        closeSearch();
      }
    });

    document.addEventListener('keydown', (event) => {

      if (event.key === 'Escape' &&
          overlay.classList.contains('open')) {
        closeSearch();
      }
    });
  }

  // =========================================================
  // COPY CODE BUTTONS
  // =========================================================

  document.querySelectorAll('.copy-code-btn').forEach((btn) => {

    btn.addEventListener('click', async (event) => {

      event.stopPropagation();

      const codeCard = btn.closest('.code-card');

      const pre = codeCard
        ? codeCard.querySelector('pre')
        : null;

      if (!pre) return;

      const code = pre.innerText;

      const originalText = btn.textContent;

      const markCopied = () => {

        btn.textContent = 'Copied!';

        setTimeout(() => {
          btn.textContent = originalText;
        }, 1500);
      };

      try {

        if (navigator.clipboard &&
            navigator.clipboard.writeText) {

          await navigator.clipboard.writeText(code);

        } else {

          const area = document.createElement('textarea');

          area.value = code;

          area.style.position = 'fixed';
          area.style.opacity = '0';

          document.body.appendChild(area);

          area.select();

          const successful =
            document.execCommand('copy');

          document.body.removeChild(area);

          if (!successful) {
            throw new Error('Copy failed');
          }
        }

        markCopied();

      } catch (error) {

        console.error('Unable to copy code:', error);

        btn.textContent = 'Copy failed';

        setTimeout(() => {
          btn.textContent = originalText;
        }, 1500);
      }
    });
  });

  // =========================================================
  // INFORMATION FLOATING BUTTON
  // =========================================================

  const infoFab =
    document.querySelector('.site-info-fab');

  if (infoFab) {

    const infoBtn =
      infoFab.querySelector('.info-fab-btn');

    if (infoBtn) {

      infoBtn.setAttribute('aria-expanded', 'false');

      infoBtn.addEventListener('click', (event) => {

        event.stopPropagation();

        const isOpen =
          infoFab.classList.toggle('open');

        infoBtn.setAttribute(
          'aria-expanded',
          String(isOpen)
        );
      });

      document.addEventListener('click', () => {

        infoFab.classList.remove('open');

        infoBtn.setAttribute('aria-expanded', 'false');
      });

      document.addEventListener('keydown', (event) => {

        if (event.key === 'Escape') {

          infoFab.classList.remove('open');

          infoBtn.setAttribute('aria-expanded', 'false');
        }
      });
    }
  }

  // =========================================================
  // AUTOMATIC FOOTER
  // =========================================================

  if (!document.querySelector('.site-footer')) {

    const footer = document.createElement('footer');

    footer.className = 'site-footer';

    footer.innerHTML = `
      <div class="site-footer-inner">

        <div>
          <strong>Avani Timmanagoudar</strong>
          &bull; Roll No: 109
          &bull; USN: 01fe25bcs012
          &bull; Division: A (CSE)
        </div>

        <nav class="footer-links" aria-label="Footer navigation">

          <a href="${rootPrefix}index.html">Home</a>

          <a href="${rootPrefix}about-me.html">About Me</a>

          <a href="${rootPrefix}learning.html">Learning</a>

          <a href="${rootPrefix}assignments.html">Assignments</a>

          <a href="${rootPrefix}skills.html">Skills</a>

          <a href="${rootPrefix}projects.html">Projects</a>

          <a href="${rootPrefix}contact.html">Contact</a>

        </nav>

      </div>
    `;

    const main =
      document.querySelector('main.page-main');

    if (main && main.parentNode) {

      main.parentNode.insertBefore(
        footer,
        main.nextSibling
      );

    } else {

      document.body.appendChild(footer);
    }
  }

  // =========================================================
  // END OF PORTFOLIO JAVASCRIPT
  // =========================================================

})();
