/* =============================================
   MoodTrip — script.js
   Interactivitate completă
   ============================================= */

/* ─────────────────────────────────────────────
   0. PAGE LOADER
   ───────────────────────────────────────────── */
(function initPageLoader() {
    const loader = document.getElementById('page-loader');
    if (!loader) return;
    window.addEventListener('load', () => {
        setTimeout(() => loader.classList.add('hidden'), 400);
    });
})();

/* ─────────────────────────────────────────────
   1. HAMBURGER MENU — nav backdrop
   ───────────────────────────────────────────── */
(function initHamburger() {
    const toggle = document.getElementById('menu-toggle');
    if (!toggle) return;

    // Backdrop overlay
    const backdrop = document.createElement('div');
    backdrop.className = 'nav-backdrop';
    document.body.appendChild(backdrop);

    const closeMenu = () => {
        toggle.checked = false;
        backdrop.classList.remove('visible');
    };

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    toggle.addEventListener('change', () => {
        backdrop.classList.toggle('visible', toggle.checked);
    });

    backdrop.addEventListener('click', closeMenu);
})();

/* ─────────────────────────────────────────────
   2. NAVBAR — scroll effect
   ───────────────────────────────────────────── */
(function initNavbarScroll() {
    const navbar = document.querySelector('nav');
    if (!navbar) return;

    const isHomepage = navbar.id === 'navbar';

    if (isHomepage) {
        // Homepage: transparent navbar, detect section behind and swap text color
        const onScroll = () => {
            const navMid = navbar.getBoundingClientRect().bottom / 2;
            let overDark = false;

            // Check dark sections
            document.querySelectorAll('.hero, .features-section, .newsletter-section, footer').forEach(el => {
                const rect = el.getBoundingClientRect();
                if (rect.top <= navMid && rect.bottom >= navMid) {
                    overDark = true;
                }
            });

            navbar.classList.toggle('nav-dark', !overDark);
        };

        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
    } else {
        // Inner pages: solid dark bg, add scrolled class
        const onScroll = () => navbar.classList.toggle('scrolled', window.scrollY > 50);
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
    }
})();

/* ─────────────────────────────────────────────
   3. HERO SEARCH FORM → redirect to tours
   ───────────────────────────────────────────── */
(function initHeroSearch() {
    const form = document.getElementById('hero-search-form');
    if (!form) return;
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const dest = document.getElementById('hero-dest')?.value.trim() || '';
        const url = 'pages/tours.html' + (dest ? '?q=' + encodeURIComponent(dest) : '');
        window.location.href = url;
    });
})();

/* ─────────────────────────────────────────────
   4. TOURS PAGE — search + filter tabs + sort
   ───────────────────────────────────────────── */
(function initToursPage() {
    const grid = document.getElementById('tours-grid');
    if (!grid) return;

    const searchInput = document.getElementById('search-tours');
    const sortSelect  = document.getElementById('sort-tours');
    const filterTabs  = document.querySelectorAll('.filter-tab');
    const noResults   = document.getElementById('no-results-msg');

    let activeFilter = 'all';

    // Pre-fill search from URL param (from hero search)
    const urlParams = new URLSearchParams(window.location.search);
    const qParam = urlParams.get('q');
    if (qParam && searchInput) searchInput.value = qParam;

    function applyFilters() {
        const query  = (searchInput?.value || '').trim().toLowerCase();
        const sortBy = sortSelect?.value || 'default';
        const cards  = Array.from(grid.querySelectorAll('.card'));

        // Filter visibility
        let visible = 0;
        cards.forEach(card => {
            const title    = card.querySelector('h3')?.textContent.toLowerCase() || '';
            const location = card.querySelector('.card-location')?.textContent.toLowerCase() || '';
            const desc     = card.querySelector('.card-body p')?.textContent.toLowerCase() || '';
            const cats     = (card.dataset.category || '').toLowerCase();

            const matchesFilter = activeFilter === 'all' || cats.includes(activeFilter);
            const matchesSearch = !query || title.includes(query) || location.includes(query) || desc.includes(query);

            const show = matchesFilter && matchesSearch;
            card.style.display = show ? '' : 'none';
            if (show) visible++;
        });

        if (noResults) noResults.style.display = visible === 0 ? 'block' : 'none';

        // Sort visible cards
        const visibleCards = cards.filter(c => c.style.display !== 'none');
        visibleCards.sort((a, b) => {
            const priceA  = parseFloat(a.dataset.price) || 0;
            const priceB  = parseFloat(b.dataset.price) || 0;
            const ratingA = parseFloat(a.dataset.rating) || 0;
            const ratingB = parseFloat(b.dataset.rating) || 0;
            if (sortBy === 'price-asc')  return priceA - priceB;
            if (sortBy === 'price-desc') return priceB - priceA;
            if (sortBy === 'rating')     return ratingB - ratingA;
            return 0;
        });

        visibleCards.forEach(card => grid.appendChild(card));
    }

    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            filterTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            activeFilter = tab.dataset.filter;
            applyFilters();
        });
    });

    searchInput?.addEventListener('input', applyFilters);
    sortSelect?.addEventListener('change', applyFilters);

    applyFilters(); // apply on load (handles URL param)
})();

