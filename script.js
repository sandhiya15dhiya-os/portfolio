/* ==========================================================================
   Sandhiya C. Portfolio — Data, Scroll Choreography & Slow Image Reveal
   ========================================================================== */

const CORE_DOMAINS = [
  {
    number: '01',
    title: 'Cyber Security',
    summary: 'Defensive monitoring, threat detection, cloud security principles, encryption, and secure application design.',
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`,
    skills: [
      'Blue Team Threat Detection',
      'Cloud Security',
      'Endpoint & Activity Monitoring',
      'Homomorphic Encryption',
      'Network Security',
      'OWASP Top 10',
      'JWT & Role-Based Access Control',
      'Security Log Analysis',
      'Fraud Risk Scoring',
      'Linux Security'
    ]
  },
  {
    number: '02',
    title: 'Cloud Platforms',
    summary: 'Deploying resilient microservices, configuring cloud compute & access controls, and securing cloud storage.',
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>`,
    skills: [
      'AWS EC2',
      'AWS Cloud Practitioner',
      'IAM & Access Policies',
      'Cloud Storage Security',
      'Render Cloud Hosting',
      'Microservice Deployment',
      'Linux Server Administration',
      'Cloud Computing Architecture'
    ]
  },
  {
    number: '03',
    title: 'Full-Stack Development (Python)',
    summary: 'Designing clean REST APIs, modern responsive interfaces, and data-backed Python web applications.',
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
    skills: [
      'Python',
      'FastAPI',
      'Flask',
      'REST API Development',
      'Async Programming',
      'React.js',
      'JavaScript',
      'HTML5 & CSS3',
      'Tailwind CSS',
      'Responsive UI',
      'PostgreSQL',
      'MongoDB',
      'Gemini API Integration'
    ]
  },
  {
    number: '04',
    title: 'DevOps & Observability',
    summary: 'Automating container builds, continuous delivery pipelines, and real-time infrastructure telemetry.',
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/><path d="m7 11 3-3 3 3 4-4"/></svg>`,
    skills: [
      'Docker',
      'Docker Compose',
      'Jenkins CI/CD',
      'Prometheus',
      'Grafana Dashboards',
      'Automated Deployments',
      'Git & GitHub',
      'Linux CLI',
      'VS Code',
      'JSON & Scripting'
    ]
  }
];

const PROJECTS = [
  {
    title: 'SkillPath — AI Learning Platform',
    domain: 'Full-Stack',
    period: 'May – Jun 2026',
    description: 'Structured domain-wise learning platform featuring interactive quizzes, real-time progress tracking, and Gemini API-powered certification and career roadmap recommendations tailored to user interests.',
    tech: ['React', 'Flask', 'MongoDB', 'JavaScript', 'Gemini API', 'Render'],
    github: 'https://github.com/sandhiya15dhiya-os/SkillPath'
  },
  {
    title: 'Mini Jira — Project Management Tool',
    domain: 'Full-Stack',
    period: 'Nov – Dec 2025',
    description: 'Full-stack collaborative sprint and task management system featuring JWT authentication, role-based access control, drag-and-drop Kanban boards, comments, notifications, and an analytics dashboard.',
    tech: ['React', 'Tailwind CSS', 'FastAPI', 'PostgreSQL', 'JWT', 'GitHub'],
    github: 'https://github.com/sandhiya15dhiya-os/MINI-JIRA-'
  },
  {
    title: 'FraudShield — End-to-End Pipeline',
    domain: 'DevOps & Cloud',
    period: 'Cloud & CI/CD',
    description: 'Real-time banking fraud detection microservice built with Python Flask, combining rule-based risk scoring and Account Trust Profiling — containerized with Docker and auto-deployed to AWS EC2 via Jenkins CI/CD.',
    tech: ['Python', 'Flask', 'Docker', 'Docker Compose', 'Jenkins', 'AWS EC2'],
    github: 'https://github.com/sandhiya15dhiya-os'
  },
  {
    title: 'Unified Blue Team Threat Detection',
    domain: 'Cyber Security',
    period: 'Defensive SecOps',
    description: 'Unified blue-team threat detection solution designed to monitor security telemetry, flag suspicious activity patterns, and surface actionable alerts for faster defensive triage.',
    tech: ['Python', 'Blue Team Ops', 'Threat Detection', 'Security Monitoring', 'Linux'],
    github: 'https://github.com/sandhiya15dhiya-os/Unified-Blue-Team-Threat-Detection'
  },
  {
    title: 'Enterprise Monitoring System',
    domain: 'DevOps & Cloud',
    period: 'Observability Stack',
    description: 'Production-style infrastructure and service observability pipeline built with Prometheus metrics collection and interactive Grafana dashboards for live health monitoring and incident visibility.',
    tech: ['Prometheus', 'Grafana', 'Docker', 'Linux', 'Metrics & Alerting'],
    github: 'https://github.com/sandhiya15dhiya-os/Enterprise-Monitoring-System-dev'
  },
  {
    title: 'Suspicious Desktop Behaviour Recorder',
    domain: 'Cyber Security',
    period: 'Endpoint Security',
    description: 'Endpoint monitoring tool that tracks and records anomalous desktop actions and suspicious activity trails to aid behavioral auditing and security investigation workflows.',
    tech: ['Python', 'Endpoint Security', 'Activity Logging', 'OS Monitoring'],
    github: 'https://github.com/sandhiya15dhiya-os/Suspicious-Desktop-Behaviour-Recorder'
  },
  {
    title: 'Smart Attendance System (Mobile & ESP32)',
    domain: 'IoT & Security',
    period: 'Published · 2025',
    description: 'Automated IoT attendance architecture integrating ESP32 microcontrollers with mobile connectivity for tamper-resistant real-time attendance capture. Published in the Journal of Advances Research in IoT Security.',
    tech: ['ESP32', 'Mobile Integration', 'IoT Security', 'Embedded Systems'],
    github: 'https://github.com/sandhiya15dhiya-os/Smart-Attendance-System-using-ESP32-and-mobile-',
    certPreview: {
      src: 'assets/certificates/pub-smart-attendance-esp32.jpg',
      title: 'Smart Attendance System Using Mobile and ESP32',
      meta: 'HBRP Publication — Journal of Advances Research in IoT Security (Vol. 01, Issue 03, 2025)'
    }
  }
];

const JOURNEY = [
  {
    date: 'February 2026',
    type: 'Job Simulation',
    title: 'Cyber Job Simulation',
    org: 'Deloitte (via Forage)',
    bullets: [
      'Completed practical hands-on cybersecurity simulation tasks aligned with enterprise defensive security engagements.',
      'Analyzed security telemetry and incident scenarios to identify anomalies and recommend structured remediation steps.',
      'Strengthened foundational workflows across threat investigation, log triage, and stakeholder communication.'
    ],
    cert: {
      src: 'assets/certificates/cert-deloitte-cyber-sim.jpg',
      title: 'Deloitte — Cyber Job Simulation',
      meta: 'Certificate of Completion · Issued February 10, 2026 (Forage)'
    }
  },
  {
    date: 'February 2026',
    type: 'Competition Award',
    title: '2nd Position — Code Debugging',
    org: 'Dr. SNS College of Technology, Coimbatore',
    bullets: [
      'Secured 2nd place in an inter-collegiate technical Code Debugging event against competing engineering teams.',
      'Rapidly diagnosed logic flaws, edge-case failures, and runtime defects under timed competition constraints.'
    ]
  },
  {
    date: 'April – May 2025',
    type: 'Published Research',
    title: 'Author — 3 Peer-Reviewed Technical Publications',
    org: 'IJSREM Journal & HBRP Publication',
    bullets: [
      'Published research on Securing Cloud Storage Using Homomorphic Encryption (IJSREM, Vol. 09 Issue 04).',
      'Published research on Real Time Security Monitoring with ML and Sending Alerts (IJSREM, Vol. 09 Issue 05).',
      'Published manuscript on Smart Attendance System Using Mobile and ESP32 (Journal of Advances Research in IoT Security, Vol. 01 Issue 03).'
    ]
  }
];

const PUBLICATIONS = [
  {
    title: 'Securing Cloud Storage Using Homomorphic Encryption',
    journal: 'IJSREM Journal',
    details: 'Volume 09, Issue 04 · April 2025',
    doi: 'DOI: 10.55041/IJSREM43782',
    image: 'assets/certificates/pub-homomorphic-encryption.jpg'
  },
  {
    title: 'Real Time Security Monitoring with ML And Sending Alerts',
    journal: 'IJSREM Journal',
    details: 'Volume 09, Issue 05 · May 2025',
    doi: 'DOI: 10.55041/IJSREM48720',
    image: 'assets/certificates/pub-ml-security-monitoring.jpg'
  },
  {
    title: 'Smart Attendance System Using Mobile and ESP32',
    journal: 'HBRP · IoT Security',
    details: 'Journal of Advances Research in IoT Security · Vol. 01, Issue 03 · 2025',
    doi: 'HBRP Publication Pvt. Ltd.',
    image: 'assets/certificates/pub-smart-attendance-esp32.jpg'
  }
];

const CERTIFICATIONS = [
  {
    title: 'Cyber Security and Privacy',
    issuer: 'NPTEL · IIT Madras (12-Week Course)',
    date: 'Jul – Oct 2026',
    badge: 'ELITE · 72%',
    elite: true,
    image: 'assets/certificates/cert-nptel-cyber-security.jpg'
  },
  {
    title: 'Cyber Job Simulation',
    issuer: 'Deloitte (Forage)',
    date: 'Feb 2026',
    badge: 'Cyber Security',
    image: 'assets/certificates/cert-deloitte-cyber-sim.jpg'
  },
  {
    title: 'AWS Cloud Practitioner Essentials',
    issuer: 'AWS Training & Certification',
    date: 'Jun 2026',
    badge: 'Cloud Platform',
    image: 'assets/certificates/cert-aws-cloud-practitioner.jpg'
  },
  {
    title: 'Cloud Computing',
    issuer: 'NPTEL · IIT Kharagpur (12-Week Course)',
    date: 'Jul – Oct 2025',
    badge: 'Cloud Platform',
    image: 'assets/certificates/cert-nptel-cloud-computing.jpg'
  },
  {
    title: 'Introduction to Cloud Security',
    issuer: 'Great Learning',
    date: 'Jul 2025',
    badge: 'Cloud Security',
    image: 'assets/certificates/cert-cloud-security-greatlearning.jpg'
  },
  {
    title: 'Introduction to Python',
    issuer: 'Infosys Springboard',
    date: 'May 2025',
    badge: 'Python',
    image: 'assets/certificates/cert-python-infosys.jpg'
  },
  {
    title: 'Data Science for Engineers',
    issuer: 'NPTEL · IIT Madras (8-Week Course)',
    date: 'Jan – Mar 2025',
    badge: 'NPTEL',
    image: 'assets/certificates/cert-nptel-data-science.jpg'
  },
  {
    title: 'PowerBI Workshop',
    issuer: 'OfficeMaster',
    date: 'Jul 2025',
    badge: 'Workshop',
    image: 'assets/certificates/cert-powerbi-officemaster.jpg'
  }
];

/* --------------------------------------------------------------------------
   Render Functions (With Staggered Delays & Slow Image Reveal Wrappers)
   -------------------------------------------------------------------------- */

function renderDomains() {
  const container = document.getElementById('domainsGrid');
  if (!container) return;

  container.innerHTML = CORE_DOMAINS.map((domain, idx) => `
    <article class="bento-card spotlight-card domain-card reveal reveal-up" style="--delay: ${idx * 100}ms">
      <div class="domain-head">
        <div class="domain-icon" aria-hidden="true">${domain.icon}</div>
        <span class="domain-num">DOMAIN ${domain.number}</span>
      </div>
      <div>
        <h3 class="domain-title">${domain.title}</h3>
        <p class="domain-summary">${domain.summary}</p>
      </div>
      <div class="tag-list">
        ${domain.skills.map((skill) => `<span class="skill-tag">${skill}</span>`).join('')}
      </div>
    </article>
  `).join('');
}

let activeFilter = 'All';

function renderProjectFilters() {
  const bar = document.getElementById('projectFilters');
  if (!bar) return;

  const categories = ['All', ...new Set(PROJECTS.map((p) => p.domain))];
  bar.innerHTML = categories.map((cat) => {
    const count = cat === 'All' ? PROJECTS.length : PROJECTS.filter((p) => p.domain === cat).length;
    const isActive = cat === activeFilter;
    return `
      <button
        type="button"
        class="filter-btn ${isActive ? 'active' : ''}"
        role="tab"
        aria-selected="${isActive}"
        data-category="${cat}"
      >${cat} (${count})</button>
    `;
  }).join('');

  bar.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.category;
      renderProjectFilters();
      renderProjects(true);
    });
  });
}

function renderProjects(instant = false) {
  const container = document.getElementById('projectsGrid');
  if (!container) return;

  const list = activeFilter === 'All'
    ? PROJECTS
    : PROJECTS.filter((p) => p.domain === activeFilter);

  container.innerHTML = list.map((project, idx) => `
    <article class="bento-card spotlight-card project-card reveal reveal-up ${instant ? 'in-view' : ''}" style="--delay: ${instant ? 0 : idx * 90}ms">
      <div class="project-top">
        <span class="project-domain-pill">${project.domain}</span>
        <span class="project-period">${project.period}</span>
      </div>
      <h3 class="project-title">${project.title}</h3>
      <p class="project-desc">${project.description}</p>
      <div class="project-tech">
        ${project.tech.map((item) => `<span class="tech-chip">${item}</span>`).join('')}
      </div>
      <div class="project-actions">
        <a href="${project.github}" target="_blank" rel="noopener noreferrer" class="project-link project-link-primary">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.09 3.29 9.4 7.86 10.92.58.11.79-.25.79-.55 0-.27-.01-1.18-.02-2.14-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .96-.31 3.16 1.18a11 11 0 0 1 5.76 0c2.2-1.49 3.16-1.18 3.16-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.26 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .31.21.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>
          <span>View Code</span>
        </a>
        ${project.certPreview ? `
          <button
            type="button"
            class="project-link project-link-secondary js-open-cert"
            data-src="${project.certPreview.src}"
            data-title="${project.certPreview.title}"
            data-meta="${project.certPreview.meta}"
          >
            <span>Publication Certificate</span>
          </button>
        ` : ''}
      </div>
    </article>
  `).join('');

  bindLightboxTriggers(container);
  initSpotlightCards(container);
  if (!instant) observeReveals(container);
}

function renderJourney() {
  const container = document.getElementById('journeyTimeline');
  if (!container) return;

  container.innerHTML = JOURNEY.map((item, idx) => `
    <article class="bento-card spotlight-card journey-card reveal reveal-up" style="--delay: ${idx * 110}ms">
      <div class="journey-meta">
        <span class="journey-date">${item.date}</span>
        <span class="journey-type">${item.type}</span>
      </div>
      <div class="journey-body">
        <h3>${item.title}</h3>
        <p class="journey-org">${item.org}</p>
        <ul class="journey-bullets">
          ${item.bullets.map((b) => `<li>${b}</li>`).join('')}
        </ul>
        ${item.cert ? `
          <button
            type="button"
            class="btn btn-sm btn-outline journey-cert-btn js-open-cert"
            data-src="${item.cert.src}"
            data-title="${item.cert.title}"
            data-meta="${item.cert.meta}"
          >View Certificate</button>
        ` : ''}
      </div>
    </article>
  `).join('');

  bindLightboxTriggers(container);
}

function renderPublications() {
  const container = document.getElementById('publicationsGrid');
  if (!container) return;

  container.innerHTML = PUBLICATIONS.map((pub, idx) => `
    <article class="bento-card spotlight-card pub-card reveal reveal-scale" style="--delay: ${idx * 120}ms">
      <button
        type="button"
        class="cert-thumb-btn js-open-cert"
        data-src="${pub.image}"
        data-title="${pub.title}"
        data-meta="${pub.journal} · ${pub.details} · ${pub.doi}"
        aria-label="Inspect publication certificate for ${pub.title}"
      >
        <div class="cert-thumb-frame img-reveal-wrap img-shimmer">
          <img src="${pub.image}" alt="${pub.title} publication certificate" class="slow-img" loading="lazy" />
          <span class="cert-zoom-badge">Preview</span>
        </div>
      </button>
      <div class="pub-content">
        <span class="pub-journal">${pub.journal}</span>
        <h3 class="pub-title">${pub.title}</h3>
        <p class="pub-meta">${pub.details}</p>
        <span class="pub-doi">${pub.doi}</span>
      </div>
    </article>
  `).join('');

  bindLightboxTriggers(container);
}

function renderCertifications() {
  const container = document.getElementById('certsGrid');
  if (!container) return;

  container.innerHTML = CERTIFICATIONS.map((cert, idx) => `
    <article class="bento-card spotlight-card cert-card reveal reveal-up" style="--delay: ${(idx % 4) * 90}ms">
      ${cert.image ? `
        <button
          type="button"
          class="cert-thumb-btn js-open-cert"
          data-src="${cert.image}"
          data-title="${cert.title}"
          data-meta="${cert.issuer} · ${cert.date}"
          aria-label="Inspect ${cert.title} certificate"
        >
          <div class="cert-thumb-frame img-reveal-wrap img-shimmer">
            <img src="${cert.image}" alt="${cert.title} certificate" class="slow-img" loading="lazy" />
            <span class="cert-zoom-badge">View</span>
          </div>
        </button>
      ` : `
        <div class="cert-placeholder" aria-hidden="true">
          <div class="cert-placeholder-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>
          </div>
          <span class="cert-placeholder-tag">Verified Credential</span>
        </div>
      `}
      <div class="cert-body">
        <div class="cert-badge-row">
          <span class="cert-pill ${cert.elite ? 'cert-pill-elite' : ''}">${cert.badge}</span>
          <span class="cert-date">${cert.date}</span>
        </div>
        <h4 class="cert-title">${cert.title}</h4>
        <p class="cert-issuer">${cert.issuer}</p>
      </div>
    </article>
  `).join('');

  bindLightboxTriggers(container);
}

/* --------------------------------------------------------------------------
   Interactive Controls & Animations
   -------------------------------------------------------------------------- */

function initDevCardTabs() {
  const tabs = document.querySelectorAll('.dev-tab');
  const panes = document.querySelectorAll('.dev-pane');

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });
      panes.forEach((pane) => {
        const match = pane.id === `pane-${target}`;
        pane.classList.toggle('active', match);
        pane.hidden = !match;
      });
    });
  });
}

function initMobileMenu() {
  const toggle = document.getElementById('navToggle');
  const drawer = document.getElementById('mobileDrawer');
  if (!toggle || !drawer) return;

  const closeDrawer = () => {
    toggle.setAttribute('aria-expanded', 'false');
    drawer.hidden = true;
  };

  toggle.addEventListener('click', () => {
    const isOpen = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!isOpen));
    drawer.hidden = isOpen;
  });

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeDrawer);
  });
}

function initScrollEffects() {
  const progress = document.getElementById('scrollProgress');
  const header = document.getElementById('siteHeader');
  const backToTop = document.getElementById('backToTop');

  const onScroll = () => {
    const scrollTop = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const pct = maxScroll > 0 ? Math.min(100, (scrollTop / maxScroll) * 100) : 0;

    if (progress) progress.style.width = `${pct}%`;
    if (header) header.classList.toggle('scrolled', scrollTop > 16);
    if (backToTop) backToTop.classList.toggle('visible', scrollTop > 460);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

function initActiveNavSpy() {
  const navLinks = Array.from(document.querySelectorAll('.primary-nav .nav-link'));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if (!sections.length) return;

  const setActive = (id) => {
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === id);
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActive(`#${entry.target.id}`);
        }
      });
    },
    { rootMargin: '-28% 0px -60% 0px', threshold: 0 }
  );

  sections.forEach((sec) => observer.observe(sec));

  window.addEventListener(
    'scroll',
    () => {
      if (window.scrollY < 180) setActive('#home');
    },
    { passive: true }
  );
}

