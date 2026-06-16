document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initRTL();
  initPasswordToggle();
  initMobileMenu();
  initHeaderScroll();
  initFixtureFilters();
  initFaqAccordion();
  initFormValidation();
  initScrollReveal();
  initBackToTop();
});

/* =============================================
   RTL LAYOUT MANAGER
   ============================================= */
function initRTL() {
  const rtlToggles = document.querySelectorAll('.rtl-toggle');
  const savedRTL = localStorage.getItem('rtl') === 'true';
  applyRTL(savedRTL);

  rtlToggles.forEach(toggle => {
    toggle.addEventListener('click', () => {
      const currentRTL = document.documentElement.getAttribute('dir') === 'rtl';
      applyRTL(!currentRTL);
    });
  });
}

function applyRTL(isRTL) {
  document.documentElement.setAttribute('dir', isRTL ? 'rtl' : 'ltr');
  localStorage.setItem('rtl', isRTL);
  const rtlToggles = document.querySelectorAll('.rtl-toggle');
  rtlToggles.forEach(toggle => {
    toggle.textContent = isRTL ? 'LTR' : 'RTL';
  });
}

/* =============================================
   PASSWORD TOGGLE MANAGER
   ============================================= */
function initPasswordToggle() {
  const toggleBtns = document.querySelectorAll('.toggle-password');
  toggleBtns.forEach(btn => {
    // Initial eye state
    btn.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
        <circle cx="12" cy="12" r="3"></circle>
      </svg>
    `;
    btn.title = "Show Password";

    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-target');
      const input = document.getElementById(targetId);
      if (!input) return;
      const isPassword = input.type === 'password';
      input.type = isPassword ? 'text' : 'password';

      if (isPassword) {
        btn.innerHTML = `
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
            <line x1="1" y1="1" x2="23" y2="23"></line>
          </svg>
        `;
        btn.title = "Hide Password";
      } else {
        btn.innerHTML = `
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
            <circle cx="12" cy="12" r="3"></circle>
          </svg>
        `;
        btn.title = "Show Password";
      }
    });
  });
}


/* =============================================
   THEME MANAGER (DARK / LIGHT MODE)
   ============================================= */
function initTheme() {
  const themeToggles = document.querySelectorAll('.theme-toggle');
  
  // Check local storage or system preference
  const savedTheme = localStorage.getItem('theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
    setTheme('dark');
  } else {
    setTheme('light');
  }

  themeToggles.forEach(toggle => {
    toggle.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      setTheme(newTheme);
    });
  });
}

function setTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
  
  // Update toggle button icons
  const themeToggles = document.querySelectorAll('.theme-toggle');
  themeToggles.forEach(toggle => {
    if (theme === 'dark') {
      toggle.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="5"></circle>
          <line x1="12" y1="1" x2="12" y2="3"></line>
          <line x1="12" y1="21" x2="12" y2="23"></line>
          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
          <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
          <line x1="1" y1="12" x2="3" y2="12"></line>
          <line x1="21" y1="12" x2="23" y2="12"></line>
          <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
          <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
        </svg>
      `;
      toggle.title = "Switch to Light Mode";
    } else {
      toggle.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
        </svg>
      `;
      toggle.title = "Switch to Dark Mode";
    }
  });
}

/* =============================================
   MOBILE NAVIGATION MENU
   ============================================= */
function initMobileMenu() {
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  if (!hamburger || !mobileMenu) return;

  hamburger.addEventListener('click', (e) => {
    e.stopPropagation();
    hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('open');
    document.body.classList.toggle('no-scroll', mobileMenu.classList.contains('open'));
  });

  // Close when clicking outside the menu contents
  document.addEventListener('click', (e) => {
    if (mobileMenu.classList.contains('open') && !mobileMenu.contains(e.target) && !hamburger.contains(e.target)) {
      hamburger.classList.remove('active');
      mobileMenu.classList.remove('open');
      document.body.classList.remove('no-scroll');
    }
  });

  // Close when clicking a link
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      mobileMenu.classList.remove('open');
      document.body.classList.remove('no-scroll');
    });
  });
}

/* =============================================
   HEADER SCROLL EFFECT
   ============================================= */
function initHeaderScroll() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  const handleScroll = () => {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Trigger initial state
}

/* =============================================
   FIXTURES & RESULTS FILTER TABS
   ============================================= */
function initFixtureFilters() {
  const fixtureTabs = document.querySelectorAll('.fixture-tab');
  const fixtureItems = document.querySelectorAll('.fixture-upcoming, .fixtures-table tr[data-team]');

  if (fixtureTabs.length === 0) return;

  fixtureTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Set active class on clicked tab
      fixtureTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const filterValue = tab.getAttribute('data-filter');

      // Filter elements
      fixtureItems.forEach(item => {
        // Table headers should always remain visible
        if (item.tagName === 'TR' && item.querySelector('th')) return;

        const itemTeam = item.getAttribute('data-team');
        if (filterValue === 'all' || itemTeam === filterValue) {
          item.style.display = '';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });
}

/* =============================================
   FAQ ACCORDION
   ============================================= */
function initFaqAccordion() {
  const faqQuestions = document.querySelectorAll('.faq-question');

  faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
      const item = question.closest('.faq-item');
      const isOpen = item.classList.contains('open');

      // Close all items first (accordion style)
      document.querySelectorAll('.faq-item').forEach(faqItem => {
        faqItem.classList.remove('open');
      });

      // Toggle current item
      if (!isOpen) {
        item.classList.add('open');
      }
    });
  });
}

/* =============================================
   FORM VALIDATION
   ============================================= */
function initFormValidation() {
  const forms = document.querySelectorAll('form');

  forms.forEach(form => {
    form.addEventListener('submit', (e) => {
      let isValid = true;
      const inputs = form.querySelectorAll('.form-control[required]');

      inputs.forEach(input => {
        if (!input.value.trim()) {
          showInputError(input, "This field is required.");
          isValid = false;
        } else if (input.type === 'email' && !validateEmail(input.value)) {
          showInputError(input, "Please enter a valid email address.");
          isValid = false;
        } else {
          clearInputError(input);
        }
      });

      if (!isValid) {
        e.preventDefault();
        // Scroll to first error
        const firstError = form.querySelector('.form-control.error');
        if (firstError) firstError.focus();
      } else {
        // If it's a demo submission (we have no backend), show success state
        e.preventDefault();
        showFormSuccess(form);
      }
    });

    // Realtime error clearing
    form.querySelectorAll('.form-control').forEach(input => {
      input.addEventListener('input', () => {
        if (input.value.trim()) {
          if (input.type === 'email' && !validateEmail(input.value)) {
            // Keep error if email remains invalid
          } else {
            clearInputError(input);
          }
        }
      });
    });
  });
}

function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email.toLowerCase());
}

function showInputError(input, message) {
  input.classList.add('error');
  let errorElement = input.parentNode.querySelector('.form-error');
  if (!errorElement) {
    errorElement = document.createElement('div');
    errorElement.className = 'form-error';
    input.parentNode.appendChild(errorElement);
  }
  errorElement.textContent = message;
  errorElement.style.display = 'block';
}

function clearInputError(input) {
  input.classList.remove('error');
  const errorElement = input.parentNode.querySelector('.form-error');
  if (errorElement) {
    errorElement.style.display = 'none';
  }
}

function showFormSuccess(form) {
  const originalContent = form.innerHTML;
  form.innerHTML = `
    <div style="text-align: center; padding: 2rem 0; animation: fadeIn var(--transition-base) forwards;">
      <div style="width: 64px; height: 64px; border-radius: 50%; background: var(--primary-glow); color: var(--primary); display: flex; align-items: center; justify-content: center; font-size: 2rem; margin: 0 auto 1.5rem;">
        ✓
      </div>
      <h3 style="margin-bottom: 0.5rem; color: var(--primary);">Submission Successful!</h3>
      <p style="color: var(--text-secondary); margin-bottom: 1.5rem;">Thank you for getting in touch. Our team will contact you shortly.</p>
      <button class="btn btn-primary btn-sm reset-form-btn">Back to Form</button>
    </div>
  `;

  const resetBtn = form.querySelector('.reset-form-btn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      form.innerHTML = originalContent;
      initFormValidation(); // Re-initialize validation
    });
  }
}

/* =============================================
   SCROLL REVEAL ANIMATIONS
   ============================================= */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal');

  const handleReveal = () => {
    const triggerBottom = window.innerHeight * 0.85;

    revealElements.forEach(el => {
      const elTop = el.getBoundingClientRect().top;

      if (elTop < triggerBottom) {
        el.classList.add('visible');
      }
    });
  };

  window.addEventListener('scroll', handleReveal);
  handleReveal(); // Trigger initial check
}

/* =============================================
   BACK TO TOP BUTTON
   ============================================= */
function initBackToTop() {
  const backToTopBtn = document.querySelector('.back-to-top');
  if (!backToTopBtn) return;

  const toggleBtnVisibility = () => {
    if (window.scrollY > 300) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  };

  window.addEventListener('scroll', toggleBtnVisibility);
  toggleBtnVisibility(); // Check initial scroll

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}
