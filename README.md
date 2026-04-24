# MoodTrip — Site Turistic

Proiect site de turism realizat pas cu pas.

## Tehnologii folosite
- HTML5
- CSS3 (responsive design)
- JavaScript (vanilla)
- Motion.dev (animații)

## Pagini
- **Homepage** — hero section, excursii populare, features, testimoniale, newsletter
- **Excursii** — lista excursiilor cu search, filtrare pe categorii, sortare
- **Detalii excursie** — galerie foto, itinerar, recenzii, formular rezervare
- **Despre noi** — echipa, statistici
- **Contact** — formular de contact
- **Login / Register** — formulare cu validare

## Pas 3 — JavaScript

Ce s-a adăugat:
- Hamburger menu pe mobil
- Validare formulare (login, register, contact) — câmpuri goale, email valid, potrivire parole
- Search + filtare + sortare pe pagina de excursii
- Page loader animat
- Custom cursor (desktop)
- Wishlist cu localStorage
- Toast notifications
- Back to top button
- Counter animation pe statistici
- Lightbox pentru galeria foto
- Animații scroll cu Motion.dev (hero parallax, fade-in secțiuni, stagger carduri)
- Excursiile sunt citite din tabela MySQL `tours`

## Pas 4 — PHP: conversie + header/footer comun (branch curent)

Ce s-a adăugat:
- Toate fișierele `.html` redenumite în `.php`
- `includes/header.php` — head + navbar comun pentru toate paginile
- `includes/footer.php` — footer + scripts comun pentru toate paginile
- Fiecare pagină folosește `<?php include 'includes/header.php'; ?>` și `<?php include 'includes/footer.php'; ?>`
- Proiectul rulează acum pe XAMPP (localhost)
