<?php
/**
 * Footer comun — include pe fiecare pagină
 *
 * Variabile opționale (setate înainte de include):
 *   $minimalFooter – true  → doar footer-bottom (login/register)
 *   $extraScripts  – array cu scripturi suplimentare (ex. tours-data.js)
 */
if (!isset($minimalFooter)) $minimalFooter = false;
if (!isset($extraScripts))  $extraScripts  = [];
?>

    <!-- Footer -->
    <footer>
<?php if (!$minimalFooter): ?>
        <div class="footer-top">
            <div class="footer-brand">
                <a href="index.php" class="footer-logo">
                    <span class="logo-icon">◈</span> MoodTrip
                </a>
                <p>Agenție de turism premium. Creăm amintiri de neuitat pentru toată viața.</p>
            </div>
            <div class="footer-links-group">
                <h4>Destinații</h4>
                <ul>
                    <li><a href="tours.php">Europa</a></li>
                    <li><a href="tours.php">Asia</a></li>
                    <li><a href="tours.php">America</a></li>
                    <li><a href="tours.php">Africa</a></li>
                </ul>
            </div>
            <div class="footer-links-group">
                <h4>Companie</h4>
                <ul>
                    <li><a href="about.php">Despre noi</a></li>
                    <li><a href="contact.php">Contact</a></li>
                    <li><a href="tours.php">Excursii</a></li>
                </ul>
            </div>
            <div class="footer-links-group">
                <h4>Cont</h4>
                <ul>
                    <li><a href="login.php">Login</a></li>
                    <li><a href="register.php">Înregistrare</a></li>
                </ul>
            </div>
        </div>
<?php endif; ?>
        <div class="footer-bottom">
            <p>&copy; <?php echo date('Y'); ?> MoodTrip. Toate drepturile rezervate.</p>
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
    <script src="https://cdn.jsdelivr.net/npm/motion@12.37.0/dist/motion.js"></script>
    <script src="js/script.js"></script>
</body>
</html>