/* ─────────────────────────────────────────────
   5. TOUR DETAIL PAGE — dynamic render
   ───────────────────────────────────────────── */
(function initTourDetail() {
    if (!document.getElementById('tour-main')) return;
    if (typeof TOURS === 'undefined') return;

    const params = new URLSearchParams(window.location.search);
    const id     = params.get('id');
    const tour   = TOURS[id] || TOURS.default;

    // Update page title
    document.title = 'MoodTrip — ' + tour.title;

    // Hero
    const heroImg = document.getElementById('tour-hero-img');
    if (heroImg) { heroImg.src = tour.image; heroImg.alt = tour.title; }

    const heroContent = document.getElementById('tour-hero-content');
    if (heroContent) {
        heroContent.innerHTML = `
            <h1>${tour.title}</h1>
            <div class="tour-hero-meta">
                <span>📍 ${tour.location}</span>
                <span>🕐 ${tour.duration}</span>
                <span>👥 ${tour.group}</span>
                <span>★ ${tour.rating} / 5</span>
            </div>`;
    }

    // Main content
    const main = document.getElementById('tour-main');
    if (main) {
        // Description
        const descBlock = _block('Descriere', `<p>${tour.description.join('</p><p>')}</p>`);

        // Gallery
        let galleryHTML = '';
        if (tour.gallery && tour.gallery.length) {
            galleryHTML = `<div class="gallery-grid">${tour.gallery.map((src, i) =>
                `<div class="gallery-thumb" data-src="${src}" data-index="${i}">
                    <img src="${src}" alt="Foto ${i+1}" loading="lazy">
                </div>`
            ).join('')}</div>`;
        }
        const galleryBlock = tour.gallery.length ? _block('Galerie Foto', galleryHTML) : '';

        // Includes
        const inclHTML = tour.includes.map(i => `<li>${i}</li>`).join('');
        const inclBlock = _block('Ce include', `<ul>${inclHTML}</ul>`);

        // Itinerary
        const iterHTML = tour.itinerary.map(d =>
            `<p><strong>${d.day}:</strong> ${d.text}</p>`
        ).join('');
        const iterBlock = _block('Itinerar', iterHTML);

        // Reviews
        let reviewsHTML = '<div class="reviews-list">';
        if (tour.reviews.length) {
            reviewsHTML += tour.reviews.map(r =>
                `<div class="review-item">
                    <img src="${r.avatar}" alt="${r.name}">
                    <div class="review-content">
                        <strong>${r.name}</strong>
                        <div class="review-stars">${'★'.repeat(r.stars)}${'☆'.repeat(5 - r.stars)}</div>
                        <p>${r.text}</p>
                    </div>
                </div>`
            ).join('');
        } else {
            reviewsHTML += '<p>Fii primul care lasă o recenzie!</p>';
        }
        reviewsHTML += '</div>';
        const reviewsBlock = _block('Recenzii', reviewsHTML);

        main.innerHTML = descBlock + galleryBlock + inclBlock + iterBlock + reviewsBlock;
    }

    // Booking card
    const bookingCard = document.getElementById('tour-booking-card');
    if (bookingCard) {
        bookingCard.innerHTML = `
            <h3>Rezervă excursia</h3>
            <div class="booking-price">
                <div class="card-price">
                    <span class="price-from">de la</span>
                    <span class="price-amount">€ ${tour.price}</span>
                    <span class="price-per">/ persoană</span>
                </div>
            </div>
            <div class="booking-info">
                <div class="booking-info-item"><span>Durată</span><span>${tour.duration}</span></div>
                <div class="booking-info-item"><span>Grup</span><span>${tour.group}</span></div>
                <div class="booking-info-item"><span>Locație</span><span>${tour.location}</span></div>
                <div class="booking-info-item"><span>Rating</span><span>★ ${tour.rating} / 5</span></div>
            </div>
            <form class="booking-form" id="booking-form">
                <div>
                    <label>Data plecării</label>
                    <input type="date" id="booking-date" required>
                </div>
                <div>
                    <label>Nr. persoane</label>
                    <input type="number" id="booking-persons" min="1" max="20" value="1">
                </div>
            </form>
            <div class="booking-total">
                <span>Total estimat</span>
                <strong id="booking-total-price">€ ${tour.price}</strong>
            </div>
            <a href="login.html" class="btn btn-primary" style="width:100%;text-align:center;display:block;">Rezervă acum</a>
            <p style="text-align:center;font-size:0.8rem;color:var(--gray-400);margin-top:0.8rem;">Trebuie să fii autentificat pentru a rezerva.</p>`;

        // Live price calculator
        const personsInput = bookingCard.querySelector('#booking-persons');
        const totalEl      = bookingCard.querySelector('#booking-total-price');
        if (personsInput && totalEl && tour.price > 0) {
            personsInput.addEventListener('input', () => {
                const n = Math.max(1, parseInt(personsInput.value) || 1);
                totalEl.textContent = '€ ' + (tour.price * n).toLocaleString('ro-RO');
            });
        }
    }

    // Lightbox for gallery
    (function initLightbox() {
        const thumbs = document.querySelectorAll('.gallery-thumb');
        if (!thumbs.length) return;

        const lb = document.createElement('div');
        lb.className = 'lightbox';
        lb.innerHTML = `
            <button class="lightbox-close" aria-label="Închide">✕</button>
            <button class="lightbox-prev" aria-label="Anterior">‹</button>
            <img src="" alt="Foto">
            <button class="lightbox-next" aria-label="Următor">›</button>`;
        document.body.appendChild(lb);

        const lbImg   = lb.querySelector('img');
        const sources = tour.gallery;
        let current   = 0;

        const openLb = (i) => {
            current = i;
            lbImg.src = sources[current];
            lb.classList.add('open');
            document.body.style.overflow = 'hidden';
        };
        const closeLb = () => {
            lb.classList.remove('open');
            document.body.style.overflow = '';
        };
        const prev = () => { current = (current - 1 + sources.length) % sources.length; lbImg.src = sources[current]; };
        const next = () => { current = (current + 1) % sources.length; lbImg.src = sources[current]; };

        thumbs.forEach((t, i) => t.addEventListener('click', () => openLb(i)));
        lb.querySelector('.lightbox-close').addEventListener('click', closeLb);
        lb.querySelector('.lightbox-prev').addEventListener('click', prev);
        lb.querySelector('.lightbox-next').addEventListener('click', next);
        lb.addEventListener('click', (e) => { if (e.target === lb) closeLb(); });
        document.addEventListener('keydown', (e) => {
            if (!lb.classList.contains('open')) return;
            if (e.key === 'Escape') closeLb();
            if (e.key === 'ArrowLeft') prev();
            if (e.key === 'ArrowRight') next();
        });
    })();

    function _block(title, html) {
        return `<div class="tour-content-block"><h2>${title}</h2>${html}</div>`;
    }
})();

