// ── CAROUSEL ─────────────────────────────────────────────────────────────────
(function() {
    const slides = document.querySelectorAll('.carousel-slide');
    const dotsContainer = document.getElementById('carouselDots');
    if (!slides.length) return;

    let current = 0;
    let autoTimer = null;

    // Build dots
    slides.forEach((_, i) => {
        const dot = document.createElement('button');
        dot.classList.add('carousel-dot');
        if (i === 0) dot.classList.add('active');
        dot.setAttribute('aria-label', `Slide ${i + 1}`);
        dot.addEventListener('click', () => goTo(i));
        dotsContainer.appendChild(dot);
    });

    function goTo(index) {
        slides[current].classList.remove('active');
        dotsContainer.children[current].classList.remove('active');
        current = (index + slides.length) % slides.length;
        slides[current].classList.add('active');
        dotsContainer.children[current].classList.add('active');
    }

    function next() { goTo(current + 1); }

    function startAuto() {
        stopAuto();
        autoTimer = setInterval(next, 4000);
    }

    function stopAuto() {
        if (autoTimer) clearInterval(autoTimer);
    }

    startAuto();

    // Pause on hover
    const heroRight = document.querySelector('.hero-right');
    if (heroRight) {
        heroRight.addEventListener('mouseenter', stopAuto);
        heroRight.addEventListener('mouseleave', startAuto);
    }
})();

// ── MOBILE MENU ───────────────────────────────────────────────────────────────
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
        mobileMenu.classList.toggle('open');
    });
}

function closeMobile() {
    if (mobileMenu) mobileMenu.classList.remove('open');
}

// Close on outside click
document.addEventListener('click', (e) => {
    if (mobileMenu && mobileMenu.classList.contains('open')) {
        if (!mobileMenu.contains(e.target) && !hamburger.contains(e.target)) {
            mobileMenu.classList.remove('open');
        }
    }
});

// ── SMOOTH SCROLL ─────────────────────────────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            const headerHeight = 72;
            const top = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
            window.scrollTo({ top, behavior: 'smooth' });
        }
    });
});

// ── HEADER SCROLL EFFECT + SCROLLSPY ─────────────────────────────────────────
const header = document.querySelector('header');
const navLinks = document.querySelectorAll('.nav-links a[href^="#"]:not(.nav-cta)');
const sections = ['home', 'services', 'mining', 'values', 'clients', 'contact']
    .map(id => document.getElementById(id))
    .filter(Boolean);

function updateScrollspy() {
    const scrollY = window.scrollY;

    // Header border intensity
    header.style.borderBottomColor = scrollY > 50
        ? 'rgba(201,168,76,0.5)'
        : 'rgba(201,168,76,0.3)';

    // Find which section is currently in view
    let current = sections[0].id;
    sections.forEach(section => {
        const top = section.getBoundingClientRect().top + scrollY - 100;
        if (scrollY >= top) current = section.id;
    });

    // Update nav link active states
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

window.addEventListener('scroll', updateScrollspy, { passive: true });
updateScrollspy(); // run on load

// ── INTERSECTION OBSERVER (fade in on scroll) ────────────────────────────────
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.service-card, .quality-card, .client-card, .about-feature').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
});