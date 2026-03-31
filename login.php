<?php
$pageTitle     = 'Login';
$currentPage   = 'login';
$minimalFooter = true;
include 'includes/header.php';
?>

    <main class="auth-split">
        <div class="auth-split-img">
            <img src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=900&q=80" alt="Travel">
            <div class="auth-split-overlay">
                <div class="brand-name">
                    <span class="logo-icon">&#9672;</span>
                    MoodTrip
                </div>
                <p>Autentifica-te si porneste aventura ta perfecta.</p>
            </div>
        </div>
        <div class="auth-side">
            <div class="auth-form">
                <h1>Bun venit!</h1>
                <p>Intra in contul tau pentru a rezerva excursii.</p>
                <form id="login-form" action="#" method="POST" novalidate>
                    <div class="form-group">
                        <label for="email">Email</label>
                        <input type="email" id="email" name="email" placeholder="ion@email.com" required autocomplete="email">
                    </div>
                    <div class="form-group">
                        <label for="password">Parola</label>
                        <input type="password" id="password" name="password" placeholder="Parola ta" required autocomplete="current-password">
                        <button type="button" class="password-toggle" aria-label="Arata parola" data-target="password">&#128065;</button>
                    </div>
                    <p style="text-align:right;margin:-0.5rem 0 1rem;font-size:0.85rem;"><a href="#" style="color:var(--coral);">Ai uitat parola?</a></p>
                    <button type="submit" class="btn btn-primary">Intra in cont &#8594;</button>
                </form>
                <div class="divider-text">sau continua cu</div>
                <div style="display:flex;gap:0.8rem;">
                    <button type="button" class="btn btn-outline" style="flex:1;gap:0.5rem;justify-content:center;">&#127760; Google</button>
                    <button type="button" class="btn btn-outline" style="flex:1;gap:0.5rem;justify-content:center;">f Facebook</button>
                </div>
                <p class="auth-switch">Nu ai cont? <a href="register.php">Creeaza unul aici</a></p>
            </div>
        </div>
    </main>

<?php include 'includes/footer.php'; ?>