/* ─────────────────────────────────────────────
   6. WISHLIST — save to localStorage
   ───────────────────────────────────────────── */
(function initWishlist() {
    const saved = JSON.parse(localStorage.getItem('moodtrip_wishlist') || '[]');

    function updateBtn(btn, id) {
        const active = saved.includes(String(id));
        btn.classList.toggle('active', active);
        btn.innerHTML = active ? '♥' : '♡';
        btn.title = active ? 'Elimină din favorite' : 'Salvează în favorite';
    }

    document.querySelectorAll('.wishlist-btn').forEach(btn => {
        const id = btn.dataset.id;
        updateBtn(btn, id);

        btn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            const idx = saved.indexOf(String(id));
            if (idx === -1) {
                saved.push(String(id));
                showToast('Adăugat la favorite!', 'success');
            } else {
                saved.splice(idx, 1);
                showToast('Eliminat din favorite.', 'info');
            }
            localStorage.setItem('moodtrip_wishlist', JSON.stringify(saved));
            updateBtn(btn, id);
        });
    });
})();

/* ─────────────────────────────────────────────
   7. NEWSLETTER FORM
   ───────────────────────────────────────────── */
(function initNewsletter() {
    const form = document.querySelector('.newsletter-form');
    if (!form) return;
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = form.querySelector('input[type="email"]');
        if (!input || !input.value.trim()) return;
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim())) {
            showToast('Email invalid. Verifică adresa.', 'error');
            return;
        }
        input.value = '';
        showToast('Abonat cu succes! Bun venit în familia MoodTrip.', 'success');
    });
})();

