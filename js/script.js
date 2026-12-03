// Portfolio Website - Main JavaScript

// Discord-inspired interactive features

// ========================================

// Utility Functions

// ========================================

// Debounce function for performance optimization

function debounce(func, wait) {

  let timeout;

  return function executedFunction(...args) {

    const later = () => {

      clearTimeout(timeout);

      func(...args);

    };

    clearTimeout(timeout);

    timeout = setTimeout(later, wait);

  };

}

// ========================================

// DOM Content Loaded

// ========================================

document.addEventListener('DOMContentLoaded', () => {

  initializePortfolio();

});

// ========================================

// Initialize Portfolio

// ========================================

function initializePortfolio() {

  // Load theme

  loadTheme();

  

  // Populate content

  populatePersonalInfo();

  populateEducation();

  populateSkillsCarousel();

  populateProjects();

  populateExperience();

  populateCertifications();

  // Initialize features

  initNavigation();

  initThemeToggle();

  initTypingAnimation();

  initScrollAnimations();

  initScrollTop();
  initScrollProgress();
  initAskAi();

  // Prevent iframe ghost clicks during scroll
  let isScrollingTimeout;
  window.addEventListener('scroll', () => {
    document.body.classList.add('is-scrolling');
    clearTimeout(isScrollingTimeout);
    isScrollingTimeout = setTimeout(() => {
      document.body.classList.remove('is-scrolling');
    }, 200);
  }, { passive: true });
  

  // Set current year

  document.getElementById('current-year').textContent = new Date().getFullYear();

}

// ========================================

// Theme Management

// ========================================

function loadTheme() {

  const theme = document.documentElement.getAttribute('data-theme') || 'dark';

  document.documentElement.setAttribute('data-theme', theme);

  updateThemeIcon(theme);

}

function initThemeToggle() {

  const themeToggle = document.getElementById('theme-toggle');

  

  themeToggle.addEventListener('click', () => {

    const currentTheme = document.documentElement.getAttribute('data-theme');

    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

    

    document.documentElement.setAttribute('data-theme', newTheme);

    localStorage.setItem('theme', newTheme);

    updateThemeIcon(newTheme);

  });

}

function updateThemeIcon(theme) {

  const icon = document.querySelector('#theme-toggle i');

  icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';

}

// ========================================

// Navigation

// ========================================

function initNavigation() {

  const hamburger = document.getElementById('hamburger');

  const navMenu = document.getElementById('nav-menu');

  const navLinks = document.querySelectorAll('.nav-link');

  const navbar = document.getElementById('navbar');

  

  // Hamburger menu toggle

  hamburger.addEventListener('click', () => {

    hamburger.classList.toggle('active');

    navMenu.classList.toggle('active');

  });

  

  // Close menu when clicking on a link

  navLinks.forEach(link => {

    link.addEventListener('click', () => {

      hamburger.classList.remove('active');

      navMenu.classList.remove('active');

    });

  });

  

  // Active link on scroll

  const sections = document.querySelectorAll('.section, .hero');

  

  window.addEventListener('scroll', debounce(() => {

    // Add scrolled class to navbar

    if (window.scrollY > 50) {

      navbar.classList.add('scrolled');

    } else {

      navbar.classList.remove('scrolled');

    }

    

    // Update active nav link

    let current = 'home';

    sections.forEach(section => {

      const sectionTop = section.offsetTop - 100;

      const sectionHeight = section.offsetHeight;

      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {

        current = section.getAttribute('id');

      }

    });

    

    navLinks.forEach(link => {

      link.classList.remove('active');

      if (link.getAttribute('href') === `#${current}`) {

        link.classList.add('active');

      }

    });

  }, 100));

}

// ========================================

// Populate Personal Information

// ========================================