/* Scroll-Triggered Reveal Choreography */
let revealObserver;

function observeReveals(root = document) {
  const items = root.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('in-view'));
    return;
  }

  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );
  }

  items.forEach((el) => revealObserver.observe(el));
}

/* Slow Cinematic Blur-to-Sharp Image Reveal on Scroll */
function initSlowImageReveals(root = document) {
  const images = root.querySelectorAll('img.slow-img');

  const revealImg = (img) => {
    const wrap = img.closest('.img-reveal-wrap');
    const finish = () => {
      // Slight intentional cinematic beat so the slow blur-to-sharp reveal is visibly smooth
      setTimeout(() => {
        img.classList.add('img-loaded');
        if (wrap) {
          wrap.classList.remove('img-shimmer');
          wrap.classList.add('img-done');
        }
      }, 180);
    };

    if (img.complete && img.naturalWidth > 0) {
      finish();
    } else {
      img.addEventListener('load', finish, { once: true });
      img.addEventListener('error', finish, { once: true });
    }
  };

  if (!('IntersectionObserver' in window)) {
    images.forEach(revealImg);
    return;
  }

  const imgObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          revealImg(entry.target);
          imgObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px 40px 0px' }
  );

  images.forEach((img) => imgObserver.observe(img));
}

/* Smooth Count-Up Animation for Hero Stats */
function initCountUps() {
  const counters = document.querySelectorAll('.count-up');
  if (!counters.length) return;

  const animate = (el) => {
    const target = parseFloat(el.dataset.target);
    const decimals = parseInt(el.dataset.decimals || '0', 10);
    const suffix = el.dataset.suffix || '';
    const duration = 1200;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const val = target * eased;
      el.textContent = `${decimals > 0 ? val.toFixed(decimals) : Math.round(val)}${suffix}`;
      if (progress < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animate(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 }
  );

  counters.forEach((el) => observer.observe(el));
}

/* Mouse-Tracking Card Spotlight */
function initSpotlightCards(root = document) {
  root.querySelectorAll('.spotlight-card').forEach((card) => {
    if (card.dataset.spotlightBound) return;
    card.dataset.spotlightBound = '1';
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    });
  });
}

