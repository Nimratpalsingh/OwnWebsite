/* ============================================
   PREMIUM PORTFOLIO — SCRIPT.JS
============================================ */

// ── Custom Cursor ──────────────────────────
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursorFollower');
let mouseX = 0, mouseY = 0;
let followerX = 0, followerY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX; mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top  = mouseY + 'px';
});

function animateFollower() {
  followerX += (mouseX - followerX) * 0.12;
  followerY += (mouseY - followerY) * 0.12;
  follower.style.left = followerX + 'px';
  follower.style.top  = followerY + 'px';
  requestAnimationFrame(animateFollower);
}
animateFollower();

// Hide cursor when leaving window
document.addEventListener('mouseleave', () => {
  cursor.style.opacity = '0';
  follower.style.opacity = '0';
});
document.addEventListener('mouseenter', () => {
  cursor.style.opacity = '1';
  follower.style.opacity = '1';
});

// ── Navbar Scroll ──────────────────────────
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  if (scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  lastScroll = scrollY;
});

// ── Mobile Menu ───────────────────────────
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const mobileLinks = document.querySelectorAll('.mobile-link');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  mobileMenu.classList.toggle('open');
  document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
});

mobileLinks.forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// ── Reveal on Scroll ──────────────────────
const reveals = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger children slightly
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, 60);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

// Stagger siblings
const staggerParents = document.querySelectorAll('.about-grid, .projects-grid, .skills-grid, .testimonial-grid, .contact-wrapper, .hero-content');
staggerParents.forEach(parent => {
  const children = parent.querySelectorAll('.reveal');
  children.forEach((child, i) => {
    child.style.transitionDelay = `${i * 0.08}s`;
  });
});

reveals.forEach(el => revealObserver.observe(el));

// ── Counter Animation ─────────────────────
const counters = document.querySelectorAll('.stat-num');

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseInt(el.dataset.target);
      let current = 0;
      const increment = target / 40;
      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        el.textContent = Math.floor(current);
      }, 40);
      counterObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

counters.forEach(c => counterObserver.observe(c));

// ── Skill Bars ────────────────────────────
const skillFills = document.querySelectorAll('.skill-fill');

const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const fill = entry.target;
      const width = fill.dataset.w;
      setTimeout(() => {
        fill.style.width = width + '%';
      }, 200);
      skillObserver.unobserve(fill);
    }
  });
}, { threshold: 0.3 });

skillFills.forEach(f => skillObserver.observe(f));

// ── Smooth Scroll for nav links ───────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const navHeight = navbar.offsetHeight;
      const targetPos = target.getBoundingClientRect().top + window.scrollY - navHeight;
      window.scrollTo({ top: targetPos, behavior: 'smooth' });
    }
  });
});

// ── Contact Form ──────────────────────────
const form = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('.btn');
    btn.style.opacity = '.6';
    btn.style.pointerEvents = 'none';

    // Simulate send
    fetch('https://formspree.io/f/xvzbyyoz', {
  method: 'POST',
  body: new FormData(form),
  headers: { 'Accept': 'application/json' }
})
.then(res => {
  if (res.ok) {
    form.style.display = 'none';
    formSuccess.classList.add('show');
  } else {
    btn.textContent = 'Something went wrong. Try again.';
    btn.style.opacity = '1';
    btn.style.pointerEvents = 'auto';
  }
})
.catch(() => {
  btn.textContent = 'Network error. Try again.';
  btn.style.opacity = '1';
  btn.style.pointerEvents = 'auto';
});
  });
}

// ── Project Card Tilt ─────────────────────
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width  - 0.5;
    const y = (e.clientY - rect.top)  / rect.height - 0.5;
    card.style.transform = `translateY(-6px) rotateY(${x * 4}deg) rotateX(${-y * 4}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// ── Active nav link highlight ─────────────
const sections = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-link');

const activeLinkObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${id}`) {
          link.classList.add('active');
        }
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => activeLinkObserver.observe(s));

