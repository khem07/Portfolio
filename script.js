/* ===== DOM READY ===== */
document.addEventListener('DOMContentLoaded', () => {

    /* ----- Mobile Menu ----- */
    const navMenu = document.getElementById('nav-menu');
    const navToggle = document.getElementById('nav-toggle');
    const navClose = document.getElementById('nav-close');
    const navLinks = document.querySelectorAll('.nav__link');

    navToggle?.addEventListener('click', () => navMenu.classList.add('show'));
    navClose?.addEventListener('click', () => navMenu.classList.remove('show'));
    navLinks.forEach(link => link.addEventListener('click', () => navMenu.classList.remove('show')));

    /* ----- Header Scroll Effect ----- */
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        header.classList.toggle('scrolled', window.scrollY > 60);
    });

    /* ----- Active Nav Link on Scroll ----- */
    const sections = document.querySelectorAll('section[id]');
    function highlightNav() {
        const scrollY = window.scrollY + 200;
        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');
            const link = document.querySelector(`.nav__link[href="#${id}"]`);
            if (link) {
                link.classList.toggle('active', scrollY >= top && scrollY < top + height);
            }
        });
    }
    window.addEventListener('scroll', highlightNav);

    /* ----- Typing Animation ----- */
    const typedEl = document.getElementById('typed-text');
    const phrases = [
        'Computer Engineering Student',
        'Full-Stack Developer',
        'Embedded Systems Enthusiast',
        'Open Source Contributor',
        'Problem Solver'
    ];
    let phraseIdx = 0, charIdx = 0, isDeleting = false;

    function typeEffect() {
        const current = phrases[phraseIdx];
        typedEl.textContent = isDeleting
            ? current.substring(0, charIdx--)
            : current.substring(0, charIdx++);

        let delay = isDeleting ? 40 : 80;

        if (!isDeleting && charIdx > current.length) {
            delay = 2000;
            isDeleting = true;
        } else if (isDeleting && charIdx < 0) {
            isDeleting = false;
            phraseIdx = (phraseIdx + 1) % phrases.length;
            delay = 400;
        }
        setTimeout(typeEffect, delay);
    }
    typeEffect();

    /* ----- Scroll Reveal (IntersectionObserver) ----- */
    const revealEls = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });
    revealEls.forEach(el => revealObserver.observe(el));

    /* ----- Skill Bar Animation ----- */
    const skillBars = document.querySelectorAll('.skill-bar__fill');
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const width = entry.target.getAttribute('data-width');
                entry.target.style.width = width + '%';
                skillObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });
    skillBars.forEach(bar => skillObserver.observe(bar));

    /* ----- Counter Animation ----- */
    const counters = document.querySelectorAll('[data-count]');
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.getAttribute('data-count'));
                const duration = 1500;
                const step = Math.ceil(target / (duration / 30));
                let current = 0;
                const timer = setInterval(() => {
                    current += step;
                    if (current >= target) { current = target; clearInterval(timer); }
                    el.textContent = current;
                }, 30);
                counterObserver.unobserve(el);
            }
        });
    }, { threshold: 0.5 });
    counters.forEach(c => counterObserver.observe(c));

    /* ----- Floating Leaf Particles ----- */
    const particlesContainer = document.getElementById('particles');
    const leafEmojis = ['🍃', '🌿', '☘️', '🍀', '🌱'];
    function createLeaf() {
        const leaf = document.createElement('span');
        leaf.classList.add('leaf');
        leaf.textContent = leafEmojis[Math.floor(Math.random() * leafEmojis.length)];
        leaf.style.left = Math.random() * 100 + '%';
        leaf.style.fontSize = (0.8 + Math.random() * 1.2) + 'rem';
        leaf.style.animationDuration = (8 + Math.random() * 12) + 's';
        leaf.style.animationDelay = Math.random() * 5 + 's';
        particlesContainer.appendChild(leaf);
        setTimeout(() => leaf.remove(), 25000);
    }
    for (let i = 0; i < 8; i++) createLeaf();
    setInterval(createLeaf, 3000);

    /* ----- Contact Form ----- */
    const form = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');
    form?.addEventListener('submit', (e) => {
        e.preventDefault();
        formStatus.textContent = '✅ Message sent successfully! (Demo — wire up your backend)';
        formStatus.className = 'form__status success';
        form.reset();
        setTimeout(() => { formStatus.textContent = ''; }, 5000);
    });
});
