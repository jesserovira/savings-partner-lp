/* ============================================================
   SAVINGS.CLUB PARTNER LP — JAVASCRIPT
   ============================================================ */

// ---------- NAVBAR SCROLL ----------
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ---------- HAMBURGER MENU ----------
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});

// Close mobile menu on link click
mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
  });
});

// ---------- CALCULATOR TABS ----------
const tabBtns = document.querySelectorAll('.tab-btn');
const calcAmount = document.getElementById('calcAmount');
const valueInput = document.getElementById('valueInput');

const rates = {
  auto: { base: 25000, monthly: 338.54 },
  mortgage: { base: 200000, monthly: 1250.00 }
};

let currentTab = 'auto';

tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    tabBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentTab = btn.dataset.tab;

    if (currentTab === 'auto') {
      valueInput.value = '$25,000.00';
      calcAmount.textContent = '338.54';
    } else {
      valueInput.value = '$200,000.00';
      calcAmount.textContent = '1,250.00';
    }
  });
});

// ---------- CALCULATOR INPUT ----------
valueInput.addEventListener('input', (e) => {
  let raw = e.target.value.replace(/[^0-9]/g, '');
  if (!raw) {
    calcAmount.textContent = '0.00';
    return;
  }

  const num = parseInt(raw, 10);
  const formatted = '$' + num.toLocaleString('en-US') + '.00';
  e.target.value = formatted;

  // Calculate monthly payment (simplified: value / 74 months for auto, / 180 for mortgage)
  const divisor = currentTab === 'auto' ? 74 : 180;
  const monthly = (num / divisor).toFixed(2);
  const monthlyFormatted = parseFloat(monthly).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
  calcAmount.textContent = monthlyFormatted;
});

// ---------- FORM SUBMIT ----------
function handleSubmit() {
  const email = document.getElementById('emailInput').value.trim();
  const value = valueInput.value;

  if (!email || !email.includes('@')) {
    showToast('Por favor, insira um e-mail válido.', 'error');
    document.getElementById('emailInput').focus();
    return;
  }

  // Simulate submission
  const btn = document.querySelector('.card-body .btn-primary');
  const originalText = btn.textContent;
  btn.textContent = 'Enviando...';
  btn.disabled = true;

  setTimeout(() => {
    btn.textContent = '✓ Solicitação enviada!';
    btn.style.background = 'linear-gradient(135deg, #00d4aa, #00a87d)';
    showToast('Ótimo! Em breve um especialista entrará em contato.', 'success');

    setTimeout(() => {
      btn.textContent = originalText;
      btn.disabled = false;
      btn.style.background = '';
      document.getElementById('emailInput').value = '';
    }, 4000);
  }, 1500);
}

// ---------- TOAST NOTIFICATION ----------
function showToast(message, type = 'success') {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.textContent = message;

  const style = toast.style;
  style.position = 'fixed';
  style.bottom = '100px';
  style.right = '28px';
  style.background = type === 'success' ? '#00d4aa' : '#e91e8c';
  style.color = '#fff';
  style.padding = '14px 24px';
  style.borderRadius = '12px';
  style.fontWeight = '600';
  style.fontSize = '0.95rem';
  style.zIndex = '9999';
  style.boxShadow = '0 8px 30px rgba(0,0,0,0.3)';
  style.transform = 'translateY(20px)';
  style.opacity = '0';
  style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
  style.maxWidth = '320px';

  document.body.appendChild(toast);

  requestAnimationFrame(() => {
    toast.style.transform = 'translateY(0)';
    toast.style.opacity = '1';
  });

  setTimeout(() => {
    toast.style.transform = 'translateY(20px)';
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

// ---------- FAQ ACCORDION ----------
function toggleFaq(btn) {
  const item = btn.closest('.faq-item');
  const answer = item.querySelector('.faq-answer');
  const isOpen = btn.classList.contains('open');

  // Close all
  document.querySelectorAll('.faq-question.open').forEach(q => {
    q.classList.remove('open');
    q.closest('.faq-item').querySelector('.faq-answer').classList.remove('open');
  });

  // Open clicked if it was closed
  if (!isOpen) {
    btn.classList.add('open');
    answer.classList.add('open');
  }
}

// ---------- SCROLL REVEAL ----------
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Apply to cards and sections
document.querySelectorAll(
  '.step-card, .mindset-card, .testimonial-card, .security-item, .faq-item'
).forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = `opacity 0.6s ease ${i * 0.08}s, transform 0.6s ease ${i * 0.08}s`;
  observer.observe(el);
});

// ---------- SMOOTH ANCHOR SCROLL ----------
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const href = anchor.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ---------- ACTIVE NAV LINK ----------
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.style.color = '';
    if (link.getAttribute('href') === `#${current}`) {
      link.style.color = '#e91e8c';
    }
  });
});
