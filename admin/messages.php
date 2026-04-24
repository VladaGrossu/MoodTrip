<?php
require_once __DIR__ . '/../includes/db.php';
require_once __DIR__ . '/../includes/auth.php';

requireAdmin();

$pageTitle = 'Admin Mesaje';
$currentPage = 'admin';
$bodyClass = 'inner-page';
$basePath = '../';

$messages = $pdo->query(
    'SELECT id, name, email, subject, message, created_at
     FROM contacts
     ORDER BY created_at DESC'
)->fetchAll();

include __DIR__ . '/../includes/header.php';
?>

    <main class="admin-page">
        <section class="admin-hero">
            <span class="section-badge">Admin</span>
            <h1>Mesaje contact</h1>
            <p>Mesajele trimise din formularul de contact.</p>
        </section>

        <section class="admin-section">
            <nav class="admin-tabs" aria-label="Admin">
                <a href="dashboard.php">Dashboard</a>
                <a href="users.php">Utilizatori</a>
                <a href="bookings.php">Rezervari</a>
                <a href="tours.php">Excursii</a>
                <a href="messages.php" class="active">Mesaje</a>
            </nav>

            <div class="admin-panel">
                <div class="admin-panel-heading">
                    <div>
                        <span class="section-badge">Baza de date</span>
                        <h2>Mesaje</h2>
                    </div>
                </div>

<?php if (!$messages): ?>
                <div class="empty-bookings">
                    <h3>Nu exista mesaje.</h3>
                    <p>Cand cineva trimite formularul de contact, mesajul va aparea aici.</p>
                </div>
<?php else: ?>
                <div class="admin-message-list">
<?php foreach ($messages as $message): ?>
                    <article class="admin-message">
                        <div>
                            <h3><?php echo htmlspecialchars($message['subject']); ?></h3>
                            <p><?php echo nl2br(htmlspecialchars($message['message'])); ?></p>
                        </div>
                        <aside>
                            <strong><?php echo htmlspecialchars($message['name']); ?></strong>
                            <a href="mailto:<?php echo htmlspecialchars($message['email']); ?>"><?php echo htmlspecialchars($message['email']); ?></a>
                            <small><?php echo htmlspecialchars(date('d.m.Y H:i', strtotime($message['created_at']))); ?></small>
                        </aside>
                    </article>
<?php endforeach; ?>
                </div>
<?php endif; ?>
            </div>
        </section>
    </main>

<?php include __DIR__ . '/../includes/footer.php'; ?>
