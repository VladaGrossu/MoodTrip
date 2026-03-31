/* =============================================
   MoodTrip — script.js
   Pas 3: Interactivitate JavaScript
   ============================================= */

/* ─────────────────────────────────────────────
   1. HAMBURGER MENU — închide la click pe link
   ───────────────────────────────────────────── */
(function initHamburger() {
    const toggle = document.getElementById('menu-toggle');
    if (!toggle) return;

    // Închide meniul când se face click pe un link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            toggle.checked = false;
        });
    });

    // Închide meniul când se face click în afara navbarului
    document.addEventListener('click', (e) => {
        const navbar = document.querySelector('nav');
        if (navbar && !navbar.contains(e.target)) {
            toggle.checked = false;
        }
    });
})();

/* ─────────────────────────────────────────────
   2. NAVBAR — scroll effect (shadow + background)
   ───────────────────────────────────────────── */
(function initNavbarScroll() {
    const navbar = document.querySelector('nav');
    if (!navbar) return;

    const onScroll = () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll(); // aplică imediat la load
})();

/* ─────────────────────────────────────────────
   3. VALIDARE FORMULARE
   ───────────────────────────────────────────── */

/** Afișează mesaj de eroare sub un câmp */
function showError(input, message) {
    clearError(input);
    input.classList.add('input-error');
    const span = document.createElement('span');
    span.className = 'error-msg';
    span.textContent = message;
    input.parentNode.appendChild(span);
}

/** Șterge mesajul de eroare de la un câmp */
function clearError(input) {
    input.classList.remove('input-error');
    input.classList.remove('input-ok');
    const existing = input.parentNode.querySelector('.error-msg');
    if (existing) existing.remove();
}

/** Marchează câmpul ca valid */
function showOk(input) {
    clearError(input);
    input.classList.add('input-ok');
}

/** Validare email simplă */
function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/* --- Formularul de LOGIN --- */
(function initLoginForm() {
    const form = document.querySelector('.auth-form form');
    if (!form) return;
    // detectăm că suntem pe login (nu are câmpul name)
    const nameInput = form.querySelector('#name');
    if (nameInput) return; // e register, nu login

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        let valid = true;

        const emailInput    = form.querySelector('#email');
        const passwordInput = form.querySelector('#password');

        if (!emailInput.value.trim()) {
            showError(emailInput, 'Introdu adresa de email.');
            valid = false;
        } else if (!isValidEmail(emailInput.value.trim())) {
            showError(emailInput, 'Email invalid. Ex: ion@email.com');
            valid = false;
        } else {
            showOk(emailInput);
        }

        if (!passwordInput.value) {
            showError(passwordInput, 'Introdu parola.');
            valid = false;
        } else if (passwordInput.value.length < 6) {
            showError(passwordInput, 'Parola trebuie să aibă minim 6 caractere.');
            valid = false;
        } else {
            showOk(passwordInput);
        }

        if (valid) {
            showFormSuccess(form, 'Autentificare reușită! Redirecționăm...');
        }
    });
})();

/* --- Formularul de REGISTER --- */
(function initRegisterForm() {
    const form = document.querySelector('.auth-form form');
    if (!form) return;
    const nameInput = form.querySelector('#name');
    if (!nameInput) return; // e login, nu register

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        let valid = true;

        const emailInput    = form.querySelector('#email');
        const passwordInput = form.querySelector('#password');
        const confirmInput  = form.querySelector('#confirm-password');

        // Nume
        if (!nameInput.value.trim()) {
            showError(nameInput, 'Introdu numele complet.');
            valid = false;
        } else if (nameInput.value.trim().length < 3) {
            showError(nameInput, 'Numele trebuie să aibă minim 3 caractere.');
            valid = false;
        } else {
            showOk(nameInput);
        }

        // Email
        if (!emailInput.value.trim()) {
            showError(emailInput, 'Introdu adresa de email.');
            valid = false;
        } else if (!isValidEmail(emailInput.value.trim())) {
            showError(emailInput, 'Email invalid. Ex: ion@email.com');
            valid = false;
        } else {
            showOk(emailInput);
        }

        // Parolă
        if (!passwordInput.value) {
            showError(passwordInput, 'Alege o parolă.');
            valid = false;
        } else if (passwordInput.value.length < 8) {
            showError(passwordInput, 'Parola trebuie să aibă minim 8 caractere.');
            valid = false;
        } else {
            showOk(passwordInput);
        }

        // Confirmare parolă
        if (!confirmInput.value) {
            showError(confirmInput, 'Confirmă parola.');
            valid = false;
        } else if (confirmInput.value !== passwordInput.value) {
            showError(confirmInput, 'Parolele nu se potrivesc.');
            valid = false;
        } else {
            showOk(confirmInput);
        }

        if (valid) {
            showFormSuccess(form, 'Cont creat cu succes! Redirecționăm...');
        }
    });

    // Validare live la câmpul confirmare parolă
    const confirmInput = form.querySelector('#confirm-password');
    const passwordInput = form.querySelector('#password');
    if (confirmInput && passwordInput) {
        confirmInput.addEventListener('input', () => {
            if (confirmInput.value && confirmInput.value !== passwordInput.value) {
                showError(confirmInput, 'Parolele nu se potrivesc.');
            } else if (confirmInput.value === passwordInput.value && confirmInput.value) {
                showOk(confirmInput);
            }
        });
    }
})();

