<?php
/**
 * Footer comun — include pe fiecare pagină
 *
 * Variabile opționale (setate înainte de include):
 *   $minimalFooter – true  → doar footer-bottom (login/register)
 *   $extraScripts  – array cu scripturi suplimentare (ex. tours-data.js)
 *   $basePath      – prefix pentru linkuri când pagina este într-un subfolder
 */
if (!isset($minimalFooter)) $minimalFooter = false;
if (!isset($extraScripts))  $extraScripts  = [];
if (!isset($extraModuleScripts)) $extraModuleScripts = [];
if (!isset($basePath)) $basePath = '';
?>

    <!-- Footer -->
    <footer>
<?php if (!$minimalFooter): ?>
        <div class="footer-top">
            <div class="footer-brand">
                <a href="<?php echo htmlspecialchars($basePath); ?>index.php" class="footer-logo">
                    <span class="logo-icon">◈</span> MoodTrip
                </a>
                <p data-i18n="footer.description">Agenție de turism premium. Creăm amintiri de neuitat pentru toată viața.</p>
            </div>
            <div class="footer-links-group">
                <h4 data-i18n="footer.destinations">Destinații</h4>
                <ul>
                    <li><a href="<?php echo htmlspecialchars($basePath); ?>tours.php" data-i18n="footer.destination.europe">Europa</a></li>
                    <li><a href="<?php echo htmlspecialchars($basePath); ?>tours.php" data-i18n="footer.destination.asia">Asia</a></li>
                    <li><a href="<?php echo htmlspecialchars($basePath); ?>tours.php" data-i18n="footer.destination.america">America</a></li>
                    <li><a href="<?php echo htmlspecialchars($basePath); ?>tours.php" data-i18n="footer.destination.africa">Africa</a></li>
                </ul>
            </div>
            <div class="footer-links-group">
                <h4 data-i18n="footer.company">Companie</h4>
                <ul>
                    <li><a href="<?php echo htmlspecialchars($basePath); ?>about.php" data-i18n="footer.company.about">Despre noi</a></li>
                    <li><a href="<?php echo htmlspecialchars($basePath); ?>contact.php" data-i18n="footer.company.contact">Contact</a></li>
                    <li><a href="<?php echo htmlspecialchars($basePath); ?>tours.php" data-i18n="footer.company.tours">Excursii</a></li>
                </ul>
            </div>
            <div class="footer-links-group">
                <h4 data-i18n="footer.account">Cont</h4>
                <ul>
<?php if (function_exists('isLoggedIn') && isLoggedIn()): ?>
                    <li><a href="<?php echo htmlspecialchars($basePath); ?>profile.php">Profil</a></li>
<?php if (function_exists('isAdmin') && isAdmin()): ?>
                    <li><a href="<?php echo htmlspecialchars($basePath); ?>admin/dashboard.php">Admin</a></li>
<?php endif; ?>
                    <li><a href="<?php echo htmlspecialchars($basePath); ?>logout.php">Logout</a></li>
<?php else: ?>
                    <li><a href="<?php echo htmlspecialchars($basePath); ?>login.php" data-i18n="footer.account.login">Login</a></li>
                    <li><a href="<?php echo htmlspecialchars($basePath); ?>register.php" data-i18n="footer.account.register">Înregistrare</a></li>
<?php endif; ?>
                </ul>
            </div>
        </div>
<?php endif; ?>
        <div class="footer-bottom">
            <p>&copy; <?php echo date('Y'); ?> MoodTrip. <span data-i18n="footer.rights">Toate drepturile rezervate.</span></p>
            <div class="footer-social">
                <a href="#" aria-label="Instagram">IG</a>
                <a href="#" aria-label="Facebook">FB</a>
                <a href="#" aria-label="Twitter">TW</a>
            </div>
        </div>
    </footer>

<?php foreach ($extraScripts as $script): ?>
    <script src="<?php echo htmlspecialchars($script); ?>"></script>
<?php endforeach; ?>
    <script src="https://cdn.jsdelivr.net/npm/flatpickr"></script>
    <script src="https://cdn.jsdelivr.net/npm/flatpickr/dist/l10n/ro.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/flatpickr/dist/l10n/ru.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/motion@12.37.0/dist/motion.js"></script>
    <script src="<?php echo htmlspecialchars($basePath); ?>js/script.js"></script>
<?php foreach ($extraModuleScripts as $script): ?>
    <script type="module" src="<?php echo htmlspecialchars($script); ?>"></script>
<?php endforeach; ?>
</body>
</html>
