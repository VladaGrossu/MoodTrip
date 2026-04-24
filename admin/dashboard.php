<?php
require_once __DIR__ . '/../includes/db.php';
require_once __DIR__ . '/../includes/auth.php';

requireAdmin();

$pageTitle = 'Admin Dashboard';
$currentPage = 'admin';
$bodyClass = 'inner-page';
$basePath = '../';

$stats = [
    'users' => (int) $pdo->query('SELECT COUNT(*) FROM users')->fetchColumn(),
    'tours' => (int) $pdo->query('SELECT COUNT(*) FROM tours')->fetchColumn(),
    'bookings' => (int) $pdo->query('SELECT COUNT(*) FROM bookings')->fetchColumn(),
    'messages' => (int) $pdo->query('SELECT COUNT(*) FROM contacts')->fetchColumn(),
];

$recentBookings = $pdo->query(
    'SELECT
        b.id,
        b.booking_date,
        b.num_people,
        b.status,
        b.created_at,
        u.name AS user_name,
        u.email AS user_email,
        t.title AS tour_title,
        t.price
     FROM bookings b
     INNER JOIN users u ON u.id = b.user_id
     INNER JOIN tours t ON t.id = b.tour_id
     ORDER BY b.created_at DESC
     LIMIT 8'
)->fetchAll();

$statusLabels = [
    'pending' => 'In asteptare',
    'confirmed' => 'Confirmata',
    'cancelled' => 'Anulata',
];

include __DIR__ . '/../includes/header.php';
?>

    <main class="admin-page">
        <section class="admin-hero">
            <span class="section-badge">Pas 8</span>
            <h1>Admin panel</h1>
            <p>Vezi rapid utilizatorii, excursiile, rezervarile si mesajele din baza de date.</p>
        </section>

        <section class="admin-section">
            <nav class="admin-tabs" aria-label="Admin">
                <a href="dashboard.php" class="active">Dashboard</a>
                <a href="users.php">Utilizatori</a>
                <a href="bookings.php">Rezervari</a>
                <a href="tours.php">Excursii</a>
                <a href="messages.php">Mesaje</a>
            </nav>

            <div class="admin-stats">
                <article><span>Utilizatori</span><strong><?php echo $stats['users']; ?></strong></article>
                <article><span>Excursii</span><strong><?php echo $stats['tours']; ?></strong></article>
                <article><span>Rezervari</span><strong><?php echo $stats['bookings']; ?></strong></article>
                <article><span>Mesaje</span><strong><?php echo $stats['messages']; ?></strong></article>
            </div>

            <div class="admin-panel">
                <div class="admin-panel-heading">
                    <div>
                        <span class="section-badge">Recent</span>
                        <h2>Ultimele rezervari</h2>
                    </div>
                    <a href="bookings.php" class="btn btn-outline">Vezi toate</a>
                </div>

<?php if (!$recentBookings): ?>
                <div class="empty-bookings">
                    <h3>Nu exista rezervari.</h3>
                    <p>Cand utilizatorii vor rezerva excursii, acestea vor aparea aici.</p>
                </div>
<?php else: ?>
                <div class="admin-table-wrap">
                    <table class="admin-table">
                        <thead>
                            <tr>
                                <th>User</th>
                                <th>Excursie</th>
                                <th>Data</th>
                                <th>Persoane</th>
                                <th>Total</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
<?php foreach ($recentBookings as $booking): ?>
                            <tr>
                                <td>
                                    <strong><?php echo htmlspecialchars($booking['user_name']); ?></strong>
                                    <small><?php echo htmlspecialchars($booking['user_email']); ?></small>
                                </td>
                                <td><?php echo htmlspecialchars($booking['tour_title']); ?></td>
                                <td><?php echo htmlspecialchars(date('d.m.Y', strtotime($booking['booking_date']))); ?></td>
                                <td><?php echo (int) $booking['num_people']; ?></td>
                                <td>€ <?php echo number_format((float) $booking['price'] * (int) $booking['num_people'], 0); ?></td>
                                <td><span class="booking-status booking-status-<?php echo htmlspecialchars($booking['status']); ?>"><?php echo htmlspecialchars($statusLabels[$booking['status']] ?? $booking['status']); ?></span></td>
                            </tr>
<?php endforeach; ?>
                        </tbody>
                    </table>
                </div>
<?php endif; ?>
            </div>
        </section>
    </main>

<?php include __DIR__ . '/../includes/footer.php'; ?>
