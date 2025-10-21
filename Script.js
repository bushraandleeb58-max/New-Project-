// Basic interactivity: menu toggle, tilt card, contact form handling, year update
document.addEventListener('DOMContentLoaded', () => {
    // Menu toggle for mobile
    const menuBtn = document.getElementById('menuBtn');
    const nav = document.getElementById('nav');
    if (menuBtn && nav) {
        menuBtn.addEventListener('click', () => {
            const expanded = menuBtn.getAttribute('aria-expanded') === 'true';
            menuBtn.setAttribute('aria-expanded', String(!expanded));
            nav.classList.toggle('show');
        });
    }

    // Active nav link highlight (based on filename)
    const links = document.querySelectorAll('.nav-link');
    const current = location.pathname.split('/').pop() || 'index.html';
    links.forEach(a => {
        const href = a.getAttribute('href');
        if (href === current) a.style.color = '#fff';
    });

    // Simple tilt effect for the 3D card
    const tiltCard = document.getElementById('tiltCard');
    if (tiltCard) {
        tiltCard.addEventListener('mousemove', (e) => {
            const rect = tiltCard.getBoundingClientRect();
            const x = (e.clientX - rect.left - rect.width / 2);
            const y = (e.clientY - rect.top - rect.height / 2);
            const rotX = (-y / rect.height) * 12;
            const rotY = (x / rect.width) * 12;
            tiltCard.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg) scale(1.02)`;
        });
        tiltCard.addEventListener('mouseleave', () => {
            tiltCard.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)';
        });
    }

    // Contact form: validate and open mailto (no backend)
    const form = document.getElementById('contactForm');
    const status = document.getElementById('formStatus');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('cname').value.trim();
            const email = document.getElementById('cemail').value.trim();
            const message = document.getElementById('cmessage').value.trim();
            if (!name || !email || !message) {
                status.textContent = 'Please fill all fields.';
                return;
            }
            // create mailto link as simple send action
            const subject = encodeURIComponent(`Website inquiry from ${name}`);
            const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
            window.location.href = `mailto:you@example.com?subject=${subject}&body=${body}`;
            status.textContent = 'Opening your email client...';
        });
    }

    // Fill current year in footers
    const y = new Date().getFullYear();
    ['year', 'year2', 'year3', 'year4'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.textContent = y;
    });
});
