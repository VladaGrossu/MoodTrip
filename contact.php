<?php
require_once __DIR__ . '/includes/db.php';

$pageTitle   = 'Contact';
$currentPage = 'contact';
$contactSuccess = '';
$contactError = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $name = trim($_POST['name'] ?? '');
    $email = trim($_POST['email'] ?? '');
    $subject = trim($_POST['subject'] ?? '');
    $message = trim($_POST['message'] ?? '');

    if ($name === '' || $email === '' || $subject === '' || $message === '') {
        $contactError = 'Completeaza toate campurile formularului.';
    } elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $contactError = 'Adresa de email nu este valida.';
    } elseif (mb_strlen($message) < 10) {
        $contactError = 'Mesajul trebuie sa contina cel putin 10 caractere.';
    } else {
        $stmt = $pdo->prepare(
            'INSERT INTO contacts (name, email, subject, message)
             VALUES (:name, :email, :subject, :message)'
        );
        $stmt->execute([
            'name' => mb_substr($name, 0, 100),
            'email' => mb_substr($email, 0, 150),
            'subject' => mb_substr($subject, 0, 200),
            'message' => $message,
        ]);

        header('Location: contact.php?sent=1');
        exit;
    }
}

include 'includes/header.php';
?>

    <section class="page-hero">
        <div class="page-hero-bg" style="background-image:url('https://images.unsplash.com/photo-1423666639041-f56000c27a9a?auto=format&fit=crop&w=1600&q=80');"></div>
        <div class="page-hero-overlay"></div>
        <div class="page-hero-content">
            <span class="section-badge" data-i18n="contact.heroBadge">Suntem aproape</span>
            <h1 data-i18n="contact.heroTitle">Contacteaza-ne</h1>
            <p data-i18n="contact.heroText">Echipa noastra iti raspunde in maxim 24 de ore</p>
        </div>
    </section>

    <section class="contact-section">
        <div class="contact-wrapper">
            <div class="contact-info">
                <span class="section-badge" data-i18n="contact.infoBadge">Hai sa vorbim</span>
                <h2 data-i18n="contact.infoTitle">Informatii de contact</h2>
                <p data-i18n="contact.infoText" style="color:var(--gray-600);margin-bottom:1.5rem;">Echipa MoodTrip iti raspunde in maxim 24 de ore. Scrie-ne sau suna-ne direct!</p>
                <div class="contact-info-items">
                    <div class="contact-info-item">
                        <div class="contact-info-icon">&#128205;</div>
                        <div class="contact-info-text">
                            <strong data-i18n="contact.address">Adresa</strong>
                            <span>42 Travel Street, Chisinau, Moldova</span>
                        </div>
                    </div>
                    <div class="contact-info-item">
                        <div class="contact-info-icon">&#128222;</div>
                        <div class="contact-info-text">
                            <strong data-i18n="contact.phone">Telefon</strong>
                            <span><a href="tel:+37322123456" style="color:var(--text-dark);text-decoration:none;">+373 22 123 456</a></span>
                        </div>
                    </div>
                    <div class="contact-info-item">
                        <div class="contact-info-icon">&#128231;</div>
                        <div class="contact-info-text">
                            <strong data-i18n="contact.email">Email</strong>
                            <span><a href="mailto:info@moodtrip.ro" style="color:var(--coral);text-decoration:none;">info@moodtrip.ro</a></span>
                        </div>
                    </div>
                    <div class="contact-info-item">
                        <div class="contact-info-icon">&#128336;</div>
                        <div class="contact-info-text">
                            <strong data-i18n="contact.hours">Program</strong>
                            <span data-i18n="contact.hoursValue">Luni &ndash; Vineri, 09:00 &ndash; 18:00</span>
                        </div>
                    </div>
                </div>
            </div>
<?php if (($_GET['sent'] ?? '') === '1'): ?>
            <div class="form-alert form-alert-success">
                <p>Mesajul a fost salvat si apare in admin la Mesaje.</p>
            </div>
<?php elseif ($contactError): ?>
            <div class="form-alert form-alert-error">
                <p><?php echo htmlspecialchars($contactError); ?></p>
            </div>
<?php endif; ?>
            <form class="contact-form" id="contact-form" action="contact.php" method="POST" novalidate>
                <span class="section-badge" data-i18n="contact.formBadge">Mesaj direct</span>
                <h2 data-i18n="contact.formTitle">Trimite un mesaj</h2>
                <div class="form-group">
                    <label for="name" data-i18n="contact.form.name">Nume complet</label>
                    <input type="text" id="name" name="name" data-i18n-placeholder="contact.form.namePlaceholder" placeholder="Ion Popescu" required autocomplete="name">
                </div>
                <div class="form-group">
                    <label for="email" data-i18n="contact.form.email">Email</label>
                    <input type="email" id="email" name="email" data-i18n-placeholder="contact.form.emailPlaceholder" placeholder="ion@email.com" required autocomplete="email">
                </div>
                <div class="form-group">
                    <label for="subject" data-i18n="contact.form.subject">Subiect</label>
                    <input type="text" id="subject" name="subject" data-i18n-placeholder="contact.form.subjectPlaceholder" placeholder="Ex: Intrebare despre Bali" required>
                </div>
                <div class="form-group">
                    <label for="message" data-i18n="contact.form.message">Mesaj</label>
                    <textarea id="message" name="message" rows="5" data-i18n-placeholder="contact.form.messagePlaceholder" placeholder="Scrie mesajul tau aici..." required></textarea>
                </div>
                <button type="submit" class="btn btn-primary" data-i18n="contact.form.submit">Trimite mesajul &#8594;</button>
            </form>
        </div>
    </section>

<?php include 'includes/footer.php'; ?>