/* ─────────────────────────────────────────────
   8. VALIDARE FORMULARE (login / register / contact)
   ───────────────────────────────────────────── */

function showFieldError(input, message) {
    clearFieldError(input);
    input.classList.add('input-error');
    const span = document.createElement('span');
    span.className = 'error-msg';
    span.textContent = message;
    input.parentNode.appendChild(span);
}
function clearFieldError(input) {
    input.classList.remove('input-error', 'input-ok');
    const ex = input.parentNode.querySelector('.error-msg');
    if (ex) ex.remove();
}
function showFieldOk(input) {
    clearFieldError(input);
    input.classList.add('input-ok');
}
function isValidEmail(e) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e); }

// Alias for backward compat
const showError = showFieldError;
const clearError = clearFieldError;
const showOk    = showFieldOk;

(function initLoginForm() {
    const form = document.querySelector('.auth-form form');
    if (!form) return;
    if (form.querySelector('#name')) return; // register form

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        let valid = true;
        const email = form.querySelector('#email');
        const pass  = form.querySelector('#password');

        if (!email.value.trim()) { showFieldError(email, 'Introdu adresa de email.'); valid = false; }
        else if (!isValidEmail(email.value.trim())) { showFieldError(email, 'Email invalid. Ex: ion@email.com'); valid = false; }
        else showFieldOk(email);

        if (!pass.value) { showFieldError(pass, 'Introdu parola.'); valid = false; }
        else if (pass.value.length < 6) { showFieldError(pass, 'Parola trebuie să aibă minim 6 caractere.'); valid = false; }
        else showFieldOk(pass);

        if (valid) showFormSuccess(form, 'Autentificare reușită! Redirecționăm...');
    });
})();

(function initRegisterForm() {
    const form = document.querySelector('.auth-form form');
    if (!form) return;
    const nameInput = form.querySelector('#name');
    if (!nameInput) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        let valid = true;
        const email   = form.querySelector('#email');
        const pass    = form.querySelector('#password');
        const confirm = form.querySelector('#confirm-password');

        if (!nameInput.value.trim() || nameInput.value.trim().length < 3) {
            showFieldError(nameInput, 'Numele trebuie să aibă minim 3 caractere.'); valid = false;
        } else showFieldOk(nameInput);

        if (!email.value.trim()) { showFieldError(email, 'Introdu adresa de email.'); valid = false; }
        else if (!isValidEmail(email.value.trim())) { showFieldError(email, 'Email invalid.'); valid = false; }
        else showFieldOk(email);

        if (!pass.value || pass.value.length < 8) {
            showFieldError(pass, 'Parola trebuie să aibă minim 8 caractere.'); valid = false;
        } else showFieldOk(pass);

        if (!confirm.value || confirm.value !== pass.value) {
            showFieldError(confirm, 'Parolele nu se potrivesc.'); valid = false;
        } else showFieldOk(confirm);

        if (valid) showFormSuccess(form, 'Cont creat cu succes! Redirecționăm...');
    });

    const confirm2 = form.querySelector('#confirm-password');
    const pass2    = form.querySelector('#password');
    if (confirm2 && pass2) {
        confirm2.addEventListener('input', () => {
            if (confirm2.value && confirm2.value !== pass2.value) showFieldError(confirm2, 'Parolele nu se potrivesc.');
            else if (confirm2.value === pass2.value && confirm2.value) showFieldOk(confirm2);
        });
    }
})();

(function initContactForm() {
    const form = document.querySelector('.contact-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        let valid = true;
        const name    = form.querySelector('#name');
        const email   = form.querySelector('#email');
        const subject = form.querySelector('#subject');
        const message = form.querySelector('#message');

        if (!name.value.trim()) { showFieldError(name, 'Introdu numele tău.'); valid = false; }
        else showFieldOk(name);

        if (!email.value.trim()) { showFieldError(email, 'Introdu adresa de email.'); valid = false; }
        else if (!isValidEmail(email.value.trim())) { showFieldError(email, 'Email invalid.'); valid = false; }
        else showFieldOk(email);

        if (!subject.value.trim()) { showFieldError(subject, 'Introdu subiectul mesajului.'); valid = false; }
        else showFieldOk(subject);

        if (!message.value.trim() || message.value.trim().length < 10) {
            showFieldError(message, 'Mesajul trebuie să aibă minim 10 caractere.'); valid = false;
        } else showFieldOk(message);

        if (valid) {
            showFormSuccess(form, '✓ Mesajul a fost trimis! Te vom contacta în curând.');
            showToast('Mesaj trimis cu succes!', 'success');
        }
    });
})();

