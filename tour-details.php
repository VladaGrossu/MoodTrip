<?php
$pageTitle    = 'Detalii Excursie';
$currentPage  = 'tour-details';
$extraScripts = ['js/tours-data.js'];
include 'includes/header.php';
?>

    <!-- Hero filled by JS -->
    <section class="tour-hero" id="tour-hero">
        <img id="tour-hero-img" src="" alt="">
        <div class="tour-hero-overlay"></div>
        <div class="tour-hero-content" id="tour-hero-content"></div>
    </section>

    <section class="tour-detail">
        <div class="tour-detail-grid">
            <div class="tour-main" id="tour-main"></div>
            <div>
                <div class="tour-booking-card" id="tour-booking-card"></div>
            </div>
        </div>
    </section>

<?php include 'includes/footer.php'; ?>
