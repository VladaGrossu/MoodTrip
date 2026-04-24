<?php
require_once __DIR__ . '/includes/db.php';
require_once __DIR__ . '/includes/auth.php';

if (isLoggedIn()) {
    header('Location: index.php');
    exit;
}

$pageTitle     = 'Login';
$currentPage   = 'login';
$minimalFooter = true;

$errors = [];
$email = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $email = trim($_POST['email'] ?? '');
    $password = $_POST['password'] ?? '';

    if ($email === '') {
        $errors[] = 'Introdu adresa de email.';
    } elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $errors[] = 'Email invalid.';
    }

    if ($password === '') {
        $errors[] = 'Introdu parola.';
    }

    if (!$errors) {
        $stmt = $pdo->prepare('SELECT id, name, email, password, role FROM users WHERE email = :email LIMIT 1');
        $stmt->execute(['email' => $email]);
        $user = $stmt->fetch();

        if (!$user || !password_verify($password, $user['password'])) {
            $errors[] = 'Email sau parola incorecta.';
        } else {
            session_regenerate_id(true);
            $_SESSION['user'] = [
                'id' => (int) $user['id'],
                'name' => $user['name'],
                'email' => $user['email'],
                'role' => $user['role'],
            ];

            header('Location: index.php');
            exit;
        }
    }
}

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
                <p data-i18n="login.overlayText">Autentifica-te si porneste aventura ta perfecta.</p>
            </div>
        </div>
        <div class="auth-side">
            <div class="auth-form">
                <h1 data-i18n="login.title">Bun venit!</h1>
                <p data-i18n="login.text">Intra in contul tau pentru a rezerva excursii.</p>
<?php if ($errors): ?>
                <div class="form-alert form-alert-error">
                    <?php foreach ($errors as $error): ?>
                        <p><?php echo htmlspecialchars($error); ?></p>
                    <?php endforeach; ?>
                </div>
<?php endif; ?>
                <form id="login-form" action="login.php" method="POST" data-server-auth novalidate>
                    <div class="form-group">
                        <label for="email">Email</label>
                        <input type="email" id="email" name="email" placeholder="ion@email.com" value="<?php echo htmlspecialchars($email); ?>" required autocomplete="email">
                    </div>
                    <div class="form-group">
                        <label for="password" data-i18n="login.password">Parola</label>
                        <input type="password" id="password" name="password" placeholder="Parola ta" required autocomplete="current-password">
                        <button type="button" class="password-toggle" aria-label="Arata parola" data-target="password">&#128065;</button>
                    </div>
                    <p style="text-align:right;margin:-0.5rem 0 1rem;font-size:0.85rem;"><a href="#" data-i18n="login.forgot" style="color:var(--coral);">Ai uitat parola?</a></p>
                    <button type="submit" class="btn btn-primary" data-i18n="login.submit">Intra in cont &#8594;</button>
                </form>
                <div class="divider-text" data-i18n="login.divider">sau continua cu</div>
                <div style="display:flex;gap:0.8rem;">
                    <button type="button" class="btn btn-outline" style="flex:1;gap:0.5rem;justify-content:center;">&#127760; Google</button>
                    <button type="button" class="btn btn-outline" style="flex:1;gap:0.5rem;justify-content:center;">f Facebook</button>
                </div>
                <p class="auth-switch" data-i18n="login.switch" data-i18n-html="true">Nu ai cont? <a href="register.php">Creeaza unul aici</a></p>
            </div>
        </div>
    </main>

<?php include 'includes/footer.php'; ?>
