<?php
$pageTitle   = 'Despre noi';
$currentPage = 'about';
include 'includes/header.php';
?>

    <section class="page-hero">
        <div class="page-hero-bg" style="background-image:url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1600&q=80');"></div>
        <div class="page-hero-overlay"></div>
        <div class="page-hero-content">
            <span class="section-badge" data-i18n="about.heroBadge">Cine suntem</span>
            <h1 data-i18n="about.heroTitle">Despre MoodTrip</h1>
            <p data-i18n="about.heroText">Pasionati de calatorii, dedicati experientelor autentice</p>
        </div>
    </section>

    <section class="about-section">
        <div class="about-content">
            <div class="about-text">
                <span class="section-badge" data-i18n="about.heroBadge">Cine suntem</span>
                <h2 data-i18n="about.storyTitle">Povestea noastra</h2>
                <p><strong>MoodTrip</strong> este o agentie de turism fondata in 2020 cu misiunea de a face lumea accesibila tuturor. Organizam excursii pe toate continentele &mdash; de la plajele tropicale din Bali, la templele din Tokyo, safari in Kenya si orasele istorice ale Europei.</p>
                <p>Echipa noastra de ghizi internationali organizeaza excursii personalizate pentru grupuri mici, cupluri si familii. Fiecare tur este gandit sa ofere o experienta autentica &mdash; nu doar vizite turistice, ci povesti, degustari, traditii si amintiri de neuitat.</p>
                <p>Credem ca fiecare calatorie trebuie sa fie perfecta. De aceea, lucram cu cei mai buni parteneri locali, selectam hoteluri cu grija si oferim servicii premium la preturi accesibile.</p>
                <a href="tours.php" class="btn btn-primary" data-i18n="about.storyCta" style="margin-top:1.5rem;display:inline-flex;">Descopera excursiile noastre</a>
            </div>
            <div class="about-stats">
                <div class="stat">
                    <span class="stat-number">12K+</span>
                    <span class="stat-label">Turisti multumiti</span>
                </div>
                <div class="stat">
                    <span class="stat-number">85+</span>
                    <span class="stat-label">Destinatii</span>
                </div>
                <div class="stat">
                    <span class="stat-number">9.8</span>
                    <span class="stat-label">Rating mediu</span>
                </div>
                <div class="stat">
                    <span class="stat-number">7+</span>
                    <span class="stat-label">Ani experienta</span>
                </div>
            </div>
        </div>

        <!-- VALUES -->
        <div class="about-values" style="margin:3rem 0;display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:1.5rem;">
            <div class="feature-card reveal">
                <div class="feature-icon">&#10003;</div>
                <h3>Autenticitate</h3>
                <p>Experiente reale, nu turistice. Descoperim culturi, oameni si povesti locale.</p>
            </div>
            <div class="feature-card reveal">
                <div class="feature-icon">&#128274;</div>
                <h3>Siguranta</h3>
                <p>Parteneri locali verificati, asigurare inclusa si suport 24/7 in timpul excursiei.</p>
            </div>
            <div class="feature-card reveal">
                <div class="feature-icon">&#9733;</div>
                <h3>Calitate premium</h3>
                <p>Hoteluri selectate cu grija, ghizi certificati si servicii de top la preturi corecte.</p>
            </div>
            <div class="feature-card reveal">
                <div class="feature-icon">&#9920;</div>
                <h3>Sustenabilitate</h3>
                <p>Turism responsabil: sprijinim comunitatile locale si minimizam impactul ecologic.</p>
            </div>
        </div>

        <div class="about-team">
            <span class="section-badge" data-i18n="about.teamBadge">Oamenii nostri</span>
            <h2 data-i18n="about.teamTitle">Echipa noastra</h2>
            <div class="team-cards">
                <div class="team-card reveal">
                    <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&q=80" alt="Ion Popescu">
                    <h3>Ion Popescu</h3>
                    <p>Fondator &amp; Ghid principal</p>
                </div>
                <div class="team-card reveal">
                    <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop&q=80" alt="Maria Lungu">
                    <h3>Maria Lungu</h3>
                    <p>Manager ture si logistica</p>
                </div>
                <div class="team-card reveal">
                    <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop&q=80" alt="Andrei Rusu">
                    <h3>Andrei Rusu</h3>
                    <p>Ghid turistic Europa</p>
                </div>
                <div class="team-card reveal">
                    <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&q=80" alt="Elena Ciobanu">
                    <h3>Elena Ciobanu</h3>
                    <p>Specialist Asia &amp; Orient</p>
                </div>
            </div>
        </div>
    </section>

<?php include 'includes/footer.php'; ?>