/* --- Formularul de CONTACT --- */
(function initContactForm() {
    const form = document.querySelector('.contact-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        let valid = true;

        const nameInput    = form.querySelector('#name');
        const emailInput   = form.querySelector('#email');
        const subjectInput = form.querySelector('#subject');
        const messageInput = form.querySelector('#message');

        if (!nameInput.value.trim()) {
            showError(nameInput, 'Introdu numele tău.');
            valid = false;
        } else {
            showOk(nameInput);
        }

        if (!emailInput.value.trim()) {
            showError(emailInput, 'Introdu adresa de email.');
            valid = false;
        } else if (!isValidEmail(emailInput.value.trim())) {
            showError(emailInput, 'Email invalid.');
            valid = false;
        } else {
            showOk(emailInput);
        }

        if (!subjectInput.value.trim()) {
            showError(subjectInput, 'Introdu subiectul mesajului.');
            valid = false;
        } else {
            showOk(subjectInput);
        }

        if (!messageInput.value.trim()) {
            showError(messageInput, 'Scrie mesajul tău.');
            valid = false;
        } else if (messageInput.value.trim().length < 10) {
            showError(messageInput, 'Mesajul trebuie să aibă minim 10 caractere.');
            valid = false;
        } else {
            showOk(messageInput);
        }

        if (valid) {
            showFormSuccess(form, '✓ Mesajul a fost trimis! Te vom contacta în curând.');
        }
    });
})();

/** Afișează mesaj de succes și resetează formularul */
function showFormSuccess(form, message) {
    const existing = form.parentNode.querySelector('.form-success');
    if (existing) existing.remove();

    const div = document.createElement('div');
    div.className = 'form-success';
    div.textContent = message;
    form.parentNode.insertBefore(div, form);
    form.reset();

    // Curăță marcajele ok/error
    form.querySelectorAll('input, textarea').forEach(el => {
        el.classList.remove('input-ok', 'input-error');
    });

    // Ascunde mesajul după 4 secunde
    setTimeout(() => div.remove(), 4000);
}

/* ─────────────────────────────────────────────
   4. SEARCH / FILTER pe pagina Tours
   ───────────────────────────────────────────── */
(function initToursSearch() {
    const searchInput = document.getElementById('search-tours');
    if (!searchInput) return;

    const cards = document.querySelectorAll('.cards .card');
    if (!cards.length) return;

    const noResults = document.createElement('p');
    noResults.className = 'no-results';
    noResults.textContent = 'Nicio excursie găsită pentru această căutare.';
    noResults.style.display = 'none';
    searchInput.closest('section').after(noResults);

    searchInput.addEventListener('input', () => {
        const query = searchInput.value.trim().toLowerCase();
        let visibleCount = 0;

        cards.forEach(card => {
            const title    = card.querySelector('h3')?.textContent.toLowerCase() || '';
            const location = card.querySelector('.card-location')?.textContent.toLowerCase() || '';
            const desc     = card.querySelector('.card-body p')?.textContent.toLowerCase() || '';

            const matches = title.includes(query) || location.includes(query) || desc.includes(query);

            card.style.display = matches ? '' : 'none';
            if (matches) visibleCount++;
        });

        noResults.style.display = visibleCount === 0 ? 'block' : 'none';
    });
})();

/* ─────────────────────────────────────────────
   5. SCROLL SMOOTH — buton "back to top"
   ───────────────────────────────────────────── */
(function initBackToTop() {
    const btn = document.createElement('button');
    btn.id = 'back-to-top';
    btn.setAttribute('aria-label', 'Înapoi sus');
    btn.innerHTML = '↑';
    document.body.appendChild(btn);

    window.addEventListener('scroll', () => {
        btn.classList.toggle('visible', window.scrollY > 400);
    }, { passive: true });

    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
})();

/* ─────────────────────────────────────────────
   6. ANIMAȚII LA SCROLL — fade-in carduri
   ───────────────────────────────────────────── */
(function initScrollAnimations() {
    const elements = document.querySelectorAll('.card, .stat-item, .section-header, .feature-item, .team-card, .about-text-block');
    if (!elements.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    elements.forEach(el => {
        el.classList.add('will-animate');
        observer.observe(el);
    });
})();

/* ─────────────────────────────────────────────
   7. COUNTER ANIMAȚIE — Stats section
   ───────────────────────────────────────────── */
(function initCounters() {
    const statNums = document.querySelectorAll('.stat-num');
    if (!statNums.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            const raw = el.textContent;
            const num = parseInt(raw.replace(/\D/g, ''));
            if (isNaN(num)) return;

            const suffix = raw.replace(/[\d]/g, '');
            let current = 0;
            const step = Math.ceil(num / 60);
            const interval = setInterval(() => {
                current += step;
                if (current >= num) {
                    el.textContent = raw;
                    clearInterval(interval);
                } else {
                    el.textContent = current + suffix;
                }
            }, 25);

            observer.unobserve(el);
        });
    }, { threshold: 0.5 });

    statNums.forEach(el => observer.observe(el));
})();
