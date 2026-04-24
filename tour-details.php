<?php
require_once __DIR__ . '/includes/auth.php';

$pageTitle    = 'Detalii Excursie';
$currentPage  = 'tour-details';
$extraScripts = ['js/tours-data.js'];
$bookingMessage = '';
$bookingError = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST' && ($_POST['booking_action'] ?? '') === 'create') {
    if (!isLoggedIn()) {
        header('Location: login.php');
        exit;
    }

    require_once __DIR__ . '/includes/db.php';

    $tourId = filter_input(INPUT_POST, 'tour_id', FILTER_VALIDATE_INT);
    $bookingDate = trim($_POST['booking_date'] ?? '');
    $numPeople = filter_input(INPUT_POST, 'num_people', FILTER_VALIDATE_INT, [
        'options' => ['min_range' => 1, 'max_range' => 20],
    ]);
    $tourTitle = trim($_POST['tour_title'] ?? 'Excursie MoodTrip');
    $tourDescription = trim($_POST['tour_description'] ?? 'Rezervare excursie MoodTrip.');
    $tourPrice = filter_input(INPUT_POST, 'tour_price', FILTER_VALIDATE_FLOAT);
    $tourDuration = trim($_POST['tour_duration'] ?? 'Variabil');
    $tourImage = trim($_POST['tour_image'] ?? '');
    $tourLocation = trim($_POST['tour_location'] ?? 'Destinatie MoodTrip');

    $dateIsValid = (bool) preg_match('/^\d{4}-\d{2}-\d{2}$/', $bookingDate);

    if (!$tourId || !$dateIsValid || !$numPeople) {
        $bookingError = 'Completeaza data plecarii si numarul de persoane.';
    } else {
        $tourStmt = $pdo->prepare(
            'INSERT INTO tours (id, title, description, price, duration, image, location)
             VALUES (:id, :title, :description, :price, :duration, :image, :location)
             ON DUPLICATE KEY UPDATE
                title = VALUES(title),
                description = VALUES(description),
                price = VALUES(price),
                duration = VALUES(duration),
                image = VALUES(image),
                location = VALUES(location)'
        );
        $tourStmt->execute([
            'id' => $tourId,
            'title' => mb_substr($tourTitle, 0, 150),
            'description' => $tourDescription !== '' ? $tourDescription : 'Rezervare excursie MoodTrip.',
            'price' => $tourPrice !== false ? $tourPrice : 0,
            'duration' => mb_substr($tourDuration, 0, 100),
            'image' => mb_substr($tourImage, 0, 255),
            'location' => mb_substr($tourLocation, 0, 150),
        ]);

        $bookingStmt = $pdo->prepare(
            'INSERT INTO bookings (user_id, tour_id, booking_date, num_people)
             VALUES (:user_id, :tour_id, :booking_date, :num_people)'
        );
        $bookingStmt->execute([
            'user_id' => (int) currentUser()['id'],
            'tour_id' => $tourId,
            'booking_date' => $bookingDate,
            'num_people' => $numPeople,
        ]);

        header('Location: profile.php?booking=created');
        exit;
    }
}

include 'includes/header.php';
?>
    <script>
        window.MOODTRIP_AUTH = {
            loggedIn: <?php echo isLoggedIn() ? 'true' : 'false'; ?>,
            profileUrl: 'profile.php'
        };
        window.MOODTRIP_BOOKING = {
            error: <?php echo json_encode($bookingError, JSON_UNESCAPED_UNICODE); ?>
        };
    </script>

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