function populatePersonalInfo() {

  const data = portfolioData.personal;

  

  // Hero section

  document.getElementById('hero-name').textContent = data.name;

  document.getElementById('hero-description').textContent = data.heroDescription;

  document.getElementById('nav-name').textContent = data.name;

  document.getElementById('footer-name').textContent = data.name;

  document.getElementById('footer-author').textContent = data.name;

  document.getElementById('download-resume').href = data.resumeLink;

  

  // Profile image

  const profileImage = document.getElementById('profile-image');

  profileImage.src = data.profileImage;

  

  // Social icons

  populateSocialIcons('hero-social', data.social);

  populateSocialIcons('contact-social', data.social);

  populateSocialIcons('footer-social', data.social);

  

  // About section

  document.getElementById('about-bio').textContent = data.bio;

  document.getElementById('about-objective').textContent = data.objective;

  

  // Info cards

  document.querySelector('#info-location .info-value').textContent = data.location;

  document.querySelector('#info-email .info-value').textContent = data.email;

  const telegramUrl = data.social.telegram;
  const telegramEl = document.querySelector('#info-telegram-link');
  telegramEl.textContent = '@tazimhossen001';
  telegramEl.href = telegramUrl;

  // Contact section

  document.querySelector('#contact-email .contact-value').textContent = data.email;

  document.querySelector('#contact-email .contact-value').href = `mailto:${data.email}`;

}

function populateSocialIcons(containerId, social) {

  const container = document.getElementById(containerId);

  const icons = {

    github: 'fa-brands fa-github',

    linkedin: 'fa-brands fa-linkedin',

    facebook: 'fa-brands fa-facebook',

    twitter: 'fa-brands fa-twitter',

    telegram: 'fa-brands fa-telegram',

    codeforces: 'fa-solid fa-code'

  };

  

  container.innerHTML = '';

  Object.entries(social).forEach(([platform, url]) => {

    const link = document.createElement('a');

    link.href = url;

    link.className = 'social-icon';

    link.target = '_blank';

    link.rel = 'noopener noreferrer';

    link.setAttribute('aria-label', platform);

    link.innerHTML = `<i class="${icons[platform]}"></i>`;

    container.appendChild(link);

  });

}

// ========================================

// Typing Animation

// ========================================

function initTypingAnimation() {

  const typingText = document.getElementById('typing-text');

  const roles = portfolioData.personal.tagline;

  let roleIndex = 0;

  let charIndex = 0;

  let isDeleting = false;

  

  function type() {

    const currentRole = roles[roleIndex];

    

    if (isDeleting) {

      typingText.textContent = currentRole.substring(0, charIndex - 1);

      charIndex--;

    } else {

      typingText.textContent = currentRole.substring(0, charIndex + 1);

      charIndex++;

    }

    

    let typeSpeed = isDeleting ? 50 : 100;

    

    if (!isDeleting && charIndex === currentRole.length) {

      typeSpeed = 2000; // Wait before deleting

      isDeleting = true;

    } else if (isDeleting && charIndex === 0) {

      isDeleting = false;

      roleIndex = (roleIndex + 1) % roles.length;

      typeSpeed = 500; // Wait before typing next role

    }

    

    setTimeout(type, typeSpeed);

  }

  

  type();

}

// ========================================

// Populate Education

// ========================================

function populateEducation() {

  const timeline = document.getElementById('education-timeline');

  timeline.innerHTML = '';

  

  portfolioData.education.forEach((edu, index) => {

    const item = document.createElement('div');

    item.className = 'education-item hidden-anim';

    item.style.transitionDelay = `${index * 0.1}s`;

    

    const achievementsList = edu.achievements.map(achievement => 

      `<li>${achievement}</li>`

    ).join('');

    

    item.innerHTML = `

      <div class="education-card">

        <div class="education-header">

          <div class="education-logo">${edu.logo}</div>

          <div class="education-info">

            <h3>${edu.degree}</h3>

            <p class="education-institution">${edu.institution}</p>

            <div class="education-meta">

              <span><i class="fas fa-calendar"></i> ${edu.duration}</span>

              <span><i class="fas fa-map-marker-alt"></i> ${edu.location}</span>

              ${edu.cgpa ? `<span class="education-cgpa"><i class="fas fa-star"></i> CGPA: ${edu.cgpa}</span>` : ''}

              ${edu.gpa ? `<span class="education-cgpa"><i class="fas fa-star"></i> GPA: ${edu.gpa}</span>` : ''}

              ${edu.group ? `<span><i class="fas fa-flask"></i> ${edu.group}</span>` : ''}

              ${edu.board ? `<span><i class="fas fa-university"></i> ${edu.board}</span>` : ''}

            </div>

          </div>

        </div>

        <div class="education-achievements">

          <ul>${achievementsList}</ul>

        </div>

      </div>

    `;

    

    timeline.appendChild(item);

  });

}

