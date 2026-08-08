/**
 * Viola Property Management LLC - Interactive Application Logic
 * Wholly Owned Subsidiary of QuickWiz LLC
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initThemeToggle();
  initRevenueEstimator();
  initPropertyFilter();
  initPortalTabs();
  initFAQAccordion();
  initModals();
});

/* Navbar Scroll Handling */
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  const mobileToggle = document.querySelector('.mobile-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      const isExpanded = navLinks.style.display === 'flex';
      navLinks.style.display = isExpanded ? 'none' : 'flex';
      if (!isExpanded) {
        navLinks.style.flexDirection = 'column';
        navLinks.style.position = 'absolute';
        navLinks.style.top = '100%';
        navLinks.style.left = '0';
        navLinks.style.width = '100%';
        navLinks.style.background = 'rgba(9, 13, 22, 0.95)';
        navLinks.style.padding = '1.5rem';
        navLinks.style.borderBottom = '1px solid var(--border-color)';
      }
    });
  }
}

/* Theme Toggle (Dark/Light Mode) */
function initThemeToggle() {
  const themeBtn = document.getElementById('theme-toggle');
  if (!themeBtn) return;

  const savedTheme = localStorage.getItem('viola_theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  themeBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('viola_theme', newTheme);
    updateThemeIcon(newTheme);
  });

  function updateThemeIcon(theme) {
    themeBtn.innerHTML = theme === 'light' ? '🌙' : '☀️';
    themeBtn.setAttribute('aria-label', theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode');
  }
}

/* Management Fee & Revenue Estimator Engine */
function initRevenueEstimator() {
  const rentSlider = document.getElementById('rent-slider');
  const unitsSlider = document.getElementById('units-slider');
  const rentDisplay = document.getElementById('rent-display');
  const unitsDisplay = document.getElementById('units-display');
  
  const grossDisplay = document.getElementById('calc-gross');
  const feeDisplay = document.getElementById('calc-fee');
  const netDisplay = document.getElementById('calc-net');

  const tierOptions = document.querySelectorAll('.tier-option');
  let selectedRate = 0.08; // Default 8% Full-Service

  if (!rentSlider || !unitsSlider) return;

  function calculateYield() {
    const rent = parseFloat(rentSlider.value);
    const units = parseInt(unitsSlider.value, 10);

    rentDisplay.textContent = `$${rent.toLocaleString()}/mo`;
    unitsDisplay.textContent = `${units} ${units === 1 ? 'Property' : 'Properties'}`;

    const grossAnnual = rent * units * 12;
    const annualFee = grossAnnual * selectedRate;
    const netProfit = grossAnnual - annualFee;

    grossDisplay.textContent = `$${Math.round(grossAnnual).toLocaleString()}`;
    feeDisplay.textContent = `$${Math.round(annualFee).toLocaleString()}`;
    netDisplay.textContent = `$${Math.round(netProfit).toLocaleString()}`;
  }

  rentSlider.addEventListener('input', calculateYield);
  unitsSlider.addEventListener('input', calculateYield);

  tierOptions.forEach(option => {
    option.addEventListener('click', () => {
      tierOptions.forEach(o => o.classList.remove('selected'));
      option.classList.add('selected');
      selectedRate = parseFloat(option.getAttribute('data-rate'));
      calculateYield();
    });
  });

  calculateYield();
}

/* Property Listings Filter */
function initPropertyFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const propertyCards = document.querySelectorAll('.property-card');

  if (!filterBtns.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      propertyCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.style.display = 'flex';
          card.style.opacity = '1';
        } else {
          card.style.display = 'none';
          card.style.opacity = '0';
        }
      });
    });
  });
}

/* Interactive Portal Showcase Tabs */
function initPortalTabs() {
  const tabBtns = document.querySelectorAll('.portal-tab-btn');
  const tabContents = document.querySelectorAll('.portal-tab-content');

  if (!tabBtns.length) return;

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      tabContents.forEach(c => c.style.display = 'none');

      btn.classList.add('active');
      const targetId = btn.getAttribute('data-target');
      const targetContent = document.getElementById(targetId);
      if (targetContent) {
        targetContent.style.display = 'block';
      }
    });
  });
}

/* FAQ Accordion Toggle */
function initFAQAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    if (!question) return;

    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      // Close all other FAQs
      faqItems.forEach(otherItem => otherItem.classList.remove('active'));

      if (!isActive) {
        item.classList.add('active');
      }
    });
  });
}

/* Modals & Consultation Form */
function initModals() {
  const modal = document.getElementById('consultation-modal');
  const openBtns = document.querySelectorAll('.btn-open-modal');
  const closeBtn = document.querySelector('.modal-close');
  const form = document.getElementById('consultation-form');
  const successBox = document.getElementById('modal-success');

  if (!modal) return;

  openBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      modal.classList.add('active');
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      modal.classList.remove('active');
    });
  }

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('active');
    }
  });

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      form.style.display = 'none';
      if (successBox) successBox.style.display = 'block';
    });
  }
}