function showFormSuccess(form, message) {
    const existing = form.parentNode.querySelector('.form-success');
    if (existing) existing.remove();
    const div = document.createElement('div');
    div.className = 'form-success';
    div.textContent = message;
    form.parentNode.insertBefore(div, form);
    form.reset();
    form.querySelectorAll('input, textarea').forEach(el => el.classList.remove('input-ok', 'input-error'));
    setTimeout(() => div.remove(), 5000);
}

/* ─────────────────────────────────────────────
   8b. PASSWORD TOGGLE
   ───────────────────────────────────────────── */
(function initPasswordToggles() {
    document.querySelectorAll('.password-toggle').forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.dataset.target;
            const input = document.getElementById(targetId);
            if (!input) return;
            const isHidden = input.type === 'password';
            input.type = isHidden ? 'text' : 'password';
            btn.innerHTML = isHidden ? '&#128064;' : '&#128065;';
        });
    });
})();

/* ─────────────────────────────────────────────
   9. TOAST NOTIFICATIONS
   ───────────────────────────────────────────── */
function showToast(message, type = 'info') {
    let container = document.querySelector('.toast-container');
    if (!container) {
        container = document.createElement('div');
        container.className = 'toast-container';
        document.body.appendChild(container);
    }
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    container.appendChild(toast);
    requestAnimationFrame(() => requestAnimationFrame(() => toast.classList.add('show')));
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 350);
    }, 3200);
}

/* ─────────────────────────────────────────────
   10. BACK TO TOP
   ───────────────────────────────────────────── */
(function initBackToTop() {
    const btn = document.createElement('button');
    btn.id = 'back-to-top';
    btn.setAttribute('aria-label', 'Înapoi sus');
    btn.innerHTML = '↑';
    document.body.appendChild(btn);
    window.addEventListener('scroll', () => btn.classList.toggle('visible', window.scrollY > 400), { passive: true });
    btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
})();

/* ─────────────────────────────────────────────
   11. SCROLL FADE-IN ANIMATIONS (replaced by Motion.dev — section 14)
   ───────────────────────────────────────────── */
(function initScrollAnimations() {
    // Disabled: Motion.dev handles all scroll/inView animations now (section 14)
})();

/* ─────────────────────────────────────────────
   12. COUNTER ANIMATION — Stats section
   ───────────────────────────────────────────── */
(function initCounters() {
    const statNums = document.querySelectorAll('.stat-num, .stat-number');
    if (!statNums.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const el  = entry.target;
            const raw = el.textContent;
            const num = parseFloat(raw.replace(/[^\d.]/g, ''));
            if (isNaN(num)) return;

            const suffix = raw.replace(/[\d.]/g, '');
            const isFloat = raw.includes('.');
            let current = 0;
            const duration = 1200;
            const steps = 60;
            const increment = num / steps;

            const interval = setInterval(() => {
                current += increment;
                if (current >= num) {
                    el.textContent = raw;
                    clearInterval(interval);
                } else {
                    el.textContent = (isFloat ? current.toFixed(1) : Math.floor(current)) + suffix;
                }
            }, duration / steps);

            observer.unobserve(el);
        });
    }, { threshold: 0.5 });

    statNums.forEach(el => observer.observe(el));
})();

/* ─────────────────────────────────────────────
   13. CUSTOM CURSOR
   ───────────────────────────────────────────── */