// ========================================

// ========================================
// Skills Wall (galaxy)
// ========================================
function populateSkillsCarousel() {
  const wall   = document.getElementById('skill-wall');
  const legend = document.getElementById('skill-legend');
  if (!wall) return;
  wall.innerHTML   = '';
  legend.innerHTML = '';

  const categories = {
    programming: { label: 'Languages',   icon: 'fa-solid fa-code',     color: '#8a6d1f' },
    frontend:    { label: 'Frontend',    icon: 'fa-brands fa-html5',   color: '#5b6e58' },
    mobile:      { label: 'Mobile',      icon: 'fa-brands fa-android', color: '#8a6a3f' },
    backend:     { label: 'Backend',     icon: 'fa-solid fa-server',   color: '#4f5d75' },
    database:    { label: 'Databases',   icon: 'fa-solid fa-database', color: '#6b5b3e' },
    tools:       { label: 'Tools',       icon: 'fa-solid fa-tools',    color: '#71685f' }
  };

  // Legend, only categories that actually have skills behind them
  Object.entries(categories).forEach(([cat, meta]) => {
    if (!portfolioData.skills[cat] || !portfolioData.skills[cat].length) return;
    const dot = document.createElement('div');
    dot.className = 'skill-legend-item';
    dot.innerHTML = `<span class="legend-dot" style="background:${meta.color}"></span><span>${meta.label}</span>`;
    legend.appendChild(dot);
  });

  // All skills flattened into wall
  let globalIndex = 0;
  Object.entries(categories).forEach(([cat, meta]) => {
    const skills = portfolioData.skills[cat];
    if (!skills || !skills.length) return;
    skills.forEach(skill => {
      const tag = document.createElement('div');
      tag.className = 'skill-tag';
      tag.style.setProperty('--tag-color', meta.color);
      tag.style.animationDelay = `${(globalIndex * 0.07) % 3}s`;
      tag.innerHTML = `
        <i class="${skill.icon}" style="color:${meta.color}"></i>
        <span>${skill.name}</span>
        ${skill.level ? `<em class="tag-level">${skill.level}</em>` : ''}
      `;
      // tooltip category on hover
      tag.title = meta.label;
      wall.appendChild(tag);
      globalIndex++;
    });
  });
}

// ========================================

function populateProjects() {

  const grid = document.getElementById('projects-grid');

  grid.innerHTML = '';

  

  portfolioData.projects.forEach((project, index) => {

    const card = document.createElement('div');
    card.className = `project-card hidden-anim ${project.isFlagship ? 'flagship-card' : ''} ${project.isLead ? 'project-lead' : ''}`;
    card.setAttribute('data-category', project.category.join(' '));
    card.style.transitionDelay = `${index * 0.1}s`;
    
    const techBadges = project.technologies.map(tech => 
      `<span class="tech-badge">${tech}</span>`
    ).join('');
    
    card.innerHTML = `
      <div class="project-image">
        <img src="${project.image}" alt="${project.title}" loading="lazy">
        <div class="project-overlay">
          ${project.docLink && project.docLink !== '#' ? `
          <a href="${project.docLink}" rel="noopener noreferrer" class="project-link" aria-label="${project.downloadLabel || 'View Documentation'}">
            <i class="fas ${project.downloadLabel ? 'fa-rocket' : 'fa-file-alt'}"></i>
          </a>
          ` : ''}
          ${project.github && project.github !== '#' ? `
          <a href="${project.github}" target="_blank" rel="noopener noreferrer" class="project-link" aria-label="View on GitHub">
            <i class="fab fa-github"></i>
          </a>
          ` : ''}
          ${project.live && project.live !== '#' ? `
          <a href="${project.live}" target="_blank" rel="noopener noreferrer" class="project-link" aria-label="${project.downloadLabel ? 'Download' : 'View live demo'}">
            <i class="fas ${project.downloadLabel ? 'fa-download' : 'fa-external-link-alt'}"></i>
          </a>
          ` : ''}
        </div>
      </div>
      <div class="project-content">
        <h3 class="project-title">
          ${project.title}
          ${project.isFlagship ? '<span class="flagship-badge"><i class="fas fa-star"></i> Flagship</span>' : ''}
        </h3>
        <p class="project-description">${project.description}</p>
        <div class="project-technologies">${techBadges}</div>
        <div class="project-actions">
          ${project.live && project.live !== '#' ? `<a href="${project.live}" target="_blank" rel="noopener noreferrer" class="project-action-btn btn-live"><i class="fas ${project.downloadLabel ? 'fa-download' : 'fa-external-link-alt'}"></i> ${project.downloadLabel || 'Live'}</a>` : ''}
          ${project.github && project.github !== '#' ? `<a href="${project.github}" target="_blank" rel="noopener noreferrer" class="project-action-btn btn-gh"><i class="fab fa-github"></i> Code</a>` : ''}
          ${project.docLink && project.docLink !== '#' ? `<a href="${project.docLink}" rel="noopener noreferrer" class="project-action-btn ${project.downloadLabel ? 'btn-product' : 'btn-doc'}"><i class="fas ${project.downloadLabel ? 'fa-rocket' : 'fa-file-alt'}"></i> ${project.downloadLabel || 'Docs'}</a>` : ''}
        </div>
      </div>
    `;

    

    grid.appendChild(card);

  });

}

