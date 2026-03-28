// ============================================
// FUTURAMA CAFÉ — JS
// ============================================

// ---- STARFIELD ----
(function () {
  const canvas = document.getElementById('starfield');
  const ctx = canvas.getContext('2d');
  let stars = [];

  function resize() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }

  function createStars(count) {
    stars = [];
    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.8 + 0.2,
        speed: Math.random() * 0.3 + 0.05,
        opacity: Math.random() * 0.7 + 0.3,
        twinkleSpeed: Math.random() * 0.02 + 0.005,
        twinkleOffset: Math.random() * Math.PI * 2,
      });
    }
  }

  let frame = 0;

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    frame += 1;

    stars.forEach(s => {
      const opacity = s.opacity * (0.6 + 0.4 * Math.sin(frame * s.twinkleSpeed + s.twinkleOffset));
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(200, 200, 255, ${opacity})`;
      ctx.fill();

      // Drift downward slowly
      s.y += s.speed;
      if (s.y > canvas.height) {
        s.y = 0;
        s.x = Math.random() * canvas.width;
      }
    });

    requestAnimationFrame(draw);
  }

  window.addEventListener('resize', () => {
    resize();
    createStars(160);
  });

  resize();
  createStars(160);
  draw();
})();


// ---- NAV TOGGLE (mobile) ----
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Close nav when a link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// Nav background on scroll
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.style.background = window.scrollY > 50
    ? 'rgba(8, 8, 42, 0.98)'
    : 'rgba(8, 8, 42, 0.92)';
});


// ---- MENU TABS ----
const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('[data-tab-content]');

tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.tab;

    tabBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    tabContents.forEach(content => {
      if (content.id === target) {
        content.classList.remove('hidden');
        // Animate cards in
        content.querySelectorAll('.menu-card').forEach((card, i) => {
          card.style.opacity = '0';
          card.style.transform = 'translateY(16px)';
          setTimeout(() => {
            card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, i * 60);
        });
      } else {
        content.classList.add('hidden');
      }
    });
  });
});


// ---- BOOKING FORM ----
const bookingForm = document.getElementById('bookingForm');
const bookingSuccess = document.getElementById('bookingSuccess');

// Set min date to today
const dateInput = document.getElementById('date');
if (dateInput) {
  const today = new Date().toISOString().split('T')[0];
  dateInput.min = today;
}

bookingForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const btn = bookingForm.querySelector('button[type="submit"]');
  btn.textContent = 'Sending… 🚀';
  btn.disabled = true;

  const formData = new FormData(bookingForm);

  try {
    await fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(formData).toString(),
    });
    bookingForm.classList.add('hidden');
    bookingSuccess.classList.remove('hidden');
  } catch {
    // Fallback: still show success for prototype
    bookingForm.classList.add('hidden');
    bookingSuccess.classList.remove('hidden');
  }
});


// ---- SCROLL REVEAL ----
const revealEls = document.querySelectorAll('.menu-card, .story-card, .find-card');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

revealEls.forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = `opacity 0.4s ease ${i * 0.05}s, transform 0.4s ease ${i * 0.05}s, box-shadow 0.15s, transform 0.15s`;
  observer.observe(el);
});