(function initCustomCursor() {
    const dot  = document.getElementById('cursor-dot');
    const ring = document.getElementById('cursor-ring');
    if (!dot || !ring) return;

    // Only on non-touch devices
    if (window.matchMedia('(pointer: coarse)').matches) return;

    let mouseX = -100, mouseY = -100;
    let ringX = -100, ringY = -100;

    // Instant dot position
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        dot.style.left = mouseX + 'px';
        dot.style.top  = mouseY + 'px';
    });

    // Smooth ring follow
    function animateRing() {
        ringX += (mouseX - ringX) * 0.15;
        ringY += (mouseY - ringY) * 0.15;
        ring.style.left = ringX + 'px';
        ring.style.top  = ringY + 'px';
        requestAnimationFrame(animateRing);
    }
    animateRing();

    // Hover effects on interactive elements
    const hoverTargets = 'a, button, .btn, .card, .filter-tab, .wishlist-btn, .gallery-thumb, .category-card';
    document.addEventListener('mouseover', (e) => {
        if (e.target.closest(hoverTargets)) {
            dot.classList.add('cursor-hover');
            ring.classList.add('cursor-hover');
        }
    });
    document.addEventListener('mouseout', (e) => {
        if (e.target.closest(hoverTargets)) {
            dot.classList.remove('cursor-hover');
            ring.classList.remove('cursor-hover');
        }
    });

    // Text inputs - line cursor
    const textTargets = 'input[type="text"], input[type="email"], input[type="password"], input[type="number"], textarea';
    document.addEventListener('mouseover', (e) => {
        if (e.target.matches(textTargets)) {
            dot.classList.add('cursor-text');
            ring.classList.add('cursor-text');
        }
    });
    document.addEventListener('mouseout', (e) => {
        if (e.target.matches(textTargets)) {
            dot.classList.remove('cursor-text');
            ring.classList.remove('cursor-text');
        }
    });

    // Click effect
    document.addEventListener('mousedown', () => {
        dot.classList.add('cursor-active');
        ring.classList.add('cursor-active');
    });
    document.addEventListener('mouseup', () => {
        dot.classList.remove('cursor-active');
        ring.classList.remove('cursor-active');
    });

    // Hide when leaving window
    document.addEventListener('mouseleave', () => {
        dot.style.opacity = '0';
        ring.style.opacity = '0';
    });
    document.addEventListener('mouseenter', () => {
        dot.style.opacity = '1';
        ring.style.opacity = '1';
    });
})();

/* ─────────────────────────────────────────────
   14. MOTION.DEV ANIMATIONS
   ───────────────────────────────────────────── */