// ========================================

// Populate Experience

// ========================================

function populateExperience() {

  const timeline = document.getElementById('experience-timeline');

  timeline.innerHTML = '';

  

  portfolioData.experience.forEach((exp, index) => {

    const item = document.createElement('div');

    item.className = 'experience-item hidden-anim';

    item.style.transitionDelay = `${index * 0.1}s`;

    

    const responsibilities = exp.responsibilities.map(resp => 

      `<li>${resp}</li>`

    ).join('');

    

    const techBadges = exp.technologies.map(tech => 

      `<span class="tech-badge">${tech}</span>`

    ).join('');

    

    item.innerHTML = `

      <div class="experience-card">

        <div class="experience-header">

          <h3 class="experience-role">${exp.role}</h3>

          <p class="experience-company">${exp.company}</p>

          <div class="experience-meta">

            <span><i class="fas fa-calendar"></i> ${exp.duration}</span>

            <span><i class="fas fa-map-marker-alt"></i> ${exp.location}</span>

            <span class="experience-type">${exp.type}</span>

          </div>

        </div>

        <div class="experience-responsibilities">

          <ul>${responsibilities}</ul>

        </div>

        <div class="experience-technologies">${techBadges}</div>

      </div>

    `;

    

    timeline.appendChild(item);

  });

}

// ========================================

// Populate Certifications

// ========================================

function populateCertifications() {

  const grid = document.getElementById('certifications-grid');

  grid.innerHTML = '';

  

  portfolioData.certifications.forEach((cert, index) => {

    const card = document.createElement('div');

    card.className = 'certification-card hidden-anim';

    card.style.transitionDelay = `${index * 0.1}s`;

    let linksHtml = '';

    if (cert.links && cert.links.length > 0) {

      linksHtml = cert.links.map(link =>

        `<a href="${link.url}" target="_blank" rel="noopener noreferrer" class="certification-link">${link.label} <i class="fas fa-arrow-right"></i></a>`

      ).join('');

    } else if (cert.credentialUrl && cert.credentialUrl !== '#') {

      linksHtml = `<a href="${cert.credentialUrl}" target="_blank" rel="noopener noreferrer" class="certification-link">View Profile <i class="fas fa-arrow-right"></i></a>`;

    }

    card.innerHTML = `

      <div class="certification-icon">

        <i class="${cert.icon}"></i>

      </div>

      <h3 class="certification-name">${cert.name}</h3>

      <p class="certification-issuer">${cert.issuer}</p>

      ${cert.date ? `<p class="certification-date">${cert.date}</p>` : ''}

      ${cert.description ? `<p class="certification-description">${cert.description}</p>` : ''}

      <div class="certification-links">${linksHtml}</div>

    `;

    grid.appendChild(card);

  });

}

