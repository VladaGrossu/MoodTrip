<?php
require_once __DIR__ . '/includes/db.php';
require_once __DIR__ . '/includes/tour-data.php';

$pageTitle = 'Excursii';
$currentPage = 'tours';
$tours = moodTripFetchTours($pdo);

include 'includes/header.php';
?>

    <section class="page-hero">
        <div class="page-hero-bg" style="background-image:url('https://images.unsplash.com/photo-1488085061387-422e29b40080?auto=format&fit=crop&w=1600&q=80');"></div>
        <div class="page-hero-overlay"></div>
        <div class="page-hero-content">
            <span class="section-badge" data-i18n="tours.heroBadge">Descopera lumea</span>
            <h1 data-i18n="tours.heroTitle">Toate Excursiile</h1>
            <p data-i18n="tours.heroText">Colectia noastra de destinatii premium</p>
        </div>
    </section>

    <section class="filter-section">
        <input type="text" id="search-tours" data-i18n-placeholder="tours.searchPlaceholder" placeholder="🔍  Caută o destinație...">
        <div class="filter-tabs">
            <button class="filter-tab active" data-filter="all" data-i18n="tours.filter.all">Toate</button>
            <button class="filter-tab" data-filter="moldova" data-i18n="tours.filter.moldova">Moldova</button>
            <button class="filter-tab" data-filter="europa" data-i18n="tours.filter.europe">Europa</button>
            <button class="filter-tab" data-filter="asia" data-i18n="tours.filter.asia">Asia</button>
            <button class="filter-tab" data-filter="aventura" data-i18n="tours.filter.adventure">Aventura</button>
        </div>
        <div class="filter-sort">
            <select id="sort-tours">
                <option value="default" data-i18n="tours.sort.default">Sortare: Recomandate</option>
                <option value="price-asc" data-i18n="tours.sort.priceAsc">Pret: Crescator</option>
                <option value="price-desc" data-i18n="tours.sort.priceDesc">Pret: Descrescator</option>
                <option value="rating" data-i18n="tours.sort.rating">Rating</option>
            </select>
        </div>
    </section>

    <section class="tours-list">
<?php if (!$tours): ?>
        <div class="empty-bookings">
            <h3>Nu exista excursii in baza de date.</h3>
            <p>Adauga excursii in tabela <strong>tours</strong>, apoi acestea vor aparea automat aici.</p>
        </div>
<?php else: ?>
        <div class="cards" id="tours-grid">
<?php foreach ($tours as $tour): ?>
<?php
    $tourId = (int) $tour['id'];
    $rating = moodTripTourRating($tourId);
    $category = moodTripTourCategory($tour);
?>
            <div class="card" data-category="<?php echo htmlspecialchars($category); ?>" data-price="<?php echo htmlspecialchars((string) (float) $tour['price']); ?>" data-rating="<?php echo htmlspecialchars($rating); ?>">
                <div class="card-img-wrapper">
                    <img src="<?php echo htmlspecialchars($tour['image']); ?>" alt="<?php echo htmlspecialchars($tour['title']); ?>" loading="lazy">
                    <span class="card-badge">★ <?php echo htmlspecialchars($rating); ?></span>
                    <button class="wishlist-btn" aria-label="Salveaza" data-id="<?php echo $tourId; ?>">♡</button>
                    <div class="card-overlay"></div>
                </div>
                <div class="card-body">
                    <div class="card-meta">
                        <span class="card-location">📍 <?php echo htmlspecialchars($tour['location']); ?></span>
                        <span class="card-duration"><?php echo htmlspecialchars($tour['duration']); ?></span>
                    </div>
                    <h3><?php echo htmlspecialchars($tour['title']); ?></h3>
                    <p><?php echo htmlspecialchars(mb_strimwidth($tour['description'], 0, 125, '...')); ?></p>
                    <div class="card-footer">
                        <div class="card-price">
                            <span class="price-from">de la</span>
                            <span class="price-amount" data-price-eur="<?php echo htmlspecialchars((string) (float) $tour['price']); ?>"></span>
                            <span class="price-per">/ pers.</span>
                        </div>
                        <a href="tour-details.php?id=<?php echo $tourId; ?>" class="btn btn-card">Detalii</a>
                    </div>
                </div>
            </div>
<?php endforeach; ?>
        </div>
<?php endif; ?>
        <p class="no-results" id="no-results-msg" data-i18n="tours.noResults" style="display:none;">Nicio excursie gasita pentru cautarea ta. Incearca alti termeni.</p>
    </section>

<?php include 'includes/footer.php'; ?>
