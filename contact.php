<?php
$pageTitle   = 'Contact';
$currentPage = 'contact';
include 'includes/header.php';
?>

    <section class="page-hero">
        <div class="page-hero-bg" style="background-image:url('https://images.unsplash.com/photo-1423666639041-f56000c27a9a?auto=format&fit=crop&w=1600&q=80');"></div>
        <div class="page-hero-overlay"></div>
        <div class="page-hero-content">
            <span class="section-badge">Suntem aproape</span>
            <h1>Contacteaza-ne</h1>
            <p>Echipa noastra iti raspunde in maxim 24 de ore</p>
        </div>
    </section>

    <section class="contact-section">
        <div class="contact-wrapper">
            <div class="contact-info">
                <span class="section-badge">Hai sa vorbim</span>
                <h2>Informatii de contact</h2>
                <p style="color:var(--gray-600);margin-bottom:1.5rem;">Echipa MoodTrip iti raspunde in maxim 24 de ore. Scrie-ne sau suna-ne direct!</p>
                <div class="contact-info-items">
                    <div class="contact-info-item">
                        <div class="contact-info-icon">&#128205;</div>
                        <div class="contact-info-text">
                            <strong>Adresa</strong>
                            <span>42 Travel Street, Chisinau, Moldova</span>
                        </div>
                    </div>
                    <div class="contact-info-item">
                        <div class="contact-info-icon">&#128222;</div>
                        <div class="contact-info-text">
                            <strong>Telefon</strong>
                            <span><a href="tel:+37322123456" style="color:var(--text-dark);text-decoration:none;">+373 22 123 456</a></span>
                        </div>
                    </div>
                    <div class="contact-info-item">
                        <div class="contact-info-icon">&#128231;</div>
                        <div class="contact-info-text">
                            <strong>Email</strong>
                            <span><a href="mailto:info@moodtrip.ro" style="color:var(--coral);text-decoration:none;">info@moodtrip.ro</a></span>
                        </div>
                    </div>
                    <div class="contact-info-item">
                        <div class="contact-info-icon">&#128336;</div>
                        <div class="contact-info-text">
                            <strong>Program</strong>
                            <span>Luni &ndash; Vineri, 09:00 &ndash; 18:00</span>
                        </div>
                    </div>
                </div>
            </div>
            <form class="contact-form" id="contact-form" action="#" method="POST" novalidate>
                <span class="section-badge">Mesaj direct</span>
                <h2>Trimite un mesaj</h2>
                <div class="form-group">
                    <label for="name">Nume complet</label>
                    <input type="text" id="name" name="name" placeholder="Ion Popescu" required autocomplete="name">
                </div>
                <div class="form-group">
                    <label for="email">Email</label>
                    <input type="email" id="email" name="email" placeholder="ion@email.com" required autocomplete="email">
                </div>
                <div class="form-group">
                    <label for="subject">Subiect</label>
                    <input type="text" id="subject" name="subject" placeholder="Ex: Intrebare despre Bali" required>
                </div>
                <div class="form-group">
                    <label for="message">Mesaj</label>
                    <textarea id="message" name="message" rows="5" placeholder="Scrie mesajul tau aici..." required></textarea>
                </div>
                <button type="submit" class="btn btn-primary">Trimite mesajul &#8594;</button>
            </form>
        </div>
    </section>

<?php include 'includes/footer.php'; ?>
