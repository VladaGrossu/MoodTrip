<?php
/**
 * Header comun — include pe fiecare pagină
 *
 * Variabile așteptate (setate înainte de include):
 *   $pageTitle   – sufixul titlului (ex. 'Excursii')
 *   $currentPage – 'home'|'tours'|'tour-details'|'about'|'contact'|'login'|'register'
 *   $bodyClass   – clasă pe <body> (default: 'inner-page'; '' pt homepage)
 */
if (!isset($currentPage)) $currentPage = '';
if (!isset($bodyClass))   $bodyClass   = '';
if (!isset($pageTitle))   $pageTitle   = '';
?>
<!DOCTYPE html>
<html lang="ro">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>MoodTrip<?php echo $pageTitle ? ' &mdash; ' . htmlspecialchars($pageTitle) : ' — Discover Your Next Adventure'; ?></title>
    <link rel="stylesheet" href="css/style.css">
</head>
<body<?php echo $bodyClass ? ' class="' . htmlspecialchars($bodyClass) . '"' : ''; ?>>
    <!-- Custom Cursor -->
    <div id="cursor-dot"></div>
    <div id="cursor-ring"></div>

<?php if ($currentPage === 'home'): ?>
    <!-- Page Loader -->
    <div id="page-loader">
        <div class="loader-brand">
            <span><span style="color:var(--coral)">◈</span> MoodTrip</span>
            <div class="loader-dot-row">
                <div class="loader-dot"></div>
                <div class="loader-dot"></div>
                <div class="loader-dot"></div>
            </div>
        </div>
    </div>
<?php endif; ?>

    <!-- Navbar -->
    <nav id="navbar">
        <div class="logo">
            <a href="index.php">
                <span class="logo-icon">◈</span>
                MoodTrip
            </a>
        </div>
        <input type="checkbox" id="menu-toggle" class="menu-toggle-input">
        <label for="menu-toggle" class="hamburger" aria-label="Meniu">
            <span></span><span></span><span></span>
        </label>
        <ul class="nav-links">
            <li><a href="index.php"<?php echo $currentPage === 'home' ? ' class="active"' : ''; ?>>Acasă</a></li>
            <li><a href="tours.php"<?php echo ($currentPage === 'tours' || $currentPage === 'tour-details') ? ' class="active"' : ''; ?>>Excursii</a></li>
            <li><a href="about.php"<?php echo $currentPage === 'about' ? ' class="active"' : ''; ?>>Despre noi</a></li>
            <li><a href="contact.php"<?php echo $currentPage === 'contact' ? ' class="active"' : ''; ?>>Contact</a></li>
            <li><a href="login.php" class="nav-login<?php echo $currentPage === 'login' ? ' active' : ''; ?>">Login</a></li>
            <li><a href="register.php" class="btn btn-nav<?php echo $currentPage === 'register' ? ' active' : ''; ?>">Înregistrare</a></li>
        </ul>
    </nav>
