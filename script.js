/* =========================================================
   GÜNEŞ PERİYODİK KONTROL – JavaScript
   Light/Dark Theme Toggle + Animations
   ========================================================= */

/* ---- Theme Management ---- */
const themeToggle = document.getElementById('themeToggle');
const root = document.documentElement;

function setTheme(theme) {
  root.setAttribute('data-theme', theme);
  localStorage.setItem('gpc-theme', theme);
}

// Load saved theme or default to light
const savedTheme = localStorage.getItem('gpc-theme') || 'light';
setTheme(savedTheme);

themeToggle.addEventListener('click', () => {
  const current = root.getAttribute('data-theme');
  setTheme(current === 'dark' ? 'light' : 'dark');
});

/* ---- Navbar scroll effect ---- */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

/* ---- Active nav link on scroll ---- */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(l => l.classList.remove('active'));
      const link = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
      if (link) link.classList.add('active');
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(s => sectionObserver.observe(s));

/* ---- Hamburger menu ---- */
const hamburger = document.getElementById('hamburger');
const navLinksEl = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinksEl.classList.toggle('open');
  hamburger.classList.toggle('active');
});

document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navLinksEl.classList.remove('open');
    hamburger.classList.remove('active');
  });
});

/* ---- Floating particles ---- */
const particlesContainer = document.getElementById('particles');

function createParticle() {
  const p = document.createElement('div');
  p.className = 'particle';

  const size = Math.random() * 4 + 1;
  const left = Math.random() * 100;
  const duration = Math.random() * 15 + 10;
  const delay = Math.random() * 8;
  const isDark = root.getAttribute('data-theme') === 'dark';

  p.style.cssText = `
    width: ${size}px;
    height: ${size}px;
    left: ${left}%;
    background: ${isDark
      ? (Math.random() > 0.5 ? 'rgba(212,168,71,0.6)' : 'rgba(255,255,255,0.2)')
      : (Math.random() > 0.5 ? 'rgba(184,134,11,0.5)' : 'rgba(100,80,30,0.15)')
    };
    animation-duration: ${duration}s;
    animation-delay: ${delay}s;
  `;

  particlesContainer.appendChild(p);
  setTimeout(() => p.remove(), (duration + delay) * 1000);
}

for (let i = 0; i < 25; i++) createParticle();
setInterval(createParticle, 1400);

/* ---- Counter animation ---- */
function animateCounter(el) {
  const target = parseInt(el.getAttribute('data-target'));
  const duration = 2000;
  const step = target / (duration / 16);
  let current = 0;

  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = Math.floor(current);
  }, 16);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.stat-number').forEach(animateCounter);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) counterObserver.observe(heroStats);

/* ---- Scroll reveal animation ---- */
const revealEls = document.querySelectorAll('.service-card, .process-step');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), 50);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

revealEls.forEach(el => revealObserver.observe(el));

/* ---- Contact form ---- */
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const service = document.getElementById('service').value;
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !phone || !service) {
      contactForm.style.animation = 'none';
      void contactForm.offsetWidth;
      contactForm.style.animation = 'shake 0.4s ease';
      return;
    }

    const serviceText = service === 'periyodik' ? 'Periyodik Kontrol & Muayene' : 
                       service === 'iskele' ? 'İskele Kiralama & Kurulum' : 'Diğer';

    const whatsappMessage = `Merhaba, Güneş Periyodik Kontrol'den teklif almak istiyorum.%0A%0A*Ad Soyad:* ${encodeURIComponent(name)}%0A*Telefon:* ${encodeURIComponent(phone)}%0A*E-Posta:* ${encodeURIComponent(email || 'Belirtilmedi')}%0A*Hizmet Türü:* ${encodeURIComponent(serviceText)}%0A*Mesaj:* ${encodeURIComponent(message || 'Belirtilmedi')}`;
    
    const whatsappUrl = `https://wa.me/905000000000?text=${whatsappMessage}`;
    window.open(whatsappUrl, '_blank');

    contactForm.reset();
    formSuccess.style.display = 'block';
    setTimeout(() => { formSuccess.style.display = 'none'; }, 6000);
  });
}

/* Shake animation */
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
  @keyframes shake {
    0%,100%{transform:translateX(0)}
    20%{transform:translateX(-8px)}
    40%{transform:translateX(8px)}
    60%{transform:translateX(-5px)}
    80%{transform:translateX(5px)}
  }
`;
document.head.appendChild(shakeStyle);

/* ---- Smooth nav scroll (offset for fixed navbar) ---- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const top = target.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* ---- Logo glow pulse ---- */
const logoIcon = document.querySelector('.logo-icon');
if (logoIcon) {
  setInterval(() => {
    logoIcon.style.boxShadow = '0 4px 24px rgba(184,134,11,0.5)';
    setTimeout(() => {
      logoIcon.style.boxShadow = '0 4px 16px rgba(184,134,11,0.25)';
    }, 600);
  }, 2500);
}

/* ---- Equipment group accordion ---- */
function toggleGroup(headerEl, evt) {
  if (evt) {
    evt.preventDefault();
    evt.stopPropagation();
  }
  
  const allCards = document.querySelectorAll('.equip-group-card');
  const card = headerEl.closest('.equip-group-card');
  const isOpen = card.classList.contains('open');
  
  allCards.forEach(c => {
    if (c !== card) {
      c.classList.remove('open');
    }
  });
  
  if (isOpen) {
    card.classList.remove('open');
  } else {
    card.classList.add('open');
  }
}

console.log('%c☀ Güneş Periyodik Kontrol', 'font-size:24px;color:#b8860b;font-weight:bold;');
console.log('%cWeb sitesi başarıyla yüklendi.', 'color:#8b93a8;');
