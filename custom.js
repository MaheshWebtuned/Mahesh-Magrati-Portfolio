// JAVASCRIPT

'use strict';

/* Year */
document.getElementById('yr').textContent = new Date().getFullYear();

/* ── Theme ── */
const html = document.documentElement;
const tBtn = document.getElementById('themeBtn');
const tIco = document.getElementById('themeIco');
const MOON = `<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>`;
const SUN = `<circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>`;

function setTheme(t) {
    html.dataset.theme = t;
    localStorage.setItem('mm_theme', t);
    tIco.innerHTML = t === 'dark' ? SUN : MOON;
}
setTheme(localStorage.getItem('mm_theme') || 'dark');
tBtn.addEventListener('click', () => setTheme(html.dataset.theme === 'dark' ? 'light' : 'dark'));

/* ── Navbar + progress ── */
const nav = document.getElementById('nav');
const prog = document.getElementById('prog');

window.addEventListener('scroll', () => {
    const sy = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    prog.style.width = (sy / max * 100) + '%';
    nav.classList.toggle('solid', sy > 40);
    highlightNav();
}, { passive: true });

/* ── Active nav links ── */
const navLinks = document.querySelectorAll('.nl');
const sections = ['hero', 'about', 'skills', 'experience', 'projects', 'education', 'contact'];

function highlightNav() {
    let cur = 'hero';
    sections.forEach(id => {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 140) cur = id;
    });
    navLinks.forEach(a => {
        const href = a.getAttribute('href').replace('#', '');
        a.classList.toggle('act', href === cur);
    });
}

/* ── Hamburger ── */
const burger = document.getElementById('burger');
const drawer = document.getElementById('drawer');
burger.addEventListener('click', () => {
    const open = burger.classList.toggle('open');
    drawer.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
});
document.querySelectorAll('.dl').forEach(a => {
    a.addEventListener('click', () => {
        burger.classList.remove('open');
        drawer.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    });
});



/* ── Smooth scroll ── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
        const t = document.querySelector(a.getAttribute('href'));
        if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth' }); }
    });
});



/* ── Custom cursor ── */
const cur = document.getElementById('cur');
const ring = document.getElementById('cur-ring');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; cur.style.cssText += `;left:${mx}px;top:${my}px`; }, { passive: true });

(function animRing() {
    rx += (mx - rx) * .1; ry += (my - ry) * .1;
    ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
    requestAnimationFrame(animRing);
})();

document.querySelectorAll('a,button,.sk-card,.proj-card,.tl-card,.edu-card,.meta-item,.c-card').forEach(el => {
    el.addEventListener('mouseenter', () => { cur.classList.add('big'); ring.classList.add('big'); });
    el.addEventListener('mouseleave', () => { cur.classList.remove('big'); ring.classList.remove('big'); });
});





/* ── Scroll reveal ── */
const rvEls = document.querySelectorAll('.rv');
const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            e.target.classList.add('in');
            // Trigger skill bars
            if (e.target.classList.contains('sk-card')) {
                const fill = e.target.querySelector('.sk-bar-fill');
                if (fill) {
                    const w = getComputedStyle(fill).getPropertyValue('--w') || fill.style.getPropertyValue('--w') || '80%';
                    fill.style.transform = `scaleX(${parseFloat(w) / 100})`;
                }
            }
            obs.unobserve(e.target);
        }
    });
}, { threshold: .12, rootMargin: '0px 0px -30px 0px' });

rvEls.forEach(el => obs.observe(el));





/* Fix: skill bar uses --w from style attr, trigger when card becomes .in */
const skObs = new MutationObserver(muts => {
    muts.forEach(m => {
        if (m.target.classList.contains('in') && m.target.classList.contains('sk-card')) {
            const fill = m.target.querySelector('.sk-bar-fill');
            if (fill) {
                const pct = fill.style.getPropertyValue('--w') || '80%';
                fill.style.transform = `scaleX(${parseFloat(pct) / 100})`;
            }
        }
    });
});
document.querySelectorAll('.sk-card').forEach(c => skObs.observe(c, { attributes: true, attributeFilter: ['class'] }));





/* ── Parallax ── */
const pxEls = document.querySelectorAll('[data-px]');
window.addEventListener('scroll', () => {
    const sy = window.scrollY;
    pxEls.forEach(el => {
        el.style.transform = `translateY(${sy * parseFloat(el.dataset.px)}px)`;
    });
}, { passive: true });





/* ── Skill card glow on mousemove ── */
document.querySelectorAll('.sk-card').forEach(card => {
    card.addEventListener('mousemove', e => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--gx', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%');
        card.style.setProperty('--gy', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%');
    });
});





/* ── Contact form — EmailJS ── */

// ┌─────────────────────────────────────────────────┐
// │  STEP 1: Replace these three values with yours  │
// │  from https://www.emailjs.com/                  │
// └─────────────────────────────────────────────────┘
const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY';   // Account → API Keys
const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID';   // Email Services tab
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';  // Email Templates tab

// Initialise EmailJS with your public key
emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });

const form = document.getElementById('cForm');
const fSubmit = document.getElementById('fSubmit');
const toastOk = document.getElementById('toastOk');
const toastErr = document.getElementById('toastErr');

let toastTimer;

function showToast(el, dur = 5000) {
    clearTimeout(toastTimer);
    // Hide both first
    toastOk.classList.remove('show');
    toastErr.classList.remove('show');
    // Small delay so CSS transition re-fires if same toast shown twice
    requestAnimationFrame(() => {
        el.classList.add('show');
        toastTimer = setTimeout(() => el.classList.remove('show'), dur);
    });
}

form.addEventListener('submit', async e => {
    e.preventDefault();

    // ── Client-side validation ──
    const name = document.getElementById('fn').value.trim();
    const email = document.getElementById('fe').value.trim();
    const subject = document.getElementById('fs').value.trim();
    const message = document.getElementById('fm').value.trim();

    if (!name || !email || !subject || !message) {
        alert('Please fill in all fields.');
        return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        alert('Please enter a valid email address.');
        return;
    }

    // ── Loading state ──
    fSubmit.classList.add('loading');
    fSubmit.setAttribute('aria-busy', 'true');


    
    // ── Send via EmailJS ──
    // These template variable names must match what you set up
    // in your EmailJS template (e.g. {{ from_name }}, {{ reply_to }}, etc.)
    const templateParams = {
        from_name: name,
        reply_to: email,
        subject: subject,
        message: message,
        to_email: 'maheshmagrati0011@gmail.com'
    };

    try {
        await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams);
        form.reset();
        showToast(toastOk);
    } catch (err) {
        console.error('EmailJS error:', err);
        showToast(toastErr);
    } finally {
        fSubmit.classList.remove('loading');
        fSubmit.setAttribute('aria-busy', 'false');
    }
});

