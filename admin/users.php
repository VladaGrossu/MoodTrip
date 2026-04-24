<?php
require_once __DIR__ . '/../includes/db.php';
require_once __DIR__ . '/../includes/auth.php';

requireAdmin();

$pageTitle = 'Admin Utilizatori';
$currentPage = 'admin';
$bodyClass = 'inner-page';
$basePath = '../';
$adminUser = currentUser();

if ($_SERVER['REQUEST_METHOD'] === 'POST' && ($_POST['action'] ?? '') === 'delete_user') {
    $userId = (int) ($_POST['user_id'] ?? 0);

    if ($userId > 0 && $userId !== (int) $adminUser['id']) {
        $stmt = $pdo->prepare('DELETE FROM users WHERE id = :id');
        $stmt->execute(['id' => $userId]);
    }

    header('Location: users.php');
    exit;
}

$users = $pdo->query(
    'SELECT
        u.id,
        u.name,
        u.email,
        u.role,
        u.created_at,
        COUNT(b.id) AS booking_count,
        COALESCE(SUM(b.num_people), 0) AS total_people,
        COALESCE(SUM(t.price * b.num_people), 0) AS total_value
     FROM users u
     LEFT JOIN bookings b ON b.user_id = u.id
     LEFT JOIN tours t ON t.id = b.tour_id
     GROUP BY u.id, u.name, u.email, u.role, u.created_at
     ORDER BY u.created_at DESC'
)->fetchAll();

$bookingsByUserRows = $pdo->query(
    'SELECT
        b.user_id,
        b.booking_date,
        b.num_people,
        b.status,
        t.title,
        t.location,
        t.price
     FROM bookings b
     INNER JOIN tours t ON t.id = b.tour_id
     ORDER BY b.booking_date DESC, b.created_at DESC'
)->fetchAll();

$bookingsByUser = [];
foreach ($bookingsByUserRows as $booking) {
    $bookingsByUser[(int) $booking['user_id']][] = $booking;
}

$statusLabels = [
    'pending' => 'In asteptare',
    'confirmed' => 'Confirmata',
    'cancelled' => 'Anulata',
];

include __DIR__ . '/../includes/header.php';
?>

    <main class="admin-page">
        <section class="admin-hero">
            <span class="section-badge">Admin</span>
            <h1>Utilizatori si rezervarile lor</h1>
            <p>Lista arata fiecare cont, cate rezervari are si exact la ce excursii este rezervat.</p>
        </section>

        <section class="admin-section">
            <nav class="admin-tabs" aria-label="Admin">
                <a href="dashboard.php">Dashboard</a>
                <a href="users.php" class="active">Utilizatori</a>
                <a href="bookings.php">Rezervari</a>
                <a href="tours.php">Excursii</a>
                <a href="messages.php">Mesaje</a>
            </nav>

            <div class="admin-panel">
                <div class="admin-panel-heading">
                    <div>
                        <span class="section-badge">Baza de date</span>
                        <h2>Utilizatori</h2>
                    </div>
                </div>

                <div class="admin-user-list">
<?php foreach ($users as $user): ?>
                    <article class="admin-user-card">
                        <div class="admin-user-head">
                            <div>
                                <h3><?php echo htmlspecialchars($user['name']); ?></h3>
                                <p><?php echo htmlspecialchars($user['email']); ?></p>
                                <small>Creat la <?php echo htmlspecialchars(date('d.m.Y H:i', strtotime($user['created_at']))); ?></small>
                            </div>
                            <span class="admin-role admin-role-<?php echo htmlspecialchars($user['role']); ?>"><?php echo htmlspecialchars($user['role']); ?></span>
                        </div>

                        <div class="admin-user-stats">
                            <span><strong><?php echo (int) $user['booking_count']; ?></strong> rezervari</span>
                            <span><strong><?php echo (int) $user['total_people']; ?></strong> persoane</span>
                            <span><strong>€ <?php echo number_format((float) $user['total_value'], 0); ?></strong> total</span>
                        </div>

<?php if (empty($bookingsByUser[(int) $user['id']])): ?>
                        <div class="admin-user-empty">Utilizatorul nu are rezervari.</div>
<?php else: ?>
                        <div class="admin-user-bookings">
<?php foreach ($bookingsByUser[(int) $user['id']] as $booking): ?>
                            <div class="admin-user-booking">
                                <div>
                                    <strong><?php echo htmlspecialchars($booking['title']); ?></strong>
                                    <span><?php echo htmlspecialchars($booking['location']); ?></span>
                                </div>
                                <div><?php echo htmlspecialchars(date('d.m.Y', strtotime($booking['booking_date']))); ?></div>
                                <div><?php echo (int) $booking['num_people']; ?> pers.</div>
                                <div>€ <?php echo number_format((float) $booking['price'] * (int) $booking['num_people'], 0); ?></div>
                                <span class="booking-status booking-status-<?php echo htmlspecialchars($booking['status']); ?>"><?php echo htmlspecialchars($statusLabels[$booking['status']] ?? $booking['status']); ?></span>
                            </div>
<?php endforeach; ?>
                        </div>
<?php endif; ?>

<?php if ((int) $user['id'] !== (int) $adminUser['id']): ?>
                        <form method="POST" class="admin-inline-form" onsubmit="return confirm('Stergi acest utilizator si rezervarile lui?');">
                            <input type="hidden" name="action" value="delete_user">
                            <input type="hidden" name="user_id" value="<?php echo (int) $user['id']; ?>">
                            <button type="submit" class="btn btn-outline">Sterge utilizator</button>
                        </form>
<?php endif; ?>
                    </article>
<?php endforeach; ?>
                </div>
            </div>
        </section>
    </main>

<?php include __DIR__ . '/../includes/footer.php'; ?>
