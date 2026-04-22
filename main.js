// ========================
// SCROLL REVEAL
// ========================
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ========================
// NAVBAR SHRINK + ACTIVE
// ========================
const navbar = document.getElementById('navbar');
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  // Shrink
  navbar.classList.toggle('shrunk', window.scrollY > 60);

  // Active link
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 140) current = sec.id;
  });
  navLinks.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === `#${current}`);
  });
});

// ========================
// MOBILE MENU
// ========================
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const closeMenu  = document.getElementById('closeMenu');

hamburger.addEventListener('click', () => {
  mobileMenu.classList.add('open');
  document.body.style.overflow = 'hidden';
});

function closeMob() {
  mobileMenu.classList.remove('open');
  document.body.style.overflow = '';
}

closeMenu.addEventListener('click', closeMob);
document.querySelectorAll('.mlink').forEach(l => l.addEventListener('click', closeMob));

// ========================
// CONTACT FORM
// ========================
document.getElementById('sendBtn').addEventListener('click', () => {
  const name = document.getElementById('fn').value.trim();
  const email = document.getElementById('fe').value.trim();
  const subject = document.getElementById('fs').value.trim();
  const msg = document.getElementById('fm').value.trim();
  const fb = document.getElementById('ffb');
  const btn = document.getElementById('sendBtn');

  // Validate
  if (!name || !email || !msg) {
    fb.style.color = '#d4736a';
    fb.textContent = '↳ Please fill in all required fields.';
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    fb.style.color = '#d4736a';
    fb.textContent = '↳ Please enter a valid email address.';
    return;
  }

  btn.textContent = 'Sending...';
  btn.disabled = true;

  // Simulate send — replace with EmailJS / Formspree in production
  setTimeout(() => {
    fb.style.color = '#d4a843';
    fb.textContent = `✓ Thanks ${name}! I'll get back to you soon.`;
    document.getElementById('fn').value = '';
    document.getElementById('fe').value = '';
    document.getElementById('fs').value = '';
    document.getElementById('fm').value = '';
    btn.textContent = 'Send Message';
    btn.disabled = false;
  }, 1300);
});

// ========================
// STAGGER REVEAL IN GRIDS
// ========================
document.querySelectorAll('.skills-row, .proj-grid, .cert-row, .hack-list').forEach(grid => {
  const children = grid.querySelectorAll('.reveal');
  children.forEach((child, i) => {
    child.style.transitionDelay = `${i * 90}ms`;
  });
});
