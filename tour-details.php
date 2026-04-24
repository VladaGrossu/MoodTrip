<?php
require_once __DIR__ . '/includes/db.php';
require_once __DIR__ . '/includes/auth.php';
require_once __DIR__ . '/includes/tour-data.php';

$pageTitle    = 'Detalii Excursie';
$currentPage  = 'tour-details';
$bookingMessage = '';
$bookingError = '';
$tourIdFromUrl = filter_input(INPUT_GET, 'id', FILTER_VALIDATE_INT) ?: 0;
$tour = $tourIdFromUrl > 0 ? moodTripFetchTourById($pdo, $tourIdFromUrl) : null;

if (!$tour) {
    header('Location: tours.php');
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST' && ($_POST['booking_action'] ?? '') === 'create') {
    if (!isLoggedIn()) {
        header('Location: login.php');
        exit;
    }

    $tourId = filter_input(INPUT_POST, 'tour_id', FILTER_VALIDATE_INT);
    $bookingDate = trim($_POST['booking_date'] ?? '');
    $numPeople = filter_input(INPUT_POST, 'num_people', FILTER_VALIDATE_INT, [
        'options' => ['min_range' => 1, 'max_range' => 20],
    ]);

    $dateIsValid = (bool) preg_match('/^\d{4}-\d{2}-\d{2}$/', $bookingDate);

    if (!$tourId || $tourId !== (int) $tour['id'] || !$dateIsValid || !$numPeople) {
        $bookingError = 'Completeaza data plecarii si numarul de persoane.';
    } else {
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
        window.TOURS = <?php echo json_encode(moodTripToursJsMap([$tour]), JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES); ?>;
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
