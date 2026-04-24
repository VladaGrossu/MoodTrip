<?php
/**
 * Header comun — include pe fiecare pagină
 *
 * Variabile așteptate (setate înainte de include):
 *   $pageTitle   – sufixul titlului (ex. 'Excursii')
 *   $currentPage – 'home'|'tours'|'tour-details'|'about'|'contact'|'login'|'register'|'profile'|'admin'
 *   $bodyClass   – clasă pe <body> (default: 'inner-page'; '' pt homepage)
 *   $basePath    – prefix pentru linkuri când pagina este într-un subfolder (ex. '../')
 */
require_once __DIR__ . '/auth.php';

if (!isset($currentPage)) $currentPage = '';
if (!isset($bodyClass))   $bodyClass   = '';
if (!isset($pageTitle))   $pageTitle   = '';
if (!isset($basePath))    $basePath    = '';

$loggedUser = currentUser();
?>
<!DOCTYPE html>
<html lang="ro">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>MoodTrip<?php echo $pageTitle ? ' &mdash; ' . htmlspecialchars($pageTitle) : ' — Discover Your Next Adventure'; ?></title>
    <link rel="preconnect" href="https://images.unsplash.com">
    <link rel="preconnect" href="https://cdn.jsdelivr.net">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/flatpickr/dist/flatpickr.min.css">
    <link rel="stylesheet" href="<?php echo htmlspecialchars($basePath); ?>css/style.css">
</head>
<body<?php echo $bodyClass ? ' class="' . htmlspecialchars($bodyClass) . '"' : ''; ?><?php echo $currentPage ? ' data-page="' . htmlspecialchars($currentPage) . '"' : ''; ?>>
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
            <a href="<?php echo htmlspecialchars($basePath); ?>index.php">
                <span class="logo-icon">◈</span>
                MoodTrip
            </a>
        </div>
        <div class="nav-controls" aria-label="Site preferences">
            <div class="nav-preference">
                <span class="nav-preference-label" data-i18n="control.language">Limbă</span>
                <select id="language-switcher" class="nav-select" aria-label="Limbă" data-i18n-aria-label="control.language">
                    <option value="ro" data-i18n="language.ro">Română</option>
                    <option value="ru" data-i18n="language.ru">Русский</option>
                    <option value="en" data-i18n="language.en">English</option>
                </select>
            </div>
            <div class="nav-preference">
                <span class="nav-preference-label" data-i18n="control.currency">Valută</span>
                <select id="currency-switcher" class="nav-select" aria-label="Valută" data-i18n-aria-label="control.currency">
                    <option value="mdl" data-i18n="currency.mdl">MDL</option>
                    <option value="ron" data-i18n="currency.ron">RON</option>
                    <option value="eur" data-i18n="currency.eur">EUR</option>
                </select>
            </div>
        </div>
        <input type="checkbox" id="menu-toggle" class="menu-toggle-input">
        <label for="menu-toggle" class="hamburger" aria-label="Meniu" data-i18n-aria-label="nav.menu">
            <span></span><span></span><span></span>
        </label>
        <ul class="nav-links">
            <li><a href="<?php echo htmlspecialchars($basePath); ?>index.php" data-i18n="nav.home"<?php echo $currentPage === 'home' ? ' class="active"' : ''; ?>>Acasă</a></li>
            <li><a href="<?php echo htmlspecialchars($basePath); ?>tours.php" data-i18n="nav.tours"<?php echo ($currentPage === 'tours' || $currentPage === 'tour-details') ? ' class="active"' : ''; ?>>Excursii</a></li>
            <li><a href="<?php echo htmlspecialchars($basePath); ?>about.php" data-i18n="nav.about"<?php echo $currentPage === 'about' ? ' class="active"' : ''; ?>>Despre noi</a></li>
            <li><a href="<?php echo htmlspecialchars($basePath); ?>contact.php" data-i18n="nav.contact"<?php echo $currentPage === 'contact' ? ' class="active"' : ''; ?>>Contact</a></li>
<?php if ($loggedUser): ?>
<?php if (isAdmin()): ?>
            <li><a href="<?php echo htmlspecialchars($basePath); ?>admin/dashboard.php" class="nav-user<?php echo $currentPage === 'admin' ? ' active' : ''; ?>">Admin</a></li>
<?php endif; ?>
            <li><a href="<?php echo htmlspecialchars($basePath); ?>profile.php" class="nav-user<?php echo $currentPage === 'profile' ? ' active' : ''; ?>">Salut, <?php echo htmlspecialchars($loggedUser['name']); ?></a></li>
            <li><a href="<?php echo htmlspecialchars($basePath); ?>logout.php" class="btn btn-nav">Logout</a></li>
<?php else: ?>
            <li><a href="<?php echo htmlspecialchars($basePath); ?>login.php" data-i18n="nav.login" class="nav-login<?php echo $currentPage === 'login' ? ' active' : ''; ?>">Login</a></li>
            <li><a href="<?php echo htmlspecialchars($basePath); ?>register.php" data-i18n="nav.register" class="btn btn-nav<?php echo $currentPage === 'register' ? ' active' : ''; ?>">Înregistrare</a></li>
<?php endif; ?>
        </ul>
    </nav>