/* Lightbox */
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxTitle = document.getElementById('lightboxTitle');
const lightboxMeta = document.getElementById('lightboxMeta');
const lightboxOpenRaw = document.getElementById('lightboxOpenRaw');

function openLightbox(src, title, meta) {
  if (!lightbox) return;
  lightboxImg.src = src;
  lightboxImg.alt = title;
  lightboxTitle.textContent = title;
  lightboxMeta.textContent = meta || '';
  lightboxOpenRaw.href = src;
  lightbox.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  if (!lightbox) return;
  lightbox.hidden = true;
  lightboxImg.src = '';
  document.body.style.overflow = '';
}

function bindLightboxTriggers(root = document) {
  root.querySelectorAll('.js-open-cert').forEach((btn) => {
    btn.addEventListener('click', () => {
      openLightbox(btn.dataset.src, btn.dataset.title, btn.dataset.meta);
    });
  });
}

function initLightbox() {
  document.getElementById('lightboxClose')?.addEventListener('click', closeLightbox);
  document.getElementById('lightboxBackdrop')?.addEventListener('click', closeLightbox);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox && !lightbox.hidden) closeLightbox();
  });
}

function initCopyEmail() {
  const btn = document.getElementById('copyEmailBtn');
  if (!btn) return;
  const label = btn.querySelector('span');

  btn.addEventListener('click', async () => {
    const email = btn.dataset.email;
    try {
      await navigator.clipboard.writeText(email);
      if (label) label.textContent = 'Email Copied!';
      setTimeout(() => {
        if (label) label.textContent = 'Copy Email';
      }, 2200);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  });
}

/* 3-Phase Stylish "Sandhiya C" Intro Preloader */
function initPreloader() {
  const preloader = document.getElementById('preloader');
  if (!preloader) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) {
    preloader.remove();
    return;
  }

  document.body.style.overflow = 'hidden';
  let finished = false;

  const finish = () => {
    if (finished) return;
    finished = true;
    preloader.classList.add('phase-fadeout');
    document.body.style.overflow = '';
    setTimeout(() => preloader.remove(), 650);
  };

  setTimeout(() => {
    if (!finished) preloader.classList.add('phase-reveal');
  }, 1250);

  setTimeout(finish, 2650);

  // Allow instant skip on click or Escape
  preloader.addEventListener('click', finish, { once: true });
  document.addEventListener(
    'keydown',
    (e) => {
      if (e.key === 'Escape') finish();
    },
    { once: true }
  );
}

