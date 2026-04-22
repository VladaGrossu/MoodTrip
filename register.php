<?php
$pageTitle     = 'Inregistrare';
$currentPage   = 'register';
$minimalFooter = true;
include 'includes/header.php';
?>

    <main class="auth-split">
        <div class="auth-split-img">
            <img src="https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=900&q=80" alt="Travel">
            <div class="auth-split-overlay">
                <div class="brand-name">
                    <span class="logo-icon">&#9672;</span>
                    MoodTrip
                </div>
                <p data-i18n="register.overlayText">Creeaza-ti contul si descopera lumea impreuna cu noi.</p>
            </div>
        </div>
        <div class="auth-side">
            <div class="auth-form">
                <h1 data-i18n="register.title">Creeaza cont</h1>
                <p data-i18n="register.text">Inregistreaza-te pentru a putea rezerva excursii.</p>
                <form id="register-form" action="#" method="POST" novalidate>
                    <div class="form-group">
                        <label for="name" data-i18n="register.name">Nume complet</label>
                        <input type="text" id="name" name="name" placeholder="Ion Popescu" required autocomplete="name">
                    </div>
                    <div class="form-group">
                        <label for="email">Email</label>
                        <input type="email" id="email" name="email" placeholder="ion@email.com" required autocomplete="email">
                    </div>
                    <div class="form-group">
                        <label for="password" data-i18n="register.password">Parola</label>
                        <input type="password" id="password" name="password" placeholder="Minim 8 caractere" required autocomplete="new-password">
                        <button type="button" class="password-toggle" aria-label="Arata parola" data-target="password">&#128065;</button>
                    </div>
                    <div class="form-group">
                        <label for="confirm-password" data-i18n="register.confirm">Confirma parola</label>
                        <input type="password" id="confirm-password" name="confirm_password" placeholder="Repeta parola" required autocomplete="new-password">
                        <button type="button" class="password-toggle" aria-label="Arata parola" data-target="confirm-password">&#128065;</button>
                    </div>
                    <div style="display:flex;align-items:flex-start;gap:0.7rem;margin:0.5rem 0 1rem;font-size:0.88rem;color:var(--gray-600);">
                        <input type="checkbox" id="terms" name="terms" style="margin-top:3px;accent-color:var(--coral);" required>
                        <label for="terms" data-i18n="register.terms" data-i18n-html="true">Accept <a href="#" style="color:var(--coral);">Termenii si conditiile</a> si <a href="#" style="color:var(--coral);">Politica de confidentialitate</a></label>
                    </div>
                    <button type="submit" class="btn btn-primary" data-i18n="register.submit">Creeaza cont &#8594;</button>
                </form>
                <p class="auth-switch" data-i18n="register.switch" data-i18n-html="true">Ai deja cont? <a href="login.php">Autentifica-te</a></p>
            </div>
        </div>
    </main>

<?php include 'includes/footer.php'; ?>
