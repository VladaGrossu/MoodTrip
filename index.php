<?php
$pageTitle   = '';
$currentPage = 'home';
$bodyClass   = '';
include 'includes/header.php';
?>

    <!-- Hero Section -->
    <section class="hero">
        <div class="hero-bg"></div>
        <div class="hero-overlay"></div>

        <div class="hero-content">
            <span class="hero-badge" data-i18n="home.heroBadge">✦ Experiențe de Neuitat</span>
            <h1 data-i18n="home.heroTitle" data-i18n-html="true">Descoperă <em>frumusețea</em><br>lumii cu MoodTrip</h1>
            <p data-i18n="home.heroText">Excursii premium pe toate continentele. Plaje tropicale, orașe istorice, aventuri și cultură pură.</p>
            <div class="hero-cta">
                <a href="tours.php" class="btn btn-primary" data-i18n="common.exploreTours">Explorează Excursii</a>
                <a href="about.php" class="btn btn-ghost" data-i18n="common.learnMore">Află mai mult</a>
            </div>
        </div>

        <div class="hero-glass-card">
            <form class="glass-search" id="hero-search-form">
                <div class="search-field">
                    <label data-i18n="home.destinationLabel">Destinație</label>
                    <input type="text" id="hero-dest" data-i18n-placeholder="home.destinationPlaceholder" placeholder="Paris, Bali, Tokyo..." autocomplete="off">
                </div>
                <div class="search-field">
                    <label data-i18n="home.departureLabel">Data plecării</label>
                    <input type="text" id="hero-date" data-date-picker data-i18n-placeholder="booking.chooseDate" placeholder="Alege data" autocomplete="off">
                </div>
                <div class="search-field">
                    <label data-i18n="home.travelersLabel">Călători</label>
                    <select id="hero-travelers">
                        <option value="1" data-i18n="home.travelers.one">1 persoană</option>
                        <option value="2" data-i18n="home.travelers.two">2 persoane</option>
                        <option value="3" data-i18n="home.travelers.group">3+ persoane</option>
                    </select>
                </div>
                <button type="submit" class="btn btn-primary search-btn" data-i18n="common.search">Caută</button>
            </form>
        </div>

        <div class="hero-scroll-indicator">
            <span data-i18n="home.scroll">Scroll</span>
            <div class="scroll-line"></div>
        </div>
    </section>

    <!-- Stats Strip -->
    <section class="stats-section">
        <div class="stats-container">
            <div class="stat-item">
                <span class="stat-num">12K+</span>
                <span class="stat-label">Clienți Fericiți</span>
            </div>
            <div class="stat-divider"></div>
            <div class="stat-item">
                <span class="stat-num">85+</span>
                <span class="stat-label">Destinații</span>
            </div>
            <div class="stat-divider"></div>
            <div class="stat-item">
                <span class="stat-num">9.8</span>
                <span class="stat-label">Rating Mediu</span>
            </div>
            <div class="stat-divider"></div>
            <div class="stat-item">
                <span class="stat-num">7+</span>
                <span class="stat-label">Ani Experiență</span>
            </div>
        </div>
    </section>

    <!-- Popular Tours -->
    <section class="popular-tours">
        <div class="section-header">
            <span class="section-badge" data-i18n="home.popularBadge">Alegerile noastre</span>
            <h2 data-i18n="home.popularTitle">Excursii Populare</h2>
            <p data-i18n="home.popularText">Cele mai apreciate destinații de clienții noștri</p>
        </div>

        <div class="cards">

            <div class="card" data-price="450">
                <div class="card-img-wrapper">
                    <img src="https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&q=80" alt="Paris">
                    <span class="card-badge">⭐ 4.9</span>
                    <button class="wishlist-btn" aria-label="Salvează" data-id="1">♡</button>
                    <div class="card-overlay"></div>
                </div>
                <div class="card-body">
                    <div class="card-meta">
                        <span class="card-location">📍 Franța</span>
                        <span class="card-duration">7 zile</span>
                    </div>
                    <h3>Paris — Orașul Luminilor</h3>
                    <p>Turnul Eiffel, Louvre, Montmartre — romantism și artă în capitala Franței.</p>
                    <div class="card-footer">
                        <div class="card-price">
                            <span class="price-from">de la</span>
                            <span class="price-amount">€ 450</span>
                            <span class="price-per">/ pers.</span>
                        </div>
                        <a href="tour-details.php?id=1" class="btn btn-card">Detalii</a>
                    </div>
                </div>
            </div>

            <div class="card" data-price="780">
                <div class="card-img-wrapper">
                    <img src="https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&q=80" alt="Bali">
                    <span class="card-badge">⭐ 5.0</span>
                    <button class="wishlist-btn" aria-label="Salvează" data-id="2">♡</button>
                    <div class="card-overlay"></div>
                </div>
                <div class="card-body">
                    <div class="card-meta">
                        <span class="card-location">📍 Indonezia</span>
                        <span class="card-duration">10 zile</span>
                    </div>
                    <h3>Bali — Insula Zeilor</h3>
                    <p>Temple sacre, orezării în terase, plaje cu apus spectaculos.</p>
                    <div class="card-footer">
                        <div class="card-price">
                            <span class="price-from">de la</span>
                            <span class="price-amount">€ 780</span>
                            <span class="price-per">/ pers.</span>
                        </div>
                        <a href="tour-details.php?id=2" class="btn btn-card">Detalii</a>
                    </div>
                </div>
            </div>

            <div class="card" data-price="920">
                <div class="card-img-wrapper">
                    <img src="https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=600&q=80" alt="Tokyo">
                    <span class="card-badge">⭐ 4.8</span>
                    <button class="wishlist-btn" aria-label="Salvează" data-id="3">♡</button>
                    <div class="card-overlay"></div>
                </div>
                <div class="card-body">
                    <div class="card-meta">
                        <span class="card-location">📍 Japonia</span>
                        <span class="card-duration">12 zile</span>
                    </div>
                    <h3>Tokyo — Tradiție și Viitor</h3>
                    <p>Shibuya, temple antice, sushi autentic și tehnologie de ultimă oră.</p>
                    <div class="card-footer">
                        <div class="card-price">
                            <span class="price-from">de la</span>
                            <span class="price-amount">€ 920</span>
                            <span class="price-per">/ pers.</span>
                        </div>
                        <a href="tour-details.php?id=3" class="btn btn-card">Detalii</a>
                    </div>
                </div>
            </div>

        </div>

        <div class="section-cta">
            <a href="tours.php" class="btn btn-outline" data-i18n="common.seeAllTours">Vezi toate excursiile →</a>
        </div>
    </section>

    <!-- Why Choose Us -->
    <section class="features-section">
        <div class="features-bg"></div>
        <div class="features-content">
            <div class="section-header light">
                <span class="section-badge" data-i18n="home.featuresBadge">De ce MoodTrip?</span>
                <h2 data-i18n="home.featuresTitle">Călătorii cu suflet</h2>
                <p data-i18n="home.featuresText">Oferim mai mult decât o simplă excursie — o experiență completă</p>
            </div>
            <div class="features-grid">
                <div class="feature-card">
                    <div class="feature-icon">✦</div>
                    <h3>Experți Locali</h3>
                    <p>Ghizi certificați cu cunoaștere profundă a fiecărei destinații.</p>
                </div>
                <div class="feature-card">
                    <div class="feature-icon">◈</div>
                    <h3>Prețuri Transparente</h3>
                    <p>Fără taxe ascunse. Știi exact ce plătești dinainte.</p>
                </div>
                <div class="feature-card">
                    <div class="feature-icon">⟁</div>
                    <h3>Flexibilitate Maximă</h3>
                    <p>Itinerare personalizate după preferințele tale.</p>
                </div>
                <div class="feature-card">
                    <div class="feature-icon">◎</div>
                    <h3>Suport 24/7</h3>
                    <p>Echipa noastră este mereu disponibilă pentru tine.</p>
                </div>
            </div>
        </div>
    </section>

    <!-- Destination Highlight -->
    <section class="highlight-section">
        <div class="highlight-img">
            <img src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=900&q=80" alt="Alpii Elvețieni">
        </div>
        <div class="highlight-text">
            <span class="section-badge" data-i18n="home.highlightBadge">Destinația lunii</span>
            <h2 data-i18n="home.highlightTitle">Alpii Elvețieni</h2>
            <p data-i18n="home.highlightText">Peisaje de vis, aer pur de munte și sate fermecătoare. Descoperiți Elveția acum cu un pachet exclusiv MoodTrip.</p>
            <ul class="highlight-list">
                <li data-i18n="home.highlightItem1">✓ Cazare de lux 5 stele</li>
                <li data-i18n="home.highlightItem2">✓ Transfer privat inclus</li>
                <li data-i18n="home.highlightItem3">✓ Ghid personal dedicat</li>
                <li data-i18n="home.highlightItem4">✓ Asigurare de călătorie</li>
            </ul>
            <a href="tours.php" class="btn btn-primary" data-i18n="common.bookNow">Rezervă acum</a>
        </div>
    </section>

    <!-- Testimonials -->
    <section class="testimonials-section">
        <div class="section-header" style="margin-bottom:3rem;">
            <span class="section-badge" data-i18n="home.testimonialsBadge">Ce spun clienții</span>
            <h2 data-i18n="home.testimonialsTitle">Povești reale de călătorie</h2>
            <p data-i18n="home.testimonialsText">Mii de oameni au ales MoodTrip. Iată ce spun ei.</p>
        </div>
        <div class="testimonials-grid">
            <div class="testimonial-card">
                <div class="testimonial-quote">"</div>
                <div class="testimonial-stars">
                    <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
                </div>
                <p class="testimonial-text">MoodTrip a transformat vacanța noastră de cuplu în ceva de neuitat. Totul a fost perfect organizat, de la transfer până la ghidul local din Paris.</p>
                <div class="testimonial-author">
                    <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&q=80" alt="Ana M.">
                    <div class="testimonial-author-info">
                        <strong>Ana M.</strong>
                        <span>Paris, 2025</span>
                    </div>
                </div>
            </div>
            <div class="testimonial-card">
                <div class="testimonial-quote">"</div>
                <div class="testimonial-stars">
                    <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
                </div>
                <p class="testimonial-text">Turul vinariilor din Moldova a depășit orice așteptare. Cricova, Mileștii Mici — am descoperit o lume complet nouă la un preț incredible.</p>
                <div class="testimonial-author">
                    <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&q=80" alt="Vlad T.">
                    <div class="testimonial-author-info">
                        <strong>Vlad T.</strong>
                        <span>Tur Vinării, 2025</span>
                    </div>
                </div>
            </div>
            <div class="testimonial-card">
                <div class="testimonial-quote">"</div>
                <div class="testimonial-stars">
                    <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
                </div>
                <p class="testimonial-text">Am ales Bali cu familia și nu am regretat nicio secundă. Ghidul a fost extraordinar, hotelul — de vis, iar prețul — cel mai bun găsit.</p>
                <div class="testimonial-author">
                    <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&q=80" alt="Maria C.">
                    <div class="testimonial-author-info">
                        <strong>Maria C.</strong>
                        <span>Bali, 2025</span>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Newsletter -->
    <section class="newsletter-section">
        <div class="newsletter-content">
            <h2 data-i18n="home.newsletterTitle">Inspirație în inbox-ul tău</h2>
            <p data-i18n="home.newsletterText">Abonează-te și primești oferte exclusive, ghiduri de călătorie și inspirație săptămânală.</p>
            <form class="newsletter-form" onsubmit="return false;">
                <input type="email" data-i18n-placeholder="home.newsletterPlaceholder" placeholder="adresa@email.com" aria-label="Adresă email">
                <button type="submit" class="btn btn-primary" data-i18n="common.subscribe">Abonare</button>
            </form>
        </div>
    </section>

<?php include 'includes/footer.php'; ?>