/* Typewriter / Cycling Role Headline */
function initTypewriter() {
  const el = document.getElementById('typingText');
  if (!el) return;

  const phrases = [
    'Python Full-Stack Developer',
    'Cyber Security Enthusiast',
    'Cloud & AWS Builder',
    'DevOps & Monitoring Engineer',
    'Published Security Researcher'
  ];

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) {
    el.textContent = phrases[0];
    return;
  }

  let phraseIndex = 0;
  let charIndex = phrases[0].length;
  let isDeleting = false;

  const tick = () => {
    const current = phrases[phraseIndex];

    if (!isDeleting) {
      if (charIndex < current.length) {
        charIndex += 1;
        el.textContent = current.slice(0, charIndex);
        setTimeout(tick, 95);
      } else {
        isDeleting = true;
        setTimeout(tick, 2000);
      }
    } else if (charIndex > 0) {
      charIndex -= 1;
      el.textContent = current.slice(0, charIndex);
      setTimeout(tick, 48);
    } else {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      setTimeout(tick, 320);
    }
  };

  // Begin cycling cleanly right after intro settles
  setTimeout(() => {
    isDeleting = true;
    tick();
  }, 3000);
}

/* Concentric Ring-Ring Pointer Ripple Canvas */
function initRippleCursor() {
  const canvas = document.getElementById('rippleCanvas');
  if (!canvas) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  resize();
  window.addEventListener('resize', resize, { passive: true });

  const ripples = [];
  let lastSpawn = 0;

  const spawnRipple = (x, y, boost = false) => {
    ripples.push({
      x,
      y,
      radius: boost ? 6 : 2,
      maxRadius: boost ? 165 : 135,
      alpha: boost ? 0.58 : 0.42,
      speed: boost ? 3.2 : 2.6,
      fade: boost ? 0.01 : 0.0085,
      triple: boost
    });

    while (ripples.length > 18) {
      ripples.shift();
    }
  };

  window.addEventListener(
    'mousemove',
    (e) => {
      const now = performance.now();
      if (now - lastSpawn >= 48) {
        lastSpawn = now;
        spawnRipple(e.clientX, e.clientY, false);
      }
    },
    { passive: true }
  );

  window.addEventListener(
    'touchmove',
    (e) => {
      const touch = e.touches[0];
      if (!touch) return;
      const now = performance.now();
      if (now - lastSpawn >= 65) {
        lastSpawn = now;
        spawnRipple(touch.clientX, touch.clientY, false);
      }
    },
    { passive: true }
  );

  window.addEventListener(
    'click',
    (e) => {
      spawnRipple(e.clientX, e.clientY, true);
    },
    { passive: true }
  );

  const render = () => {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    for (let i = ripples.length - 1; i >= 0; i -= 1) {
      const r = ripples[i];
      r.radius += r.speed;
      r.alpha -= r.fade;

      if (r.alpha <= 0 || r.radius >= r.maxRadius) {
        ripples.splice(i, 1);
        continue;
      }

      // Outer Cyan Ring
      ctx.beginPath();
      ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
      ctx.lineWidth = 1.8;
      ctx.strokeStyle = `rgba(34, 211, 238, ${r.alpha.toFixed(3)})`;
      ctx.stroke();

      // Inner Emerald Concentric Ring (80% radius)
      ctx.beginPath();
      ctx.arc(r.x, r.y, r.radius * 0.78, 0, Math.PI * 2);
      ctx.lineWidth = 1.1;
      ctx.strokeStyle = `rgba(52, 211, 153, ${(r.alpha * 0.62).toFixed(3)})`;
      ctx.stroke();

      // Extra 3rd core ring on click pulse
      if (r.triple) {
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius * 0.54, 0, Math.PI * 2);
        ctx.lineWidth = 1;
        ctx.strokeStyle = `rgba(56, 189, 248, ${(r.alpha * 0.45).toFixed(3)})`;
        ctx.stroke();
      }
    }

    requestAnimationFrame(render);
  };

  requestAnimationFrame(render);
}

/* Initialize */
document.addEventListener('DOMContentLoaded', () => {
  initPreloader();
  initTypewriter();
  initRippleCursor();

  renderDomains();
  renderProjectFilters();
  renderProjects(false);
  renderJourney();
  renderPublications();
  renderCertifications();

  initDevCardTabs();
  initMobileMenu();
  initScrollEffects();
  initActiveNavSpy();
  initLightbox();
  initCopyEmail();
  initSpotlightCards(document);
  observeReveals(document);
  initSlowImageReveals(document);
  initCountUps();
});
