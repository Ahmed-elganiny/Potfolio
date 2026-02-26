// script.js - interactions for portfolio
document.addEventListener('DOMContentLoaded', () => {
    // Mobile menu toggle
    const burger = document.getElementById('burger');
    const mobileMenu = document.getElementById('mobile-menu');
    burger.addEventListener('click', () => mobileMenu.classList.toggle('hidden'));

    // Navbar transparency -> solid on scroll
    const navbar = document.getElementById('navbar');
    function onScrollNav() {
        if (window.scrollY > 60) navbar.classList.add('bg-solid'); else navbar.classList.remove('bg-solid');
    }
    window.addEventListener('scroll', onScrollNav);
    onScrollNav();

    // Smooth close mobile menu on nav click
    document.querySelectorAll('.nav-link').forEach(a => {
        a.addEventListener('click', (e) => {
            // allow anchor default then close menu
            if (!mobileMenu.classList.contains('hidden')) mobileMenu.classList.add('hidden');
        });
    });

    // Typing animation for name
    const typingEl = document.getElementById('typing');
    const fullName = 'Ahmed Marzouk Mabrouk Elganiny';
    let i = 0;
    function typeName() {
        if (i <= fullName.length) {
            typingEl.textContent = fullName.slice(0, i);
            i++; setTimeout(typeName, 60);
        } else { setTimeout(() => { typingEl.textContent = fullName; }, 400); }
    }
    typeName();

    // Rotating subtitle words
    const rotating = document.getElementById('rotating');
    const words = ['SOC Analyst', 'Blue Team Engineer', 'Cybersecurity Student'];
    let w = 0;
    function rotateWords() {
        rotating.style.opacity = 0;
        setTimeout(() => {
            rotating.textContent = words[w];
            rotating.style.opacity = 1;
            w = (w + 1) % words.length;
        }, 400);
    }
    rotateWords(); setInterval(rotateWords, 3000);

    // Reveal on scroll using IntersectionObserver
    const revealer = new IntersectionObserver((entries) => {
        entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); } });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(el => revealer.observe(el));

    // Skills animate on view
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const percent = entry.target.dataset.percent || 0;
                const bar = entry.target.querySelector('.bar');
                if (bar) { bar.style.width = percent + '%'; }
            }
        });
    }, { threshold: 0.4 });
    document.querySelectorAll('.skill').forEach(s => skillObserver.observe(s));

    // Active section detection
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('#nav-links .nav-link, #mobile-menu .nav-link');
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.id;
                navLinks.forEach(a => {
                    a.classList.toggle('active-link', a.getAttribute('href') === `#${id}`);
                });
            }
        });
    }, { rootMargin: '-40% 0px -40% 0px' });
    sections.forEach(s => sectionObserver.observe(s));

    // Contact form validation + success animation
    const form = document.getElementById('contactForm');
    const contactSuccess = document.getElementById('contactSuccess');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        // Hide old message if exists
        if (contactSuccess) contactSuccess.classList.add('hidden');

        // Show success message
        const sendBtn = document.getElementById('sendBtn');
        const originalText = sendBtn.textContent;
        sendBtn.textContent = 'Sending...';
        sendBtn.disabled = true;

        // Simulate sending
        setTimeout(() => {
            if (contactSuccess) {
                contactSuccess.classList.remove('hidden');
            }
            sendBtn.textContent = originalText;
            sendBtn.disabled = false;
            form.reset();
        }, 800);
    });

    // Progress bars for languages
    const progressBars = document.querySelectorAll('.progress-bar');
    const progressObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progress = entry.target.dataset.progress || 0;
                entry.target.style.width = progress + '%';
            }
        });
    }, { threshold: 0.3 });
    progressBars.forEach(bar => progressObserver.observe(bar));
});
