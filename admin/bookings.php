<?php
require_once __DIR__ . '/../includes/db.php';
require_once __DIR__ . '/../includes/auth.php';

requireAdmin();

$pageTitle = 'Admin Rezervari';
$currentPage = 'admin';
$bodyClass = 'inner-page';
$basePath = '../';
$allowedStatuses = ['pending', 'confirmed', 'cancelled'];

if ($_SERVER['REQUEST_METHOD'] === 'POST' && ($_POST['action'] ?? '') === 'update_status') {
    $bookingId = (int) ($_POST['booking_id'] ?? 0);
    $status = $_POST['status'] ?? '';

    if ($bookingId > 0 && in_array($status, $allowedStatuses, true)) {
        $stmt = $pdo->prepare('UPDATE bookings SET status = :status WHERE id = :id');
        $stmt->execute([
            'status' => $status,
            'id' => $bookingId,
        ]);
    }

    header('Location: bookings.php');
    exit;
}

$bookings = $pdo->query(
    'SELECT
        b.id,
        b.booking_date,
        b.num_people,
        b.status,
        b.created_at,
        u.name AS user_name,
        u.email AS user_email,
        t.title AS tour_title,
        t.location,
        t.duration,
        t.price
     FROM bookings b
     INNER JOIN users u ON u.id = b.user_id
     INNER JOIN tours t ON t.id = b.tour_id
     ORDER BY b.created_at DESC'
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
            <span class="section-badge">Admin</span>
            <h1>Toate rezervarile</h1>
            <p>Vezi cine a rezervat, pentru ce excursie, data plecarii, valoarea si schimba statusul.</p>
        </section>

        <section class="admin-section">
            <nav class="admin-tabs" aria-label="Admin">
                <a href="dashboard.php">Dashboard</a>
                <a href="users.php">Utilizatori</a>
                <a href="bookings.php" class="active">Rezervari</a>
                <a href="tours.php">Excursii</a>
                <a href="messages.php">Mesaje</a>
            </nav>

            <div class="admin-panel">
                <div class="admin-panel-heading">
                    <div>
                        <span class="section-badge">Baza de date</span>
                        <h2>Rezervari</h2>
                    </div>
                </div>

<?php if (!$bookings): ?>
                <div class="empty-bookings">
                    <h3>Nu exista rezervari.</h3>
                    <p>Rezervarile create de utilizatori vor aparea in acest tabel.</p>
                </div>
<?php else: ?>
                <div class="admin-table-wrap">
                    <table class="admin-table">
                        <thead>
                            <tr>
                                <th>User</th>
                                <th>Excursie</th>
                                <th>Data plecarii</th>
                                <th>Persoane</th>
                                <th>Total</th>
                                <th>Status</th>
                                <th>Creat</th>
                            </tr>
                        </thead>
                        <tbody>
<?php foreach ($bookings as $booking): ?>
                            <tr>
                                <td>
                                    <strong><?php echo htmlspecialchars($booking['user_name']); ?></strong>
                                    <small><?php echo htmlspecialchars($booking['user_email']); ?></small>
                                </td>
                                <td>
                                    <strong><?php echo htmlspecialchars($booking['tour_title']); ?></strong>
                                    <small><?php echo htmlspecialchars($booking['location']); ?> · <?php echo htmlspecialchars($booking['duration']); ?></small>
                                </td>
                                <td><?php echo htmlspecialchars(date('d.m.Y', strtotime($booking['booking_date']))); ?></td>
                                <td><?php echo (int) $booking['num_people']; ?></td>
                                <td>€ <?php echo number_format((float) $booking['price'] * (int) $booking['num_people'], 0); ?></td>
                                <td>
                                    <form method="POST" class="admin-status-form">
                                        <input type="hidden" name="action" value="update_status">
                                        <input type="hidden" name="booking_id" value="<?php echo (int) $booking['id']; ?>">
                                        <select name="status" onchange="this.form.submit()">
<?php foreach ($statusLabels as $status => $label): ?>
                                            <option value="<?php echo htmlspecialchars($status); ?>"<?php echo $booking['status'] === $status ? ' selected' : ''; ?>><?php echo htmlspecialchars($label); ?></option>
<?php endforeach; ?>
                                        </select>
                                    </form>
                                </td>
                                <td><?php echo htmlspecialchars(date('d.m.Y H:i', strtotime($booking['created_at']))); ?></td>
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