// ========================================

// Scroll Animations (Intersection Observer)

// ========================================

function initScrollAnimations() {

  const observerOptions = {

    threshold: 0.1,

    rootMargin: '0px 0px -50px 0px'

  };

  

  const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        entry.target.classList.add('show-anim');

        observer.unobserve(entry.target);

      }

    });

  }, observerOptions);

  

  // Observe all animated elements

  document.querySelectorAll('.hidden-anim').forEach(el => {

    observer.observe(el);

  });

}

// ========================================

// Contact Form

// ========================================

// ========================================

// Scroll to Top Button

// ========================================

function initScrollProgress() {
  const bar = document.getElementById('scroll-progress');
  if (!bar) return;
  window.addEventListener('scroll', () => {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    const pct = total > 0 ? (window.scrollY / total) * 100 : 0;
    bar.style.width = pct + '%';
  }, { passive: true });
}

function initScrollTop() {

  const scrollTopBtn = document.getElementById('scroll-top');

  

  window.addEventListener('scroll', debounce(() => {

    if (window.scrollY > 500) {

      scrollTopBtn.classList.add('visible');

    } else {

      scrollTopBtn.classList.remove('visible');

    }

  }, 100));

  

  scrollTopBtn.addEventListener('click', () => {

    window.scrollTo({

      top: 0,

      behavior: 'smooth'

    });

  });

}

// ========================================

// Lazy Loading Images

// ========================================

// ========================================

// Keyboard Navigation Support

// ========================================

document.addEventListener('keydown', (e) => {

  // Escape key closes mobile menu

  if (e.key === 'Escape') {

    const hamburger = document.getElementById('hamburger');

    const navMenu = document.getElementById('nav-menu');

    if (navMenu.classList.contains('active')) {

      hamburger.classList.remove('active');

      navMenu.classList.remove('active');

    }

  }

});

// ========================================

// Console Message (optional - remove in production)

// ========================================

// console.log('%c👋 Hello, Developer!', 'font-size: 20px; font-weight: bold; color: #00D9FF;');

// console.log('%cLike what you see? Let\'s connect!', 'font-size: 14px; color: #10B981;');

// ========================================
// Populate Photos (carousel from manifest)
// ========================================

// ========================================
// Populate Videos
// ========================================

// ========================================
// Ask AI Shortcut
// ========================================
const ASK_AI_PROMPT = 'who is tazim hossen';

function copyTextSynchronously(text) {
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '-9999px';
    textarea.style.left = '-9999px';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.focus({ preventScroll: true });
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch (_) {
    return false;
  }
}

async function copyPromptToClipboard(text) {
  if (copyTextSynchronously(text)) {
    return true;
  }
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (_) {
      return false;
    }
  }
  return false;
}

function initAskAi() {
  const buttons = document.querySelectorAll('.ask-ai-btn');
  const statusEl = document.getElementById('ask-ai-status');
  if (!buttons.length || !statusEl) return;

  const encoded = encodeURIComponent(ASK_AI_PROMPT);
  const urlBuilders = {
    chatgpt: () => `https://chatgpt.com/?q=${encoded}`,
    claude: () => `https://claude.ai/new?q=${encoded}`,
    gemini: () => 'https://gemini.google.com/app',
    perplexity: () => `https://www.perplexity.ai/search?q=${encoded}`,
    deepseek: () => 'https://chat.deepseek.com/'
  };

  let resetTimer;

  buttons.forEach((btn) => {
    const id = btn.dataset.ai;
    if (id && urlBuilders[id]) {
      btn.href = urlBuilders[id]();
    }

    btn.addEventListener('click', async () => {
      if (btn.dataset.prefill === 'true') return;

      const copied = await copyPromptToClipboard(ASK_AI_PROMPT);
      if (copied) {
        statusEl.textContent = 'Prompt copied — paste with Ctrl+V';
        clearTimeout(resetTimer);
        resetTimer = setTimeout(() => {
          statusEl.textContent = '';
        }, 4000);
      }
    });
  });
}

