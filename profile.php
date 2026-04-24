<?php
require_once __DIR__ . '/includes/db.php';
require_once __DIR__ . '/includes/auth.php';

requireLogin();

$pageTitle = 'Profil';
$currentPage = 'profile';
$user = currentUser();
$statusLabels = [
    'pending' => 'In asteptare',
    'confirmed' => 'Confirmata',
    'cancelled' => 'Anulata',
];

$stmt = $pdo->prepare(
    'SELECT
        b.id,
        b.booking_date,
        b.num_people,
        b.status,
        b.created_at,
        t.title,
        t.location,
        t.duration,
        t.price,
        t.image
     FROM bookings b
     INNER JOIN tours t ON t.id = b.tour_id
     WHERE b.user_id = :user_id
     ORDER BY b.created_at DESC'
);
$stmt->execute(['user_id' => (int) $user['id']]);
$bookings = $stmt->fetchAll();

$totalBookings = count($bookings);
$totalPeople = array_sum(array_map(static fn ($booking) => (int) $booking['num_people'], $bookings));
$totalValue = array_sum(array_map(static fn ($booking) => (float) $booking['price'] * (int) $booking['num_people'], $bookings));

include 'includes/header.php';
?>

    <main class="profile-page">
        <section class="profile-hero">
            <div class="profile-hero-content">
                <div class="profile-avatar" aria-hidden="true"><?php echo htmlspecialchars(mb_strtoupper(mb_substr($user['name'], 0, 1))); ?></div>
                <div>
                    <span class="section-badge">Contul meu</span>
                    <h1>Salut, <?php echo htmlspecialchars($user['name']); ?></h1>
                    <p><?php echo htmlspecialchars($user['email']); ?></p>
                </div>
            </div>
        </section>

        <section class="profile-section">
<?php if (($_GET['booking'] ?? '') === 'created'): ?>
            <div class="form-alert form-alert-success profile-alert">
                <p>Rezervarea a fost salvata. O poti vedea mai jos.</p>
            </div>
<?php endif; ?>
            <div class="profile-stats">
                <div class="profile-stat">
                    <span>Rezervari</span>
                    <strong><?php echo $totalBookings; ?></strong>
                </div>
                <div class="profile-stat">
                    <span>Calatori</span>
                    <strong><?php echo $totalPeople; ?></strong>
                </div>
                <div class="profile-stat">
                    <span>Total estimat</span>
                    <strong>€ <?php echo number_format($totalValue, 0); ?></strong>
                </div>
            </div>

            <div class="profile-panel">
                <div class="profile-panel-heading">
                    <div>
                        <span class="section-badge">Pas 7</span>
                        <h2>Rezervarile utilizatorului</h2>
                    </div>
                    <a href="tours.php" class="btn btn-outline">Alege alta excursie</a>
                </div>

<?php if (!$bookings): ?>
                <div class="empty-bookings">
                    <h3>Nu ai rezervari inca.</h3>
                    <p>Alege o excursie, selecteaza data si numarul de persoane, apoi rezervarea va aparea aici.</p>
                    <a href="tours.php" class="btn btn-primary">Vezi excursiile</a>
                </div>
<?php else: ?>
                <div class="bookings-list">
<?php foreach ($bookings as $booking): ?>
                    <article class="booking-card">
                        <img src="<?php echo htmlspecialchars($booking['image']); ?>" alt="<?php echo htmlspecialchars($booking['title']); ?>" loading="lazy">
                        <div class="booking-card-body">
                            <div class="booking-card-top">
                                <div>
                                    <h3><?php echo htmlspecialchars($booking['title']); ?></h3>
                                    <p><?php echo htmlspecialchars($booking['location']); ?></p>
                                </div>
                                <span class="booking-status booking-status-<?php echo htmlspecialchars($booking['status']); ?>">
                                    <?php echo htmlspecialchars($statusLabels[$booking['status']] ?? $booking['status']); ?>
                                </span>
                            </div>
                            <div class="booking-meta-grid">
                                <span><strong>Data plecarii</strong><?php echo htmlspecialchars(date('d.m.Y', strtotime($booking['booking_date']))); ?></span>
                                <span><strong>Persoane</strong><?php echo (int) $booking['num_people']; ?></span>
                                <span><strong>Durata</strong><?php echo htmlspecialchars($booking['duration']); ?></span>
                                <span><strong>Total</strong>€ <?php echo number_format((float) $booking['price'] * (int) $booking['num_people'], 0); ?></span>
                            </div>
                            <small>Rezervat la <?php echo htmlspecialchars(date('d.m.Y H:i', strtotime($booking['created_at']))); ?></small>
                        </div>
                    </article>
<?php endforeach; ?>
                </div>
<?php endif; ?>
            </div>
        </section>
    </main>

<?php include 'includes/footer.php'; ?>
