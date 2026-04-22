<?php
$pageTitle   = 'Excursii';
$currentPage = 'tours';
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
            <button class="filter-tab" data-filter="aventura" data-i18n="tours.filter.adventure">Aventură</button>
        </div>
        <div class="filter-sort">
            <select id="sort-tours">
                <option value="default" data-i18n="tours.sort.default">Sortare: Recomandate</option>
                <option value="price-asc" data-i18n="tours.sort.priceAsc">Preț: Crescător</option>
                <option value="price-desc" data-i18n="tours.sort.priceDesc">Preț: Descrescător</option>
                <option value="rating" data-i18n="tours.sort.rating">Rating</option>
            </select>
        </div>
    </section>

    <section class="tours-list">
        <div class="cards" id="tours-grid">

            <div class="card" data-category="moldova" data-price="89" data-rating="4.8">
                <div class="card-img-wrapper">
                    <img src="https://images.unsplash.com/photo-1474014552823-cdbe9694b2e2?w=600&q=80" alt="Tur vinarii">
                    <span class="card-badge">★ 4.8</span>
                    <button class="wishlist-btn" aria-label="Salvează" data-id="10">♡</button>
                    <div class="card-overlay"></div>
                </div>
                <div class="card-body">
                    <div class="card-meta">
                        <span class="card-location">📍 Moldova</span>
                        <span class="card-duration">2 zile</span>
                    </div>
                    <h3>Tur al Vinariilor</h3>
                    <p>Cricova, Mileștii Mici, Purcari — degustări și povești cu vin premium.</p>
                    <div class="card-footer">
                        <div class="card-price">
                            <span class="price-from">de la</span>
                            <span class="price-amount">€ 89</span>
                            <span class="price-per">/ pers.</span>
                        </div>
                        <a href="tour-details.php?id=10" class="btn btn-card">Detalii</a>
                    </div>
                </div>
            </div>

            <div class="card" data-category="moldova" data-price="65" data-rating="4.9">
                <div class="card-img-wrapper">
                    <img src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80" alt="Manastiri">
                    <span class="card-badge">★ 4.9</span>
                    <button class="wishlist-btn" aria-label="Salvează" data-id="11">♡</button>
                    <div class="card-overlay"></div>
                </div>
                <div class="card-body">
                    <div class="card-meta">
                        <span class="card-location">📍 Moldova</span>
                        <span class="card-duration">1 zi</span>
                    </div>
                    <h3>Circuit Mănăstiri</h3>
                    <p>Orheiul Vechi, Saharna, Tipova — istorie și spiritualitate autentică.</p>
                    <div class="card-footer">
                        <div class="card-price">
                            <span class="price-from">de la</span>
                            <span class="price-amount">€ 65</span>
                            <span class="price-per">/ pers.</span>
                        </div>
                        <a href="tour-details.php?id=11" class="btn btn-card">Detalii</a>
                    </div>
                </div>
            </div>

            <div class="card" data-category="aventura moldova" data-price="55" data-rating="4.7">
                <div class="card-img-wrapper">
                    <img src="https://images.unsplash.com/photo-1448375240586-882707db888b?w=600&q=80" alt="Natura">
                    <span class="card-badge">★ 4.7</span>
                    <button class="wishlist-btn" aria-label="Salvează" data-id="12">♡</button>
                    <div class="card-overlay"></div>
                </div>
                <div class="card-body">
                    <div class="card-meta">
                        <span class="card-location">📍 Moldova</span>
                        <span class="card-duration">3 zile</span>
                    </div>
                    <h3>Aventură în Natură</h3>
                    <p>Drumeții prin Codrii Moldovei, camping, activități outdoor premium.</p>
                    <div class="card-footer">
                        <div class="card-price">
                            <span class="price-from">de la</span>
                            <span class="price-amount">€ 55</span>
                            <span class="price-per">/ pers.</span>
                        </div>
                        <a href="tour-details.php?id=12" class="btn btn-card">Detalii</a>
                    </div>
                </div>
            </div>

            <div class="card" data-category="moldova" data-price="35" data-rating="4.6">
                <div class="card-img-wrapper">
                    <img src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80" alt="Chisinau">
                    <span class="card-badge">★ 4.6</span>
                    <button class="wishlist-btn" aria-label="Salvează" data-id="13">♡</button>
                    <div class="card-overlay"></div>
                </div>
                <div class="card-body">
                    <div class="card-meta">
                        <span class="card-location">📍 Chișinău</span>
                        <span class="card-duration">4 ore</span>
                    </div>
                    <h3>Chișinău City Tour</h3>
                    <p>Parcul Catedralei, Casa Guvernului, Piața Centrală — city walk premium.</p>
                    <div class="card-footer">
                        <div class="card-price">
                            <span class="price-from">de la</span>
                            <span class="price-amount">€ 35</span>
                            <span class="price-per">/ pers.</span>
                        </div>
                        <a href="tour-details.php?id=13" class="btn btn-card">Detalii</a>
                    </div>
                </div>
            </div>

            <div class="card" data-category="moldova" data-price="72" data-rating="4.5">
                <div class="card-img-wrapper">
                    <img src="https://images.unsplash.com/photo-1516426122078-c23e76319801?w=600&q=80" alt="Gagauzia">
                    <span class="card-badge">★ 4.5</span>
                    <button class="wishlist-btn" aria-label="Salvează" data-id="14">♡</button>
                    <div class="card-overlay"></div>
                </div>
                <div class="card-body">
                    <div class="card-meta">
                        <span class="card-location">📍 Găgăuzia</span>
                        <span class="card-duration">2 zile</span>
                    </div>
                    <h3>Descoperă Găgăuzia</h3>
                    <p>Comrat, vinăria Kazayak, tradiții turcice, gastronomie locală unică.</p>
                    <div class="card-footer">
                        <div class="card-price">
                            <span class="price-from">de la</span>
                            <span class="price-amount">€ 72</span>
                            <span class="price-per">/ pers.</span>
                        </div>
                        <a href="tour-details.php?id=14" class="btn btn-card">Detalii</a>
                    </div>
                </div>
            </div>

            <div class="card" data-category="moldova" data-price="48" data-rating="4.8">
                <div class="card-img-wrapper">
                    <img src="https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=600&q=80" alt="Soroca">
                    <span class="card-badge">★ 4.8</span>
                    <button class="wishlist-btn" aria-label="Salvează" data-id="15">♡</button>
                    <div class="card-overlay"></div>
                </div>
                <div class="card-body">
                    <div class="card-meta">
                        <span class="card-location">📍 Soroca</span>
                        <span class="card-duration">1 zi</span>
                    </div>
                    <h3>Soroca — Cetatea și Nistrul</h3>
                    <p>Cetatea Soroca, Lumânarea Recunoștinței, Nistrul maiestuos.</p>
                    <div class="card-footer">
                        <div class="card-price">
                            <span class="price-from">de la</span>
                            <span class="price-amount">€ 48</span>
                            <span class="price-per">/ pers.</span>
                        </div>
                        <a href="tour-details.php?id=15" class="btn btn-card">Detalii</a>
                    </div>
                </div>
            </div>

            <div class="card" data-category="europa" data-price="450" data-rating="4.9">
                <div class="card-img-wrapper">
                    <img src="https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&q=80" alt="Paris">
                    <span class="card-badge">★ 4.9</span>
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

            <div class="card" data-category="europa aventura" data-price="890" data-rating="4.9">
                <div class="card-img-wrapper">
                    <img src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=600&q=80" alt="Elvetia">
                    <span class="card-badge">★ 4.9</span>
                    <button class="wishlist-btn" aria-label="Salvează" data-id="20">♡</button>
                    <div class="card-overlay"></div>
                </div>
                <div class="card-body">
                    <div class="card-meta">
                        <span class="card-location">📍 Elveția</span>
                        <span class="card-duration">8 zile</span>
                    </div>
                    <h3>Alpii Elvețieni</h3>
                    <p>Zermatt, Interlaken, Geneva — peisaje de vis și aer pur de munte.</p>
                    <div class="card-footer">
                        <div class="card-price">
                            <span class="price-from">de la</span>
                            <span class="price-amount">€ 890</span>
                            <span class="price-per">/ pers.</span>
                        </div>
                        <a href="tour-details.php?id=20" class="btn btn-card">Detalii</a>
                    </div>
                </div>
            </div>

            <div class="card" data-category="asia" data-price="780" data-rating="5.0">
                <div class="card-img-wrapper">
                    <img src="https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&q=80" alt="Bali">
                    <span class="card-badge">★ 5.0</span>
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

        </div>
        <p class="no-results" id="no-results-msg" data-i18n="tours.noResults" style="display:none;">Nicio excursie găsită pentru căutarea ta. Încearcă alți termeni.</p>
    </section>

<?php include 'includes/footer.php'; ?>