// ── Parallax hero orbs ────────────────────
const orbs = document.querySelectorAll('.orb');
document.addEventListener('mousemove', e => {
  const x = (e.clientX / window.innerWidth  - 0.5) * 2;
  const y = (e.clientY / window.innerHeight - 0.5) * 2;
  orbs.forEach((orb, i) => {
    const depth = (i + 1) * 8;
    orb.style.transform = `translate(${x * depth}px, ${y * depth}px)`;
  });
});

// ── Page load entrance ────────────────────
window.addEventListener('load', () => {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity .6s ease';
  requestAnimationFrame(() => {
    document.body.style.opacity = '1';
  });
});
// ── Magnetic Buttons ──────────────────────
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('mousemove', e => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width  / 2;
    const y = e.clientY - rect.top  - rect.height / 2;
    btn.style.transform = `translate(${x * 0.3}px, ${y * 0.4}px)`;
  });

  btn.addEventListener('mouseleave', () => {
    btn.style.transform = 'translate(0, 0)';
    btn.style.transition = 'transform 0.5s cubic-bezier(0.23, 1, 0.32, 1)';
    setTimeout(() => btn.style.transition = '', 500);
  });
});

// ── Ultra Premium Text Split Animation ────
function splitAndAnimate() {
  const heroLines = document.querySelectorAll('.hero-title .title-line');
  const heroDesc  = document.querySelector('.hero-desc');
  const heroBadge = document.querySelector('.hero-badge');
  const heroActions = document.querySelector('.hero-actions');

  // Hide everything first
  [heroBadge, heroDesc, heroActions].forEach(el => {
    if (el) { el.style.opacity = '0'; el.style.transform = 'translateY(20px)'; }
  });

  heroLines.forEach((line, lineIndex) => {
    const text     = line.textContent.trim();
    const isItalic = line.classList.contains('italic');
    line.textContent = '';
    line.style.overflow = 'hidden';
    line.style.display  = 'block';

    const words = text.split(' ');
    words.forEach((word, wordIndex) => {
      const wordWrap = document.createElement('span');
      wordWrap.style.cssText = `
        display: inline-block;
        overflow: hidden;
        vertical-align: bottom;
        margin-right: 0.25em;
      `;

      const wordInner = document.createElement('span');
      wordInner.textContent = word;
      wordInner.style.cssText = `
        display: inline-block;
        transform: translateY(110%) rotateX(40deg) skewX(-8deg);
        opacity: 0;
        filter: blur(8px);
        transform-origin: bottom center;
        transition:
          transform 1.1s cubic-bezier(0.16, 1, 0.3, 1),
          opacity   0.8s cubic-bezier(0.16, 1, 0.3, 1),
          filter    0.9s cubic-bezier(0.16, 1, 0.3, 1);
      `;

      if (isItalic) {
        wordInner.style.fontStyle  = 'italic';
        wordInner.style.color      = 'var(--gold)';
      }

      wordWrap.appendChild(wordInner);
      line.appendChild(wordWrap);

      const delay = 300 + (lineIndex * 180) + (wordIndex * 90);
      setTimeout(() => {
        wordInner.style.transform = 'translateY(0) rotateX(0deg) skewX(0deg)';
        wordInner.style.opacity   = '1';
        wordInner.style.filter    = 'blur(0px)';
      }, delay);
    });
  });

  // Badge fades in first
  setTimeout(() => {
    if (heroBadge) {
      heroBadge.style.transition  = 'opacity 0.8s ease, transform 0.8s ease';
      heroBadge.style.opacity     = '1';
      heroBadge.style.transform   = 'translateY(0)';
    }
  }, 100);

  // Desc and actions stagger in after title
  setTimeout(() => {
    if (heroDesc) {
      heroDesc.style.transition  = 'opacity 1s ease, transform 1s ease';
      heroDesc.style.opacity     = '1';
      heroDesc.style.transform   = 'translateY(0)';
    }
  }, 1100);

  setTimeout(() => {
    if (heroActions) {
      heroActions.style.transition = 'opacity 1s ease, transform 1s ease';
      heroActions.style.opacity    = '1';
      heroActions.style.transform  = 'translateY(0)';
    }
  }, 1350);
}

// Run after full page load
// splitAndAnimate is now called by the preloader
// only call directly if preloader is not present
if (document.readyState === 'complete' && !document.getElementById('preloader')) {
  splitAndAnimate();
}

