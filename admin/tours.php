<?php
require_once __DIR__ . '/../includes/db.php';
require_once __DIR__ . '/../includes/auth.php';

requireAdmin();

$pageTitle = 'Admin Excursii';
$currentPage = 'admin';
$bodyClass = 'inner-page';
$basePath = '../';

$tours = $pdo->query(
    'SELECT
        t.id,
        t.title,
        t.location,
        t.duration,
        t.price,
        COUNT(b.id) AS booking_count
     FROM tours t
     LEFT JOIN bookings b ON b.tour_id = t.id
     GROUP BY t.id, t.title, t.location, t.duration, t.price
     ORDER BY t.created_at DESC'
)->fetchAll();

include __DIR__ . '/../includes/header.php';
?>

    <main class="admin-page">
        <section class="admin-hero">
            <span class="section-badge">Admin</span>
            <h1>Excursii</h1>
            <p>Vizualizare rapida pentru excursiile din baza de date si numarul de rezervari.</p>
        </section>

        <section class="admin-section">
            <nav class="admin-tabs" aria-label="Admin">
                <a href="dashboard.php">Dashboard</a>
                <a href="users.php">Utilizatori</a>
                <a href="bookings.php">Rezervari</a>
                <a href="tours.php" class="active">Excursii</a>
                <a href="messages.php">Mesaje</a>
            </nav>

            <div class="admin-panel">
                <div class="admin-panel-heading">
                    <div>
                        <span class="section-badge">Baza de date</span>
                        <h2>Excursii</h2>
                    </div>
                </div>

                <div class="admin-table-wrap">
                    <table class="admin-table">
                        <thead>
                            <tr>
                                <th>Titlu</th>
                                <th>Locatie</th>
                                <th>Durata</th>
                                <th>Pret</th>
                                <th>Rezervari</th>
                            </tr>
                        </thead>
                        <tbody>
<?php foreach ($tours as $tour): ?>
                            <tr>
                                <td><strong><?php echo htmlspecialchars($tour['title']); ?></strong></td>
                                <td><?php echo htmlspecialchars($tour['location']); ?></td>
                                <td><?php echo htmlspecialchars($tour['duration']); ?></td>
                                <td>€ <?php echo number_format((float) $tour['price'], 0); ?></td>
                                <td><?php echo (int) $tour['booking_count']; ?></td>
                            </tr>
<?php endforeach; ?>
                        </tbody>
                    </table>
                </div>
            </div>
        </section>
    </main>

<?php include __DIR__ . '/../includes/footer.php'; ?>
