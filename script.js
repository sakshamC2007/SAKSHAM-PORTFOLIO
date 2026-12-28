// Smooth rubber-band overscroll bounce on desktop/mobile
const mainEl = document.querySelector('main');
if (mainEl) {
  let pull = 0;
  let rafId = null;

  const resetPull = () => {
    mainEl.style.transition = 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)';
    mainEl.style.transform = 'translateY(0px)';
    pull = 0;
  };

  window.addEventListener('wheel', (e) => {
    const atTop = window.scrollY <= 0 && e.deltaY < 0;
    const atBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 1 &&
      e.deltaY > 0;

    if (atTop || atBottom) {
      mainEl.style.transition = 'none';
      // Dampen the pull so it feels elastic, capped at 36px
      pull = Math.max(-36, Math.min(36, pull - e.deltaY * 0.18));
      mainEl.style.transform = `translateY(${pull}px)`;

      clearTimeout(rafId);
      rafId = setTimeout(resetPull, 90);
    }
  }, { passive: true });
}
document.addEventListener('DOMContentLoaded', () => {
  // =========================================
  // 1. Project Data
  // =========================================
  const projects = [
    {
      id: 'levelpage',
      title: 'LevelPage (AccessAble AI)',
      category: 'web',
      categoryLabel: 'Web & Apps',
      summary:
        'Multi-sensory web document reader adapting PDFs and scanned notes with English/Hindi OCR, OpenDyslexic fonts, Bionic Reading, and Text-to-Speech.',
      description:
        'Built during a 12-hour hackathon sprint to make dense academic PDFs and scanned handwritten notes accessible for neurodivergent readers. Combines server-side PDF extraction and Tesseract OCR with real-time browser typography controls and synchronized Web Speech synthesis.',
      stack: ['Python', 'Flask', 'PyMuPDF', 'Tesseract OCR', 'JavaScript'],
      highlights: [
        'Dual-language OCR pipeline supporting both English and Hindi scanned documents.',
        'Real-time Bionic Reading & OpenDyslexic font toggles without page reloads.',
        'Client-side Web Speech API narration with adjustable reading speed.'
      ],
      mediaType: 'placeholder',
      mediaSrc: 'assets/levelpage-demo.png',
      liveUrl: 'https://build-just-push-arb.onrender.com',
      repoUrl: 'https://github.com/satyamkashyap08/BUILD-JUST-PUSH'
    },
    {
      id: 'pocketpulse',
      title: 'PocketPulse — Personal Finance & Expense Tracker',
      category: 'web',
      categoryLabel: 'Web & Apps',
      summary:
        'Multi-page personal finance and expense-tracking web app with interactive charts comparing ideal budget targets against actual spending.',
      description:
        'Built a clean, privacy-first personal finance web application that lets users log daily transactions, organize budgets across categories, and visualize actual versus ideal spending patterns through interactive client-side graphs without external payment dependencies.',
      stack: ['HTML5', 'CSS3', 'JavaScript', 'Data Visualization', 'LocalStorage'],
      highlights: [
        'Interactive visual graphs comparing ideal budget allocations against actual spending.',
        'Multi-page navigation flow with categorized expense logging and instant balance updates.',
        'Zero payment-gateway bloat—fast, self-contained client-side financial tracking.'
      ],
      mediaType: 'placeholder',
      mediaSrc: 'assets/pocketpulse-demo.png',
      liveUrl: 'https://fintech-app-7jot.onrender.com',
      repoUrl: 'https://github.com/sakshamC2007/FINTECH-APP'
    },
    {
      id: 'focusflow',
      title: 'FocusFlow — Botanical Focus & Task Timer',
      category: 'web',
      categoryLabel: 'Web & Apps',
      summary:
        'Botanical-themed focus timer, task planner, and session analytics web app featuring animated SVG lifecycle visuals and ambient soundscapes.',
      description:
        'Designed and built a distraction-free productivity suite combining Pomodoro intervals, task tracking, and daily focus statistics. Features custom caterpillar-to-butterfly SVG animations, ambient audio controls, and clean per-user local storage without pre-populated clutter.',
      stack: ['HTML5', 'CSS3', 'JavaScript', 'SVG Animation', 'Web Audio'],
      highlights: [
        'Interactive focus timer paired with custom caterpillar-to-butterfly lifecycle SVG transitions.',
        'Zero-clutter initial state with isolated client-side session stats and task persistence.',
        'Modular vanilla JS architecture with built-in ambient soundscape toggles.'
      ],
      mediaType: 'placeholder',
      mediaSrc: 'assets/focusflow-demo.png',
      liveUrl: 'https://focus-app-focusflow.onrender.com',
      repoUrl: 'https://github.com/sakshamC2007/Focus-app-FocusFlow-'
    },
    {
      id: 'tcs-consultant-portfolio',
      title: 'Engineering Consultant Portfolio (TCS)',
      category: 'web',
      categoryLabel: 'Web & Apps',
      summary:
        'Custom responsive portfolio web application designed and delivered for a Senior Engineering Consultant at Tata Consultancy Services.',
      description:
        'End-to-end client web build translating enterprise engineering experience, domain expertise, and technical leadership into a fast, responsive, and search-ready personal brand website.',
      stack: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI', 'SEO'],
      highlights: [
        'Structured executive case studies and domain highlights tailored for enterprise consulting.',
        'Clean mobile-first layout with fast load times and zero heavy framework overhead.',
        'Delivered complete frontend build alongside aligned professional profile copy.'
      ],
      mediaType: 'placeholder',
      mediaSrc: 'assets/client-portfolio.png',
      liveUrl: 'https://mkc-portfolio.onrender.com',
      repoUrl: ''
    },
    {
      id: 'gesture-controller',
      title: 'Computer-Vision Gesture Controller',
      category: 'ai',
      categoryLabel: 'AI & Computer Vision',
      summary:
        'Real-time webcam hand-tracking pipeline using OpenCV and MediaPipe to map hand landmarks into low-latency keyboard controls.',
      description:
        'A real-time computer-vision input bridge that tracks 21 hand landmarks per frame over a standard webcam and translates finger distances and gestures into OS-level keyboard events for hands-free game control.',
      stack: ['Python', 'OpenCV', 'MediaPipe', 'NumPy', 'pynput'],
      highlights: [
        'Sub-30ms frame processing loop using MediaPipe Hands landmark detection.',
        'Configurable gesture thresholds to prevent accidental key triggers.',
        'Tested live on PC gaming workflows with visual landmark overlay debugging.'
      ],
      mediaType: 'placeholder',
      mediaSrc: 'assets/gesture-demo.mp4',
      liveUrl: '',
      repoUrl: ''
    },
    {
      id: 'esp8266-telemetry',
      title: 'ESP8266 Serial & Telemetry Bridge',
      category: 'systems',
      categoryLabel: 'Security & Hardware',
      summary:
        'Microcontroller-to-PC serial communication bridge built with ESP8266 and PySerial for real-time hardware monitoring and sensor logging.',
      description:
        'Developed during hands-on IoT/AI workshop tracks to stream structured sensor packets from an ESP8266 microcontroller over UART/Serial into a Python processing script for anomaly checks and telemetry logging.',
      stack: ['ESP8266', 'Arduino C++', 'Python', 'PySerial', 'IoT'],
      highlights: [
        'Structured serial packet framing between ESP8266 firmware and Python host.',
        'Live telemetry parsing with threshold alerts for abnormal sensor spikes.',
        'Modular architecture adaptable for local ML inference pipelines.'
      ],
      mediaType: 'placeholder',
      mediaSrc: 'assets/esp8266-setup.jpg',
      liveUrl: '',
      repoUrl: ''
    }
  ];

  // =========================================
  // 2. Render Project Cards & Category Filter
  // =========================================
  const projectGrid = document.getElementById('project-grid');
  const filterButtons = document.querySelectorAll('.filter-btn');

  function buildMediaHTML(project, isModal = false) {
    if (project.mediaType === 'video') {
      return `<video src="${project.mediaSrc}" autoplay loop muted playsinline ${isModal ? 'controls' : ''}></video>`;
    }
    if (project.mediaType === 'image') {
      return `<img src="${project.mediaSrc}" alt="${project.title} preview" loading="lazy" />`;
    }
    return '';
  }

  function renderProjects(filter = 'all') {
    if (!projectGrid) return;

    const filtered = filter === 'all'
      ? projects
      : projects.filter(p => p.category === filter);

    projectGrid.innerHTML = filtered.map(project => {
      const mediaHTML = project.mediaType !== 'placeholder'
        ? `<div class="card-media">${buildMediaHTML(project, false)}</div>`
        : '';
      const tagsHTML = project.stack.map(tech => `<span class="tag">${tech}</span>`).join('');

      return `
        <article class="project-card" data-id="${project.id}" tabindex="0" role="button" aria-label="Open details for ${project.title}">
          ${mediaHTML}
          <div class="card-body">
            <div class="card-top">
              <span class="card-category">${project.categoryLabel}</span>
              <span class="card-arrow" title="View project details">↗</span>
            </div>
            <h3>${project.title}</h3>
            <p>${project.summary}</p>
            <div class="tag-list">${tagsHTML}</div>
          </div>
        </article>
      `;
    }).join('');

    projectGrid.querySelectorAll('.project-card').forEach(card => {
      card.addEventListener('click', () => openProjectModal(card.dataset.id));
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
        card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
      });
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openProjectModal(card.dataset.id);
        }
      });
    });
  }

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderProjects(btn.dataset.filter);
    });
  });

  // =========================================
  // 3. Project Detail Modal
  // =========================================
  const projectModal = document.getElementById('project-modal');
  const closeModalBtn = document.getElementById('close-modal');
  const closeModalSecondaryBtn = document.getElementById('close-modal-secondary');

  function openProjectModal(projectId) {
    const project = projects.find(p => p.id === projectId);
    if (!project || !projectModal) return;

    const modalCat = document.getElementById('modal-category');
    const modalTitle = document.getElementById('modal-title');
    const modalDesc = document.getElementById('modal-description');
    const modalMedia = document.getElementById('modal-media');
    const highlightsList = document.getElementById('modal-highlights');
    const tagsContainer = document.getElementById('modal-tags');
    const liveLink = document.getElementById('modal-live-link');
    const repoLink = document.getElementById('modal-repo-link');

    if (modalCat) modalCat.textContent = project.categoryLabel;
    if (modalTitle) modalTitle.textContent = project.title;
    if (modalDesc) modalDesc.textContent = project.description;

    if (modalMedia) {
      if (project.mediaType === 'placeholder') {
        modalMedia.style.display = 'none';
        modalMedia.innerHTML = '';
      } else {
        modalMedia.style.display = 'flex';
        modalMedia.innerHTML = buildMediaHTML(project, true);
      }
    }

    if (highlightsList) {
      highlightsList.innerHTML = project.highlights.map(item => `<li>${item}</li>`).join('');
    }

    if (tagsContainer) {
      tagsContainer.innerHTML = project.stack.map(tech => `<span class="tag">${tech}</span>`).join('');
    }

    if (liveLink) {
      if (project.liveUrl) {
        liveLink.href = project.liveUrl;
        liveLink.classList.remove('hidden');
      } else {
        liveLink.classList.add('hidden');
      }
    }

    if (repoLink) {
      if (project.repoUrl) {
        repoLink.href = project.repoUrl;
        repoLink.classList.remove('hidden');
      } else {
        repoLink.classList.add('hidden');
      }
    }

    projectModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeProjectModal() {
    if (!projectModal) return;
    projectModal.classList.add('hidden');
    document.body.style.overflow = '';
  }

  if (closeModalBtn) closeModalBtn.addEventListener('click', closeProjectModal);
  if (closeModalSecondaryBtn) closeModalSecondaryBtn.addEventListener('click', closeProjectModal);
  if (projectModal) {
    projectModal.addEventListener('click', (e) => {
      if (e.target === projectModal) closeProjectModal();
    });
  }

  // =========================================
  // 4. Copy Email with Button Feedback
  // =========================================
  function copyEmail(email, triggerBtn = null) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).catch(() => {});
    }

    if (triggerBtn) {
      const labelTarget = triggerBtn.querySelector('span') || triggerBtn;
      const originalText = labelTarget.textContent;
      labelTarget.textContent = 'Copied ✓';
      setTimeout(() => {
        labelTarget.textContent = originalText;
      }, 2000);
    }
  }

  ['copy-email-hero', 'copy-email-footer'].forEach(id => {
    const btn = document.getElementById(id);
    if (btn) {
      btn.addEventListener('click', () => copyEmail(btn.dataset.email, btn));
    }
  });

  // =========================================
  // 5. Command Palette (Ctrl+K / Cmd+K)
  // =========================================
  const cmdModal = document.getElementById('cmd-modal');
  const cmdTrigger = document.getElementById('cmd-trigger');
  const cmdInput = document.getElementById('cmd-input');
  const cmdResults = document.getElementById('cmd-results');

  const commands = [
    { label: 'Go to Projects & Builds', shortcut: 'SEC 01', action: () => scrollToSection('#projects') },
    { label: 'Go to Education & Milestones', shortcut: 'SEC 02', action: () => scrollToSection('#education') },
    { label: 'Go to Technical Stack', shortcut: 'SEC 03', action: () => scrollToSection('#skills') },
    { label: 'Go to Contact', shortcut: 'SEC 04', action: () => scrollToSection('#contact') },
    { label: 'Switch Dark / Light Theme', shortcut: 'THEME', action: () => toggleTheme() },
    { label: 'Copy Email Address', shortcut: 'EMAIL', action: () => copyEmail('sakshamc2707@gmail.com', document.getElementById('copy-email-hero')) },
    { label: 'Open GitHub Profile', shortcut: 'LINK', action: () => window.open('https://github.com/sakshamC2007', '_blank', 'noopener,noreferrer')},
    { label: 'Open LinkedIn Profile', shortcut: 'LINK', action: () =>window.open('https://www.linkedin.com/in/saksham-chauhan-564a623b9', '_blank', 'noopener,noreferrer')}
  ];

  function scrollToSection(selector) {
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }

  function renderCommands(query = '') {
    if (!cmdResults) return;
    const filtered = commands.filter(cmd =>
      cmd.label.toLowerCase().includes(query.toLowerCase())
    );

    cmdResults.innerHTML = filtered.map((cmd, idx) => `
      <button type="button" class="cmd-item" data-index="${idx}">
        <span>${cmd.label}</span>
        <span class="mono-muted">${cmd.shortcut}</span>
      </button>
    `).join('');

    cmdResults.querySelectorAll('.cmd-item').forEach((item, idx) => {
      item.addEventListener('click', () => {
        filtered[idx].action();
        closeCommandPalette();
      });
    });
  }

  function openCommandPalette() {
    if (!cmdModal || !cmdInput) return;
    cmdModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    cmdInput.value = '';
    renderCommands();
    setTimeout(() => cmdInput.focus(), 40);
  }

  function closeCommandPalette() {
    if (!cmdModal) return;
    cmdModal.classList.add('hidden');
    document.body.style.overflow = '';
  }

  if (cmdTrigger) cmdTrigger.addEventListener('click', openCommandPalette);
  if (cmdInput) cmdInput.addEventListener('input', (e) => renderCommands(e.target.value));
  if (cmdModal) {
    cmdModal.addEventListener('click', (e) => {
      if (e.target === cmdModal) closeCommandPalette();
    });
  }

  // =========================================
  // 6. Theme Toggle (Circular Spread Animation)
  // =========================================
  const themeToggleBtn = document.getElementById('theme-toggle');
  const themeToggleLabel = document.getElementById('theme-toggle-label');

  function applyTheme(theme) {
    if (theme === 'light') {
      document.documentElement.setAttribute('data-theme', 'light');
      if (themeToggleLabel) themeToggleLabel.textContent = 'Dark';
    } else {
      document.documentElement.removeAttribute('data-theme');
      if (themeToggleLabel) themeToggleLabel.textContent = 'Light';
    }
    try {
      localStorage.setItem('saksham-theme', theme);
    } catch (e) {}
  }

  function toggleTheme(event) {
    const current = document.documentElement.getAttribute('data-theme') || 'dark';
    const nextTheme = current === 'dark' ? 'light' : 'dark';

    // Fallback for browsers that do not support View Transitions
    if (!document.startViewTransition) {
      applyTheme(nextTheme);
      return;
    }

    const rect = themeToggleBtn ? themeToggleBtn.getBoundingClientRect() : null;
    const x = event && event.clientX ? event.clientX : rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
    const y = event && event.clientY ? event.clientY : rect ? rect.top + rect.height / 2 : 0;

    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const transition = document.startViewTransition(() => {
      applyTheme(nextTheme);
    });

    transition.ready.then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${endRadius}px at ${x}px ${y}px)`
          ]
        },
        {
          duration: 600,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          pseudoElement: '::view-transition-new(root)'
        }
      );
    });
  }

  // Sync label on load
  applyTheme(document.documentElement.getAttribute('data-theme') || 'dark');

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', (e) => toggleTheme(e));
  }

  // =========================================
  // 7. Brand Button & Global Keyboard Shortcuts
  // =========================================
  const brandNavBtn = document.getElementById('brand-nav-btn');
  if (brandNavBtn) {
    brandNavBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (cmdModal && !cmdModal.classList.contains('hidden')) {
        closeCommandPalette();
      } else {
        openCommandPalette();
      }
    }
    if (e.key === 'Escape') {
      closeProjectModal();
      closeCommandPalette();
    }
  });

  // Initial render
  renderProjects('all');
});