(function initMotionAnimations() {
    if (typeof Motion === 'undefined') return;
    const { animate, stagger, scroll, inView } = Motion;

    /* --- Hero Section --- */
    const heroBadge = document.querySelector('.hero-badge');
    const heroH1    = document.querySelector('.hero-content h1');
    const heroP     = document.querySelector('.hero-content > p');
    const heroCta   = document.querySelector('.hero-cta');
    const heroGlass = document.querySelector('.hero-glass-card');

    if (heroBadge) {
        animate(heroBadge,
            { opacity: [0, 1], y: [30, 0], filter: ['blur(10px)', 'blur(0px)'] },
            { duration: 0.8, delay: 0.3, easing: [0.25, 0.46, 0.45, 0.94] }
        );
    }
    if (heroH1) {
        animate(heroH1,
            { opacity: [0, 1], y: [50, 0] },
            { duration: 1, delay: 0.5, easing: [0.25, 0.46, 0.45, 0.94] }
        );
    }
    if (heroP) {
        animate(heroP,
            { opacity: [0, 1], y: [30, 0] },
            { duration: 0.8, delay: 0.7, easing: [0.25, 0.46, 0.45, 0.94] }
        );
    }
    if (heroCta) {
        animate(heroCta,
            { opacity: [0, 1], y: [20, 0] },
            { duration: 0.8, delay: 0.9, easing: [0.25, 0.46, 0.45, 0.94] }
        );
    }
    if (heroGlass) {
        animate(heroGlass,
            { opacity: [0, 1], y: [40, 0], scale: [0.96, 1] },
            { duration: 1, delay: 1.1, easing: [0.25, 0.46, 0.45, 0.94] }
        );
    }

    /* --- Hero parallax on scroll --- */
    const heroContent = document.querySelector('.hero-content');
    const heroBg = document.querySelector('.hero-bg');
    if (heroContent) {
        scroll(
            animate(heroContent, { y: [0, 120], opacity: [1, 0] }),
            { target: document.querySelector('.hero'), offset: ['start start', 'end start'] }
        );
    }
    if (heroBg) {
        scroll(
            animate(heroBg, { scale: [1.05, 1.2] }),
            { target: document.querySelector('.hero'), offset: ['start start', 'end start'] }
        );
    }

    /* --- Stats strip — count in with spring --- */
    const statsSection = document.querySelector('.stats-section');
    if (statsSection) {
        inView(statsSection, () => {
            animate('.stat-item',
                { opacity: [0, 1], y: [40, 0] },
                { delay: stagger(0.12), duration: 0.7, easing: 'ease-out' }
            );
        }, { amount: 0.3 });
    }

    /* --- Tour cards — staggered reveal --- */
    const popularSection = document.querySelector('.popular-tours');
    if (popularSection) {
        inView(popularSection, () => {
            const header = popularSection.querySelector('.section-header');
            if (header) {
                animate(header,
                    { opacity: [0, 1], y: [30, 0] },
                    { duration: 0.7, easing: 'ease-out' }
                );
            }
            animate('.popular-tours .card',
                { opacity: [0, 1], y: [60, 0], scale: [0.92, 1] },
                { delay: stagger(0.15, { start: 0.3 }), duration: 0.8, easing: [0.25, 0.46, 0.45, 0.94] }
            );
        }, { amount: 0.15 });
    }

    /* --- Features section --- */
    const featuresSection = document.querySelector('.features-section');
    if (featuresSection) {
        inView(featuresSection, () => {
            const header = featuresSection.querySelector('.section-header');
            if (header) {
                animate(header,
                    { opacity: [0, 1], y: [30, 0] },
                    { duration: 0.7, easing: 'ease-out' }
                );
            }
            animate('.feature-card',
                { opacity: [0, 1], y: [50, 0], rotate: ['-2deg', '0deg'] },
                { delay: stagger(0.1, { start: 0.3 }), duration: 0.7, easing: [0.25, 0.46, 0.45, 0.94] }
            );
        }, { amount: 0.2 });
    }

    /* --- Highlight section — slide in --- */
    const highlightSection = document.querySelector('.highlight-section');
    if (highlightSection) {
        inView(highlightSection, () => {
            const img = highlightSection.querySelector('.highlight-img');
            const txt = highlightSection.querySelector('.highlight-text');
            if (img) {
                animate(img,
                    { opacity: [0, 1], x: [-80, 0] },
                    { duration: 1, easing: [0.25, 0.46, 0.45, 0.94] }
                );
            }
            if (txt) {
                animate(txt,
                    { opacity: [0, 1], x: [80, 0] },
                    { duration: 1, delay: 0.2, easing: [0.25, 0.46, 0.45, 0.94] }
                );
            }
        }, { amount: 0.2 });
    }

    /* --- Testimonials --- */
    const testimonialsSection = document.querySelector('.testimonials-section');
    if (testimonialsSection) {
        inView(testimonialsSection, () => {
            animate('.testimonial-card',
                { opacity: [0, 1], y: [50, 0], scale: [0.9, 1] },
                { delay: stagger(0.12, { start: 0.2 }), duration: 0.8, easing: [0.25, 0.46, 0.45, 0.94] }
            );
        }, { amount: 0.15 });
    }

    /* --- Newsletter --- */
    const newsletterSection = document.querySelector('.newsletter-section');
    if (newsletterSection) {
        inView(newsletterSection, () => {
            animate('.newsletter-content',
                { opacity: [0, 1], scale: [0.9, 1] },
                { duration: 0.8, easing: [0.25, 0.46, 0.45, 0.94] }
            );
        }, { amount: 0.3 });
    }

    /* --- Page hero (inner pages) --- */
    const pageHero = document.querySelector('.page-hero');
    if (pageHero) {
        const content = pageHero.querySelector('.page-hero-content');
        if (content) {
            animate(content,
                { opacity: [0, 1], y: [40, 0] },
                { duration: 0.9, delay: 0.2, easing: [0.25, 0.46, 0.45, 0.94] }
            );
        }
    }

    /* --- Tour detail hero --- */
    const tourHero = document.querySelector('.tour-hero');
    if (tourHero) {
        const content = tourHero.querySelector('.tour-hero-content');
        if (content) {
            animate(content,
                { opacity: [0, 1], y: [40, 0] },
                { duration: 0.9, delay: 0.3, easing: [0.25, 0.46, 0.45, 0.94] }
            );
        }
    }

    /* --- Tour content blocks --- */
    document.querySelectorAll('.tour-content-block').forEach(block => {
        inView(block, () => {
            animate(block,
                { opacity: [0, 1], y: [30, 0] },
                { duration: 0.7, easing: 'ease-out' }
            );
        }, { amount: 0.2 });
    });

    /* --- Cards on tours page (grid) --- */
    const toursGrid = document.getElementById('tours-grid');
    if (toursGrid) {
        inView(toursGrid, () => {
            animate('#tours-grid .card',
                { opacity: [0, 1], y: [40, 0], scale: [0.95, 1] },
                { delay: stagger(0.08), duration: 0.6, easing: [0.25, 0.46, 0.45, 0.94] }
            );
        }, { amount: 0.05 });
    }

    /* --- About page elements --- */
    const aboutContent = document.querySelector('.about-content');
    if (aboutContent) {
        inView(aboutContent, () => {
            const text = aboutContent.querySelector('.about-text');
            const stats = aboutContent.querySelector('.about-stats');
            if (text) animate(text, { opacity: [0, 1], x: [-40, 0] }, { duration: 0.8, easing: 'ease-out' });
            if (stats) animate(stats, { opacity: [0, 1], x: [40, 0] }, { duration: 0.8, delay: 0.2, easing: 'ease-out' });
        }, { amount: 0.2 });
    }

    /* --- Team cards --- */
    const teamCards = document.querySelectorAll('.team-card');
    if (teamCards.length) {
        inView('.about-team', () => {
            animate('.team-card',
                { opacity: [0, 1], y: [50, 0], scale: [0.9, 1] },
                { delay: stagger(0.12), duration: 0.7, easing: [0.25, 0.46, 0.45, 0.94] }
            );
        }, { amount: 0.15 });
    }

    /* --- Contact page --- */
    const contactWrapper = document.querySelector('.contact-wrapper');
    if (contactWrapper) {
        inView(contactWrapper, () => {
            const info = contactWrapper.querySelector('.contact-info');
            const form = contactWrapper.querySelector('.contact-form');
            if (info) animate(info, { opacity: [0, 1], x: [-40, 0] }, { duration: 0.8, easing: 'ease-out' });
            if (form) animate(form, { opacity: [0, 1], x: [40, 0] }, { duration: 0.8, delay: 0.15, easing: 'ease-out' });
        }, { amount: 0.2 });
    }

    /* --- Auth pages --- */
    const authForm = document.querySelector('.auth-form');
    if (authForm) {
        animate(authForm,
            { opacity: [0, 1], y: [30, 0], scale: [0.97, 1] },
            { duration: 0.7, delay: 0.2, easing: [0.25, 0.46, 0.45, 0.94] }
        );
    }

    /* --- Categories section --- */
    const categoriesSection = document.querySelector('.categories-section');
    if (categoriesSection) {
        inView(categoriesSection, () => {
            animate('.category-card',
                { opacity: [0, 1], scale: [0.85, 1] },
                { delay: stagger(0.1, { start: 0.2 }), duration: 0.7, easing: [0.25, 0.46, 0.45, 0.94] }
            );
        }, { amount: 0.15 });
    }

    /* --- Footer stagger --- */
    const footer = document.querySelector('footer');
    if (footer) {
        inView(footer, () => {
            animate('.footer-links-group',
                { opacity: [0, 1], y: [20, 0] },
                { delay: stagger(0.1), duration: 0.6, easing: 'ease-out' }
            );
        }, { amount: 0.1 });
    }

    /* --- Navbar logo subtle entrance --- */
    const logo = document.querySelector('.logo a');
    if (logo) {
        animate(logo,
            { opacity: [0, 1], x: [-20, 0] },
            { duration: 0.6, delay: 0.1, easing: 'ease-out' }
        );
    }

    /* --- Nav links stagger --- */
    const navLinks = document.querySelectorAll('.nav-links > li');
    if (navLinks.length) {
        animate('.nav-links > li',
            { opacity: [0, 1], y: [-10, 0] },
            { delay: stagger(0.06, { start: 0.2 }), duration: 0.5, easing: 'ease-out' }
        );
    }

    /* --- Magnetic button effect on hero CTA --- */
    document.querySelectorAll('.hero-cta .btn, .btn-primary').forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            btn.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
        });
        btn.addEventListener('mouseleave', () => {
            animate(btn,
                { transform: 'translate(0px, 0px)' },
                { duration: 0.4, easing: [0.25, 0.46, 0.45, 0.94] }
            );
        });
    });

    /* --- Smooth scroll progress indicator on navbar --- */
    const navbar = document.querySelector('#navbar') || document.querySelector('nav');
    if (navbar) {
        const progress = document.createElement('div');
        progress.style.cssText = 'position:absolute;bottom:0;left:0;height:2px;background:linear-gradient(90deg,var(--coral),var(--coral-light));transform-origin:left;transform:scaleX(0);width:100%;';
        navbar.style.position = 'relative';
        navbar.appendChild(progress);
        scroll(animate(progress, { transform: ['scaleX(0)', 'scaleX(1)'] }));
    }

})();

