/* =============================================
   MoodTrip — script.js
   Interactivitate completă
   ============================================= */

const MoodTripPreferences = (() => {
    const STORAGE_KEYS = {
        language: 'moodtrip_language',
        currency: 'moodtrip_currency'
    };

    const DEFAULT_STATE = {
        language: 'ro',
        currency: 'eur'
    };

    const LOCALES = {
        ro: 'ro-RO',
        ru: 'ru-RU',
        en: 'en-US'
    };

    const CURRENCIES = {
        eur: { rate: 1, prefix: '€ ', suffix: '', fractionDigits: 0 },
        ron: { rate: 4.97, prefix: '', suffix: ' RON', fractionDigits: 2 },
        mdl: { rate: 19.35, prefix: '', suffix: ' MDL', fractionDigits: 2 }
    };

    const TRANSLATIONS = {
        ro: {
            'control.language': 'Limbă',
            'control.currency': 'Valută',
            'language.ro': 'Română',
            'language.ru': 'Русский',
            'language.en': 'English',
            'currency.mdl': 'MDL',
            'currency.ron': 'RON',
            'currency.eur': 'EUR',
            'nav.menu': 'Meniu',
            'nav.home': 'Acasă',
            'nav.tours': 'Excursii',
            'nav.about': 'Despre noi',
            'nav.contact': 'Contact',
            'nav.login': 'Login',
            'nav.register': 'Înregistrare',
            'common.details': 'Detalii',
            'common.search': 'Caută',
            'common.exploreTours': 'Explorează Excursii',
            'common.learnMore': 'Află mai mult',
            'common.seeAllTours': 'Vezi toate excursiile →',
            'common.bookNow': 'Rezervă acum',
            'common.subscribe': 'Abonare',
            'common.backToTop': 'Înapoi sus',
            'price.from': 'de la',
            'price.perShort': '/ pers.',
            'price.perPerson': '/ persoană',
            'tour.descriptionTitle': 'Descriere',
            'tour.galleryTitle': 'Galerie Foto',
            'tour.includesTitle': 'Ce include',
            'tour.itineraryTitle': 'Itinerar',
            'tour.reviewsTitle': 'Recenzii',
            'tour.firstReview': 'Fii primul care lasă o recenzie!',
            'tour.photoAlt': 'Foto',
            'tour.lightboxClose': 'Închide',
            'tour.lightboxPrev': 'Anterior',
            'tour.lightboxNext': 'Următor',
            'booking.bookTrip': 'Rezervă excursia',
            'booking.duration': 'Durată',
            'booking.group': 'Grup',
            'booking.location': 'Locație',
            'booking.rating': 'Rating',
            'booking.departureDate': 'Data plecării',
            'booking.chooseDate': 'Alege data plecării',
            'booking.people': 'Nr. persoane',
            'booking.total': 'Total estimat',
            'booking.loginRequired': 'Trebuie să fii autentificat pentru a rezerva.',
            'booking.created': 'Rezervarea a fost salvata.',
            'wishlist.saved': 'Adăugat la favorite!',
            'wishlist.removed': 'Eliminat din favorite.',
            'wishlist.save': 'Salvează în favorite',
            'wishlist.remove': 'Elimină din favorite',
            'newsletter.invalidEmail': 'Email invalid. Verifică adresa.',
            'newsletter.success': 'Abonat cu succes! Bun venit în familia MoodTrip.',
            'form.emailRequired': 'Introdu adresa de email.',
            'form.emailInvalid': 'Email invalid.',
            'form.emailExample': 'Email invalid. Ex: ion@email.com',
            'form.passwordRequired': 'Introdu parola.',
            'form.passwordMinLogin': 'Parola trebuie să aibă minim 6 caractere.',
            'form.passwordMinRegister': 'Parola trebuie să aibă minim 8 caractere.',
            'form.loginSuccess': 'Autentificare reușită! Redirecționăm...',
            'form.nameMin': 'Numele trebuie să aibă minim 3 caractere.',
            'form.passwordMismatch': 'Parolele nu se potrivesc.',
            'form.termsRequired': 'Trebuie să accepți termenii și politica de confidențialitate.',
            'form.registerSuccess': 'Cont creat cu succes! Redirecționăm...',
            'form.contactName': 'Introdu numele tău.',
            'form.contactSubject': 'Introdu subiectul mesajului.',
            'form.contactMessage': 'Mesajul trebuie să aibă minim 10 caractere.',
            'form.contactSuccess': '✓ Mesajul a fost trimis! Te vom contacta în curând.',
            'form.contactToast': 'Mesaj trimis cu succes!',
            'auth.showPassword': 'Arată parola',
            'auth.hidePassword': 'Ascunde parola',
            'footer.description': 'Agenție de turism premium. Creăm amintiri de neuitat pentru toată viața.',
            'footer.destinations': 'Destinații',
            'footer.destination.europe': 'Europa',
            'footer.destination.asia': 'Asia',
            'footer.destination.america': 'America',
            'footer.destination.africa': 'Africa',
            'footer.company': 'Companie',
            'footer.company.about': 'Despre noi',
            'footer.company.contact': 'Contact',
            'footer.company.tours': 'Excursii',
            'footer.account': 'Cont',
            'footer.account.login': 'Login',
            'footer.account.register': 'Înregistrare',
            'footer.rights': 'Toate drepturile rezervate.'
        },
        ru: {
            'control.language': 'Язык',
            'control.currency': 'Валюта',
            'language.ro': 'Румынский',
            'language.ru': 'Русский',
            'language.en': 'English',
            'currency.mdl': 'MDL',
            'currency.ron': 'RON',
            'currency.eur': 'EUR',
            'nav.menu': 'Меню',
            'nav.home': 'Главная',
            'nav.tours': 'Туры',
            'nav.about': 'О нас',
            'nav.contact': 'Контакты',
            'nav.login': 'Вход',
            'nav.register': 'Регистрация',
            'common.details': 'Подробнее',
            'common.search': 'Поиск',
            'common.exploreTours': 'Смотреть туры',
            'common.learnMore': 'Узнать больше',
            'common.seeAllTours': 'Смотреть все туры →',
            'common.bookNow': 'Забронировать',
            'common.subscribe': 'Подписаться',
            'common.backToTop': 'Наверх',
            'price.from': 'от',
            'price.perShort': '/ чел.',
            'price.perPerson': '/ человек',
            'tour.descriptionTitle': 'Описание',
            'tour.galleryTitle': 'Фотогалерея',
            'tour.includesTitle': 'Что включено',
            'tour.itineraryTitle': 'Маршрут',
            'tour.reviewsTitle': 'Отзывы',
            'tour.firstReview': 'Оставьте первый отзыв!',
            'tour.photoAlt': 'Фото',
            'tour.lightboxClose': 'Закрыть',
            'tour.lightboxPrev': 'Назад',
            'tour.lightboxNext': 'Вперед',
            'booking.bookTrip': 'Забронировать тур',
            'booking.duration': 'Длительность',
            'booking.group': 'Группа',
            'booking.location': 'Локация',
            'booking.rating': 'Рейтинг',
            'booking.departureDate': 'Дата выезда',
            'booking.chooseDate': 'Выберите дату выезда',
            'booking.people': 'Кол-во человек',
            'booking.total': 'Итого',
            'booking.loginRequired': 'Для бронирования нужно войти в аккаунт.',
            'booking.created': 'Бронирование сохранено.',
            'wishlist.saved': 'Добавлено в избранное!',
            'wishlist.removed': 'Удалено из избранного.',
            'wishlist.save': 'Сохранить в избранное',
            'wishlist.remove': 'Убрать из избранного',
            'newsletter.invalidEmail': 'Некорректный email. Проверьте адрес.',
            'newsletter.success': 'Подписка оформлена. Добро пожаловать в MoodTrip.',
            'form.emailRequired': 'Введите email.',
            'form.emailInvalid': 'Некорректный email.',
            'form.emailExample': 'Некорректный email. Пример: ion@email.com',
            'form.passwordRequired': 'Введите пароль.',
            'form.passwordMinLogin': 'Пароль должен быть не короче 6 символов.',
            'form.passwordMinRegister': 'Пароль должен быть не короче 8 символов.',
            'form.loginSuccess': 'Вход выполнен. Перенаправляем...',
            'form.nameMin': 'Имя должно содержать минимум 3 символа.',
            'form.passwordMismatch': 'Пароли не совпадают.',
            'form.termsRequired': 'Нужно принять условия и политику конфиденциальности.',
            'form.registerSuccess': 'Аккаунт создан. Перенаправляем...',
            'form.contactName': 'Введите ваше имя.',
            'form.contactSubject': 'Введите тему сообщения.',
            'form.contactMessage': 'Сообщение должно содержать минимум 10 символов.',
            'form.contactSuccess': '✓ Сообщение отправлено! Мы скоро свяжемся с вами.',
            'form.contactToast': 'Сообщение успешно отправлено!',
            'auth.showPassword': 'Показать пароль',
            'auth.hidePassword': 'Скрыть пароль',
            'footer.description': 'Премиальное туристическое агентство. Создаем воспоминания на всю жизнь.',
            'footer.destinations': 'Направления',
            'footer.destination.europe': 'Европа',
            'footer.destination.asia': 'Азия',
            'footer.destination.america': 'Америка',
            'footer.destination.africa': 'Африка',
            'footer.company': 'Компания',
            'footer.company.about': 'О нас',
            'footer.company.contact': 'Контакты',
            'footer.company.tours': 'Туры',
            'footer.account': 'Аккаунт',
            'footer.account.login': 'Вход',
            'footer.account.register': 'Регистрация',
            'footer.rights': 'Все права защищены.'
        },
        en: {
            'control.language': 'Language',
            'control.currency': 'Currency',
            'language.ro': 'Romanian',
            'language.ru': 'Russian',
            'language.en': 'English',
            'currency.mdl': 'MDL',
            'currency.ron': 'RON',
            'currency.eur': 'EUR',
            'nav.menu': 'Menu',
            'nav.home': 'Home',
            'nav.tours': 'Tours',
            'nav.about': 'About Us',
            'nav.contact': 'Contact',
            'nav.login': 'Login',
            'nav.register': 'Register',
            'common.details': 'Details',
            'common.search': 'Search',
            'common.exploreTours': 'Explore Tours',
            'common.learnMore': 'Learn More',
            'common.seeAllTours': 'View All Tours →',
            'common.bookNow': 'Book Now',
            'common.subscribe': 'Subscribe',
            'common.backToTop': 'Back to top',
            'price.from': 'from',
            'price.perShort': '/ person',
            'price.perPerson': '/ person',
            'tour.descriptionTitle': 'Description',
            'tour.galleryTitle': 'Photo Gallery',
            'tour.includesTitle': 'What is Included',
            'tour.itineraryTitle': 'Itinerary',
            'tour.reviewsTitle': 'Reviews',
            'tour.firstReview': 'Be the first to leave a review!',
            'tour.photoAlt': 'Photo',
            'tour.lightboxClose': 'Close',
            'tour.lightboxPrev': 'Previous',
            'tour.lightboxNext': 'Next',
            'booking.bookTrip': 'Book this tour',
            'booking.duration': 'Duration',
            'booking.group': 'Group',
            'booking.location': 'Location',
            'booking.rating': 'Rating',
            'booking.departureDate': 'Departure date',
            'booking.chooseDate': 'Choose a departure date',
            'booking.people': 'Travelers',
            'booking.total': 'Estimated total',
            'booking.loginRequired': 'You need to be logged in to book.',
            'booking.created': 'Booking saved.',
            'wishlist.saved': 'Added to wishlist!',
            'wishlist.removed': 'Removed from wishlist.',
            'wishlist.save': 'Save to wishlist',
            'wishlist.remove': 'Remove from wishlist',
            'newsletter.invalidEmail': 'Invalid email. Please check the address.',
            'newsletter.success': 'Subscribed successfully. Welcome to MoodTrip.',
            'form.emailRequired': 'Enter your email address.',
            'form.emailInvalid': 'Invalid email.',
            'form.emailExample': 'Invalid email. Example: ion@email.com',
            'form.passwordRequired': 'Enter your password.',
            'form.passwordMinLogin': 'Password must be at least 6 characters long.',
            'form.passwordMinRegister': 'Password must be at least 8 characters long.',
            'form.loginSuccess': 'Login successful. Redirecting...',
            'form.nameMin': 'Name must be at least 3 characters long.',
            'form.passwordMismatch': 'Passwords do not match.',
            'form.termsRequired': 'You need to accept the terms and privacy policy.',
            'form.registerSuccess': 'Account created successfully. Redirecting...',
            'form.contactName': 'Enter your name.',
            'form.contactSubject': 'Enter the message subject.',
            'form.contactMessage': 'Message must be at least 10 characters long.',
            'form.contactSuccess': '✓ Message sent! We will contact you soon.',
            'form.contactToast': 'Message sent successfully!',
            'auth.showPassword': 'Show password',
            'auth.hidePassword': 'Hide password',
            'footer.description': 'Premium travel agency. We create unforgettable memories for life.',
            'footer.destinations': 'Destinations',
            'footer.destination.europe': 'Europe',
            'footer.destination.asia': 'Asia',
            'footer.destination.america': 'America',
            'footer.destination.africa': 'Africa',
            'footer.company': 'Company',
            'footer.company.about': 'About Us',
            'footer.company.contact': 'Contact',
            'footer.company.tours': 'Tours',
            'footer.account': 'Account',
            'footer.account.login': 'Login',
            'footer.account.register': 'Register',
            'footer.rights': 'All rights reserved.'
        }
    };

    const PAGE_TRANSLATIONS = {
        ro: {
            'home.heroBadge': '✦ Experiențe de Neuitat',
            'home.heroTitle': 'Descoperă <em>frumusețea</em><br>lumii cu MoodTrip',
            'home.heroText': 'Excursii premium pe toate continentele. Plaje tropicale, orașe istorice, aventuri și cultură pură.',
            'home.destinationLabel': 'Destinație',
            'home.destinationPlaceholder': 'Paris, Bali, Tokyo...',
            'home.departureLabel': 'Data plecării',
            'home.travelersLabel': 'Călători',
            'home.travelers.one': '1 persoană',
            'home.travelers.two': '2 persoane',
            'home.travelers.group': '3+ persoane',
            'home.scroll': 'Scroll',
            'home.popularBadge': 'Alegerile noastre',
            'home.popularTitle': 'Excursii',
            'home.popularText': 'Cele mai apreciate destinații de clienții noștri',
            'home.globeRecommended': 'Recomandate',
            'home.globeSelected': 'Excursie selectată',
            'home.globeTitle': 'Alege un loc pe planetă',
            'home.globeText': 'Rotește planeta pentru inspirație sau apasă pe un punct ca să vezi excursia potrivită.',
            'home.featuresBadge': 'De ce MoodTrip?',
            'home.featuresTitle': 'Călătorii cu suflet',
            'home.featuresText': 'Oferim mai mult decât o simplă excursie — o experiență completă',
            'home.highlightBadge': 'Destinația lunii',
            'home.highlightTitle': 'Alpii Elvețieni',
            'home.highlightText': 'Peisaje de vis, aer pur de munte și sate fermecătoare. Descoperiți Elveția acum cu un pachet exclusiv MoodTrip.',
            'home.highlightItem1': '✓ Cazare de lux 5 stele',
            'home.highlightItem2': '✓ Transfer privat inclus',
            'home.highlightItem3': '✓ Ghid personal dedicat',
            'home.highlightItem4': '✓ Asigurare de călătorie',
            'home.testimonialsBadge': 'Ce spun clienții',
            'home.testimonialsTitle': 'Povești reale de călătorie',
            'home.testimonialsText': 'Mii de oameni au ales MoodTrip. Iată ce spun ei.',
            'home.newsletterTitle': 'Inspirație în inbox-ul tău',
            'home.newsletterText': 'Abonează-te și primești oferte exclusive, ghiduri de călătorie și inspirație săptămânală.',
            'home.newsletterPlaceholder': 'adresa@email.com',
            'tours.heroBadge': 'Descoperă lumea',
            'tours.heroTitle': 'Toate Excursiile',
            'tours.heroText': 'Colecția noastră de destinații premium',
            'tours.searchPlaceholder': '🔍  Caută o destinație...',
            'tours.filter.all': 'Toate',
            'tours.filter.moldova': 'Moldova',
            'tours.filter.europe': 'Europa',
            'tours.filter.asia': 'Asia',
            'tours.filter.adventure': 'Aventură',
            'tours.sort.default': 'Sortare: Recomandate',
            'tours.sort.priceAsc': 'Preț: Crescător',
            'tours.sort.priceDesc': 'Preț: Descrescător',
            'tours.sort.rating': 'Rating',
            'tours.noResults': 'Nicio excursie găsită pentru căutarea ta. Încearcă alți termeni.',
            'about.heroBadge': 'Cine suntem',
            'about.heroTitle': 'Despre MoodTrip',
            'about.heroText': 'Pasionați de călătorii, dedicați experiențelor autentice',
            'about.storyTitle': 'Povestea noastră',
            'about.storyCta': 'Descoperă excursiile noastre',
            'about.teamBadge': 'Oamenii noștri',
            'about.teamTitle': 'Echipa noastră',
            'contact.heroBadge': 'Suntem aproape',
            'contact.heroTitle': 'Contactează-ne',
            'contact.heroText': 'Echipa noastră îți răspunde în maxim 24 de ore',
            'contact.infoBadge': 'Hai să vorbim',
            'contact.infoTitle': 'Informații de contact',
            'contact.infoText': 'Echipa MoodTrip îți răspunde în maxim 24 de ore. Scrie-ne sau sună-ne direct!',
            'contact.address': 'Adresa',
            'contact.phone': 'Telefon',
            'contact.email': 'Email',
            'contact.hours': 'Program',
            'contact.hoursValue': 'Luni – Vineri, 09:00 – 18:00',
            'contact.formBadge': 'Mesaj direct',
            'contact.formTitle': 'Trimite un mesaj',
            'contact.form.name': 'Nume complet',
            'contact.form.email': 'Email',
            'contact.form.subject': 'Subiect',
            'contact.form.message': 'Mesaj',
            'contact.form.submit': 'Trimite mesajul →',
            'contact.form.namePlaceholder': 'Ion Popescu',
            'contact.form.emailPlaceholder': 'ion@email.com',
            'contact.form.subjectPlaceholder': 'Ex: Intrebare despre Bali',
            'contact.form.messagePlaceholder': 'Scrie mesajul tău aici...',
            'login.overlayText': 'Autentifică-te și pornește aventura ta perfectă.',
            'login.title': 'Bun venit!',
            'login.text': 'Intră în contul tău pentru a rezerva excursii.',
            'login.password': 'Parola',
            'login.forgot': 'Ai uitat parola?',
            'login.submit': 'Intră în cont →',
            'login.divider': 'sau continuă cu',
            'login.switch': 'Nu ai cont? <a href="register.php">Creează unul aici</a>',
            'register.overlayText': 'Creează-ți contul și descoperă lumea împreună cu noi.',
            'register.title': 'Creează cont',
            'register.text': 'Înregistrează-te pentru a putea rezerva excursii.',
            'register.name': 'Nume complet',
            'register.password': 'Parola',
            'register.confirm': 'Confirmă parola',
            'register.terms': 'Accept <a href="#" style="color:var(--coral);">Termenii si conditiile</a> si <a href="#" style="color:var(--coral);">Politica de confidentialitate</a>',
            'register.submit': 'Creează cont →',
            'register.switch': 'Ai deja cont? <a href="login.php">Autentifică-te</a>'
        },
        ru: {
            'home.heroBadge': '✦ Незабываемые впечатления',
            'home.heroTitle': 'Откройте <em>красоту</em><br>мира вместе с MoodTrip',
            'home.heroText': 'Премиальные туры на всех континентах. Тропические пляжи, исторические города, приключения и чистая культура.',
            'home.destinationLabel': 'Направление',
            'home.destinationPlaceholder': 'Париж, Бали, Токио...',
            'home.departureLabel': 'Дата выезда',
            'home.travelersLabel': 'Путешественники',
            'home.travelers.one': '1 человек',
            'home.travelers.two': '2 человека',
            'home.travelers.group': '3+ человека',
            'home.scroll': 'Листать',
            'home.popularBadge': 'Наш выбор',
            'home.popularTitle': 'Туры',
            'home.popularText': 'Самые любимые направления наших клиентов',
            'home.globeRecommended': 'Рекомендуемые',
            'home.globeSelected': 'Выбранный тур',
            'home.globeTitle': 'Выберите место на планете',
            'home.globeText': 'Поверните планету для вдохновения или нажмите на точку, чтобы увидеть подходящий тур.',
            'home.featuresBadge': 'Почему MoodTrip?',
            'home.featuresTitle': 'Путешествия с душой',
            'home.featuresText': 'Мы предлагаем больше, чем просто поездку — полноценный опыт',
            'home.highlightBadge': 'Направление месяца',
            'home.highlightTitle': 'Швейцарские Альпы',
            'home.highlightText': 'Сказочные пейзажи, чистый горный воздух и уютные деревни. Откройте Швейцарию с эксклюзивным пакетом MoodTrip.',
            'home.highlightItem1': '✓ Роскошное проживание 5 звезд',
            'home.highlightItem2': '✓ Частный трансфер включен',
            'home.highlightItem3': '✓ Персональный гид',
            'home.highlightItem4': '✓ Туристическая страховка',
            'home.testimonialsBadge': 'Что говорят клиенты',
            'home.testimonialsTitle': 'Реальные истории путешествий',
            'home.testimonialsText': 'Тысячи людей выбрали MoodTrip. Вот что они говорят.',
            'home.newsletterTitle': 'Вдохновение прямо в почту',
            'home.newsletterText': 'Подпишитесь и получайте эксклюзивные предложения, путеводители и еженедельное вдохновение.',
            'home.newsletterPlaceholder': 'email@address.com',
            'tours.heroBadge': 'Откройте мир',
            'tours.heroTitle': 'Все туры',
            'tours.heroText': 'Наша коллекция премиальных направлений',
            'tours.searchPlaceholder': '🔍  Найти направление...',
            'tours.filter.all': 'Все',
            'tours.filter.moldova': 'Молдова',
            'tours.filter.europe': 'Европа',
            'tours.filter.asia': 'Азия',
            'tours.filter.adventure': 'Приключения',
            'tours.sort.default': 'Сортировка: Рекомендуемые',
            'tours.sort.priceAsc': 'Цена: по возрастанию',
            'tours.sort.priceDesc': 'Цена: по убыванию',
            'tours.sort.rating': 'Рейтинг',
            'tours.noResults': 'По вашему запросу туры не найдены. Попробуйте другие слова.',
            'about.heroBadge': 'Кто мы',
            'about.heroTitle': 'О MoodTrip',
            'about.heroText': 'Мы любим путешествия и создаем подлинные впечатления',
            'about.storyTitle': 'Наша история',
            'about.storyCta': 'Открыть наши туры',
            'about.teamBadge': 'Наша команда',
            'about.teamTitle': 'Люди MoodTrip',
            'contact.heroBadge': 'Мы рядом',
            'contact.heroTitle': 'Свяжитесь с нами',
            'contact.heroText': 'Наша команда отвечает в течение 24 часов',
            'contact.infoBadge': 'Давайте поговорим',
            'contact.infoTitle': 'Контактная информация',
            'contact.infoText': 'Команда MoodTrip отвечает максимум за 24 часа. Напишите или позвоните нам напрямую.',
            'contact.address': 'Адрес',
            'contact.phone': 'Телефон',
            'contact.email': 'Email',
            'contact.hours': 'График',
            'contact.hoursValue': 'Понедельник – Пятница, 09:00 – 18:00',
            'contact.formBadge': 'Прямое сообщение',
            'contact.formTitle': 'Отправить сообщение',
            'contact.form.name': 'Полное имя',
            'contact.form.email': 'Email',
            'contact.form.subject': 'Тема',
            'contact.form.message': 'Сообщение',
            'contact.form.submit': 'Отправить сообщение →',
            'contact.form.namePlaceholder': 'Ион Попеску',
            'contact.form.emailPlaceholder': 'ion@email.com',
            'contact.form.subjectPlaceholder': 'Например: вопрос о Бали',
            'contact.form.messagePlaceholder': 'Напишите ваше сообщение здесь...',
            'login.overlayText': 'Войдите и начните свое идеальное путешествие.',
            'login.title': 'С возвращением!',
            'login.text': 'Войдите в аккаунт, чтобы бронировать туры.',
            'login.password': 'Пароль',
            'login.forgot': 'Забыли пароль?',
            'login.submit': 'Войти →',
            'login.divider': 'или продолжить через',
            'login.switch': 'Нет аккаунта? <a href="register.php">Создайте его здесь</a>',
            'register.overlayText': 'Создайте аккаунт и откройте мир вместе с нами.',
            'register.title': 'Создать аккаунт',
            'register.text': 'Зарегистрируйтесь, чтобы бронировать туры.',
            'register.name': 'Полное имя',
            'register.password': 'Пароль',
            'register.confirm': 'Подтвердите пароль',
            'register.terms': 'Я принимаю <a href="#" style="color:var(--coral);">Условия использования</a> и <a href="#" style="color:var(--coral);">Политику конфиденциальности</a>',
            'register.submit': 'Создать аккаунт →',
            'register.switch': 'Уже есть аккаунт? <a href="login.php">Войти</a>'
        },
        en: {
            'home.heroBadge': '✦ Unforgettable Experiences',
            'home.heroTitle': 'Discover the <em>beauty</em><br>of the world with MoodTrip',
            'home.heroText': 'Premium tours across every continent. Tropical beaches, historic cities, adventure, and pure culture.',
            'home.destinationLabel': 'Destination',
            'home.destinationPlaceholder': 'Paris, Bali, Tokyo...',
            'home.departureLabel': 'Departure Date',
            'home.travelersLabel': 'Travelers',
            'home.travelers.one': '1 traveler',
            'home.travelers.two': '2 travelers',
            'home.travelers.group': '3+ travelers',
            'home.scroll': 'Scroll',
            'home.popularBadge': 'Our picks',
            'home.popularTitle': 'Tours',
            'home.popularText': 'The destinations our clients love most',
            'home.globeRecommended': 'Recommended',
            'home.globeSelected': 'Selected tour',
            'home.globeTitle': 'Choose a place on the planet',
            'home.globeText': 'Rotate the planet for inspiration or click a point to see the matching tour.',
            'home.featuresBadge': 'Why MoodTrip?',
            'home.featuresTitle': 'Travel with soul',
            'home.featuresText': 'We offer more than a tour — we deliver a complete experience',
            'home.highlightBadge': 'Destination of the month',
            'home.highlightTitle': 'Swiss Alps',
            'home.highlightText': 'Dreamy landscapes, crisp mountain air, and charming villages. Discover Switzerland now with an exclusive MoodTrip package.',
            'home.highlightItem1': '✓ Luxury 5-star accommodation',
            'home.highlightItem2': '✓ Private transfer included',
            'home.highlightItem3': '✓ Dedicated personal guide',
            'home.highlightItem4': '✓ Travel insurance',
            'home.testimonialsBadge': 'What clients say',
            'home.testimonialsTitle': 'Real travel stories',
            'home.testimonialsText': 'Thousands of travelers chose MoodTrip. Here is what they say.',
            'home.newsletterTitle': 'Inspiration in your inbox',
            'home.newsletterText': 'Subscribe for exclusive offers, travel guides, and weekly inspiration.',
            'home.newsletterPlaceholder': 'email@address.com',
            'tours.heroBadge': 'Discover the world',
            'tours.heroTitle': 'All Tours',
            'tours.heroText': 'Our collection of premium destinations',
            'tours.searchPlaceholder': '🔍  Search a destination...',
            'tours.filter.all': 'All',
            'tours.filter.moldova': 'Moldova',
            'tours.filter.europe': 'Europe',
            'tours.filter.asia': 'Asia',
            'tours.filter.adventure': 'Adventure',
            'tours.sort.default': 'Sort: Featured',
            'tours.sort.priceAsc': 'Price: Low to High',
            'tours.sort.priceDesc': 'Price: High to Low',
            'tours.sort.rating': 'Rating',
            'tours.noResults': 'No tours found for your search. Try different keywords.',
            'about.heroBadge': 'Who we are',
            'about.heroTitle': 'About MoodTrip',
            'about.heroText': 'Travel lovers dedicated to authentic experiences',
            'about.storyTitle': 'Our story',
            'about.storyCta': 'Discover our tours',
            'about.teamBadge': 'Our people',
            'about.teamTitle': 'Our team',
            'contact.heroBadge': 'We are close by',
            'contact.heroTitle': 'Contact Us',
            'contact.heroText': 'Our team replies within 24 hours',
            'contact.infoBadge': 'Let’s talk',
            'contact.infoTitle': 'Contact Information',
            'contact.infoText': 'The MoodTrip team replies within 24 hours. Write to us or call us directly.',
            'contact.address': 'Address',
            'contact.phone': 'Phone',
            'contact.email': 'Email',
            'contact.hours': 'Hours',
            'contact.hoursValue': 'Monday – Friday, 09:00 – 18:00',
            'contact.formBadge': 'Direct message',
            'contact.formTitle': 'Send a message',
            'contact.form.name': 'Full name',
            'contact.form.email': 'Email',
            'contact.form.subject': 'Subject',
            'contact.form.message': 'Message',
            'contact.form.submit': 'Send message →',
            'contact.form.namePlaceholder': 'Ion Popescu',
            'contact.form.emailPlaceholder': 'ion@email.com',
            'contact.form.subjectPlaceholder': 'Example: Question about Bali',
            'contact.form.messagePlaceholder': 'Write your message here...',
            'login.overlayText': 'Sign in and start your perfect adventure.',
            'login.title': 'Welcome back!',
            'login.text': 'Log into your account to book tours.',
            'login.password': 'Password',
            'login.forgot': 'Forgot password?',
            'login.submit': 'Log In →',
            'login.divider': 'or continue with',
            'login.switch': 'No account yet? <a href="register.php">Create one here</a>',
            'register.overlayText': 'Create your account and discover the world with us.',
            'register.title': 'Create account',
            'register.text': 'Register to start booking tours.',
            'register.name': 'Full name',
            'register.password': 'Password',
            'register.confirm': 'Confirm password',
            'register.terms': 'I accept the <a href="#" style="color:var(--coral);">Terms and Conditions</a> and the <a href="#" style="color:var(--coral);">Privacy Policy</a>',
            'register.submit': 'Create account →',
            'register.switch': 'Already have an account? <a href="login.php">Sign in</a>'
        }
    };

    Object.keys(PAGE_TRANSLATIONS).forEach(language => {
        Object.assign(TRANSLATIONS[language], PAGE_TRANSLATIONS[language]);
    });

    const TOUR_COPY = {
        1: {
            ro: { title: 'Paris — Orașul Luminilor', cardLocation: 'Franța', detailLocation: 'Paris, Franța', duration: '7 zile', group: 'Max. 15 pers.', description: 'Turnul Eiffel, Louvre, Montmartre — romantism și artă în capitala Franței.' },
            ru: { title: 'Париж — город огней', cardLocation: 'Франция', detailLocation: 'Париж, Франция', duration: '7 дней', group: 'Макс. 15 чел.', description: 'Эйфелева башня, Лувр, Монмартр — романтика и искусство в столице Франции.' },
            en: { title: 'Paris — City of Lights', cardLocation: 'France', detailLocation: 'Paris, France', duration: '7 days', group: 'Max. 15 guests', description: 'Eiffel Tower, Louvre, Montmartre — romance and art in the heart of France.' }
        },
        2: {
            ro: { title: 'Bali — Insula Zeilor', cardLocation: 'Indonezia', detailLocation: 'Bali, Indonezia', duration: '10 zile', group: 'Max. 12 pers.', description: 'Temple sacre, orezării în terase, plaje cu apus spectaculos.' },
            ru: { title: 'Бали — остров богов', cardLocation: 'Индонезия', detailLocation: 'Бали, Индонезия', duration: '10 дней', group: 'Макс. 12 чел.', description: 'Священные храмы, рисовые террасы и пляжи с незабываемыми закатами.' },
            en: { title: 'Bali — Island of the Gods', cardLocation: 'Indonesia', detailLocation: 'Bali, Indonesia', duration: '10 days', group: 'Max. 12 guests', description: 'Sacred temples, emerald rice terraces, and beaches with dramatic sunsets.' }
        },
        3: {
            ro: { title: 'Tokyo — Tradiție și Viitor', cardLocation: 'Japonia', detailLocation: 'Tokyo, Japonia', duration: '12 zile', group: 'Max. 10 pers.', description: 'Shibuya, temple antice, sushi autentic și tehnologie de ultimă oră.' },
            ru: { title: 'Токио — традиции и будущее', cardLocation: 'Япония', detailLocation: 'Токио, Япония', duration: '12 дней', group: 'Макс. 10 чел.', description: 'Сибуя, древние храмы, настоящий суши и технологии будущего.' },
            en: { title: 'Tokyo — Tradition and Future', cardLocation: 'Japan', detailLocation: 'Tokyo, Japan', duration: '12 days', group: 'Max. 10 guests', description: 'Shibuya, ancient temples, authentic sushi, and cutting-edge tech.' }
        },
        10: {
            ro: { title: 'Tur al Vinariilor', cardLocation: 'Moldova', detailLocation: 'Cricova, Moldova', duration: '2 zile', group: 'Max. 20 pers.', description: 'Cricova, Mileștii Mici, Purcari — degustări și povești cu vin premium.' },
            ru: { title: 'Винный тур', cardLocation: 'Молдова', detailLocation: 'Крикова, Молдова', duration: '2 дня', group: 'Макс. 20 чел.', description: 'Крикова, Милештий Мичь, Пуркарь — дегустации и истории о премиальных винах.' },
            en: { title: 'Wine Tour', cardLocation: 'Moldova', detailLocation: 'Cricova, Moldova', duration: '2 days', group: 'Max. 20 guests', description: 'Cricova, Mileștii Mici, Purcari — tastings and stories behind premium wines.' }
        },
        11: {
            ro: { title: 'Circuit Mănăstiri', cardLocation: 'Moldova', detailLocation: 'Orheiul Vechi, Moldova', duration: '1 zi', group: 'Max. 25 pers.', description: 'Orheiul Vechi, Saharna, Tipova — istorie și spiritualitate autentică.' },
            ru: { title: 'Маршрут по монастырям', cardLocation: 'Молдова', detailLocation: 'Старый Орхей, Молдова', duration: '1 день', group: 'Макс. 25 чел.', description: 'Старый Орхей, Сахарна, Цыпова — история и живая духовность.' },
            en: { title: 'Monastery Circuit', cardLocation: 'Moldova', detailLocation: 'Old Orhei, Moldova', duration: '1 day', group: 'Max. 25 guests', description: 'Old Orhei, Saharna, Tipova — history and authentic spiritual heritage.' }
        },
        12: {
            ro: { title: 'Aventură în Natură', cardLocation: 'Moldova', duration: '3 zile', description: 'Drumeții prin Codrii Moldovei, camping, activități outdoor premium.' },
            ru: { title: 'Приключение на природе', cardLocation: 'Молдова', duration: '3 дня', description: 'Походы по молдавским Кодрам, кемпинг и насыщенный outdoor-отдых.' },
            en: { title: 'Nature Adventure', cardLocation: 'Moldova', duration: '3 days', description: 'Hiking in Moldova’s forests, camping, and premium outdoor experiences.' }
        },
        13: {
            ro: { title: 'Chișinău City Tour', cardLocation: 'Chișinău', duration: '4 ore', description: 'Parcul Catedralei, Casa Guvernului, Piața Centrală — city walk premium.' },
            ru: { title: 'Городской тур по Кишиневу', cardLocation: 'Кишинев', duration: '4 часа', description: 'Соборный парк, Дом правительства, Центральный рынок — премиальный city walk.' },
            en: { title: 'Chișinău City Tour', cardLocation: 'Chișinău', duration: '4 hours', description: 'Cathedral Park, Government House, Central Market — a premium city walk.' }
        },
        14: {
            ro: { title: 'Descoperă Găgăuzia', cardLocation: 'Găgăuzia', duration: '2 zile', description: 'Comrat, vinăria Kazayak, tradiții turcice, gastronomie locală unică.' },
            ru: { title: 'Откройте Гагаузию', cardLocation: 'Гагаузия', duration: '2 дня', description: 'Комрат, винодельня Kazayak, тюркские традиции и уникальная кухня региона.' },
            en: { title: 'Discover Gagauzia', cardLocation: 'Gagauzia', duration: '2 days', description: 'Comrat, Kazayak winery, Turkic traditions, and distinctive local cuisine.' }
        },
        15: {
            ro: { title: 'Soroca — Cetatea și Nistrul', cardLocation: 'Soroca', duration: '1 zi', description: 'Cetatea Soroca, Lumânarea Recunoștinței, Nistrul maiestuos.' },
            ru: { title: 'Сорока — крепость и Днестр', cardLocation: 'Сорока', duration: '1 день', description: 'Сорокская крепость, Свеча благодарности и величественный Днестр.' },
            en: { title: 'Soroca — Fortress and Dniester', cardLocation: 'Soroca', duration: '1 day', description: 'Soroca Fortress, the Candle of Gratitude, and the majestic Dniester River.' }
        },
        20: {
            ro: { title: 'Alpii Elvețieni', cardLocation: 'Elveția', detailLocation: 'Zermatt, Elveția', duration: '8 zile', group: 'Max. 12 pers.', description: 'Zermatt, Interlaken, Geneva — peisaje de vis și aer pur de munte.' },
            ru: { title: 'Швейцарские Альпы', cardLocation: 'Швейцария', detailLocation: 'Церматт, Швейцария', duration: '8 дней', group: 'Макс. 12 чел.', description: 'Церматт, Интерлакен, Женева — сказочные пейзажи и чистый горный воздух.' },
            en: { title: 'Swiss Alps', cardLocation: 'Switzerland', detailLocation: 'Zermatt, Switzerland', duration: '8 days', group: 'Max. 12 guests', description: 'Zermatt, Interlaken, Geneva — dreamlike landscapes and crisp alpine air.' }
        }
    };

    const state = {
        language: localStorage.getItem(STORAGE_KEYS.language) || DEFAULT_STATE.language,
        currency: localStorage.getItem(STORAGE_KEYS.currency) || DEFAULT_STATE.currency
    };

    function t(key) {
        return TRANSLATIONS[state.language]?.[key] || TRANSLATIONS.ro[key] || key;
    }

    function getLocale() {
        return LOCALES[state.language] || LOCALES.ro;
    }

    function getFlatpickrLocale() {
        if (state.language === 'ru') return window.flatpickr?.l10ns?.ru || window.flatpickr?.l10ns?.default;
        if (state.language === 'en') return window.flatpickr?.l10ns?.default;
        return window.flatpickr?.l10ns?.ro || window.flatpickr?.l10ns?.default;
    }

    function formatCurrency(amountInEur) {
        const config = CURRENCIES[state.currency] || CURRENCIES.eur;
        const converted = Number(amountInEur || 0) * config.rate;
        const formatted = new Intl.NumberFormat(getLocale(), {
            minimumFractionDigits: config.fractionDigits,
            maximumFractionDigits: config.fractionDigits
        }).format(converted);

        return `${config.prefix}${formatted}${config.suffix}`.trim();
    }

    function getTourCopy(id, fallback = {}) {
        const localized = TOUR_COPY[id]?.[state.language] || TOUR_COPY[id]?.ro || {};
        return {
            title: localized.title || fallback.title || '',
            cardLocation: localized.cardLocation || fallback.location || '',
            detailLocation: localized.detailLocation || fallback.location || localized.cardLocation || '',
            duration: localized.duration || fallback.duration || '',
            group: localized.group || fallback.group || '',
            description: localized.description || ''
        };
    }

    function applyTranslations(root = document) {
        root.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.dataset.i18n;
            if (!key) return;
            if (element.dataset.i18nHtml === 'true') {
                element.innerHTML = t(key);
                return;
            }
            element.textContent = t(key);
        });

        root.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
            element.setAttribute('placeholder', t(element.dataset.i18nPlaceholder));
        });

        root.querySelectorAll('[data-i18n-aria-label]').forEach(element => {
            element.setAttribute('aria-label', t(element.dataset.i18nAriaLabel));
        });
    }

    function applyGlobalText(root = document) {
        root.querySelectorAll('.price-from').forEach(element => {
            element.textContent = t('price.from');
        });

        root.querySelectorAll('.price-per').forEach(element => {
            const isBooking = !!element.closest('.booking-price');
            element.textContent = t(isBooking ? 'price.perPerson' : 'price.perShort');
        });

        root.querySelectorAll('.btn-card').forEach(element => {
            element.textContent = t('common.details');
        });

        const backToTop = document.getElementById('back-to-top');
        if (backToTop) backToTop.setAttribute('aria-label', t('common.backToTop'));

        document.querySelectorAll('.password-toggle').forEach(button => {
            const target = document.getElementById(button.dataset.target || '');
            const isHidden = !target || target.type === 'password';
            button.setAttribute('aria-label', t(isHidden ? 'auth.showPassword' : 'auth.hidePassword'));
        });
    }

    function applyTourCards(root = document) {
        root.querySelectorAll('.card').forEach(card => {
            const tourId = card.querySelector('.wishlist-btn')?.dataset.id;
            if (!tourId) return;

            const copy = getTourCopy(tourId);
            if (!copy.title) return;

            const title = card.querySelector('h3');
            const description = card.querySelector('.card-body p');
            const location = card.querySelector('.card-location');
            const duration = card.querySelector('.card-duration');
            const image = card.querySelector('img');

            if (title) title.textContent = copy.title;
            if (description && copy.description) description.textContent = copy.description;
            if (location && copy.cardLocation) location.textContent = `📍 ${copy.cardLocation}`;
            if (duration && copy.duration) duration.textContent = copy.duration;
            if (image && copy.title) image.alt = copy.title;
        });
    }

    function updateLocalizedPrices(root = document) {
        root.querySelectorAll('.price-amount').forEach(element => {
            const ownerPrice = element.closest('[data-price]')?.dataset.price;
            const basePrice = Number(element.dataset.priceEur || ownerPrice);
            if (!Number.isFinite(basePrice)) return;

            element.dataset.priceEur = String(basePrice);
            element.textContent = formatCurrency(basePrice);
        });

        root.querySelectorAll('#booking-total-price[data-price-eur]').forEach(element => {
            const basePrice = Number(element.dataset.priceEur);
            if (!Number.isFinite(basePrice)) return;
            element.textContent = formatCurrency(basePrice);
        });
    }

    function refreshDatePickers(scope = document) {
        scope.querySelectorAll('[data-date-picker]').forEach(input => {
            if (input._flatpickr) input._flatpickr.destroy();
            input.removeAttribute('data-date-picker-ready');
        });

        window.initMoodTripDatePickers?.(scope);
    }

    function applyPreferences(root = document) {
        document.documentElement.lang = state.language;

        const languageSwitcher = document.getElementById('language-switcher');
        const currencySwitcher = document.getElementById('currency-switcher');
        if (languageSwitcher) languageSwitcher.value = state.language;
        if (currencySwitcher) currencySwitcher.value = state.currency;

        applyTranslations(root);
        applyTourCards(root);
        applyGlobalText(root);
        updateLocalizedPrices(root);
    }

    function emitChange(detail) {
        window.dispatchEvent(new CustomEvent('moodtrip:preferences-changed', { detail }));
    }

    function setLanguage(language) {
        if (!TRANSLATIONS[language] || language === state.language) return;
        state.language = language;
        localStorage.setItem(STORAGE_KEYS.language, language);
        applyPreferences(document);
        refreshDatePickers(document);
        emitChange({ language: state.language, currency: state.currency });
    }

    function setCurrency(currency) {
        if (!CURRENCIES[currency] || currency === state.currency) return;
        state.currency = currency;
        localStorage.setItem(STORAGE_KEYS.currency, currency);
        applyPreferences(document);
        emitChange({ language: state.language, currency: state.currency });
    }

    function init() {
        const languageSwitcher = document.getElementById('language-switcher');
        const currencySwitcher = document.getElementById('currency-switcher');

        languageSwitcher?.addEventListener('change', (event) => {
            setLanguage(event.target.value);
        });

        currencySwitcher?.addEventListener('change', (event) => {
            setCurrency(event.target.value);
        });

        applyPreferences(document);
    }

    init();

    return {
        t,
        state,
        formatCurrency,
        getLocale,
        getFlatpickrLocale,
        getTourCopy,
        applyPreferences,
        applyGlobalText,
        updateLocalizedPrices,
        refreshDatePickers,
        setLanguage,
        setCurrency
    };
})();

window.MoodTripPreferences = MoodTripPreferences;

/* ─────────────────────────────────────────────
   0. PAGE LOADER
   ───────────────────────────────────────────── */
(function initDatePickersOnReady() {
    const initDatePickers = (scope = document) => {
        if (typeof window.flatpickr !== 'function') return;

        const locale = window.MoodTripPreferences?.getFlatpickrLocale() || window.flatpickr.l10ns?.default;
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        scope.querySelectorAll('[data-date-picker]:not([data-date-picker-ready])').forEach(input => {
            input.setAttribute('data-date-picker-ready', 'true');

            window.flatpickr(input, {
                locale,
                altInput: true,
                altFormat: 'j F Y',
                dateFormat: 'Y-m-d',
                minDate: today,
                disableMobile: true,
                allowInput: true,
                monthSelectorType: 'static',
                nextArrow: '<span aria-hidden="true">→</span>',
                prevArrow: '<span aria-hidden="true">←</span>',
                onReady(_selectedDates, _dateStr, instance) {
                    instance.altInput.placeholder = input.placeholder || window.MoodTripPreferences?.t('booking.chooseDate') || 'Selectează data';
                    instance.altInput.classList.add('date-picker-input');
                }
            });
        });
    };

    window.initMoodTripDatePickers = initDatePickers;

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => initDatePickers(), { once: true });
    } else {
        initDatePickers();
    }
})();

(function initPageLoader() {
    const loader = document.getElementById('page-loader');
    if (!loader) return;

    let forceHideTimer = 0;

    const hideLoader = () => {
        if (loader.classList.contains('hidden')) return;
        loader.classList.add('hidden');

        if (forceHideTimer) {
            window.clearTimeout(forceHideTimer);
            forceHideTimer = 0;
        }
    };

    const scheduleHide = () => window.requestAnimationFrame(hideLoader);

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', scheduleHide, { once: true });
    } else {
        scheduleHide();
    }

    window.addEventListener('load', hideLoader, { once: true });
    forceHideTimer = window.setTimeout(hideLoader, 1800);
})();

/* ─────────────────────────────────────────────
   0b. IMAGE LOADING HINTS
   ───────────────────────────────────────────── */
(function initImageLoadingHints() {
    document.querySelectorAll('img').forEach(img => {
        const isPriorityImage = img.closest('.hero, .page-hero, .tour-hero, .auth-split-img');
        if (!isPriorityImage && !img.hasAttribute('loading')) img.loading = 'lazy';
        if (!img.hasAttribute('decoding')) img.decoding = 'async';
    });
})();

/* ─────────────────────────────────────────────
   1. HAMBURGER MENU — nav backdrop
   ───────────────────────────────────────────── */
(function initHamburger() {
    const toggle = document.getElementById('menu-toggle');
    if (!toggle) return;

    // Backdrop overlay
    const backdrop = document.createElement('div');
    backdrop.className = 'nav-backdrop';
    document.body.appendChild(backdrop);

    const closeMenu = () => {
        toggle.checked = false;
        backdrop.classList.remove('visible');
        document.body.classList.remove('nav-open');
    };

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    toggle.addEventListener('change', () => {
        backdrop.classList.toggle('visible', toggle.checked);
        document.body.classList.toggle('nav-open', toggle.checked);
    });

    backdrop.addEventListener('click', closeMenu);
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && toggle.checked) closeMenu();
    });
})();

/* ─────────────────────────────────────────────
   2. NAVBAR — scroll effect
   ───────────────────────────────────────────── */
(function initNavbarScroll() {
    const navbar = document.querySelector('nav');
    if (!navbar) return;

    // All pages: transparent navbar, detect section behind and swap text color
    const onScroll = () => {
        const navMid = navbar.getBoundingClientRect().bottom / 2;
        let overDark = false;

        // Check dark sections (hero, page-hero, tour-hero, features, newsletter, footer)
        document.querySelectorAll('.hero, .page-hero, .tour-hero, .features-section, .newsletter-section, footer').forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top <= navMid && rect.bottom >= navMid) {
                overDark = true;
            }
        });

        navbar.classList.toggle('nav-dark', !overDark);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
})();

/* ─────────────────────────────────────────────
   3. HERO SEARCH FORM → redirect to tours
   ───────────────────────────────────────────── */
(function initHeroSearch() {
    const form = document.getElementById('hero-search-form');
    if (!form) return;
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const dest = document.getElementById('hero-dest')?.value.trim() || '';
        const url = 'tours.php' + (dest ? '?q=' + encodeURIComponent(dest) : '');
        window.location.href = url;
    });
})();

/* ─────────────────────────────────────────────
   4. HOME TOURS GLOBE
   ───────────────────────────────────────────── */
(function initToursGlobe() {
    const shell = document.getElementById('tours-globe');
    const globe = document.getElementById('travel-globe');
    const list = document.getElementById('globe-recommendations');
    const kicker = document.getElementById('globe-panel-kicker');
    const title = document.getElementById('globe-panel-title');
    const text = document.getElementById('globe-panel-text');
    const link = document.getElementById('globe-panel-link');
    if (!shell || !globe || !list || typeof TOURS === 'undefined') return;

    const recommendedIds = ['1', '2', '3'];
    let selectedId = '';
    let rotation = 0;
    let dragStartX = 0;
    let startRotation = 0;
    let isDragging = false;

    const getTour = (id) => TOURS[id] || TOURS.default;

    const renderRecommendations = (ids = recommendedIds) => {
        list.innerHTML = '';
        ids.forEach(id => {
            const tour = getTour(id);
            const copy = window.MoodTripPreferences.getTourCopy(id, tour);
            const item = document.createElement('a');
            item.className = 'globe-rec-card';
            item.href = `tour-details.php?id=${encodeURIComponent(id)}`;

            const img = document.createElement('img');
            img.src = tour.image;
            img.alt = copy.title || tour.title;
            img.loading = 'lazy';

            const body = document.createElement('span');
            const name = document.createElement('strong');
            name.textContent = copy.title || tour.title;
            const meta = document.createElement('span');
            meta.textContent = `${copy.cardLocation || tour.location} · ${window.MoodTripPreferences.formatCurrency(tour.price)}`;

            body.append(name, meta);
            item.append(img, body);
            list.appendChild(item);
        });
    };

    const showRecommendations = () => {
        selectedId = '';
        shell.classList.remove('has-selected-tour');
        globe.querySelectorAll('.globe-pin').forEach(pin => pin.classList.remove('active'));
        if (kicker) kicker.textContent = window.MoodTripPreferences.t('home.globeRecommended');
        if (title) title.textContent = window.MoodTripPreferences.t('home.globeTitle');
        if (text) text.textContent = window.MoodTripPreferences.t('home.globeText');
        if (link) {
            link.href = 'tours.php';
            link.textContent = window.MoodTripPreferences.t('common.seeAllTours');
        }
        renderRecommendations(recommendedIds);
    };

    const showTour = (id) => {
        const tour = getTour(id);
        const copy = window.MoodTripPreferences.getTourCopy(id, tour);
        selectedId = id;
        shell.classList.add('has-selected-tour');
        globe.querySelectorAll('.globe-pin').forEach(pin => {
            pin.classList.toggle('active', pin.dataset.tourId === id);
        });
        if (kicker) kicker.textContent = window.MoodTripPreferences.t('home.globeSelected');
        if (title) title.textContent = copy.title || tour.title;
        if (text) text.textContent = copy.description || tour.description?.[0] || '';
        if (link) {
            link.href = `tour-details.php?id=${encodeURIComponent(id)}`;
            link.textContent = window.MoodTripPreferences.t('common.details');
        }
        renderRecommendations([id]);
    };

    globe.querySelectorAll('.globe-pin').forEach(pin => {
        pin.addEventListener('click', (event) => {
            event.stopPropagation();
            showTour(pin.dataset.tourId);
        });
    });

    globe.addEventListener('pointerdown', (event) => {
        isDragging = true;
        dragStartX = event.clientX;
        startRotation = rotation;
        globe.setPointerCapture?.(event.pointerId);
    });

    globe.addEventListener('pointermove', (event) => {
        if (!isDragging) return;
        rotation = startRotation + ((event.clientX - dragStartX) * 0.35);
        globe.style.setProperty('--drag-rotate', `${rotation}deg`);
    });

    const stopDragging = () => {
        isDragging = false;
    };

    globe.addEventListener('pointerup', stopDragging);
    globe.addEventListener('pointercancel', stopDragging);
    window.addEventListener('moodtrip:preferences-changed', () => {
        if (selectedId) showTour(selectedId);
        else showRecommendations();
    });

    showRecommendations();
})();

/* ─────────────────────────────────────────────
   5. TOURS PAGE — search + filter tabs + sort
   ───────────────────────────────────────────── */
(function initToursPage() {
    const grid = document.getElementById('tours-grid');
    if (!grid) return;

    const searchInput = document.getElementById('search-tours');
    const sortSelect  = document.getElementById('sort-tours');
    const filterTabs  = document.querySelectorAll('.filter-tab');
    const noResults   = document.getElementById('no-results-msg');

    let activeFilter = 'all';

    // Pre-fill search from URL param (from hero search)
    const urlParams = new URLSearchParams(window.location.search);
    const qParam = urlParams.get('q');
    if (qParam && searchInput) searchInput.value = qParam;

    function applyFilters() {
        const query  = (searchInput?.value || '').trim().toLowerCase();
        const sortBy = sortSelect?.value || 'default';
        const cards  = Array.from(grid.querySelectorAll('.card'));

        // Filter visibility
        let visible = 0;
        cards.forEach(card => {
            const title    = card.querySelector('h3')?.textContent.toLowerCase() || '';
            const location = card.querySelector('.card-location')?.textContent.toLowerCase() || '';
            const desc     = card.querySelector('.card-body p')?.textContent.toLowerCase() || '';
            const cats     = (card.dataset.category || '').toLowerCase();

            const matchesFilter = activeFilter === 'all' || cats.includes(activeFilter);
            const matchesSearch = !query || title.includes(query) || location.includes(query) || desc.includes(query);

            const show = matchesFilter && matchesSearch;
            card.style.display = show ? '' : 'none';
            card.classList.toggle('is-filtered-out', !show);
            if (show) visible++;
        });

        if (noResults) noResults.style.display = visible === 0 ? 'block' : 'none';

        // Sort visible cards
        const visibleCards = cards.filter(c => c.style.display !== 'none');
        visibleCards.sort((a, b) => {
            const priceA  = parseFloat(a.dataset.price) || 0;
            const priceB  = parseFloat(b.dataset.price) || 0;
            const ratingA = parseFloat(a.dataset.rating) || 0;
            const ratingB = parseFloat(b.dataset.rating) || 0;
            if (sortBy === 'price-asc')  return priceA - priceB;
            if (sortBy === 'price-desc') return priceB - priceA;
            if (sortBy === 'rating')     return ratingB - ratingA;
            return 0;
        });

        visibleCards.forEach(card => grid.appendChild(card));
        window.refreshMoodTripReveals?.(grid);
    }

    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            filterTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            activeFilter = tab.dataset.filter;
            applyFilters();
        });
    });

    searchInput?.addEventListener('input', applyFilters);
    sortSelect?.addEventListener('change', applyFilters);

    applyFilters(); // apply on load (handles URL param)
})();

/* ─────────────────────────────────────────────
   5. TOUR DETAIL PAGE — dynamic render
   ───────────────────────────────────────────── */
(function initTourDetail() {
    if (!document.getElementById('tour-main')) return;
    if (typeof TOURS === 'undefined') return;

    const params = new URLSearchParams(window.location.search);
    const id     = params.get('id');
    const tour   = TOURS[id] || TOURS.default;
    const main = document.getElementById('tour-main');
    const bookingCard = document.getElementById('tour-booking-card');

    const initLightbox = () => {
        const thumbs = document.querySelectorAll('.gallery-thumb');
        const existing = document.querySelector('.lightbox');
        if (existing) existing.remove();
        if (!thumbs.length) return;

        if (window.__moodTripLightboxKeyHandler) {
            document.removeEventListener('keydown', window.__moodTripLightboxKeyHandler);
            window.__moodTripLightboxKeyHandler = null;
        }

        const lb = document.createElement('div');
        lb.className = 'lightbox';
        lb.innerHTML = `
            <button class="lightbox-close" aria-label="${window.MoodTripPreferences.t('tour.lightboxClose')}">✕</button>
            <button class="lightbox-prev" aria-label="${window.MoodTripPreferences.t('tour.lightboxPrev')}">‹</button>
            <img src="" alt="${window.MoodTripPreferences.t('tour.photoAlt')}">
            <button class="lightbox-next" aria-label="${window.MoodTripPreferences.t('tour.lightboxNext')}">›</button>`;
        document.body.appendChild(lb);

        const lbImg = lb.querySelector('img');
        const sources = tour.gallery;
        let current = 0;

        const openLb = (index) => {
            current = index;
            lbImg.src = sources[current];
            lb.classList.add('open');
            document.body.style.overflow = 'hidden';
        };
        const closeLb = () => {
            lb.classList.remove('open');
            document.body.style.overflow = '';
        };
        const prev = () => {
            current = (current - 1 + sources.length) % sources.length;
            lbImg.src = sources[current];
        };
        const next = () => {
            current = (current + 1) % sources.length;
            lbImg.src = sources[current];
        };

        thumbs.forEach((thumb, index) => thumb.addEventListener('click', () => openLb(index)));
        lb.querySelector('.lightbox-close').addEventListener('click', closeLb);
        lb.querySelector('.lightbox-prev').addEventListener('click', prev);
        lb.querySelector('.lightbox-next').addEventListener('click', next);
        lb.addEventListener('click', (event) => { if (event.target === lb) closeLb(); });
        window.__moodTripLightboxKeyHandler = (event) => {
            if (!lb.classList.contains('open')) return;
            if (event.key === 'Escape') closeLb();
            if (event.key === 'ArrowLeft') prev();
            if (event.key === 'ArrowRight') next();
        };

        document.addEventListener('keydown', window.__moodTripLightboxKeyHandler);
    };

    const renderTour = () => {
        const tourCopy = window.MoodTripPreferences.getTourCopy(id, tour);
        const savedDate = bookingCard?.querySelector('#booking-date')?.value || '';
        const savedPersons = bookingCard?.querySelector('#booking-persons')?.value || '1';

        document.title = 'MoodTrip — ' + tourCopy.title;

        const heroImg = document.getElementById('tour-hero-img');
        if (heroImg) {
            heroImg.src = tour.image;
            heroImg.alt = tourCopy.title;
        }

        const heroContent = document.getElementById('tour-hero-content');
        if (heroContent) {
            heroContent.innerHTML = `
                <h1>${tourCopy.title}</h1>
                <div class="tour-hero-meta">
                    <span>📍 ${tourCopy.detailLocation}</span>
                    <span>🕐 ${tourCopy.duration}</span>
                    <span>👥 ${tourCopy.group}</span>
                    <span>★ ${tour.rating} / 5</span>
                </div>`;
        }

        if (main) {
            const descBlock = _block(window.MoodTripPreferences.t('tour.descriptionTitle'), `<p>${tour.description.join('</p><p>')}</p>`);

            let galleryHTML = '';
            if (tour.gallery && tour.gallery.length) {
                galleryHTML = `<div class="gallery-grid">${tour.gallery.map((src, index) =>
                    `<div class="gallery-thumb" data-src="${src}" data-index="${index}">
                        <img src="${src}" alt="${window.MoodTripPreferences.t('tour.photoAlt')} ${index + 1}" loading="lazy">
                    </div>`
                ).join('')}</div>`;
            }

            const galleryBlock = tour.gallery.length ? _block(window.MoodTripPreferences.t('tour.galleryTitle'), galleryHTML) : '';
            const inclBlock = _block(window.MoodTripPreferences.t('tour.includesTitle'), `<ul>${tour.includes.map(item => `<li>${item}</li>`).join('')}</ul>`);
            const iterBlock = _block(
                window.MoodTripPreferences.t('tour.itineraryTitle'),
                tour.itinerary.map(day => `<p><strong>${day.day}:</strong> ${day.text}</p>`).join('')
            );

            let reviewsHTML = '<div class="reviews-list">';
            if (tour.reviews.length) {
                reviewsHTML += tour.reviews.map(review =>
                    `<div class="review-item">
                        <img src="${review.avatar}" alt="${review.name}">
                        <div class="review-content">
                            <strong>${review.name}</strong>
                            <div class="review-stars">${'★'.repeat(review.stars)}${'☆'.repeat(5 - review.stars)}</div>
                            <p>${review.text}</p>
                        </div>
                    </div>`
                ).join('');
            } else {
                reviewsHTML += `<p>${window.MoodTripPreferences.t('tour.firstReview')}</p>`;
            }
            reviewsHTML += '</div>';

            const reviewsBlock = _block(window.MoodTripPreferences.t('tour.reviewsTitle'), reviewsHTML);
            main.innerHTML = descBlock + galleryBlock + inclBlock + iterBlock + reviewsBlock;
        }

        if (bookingCard) {
            const isLoggedIn = !!window.MOODTRIP_AUTH?.loggedIn;
            const tourId = id || '0';
            const description = Array.isArray(tour.description) ? tour.description.join(' ') : '';
            const bookingAction = isLoggedIn
                ? `<button type="submit" class="btn btn-primary" style="width:100%;text-align:center;display:block;">${window.MoodTripPreferences.t('common.bookNow')}</button>`
                : `<a href="login.php" class="btn btn-primary" style="width:100%;text-align:center;display:block;">${window.MoodTripPreferences.t('common.bookNow')}</a>
                   <p style="text-align:center;font-size:0.8rem;color:var(--gray-400);margin-top:0.8rem;">${window.MoodTripPreferences.t('booking.loginRequired')}</p>`;
            bookingCard.innerHTML = `
                <h3>${window.MoodTripPreferences.t('booking.bookTrip')}</h3>
                <div class="booking-price">
                    <div class="card-price">
                        <span class="price-from">${window.MoodTripPreferences.t('price.from')}</span>
                        <span class="price-amount" data-price-eur="${tour.price}"></span>
                        <span class="price-per">${window.MoodTripPreferences.t('price.perPerson')}</span>
                    </div>
                </div>
                <div class="booking-info">
                    <div class="booking-info-item"><span>${window.MoodTripPreferences.t('booking.duration')}</span><span>${tourCopy.duration}</span></div>
                    <div class="booking-info-item"><span>${window.MoodTripPreferences.t('booking.group')}</span><span>${tourCopy.group}</span></div>
                    <div class="booking-info-item"><span>${window.MoodTripPreferences.t('booking.location')}</span><span>${tourCopy.detailLocation}</span></div>
                    <div class="booking-info-item"><span>${window.MoodTripPreferences.t('booking.rating')}</span><span>★ ${tour.rating} / 5</span></div>
                </div>
                <form class="booking-form" id="booking-form" method="POST" action="tour-details.php?id=${encodeURIComponent(tourId)}">
                    <input type="hidden" name="booking_action" value="create">
                    <input type="hidden" name="tour_id" value="${tourId}">
                    <input type="hidden" name="tour_title" value="${escapeAttr(tourCopy.title || tour.title)}">
                    <input type="hidden" name="tour_description" value="${escapeAttr(description)}">
                    <input type="hidden" name="tour_price" value="${tour.price}">
                    <input type="hidden" name="tour_duration" value="${escapeAttr(tourCopy.duration || tour.duration)}">
                    <input type="hidden" name="tour_location" value="${escapeAttr(tourCopy.detailLocation || tour.location)}">
                    <input type="hidden" name="tour_image" value="${escapeAttr(tour.image)}">
                    <div>
                        <label>${window.MoodTripPreferences.t('booking.departureDate')}</label>
                        <input type="text" id="booking-date" name="booking_date" data-date-picker placeholder="${window.MoodTripPreferences.t('booking.chooseDate')}" autocomplete="off" required>
                    </div>
                    <div>
                        <label>${window.MoodTripPreferences.t('booking.people')}</label>
                        <input type="number" id="booking-persons" name="num_people" min="1" max="20" value="${savedPersons}">
                    </div>
                    <div class="booking-total">
                    <span>${window.MoodTripPreferences.t('booking.total')}</span>
                    <strong id="booking-total-price" data-price-eur="${tour.price * Math.max(1, parseInt(savedPersons, 10) || 1)}"></strong>
                    </div>
                    ${bookingAction}
                </form>`;

            const personsInput = bookingCard.querySelector('#booking-persons');
            const dateInput = bookingCard.querySelector('#booking-date');
            const totalEl = bookingCard.querySelector('#booking-total-price');

            if (dateInput) dateInput.value = savedDate;

            const syncBookingPrice = () => {
                if (!personsInput || !totalEl) return;
                const persons = Math.max(1, parseInt(personsInput.value, 10) || 1);
                totalEl.dataset.priceEur = String(tour.price * persons);
                totalEl.textContent = window.MoodTripPreferences.formatCurrency(tour.price * persons);
            };

            window.MoodTripPreferences.refreshDatePickers(bookingCard);
            window.MoodTripPreferences.applyGlobalText(bookingCard);
            window.MoodTripPreferences.updateLocalizedPrices(bookingCard);
            syncBookingPrice();
            personsInput?.addEventListener('input', syncBookingPrice);

            const form = bookingCard.querySelector('#booking-form');
            form?.addEventListener('submit', (event) => {
                if (!isLoggedIn) return;
                if (!dateInput?.value.trim()) {
                    event.preventDefault();
                    showToast(window.MoodTripPreferences.t('booking.chooseDate'), 'error');
                }
            });
        }

        initLightbox();
    };

    renderTour();
    window.addEventListener('moodtrip:preferences-changed', renderTour);

    function _block(title, html) {
        return `<div class="tour-content-block"><h2>${title}</h2>${html}</div>`;
    }

    function escapeAttr(value) {
        return String(value ?? '')
            .replaceAll('&', '&amp;')
            .replaceAll('"', '&quot;')
            .replaceAll('<', '&lt;')
            .replaceAll('>', '&gt;');
    }

    if (window.MOODTRIP_BOOKING?.error) {
        showToast(window.MOODTRIP_BOOKING.error, 'error');
    }
})();

/* ─────────────────────────────────────────────
   6. WISHLIST — save to localStorage
   ───────────────────────────────────────────── */
(function initWishlist() {
    const saved = JSON.parse(localStorage.getItem('moodtrip_wishlist') || '[]');

    function updateBtn(btn, id) {
        const active = saved.includes(String(id));
        btn.classList.toggle('active', active);
        btn.innerHTML = active ? '♥' : '♡';
        btn.title = window.MoodTripPreferences.t(active ? 'wishlist.remove' : 'wishlist.save');
        btn.setAttribute('aria-label', btn.title);
    }

    document.querySelectorAll('.wishlist-btn').forEach(btn => {
        const id = btn.dataset.id;
        updateBtn(btn, id);

        btn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            const idx = saved.indexOf(String(id));
            if (idx === -1) {
                saved.push(String(id));
                showToast(window.MoodTripPreferences.t('wishlist.saved'), 'success');
            } else {
                saved.splice(idx, 1);
                showToast(window.MoodTripPreferences.t('wishlist.removed'), 'info');
            }
            localStorage.setItem('moodtrip_wishlist', JSON.stringify(saved));
            updateBtn(btn, id);
        });
    });

    window.addEventListener('moodtrip:preferences-changed', () => {
        document.querySelectorAll('.wishlist-btn').forEach(btn => updateBtn(btn, btn.dataset.id));
    });
})();

/* ─────────────────────────────────────────────
   7. NEWSLETTER FORM
   ───────────────────────────────────────────── */
(function initNewsletter() {
    const form = document.querySelector('.newsletter-form');
    if (!form) return;
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = form.querySelector('input[type="email"]');
        if (!input || !input.value.trim()) return;
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim())) {
            showToast(window.MoodTripPreferences.t('newsletter.invalidEmail'), 'error');
            return;
        }
        input.value = '';
        showToast(window.MoodTripPreferences.t('newsletter.success'), 'success');
    });
})();

/* ─────────────────────────────────────────────
   8. VALIDARE FORMULARE (login / register / contact)
   ───────────────────────────────────────────── */

function showFieldError(input, message) {
    clearFieldError(input);
    input.classList.add('input-error');
    const span = document.createElement('span');
    span.className = 'error-msg';
    span.textContent = message;
    input.parentNode.appendChild(span);
}
function clearFieldError(input) {
    input.classList.remove('input-error', 'input-ok');
    const ex = input.parentNode.querySelector('.error-msg');
    if (ex) ex.remove();
}
function showFieldOk(input) {
    clearFieldError(input);
    input.classList.add('input-ok');
}
function isValidEmail(e) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e); }

// Alias for backward compat
const showError = showFieldError;
const clearError = clearFieldError;
const showOk    = showFieldOk;

(function initLoginForm() {
    const form = document.querySelector('.auth-form form');
    if (!form) return;
    if (form.querySelector('#name')) return; // register form

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        let valid = true;
        const email = form.querySelector('#email');
        const pass  = form.querySelector('#password');

        if (!email.value.trim()) { showFieldError(email, window.MoodTripPreferences.t('form.emailRequired')); valid = false; }
        else if (!isValidEmail(email.value.trim())) { showFieldError(email, window.MoodTripPreferences.t('form.emailExample')); valid = false; }
        else showFieldOk(email);

        if (!pass.value) { showFieldError(pass, window.MoodTripPreferences.t('form.passwordRequired')); valid = false; }
        else if (pass.value.length < 6) { showFieldError(pass, window.MoodTripPreferences.t('form.passwordMinLogin')); valid = false; }
        else showFieldOk(pass);

        if (valid) {
            if (form.hasAttribute('data-server-auth')) {
                form.submit();
                return;
            }

            showFormSuccess(form, window.MoodTripPreferences.t('form.loginSuccess'));
        }
    });
})();

(function initRegisterForm() {
    const form = document.querySelector('.auth-form form');
    if (!form) return;
    const nameInput = form.querySelector('#name');
    if (!nameInput) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        let valid = true;
        const email   = form.querySelector('#email');
        const pass    = form.querySelector('#password');
        const confirm = form.querySelector('#confirm-password');
        const terms   = form.querySelector('#terms');

        if (!nameInput.value.trim() || nameInput.value.trim().length < 3) {
            showFieldError(nameInput, window.MoodTripPreferences.t('form.nameMin')); valid = false;
        } else showFieldOk(nameInput);

        if (!email.value.trim()) { showFieldError(email, window.MoodTripPreferences.t('form.emailRequired')); valid = false; }
        else if (!isValidEmail(email.value.trim())) { showFieldError(email, window.MoodTripPreferences.t('form.emailInvalid')); valid = false; }
        else showFieldOk(email);

        if (!pass.value || pass.value.length < 8) {
            showFieldError(pass, window.MoodTripPreferences.t('form.passwordMinRegister')); valid = false;
        } else showFieldOk(pass);

        if (!confirm.value || confirm.value !== pass.value) {
            showFieldError(confirm, window.MoodTripPreferences.t('form.passwordMismatch')); valid = false;
        } else showFieldOk(confirm);

        if (terms && !terms.checked) {
            showFieldError(terms, window.MoodTripPreferences.t('form.termsRequired'));
            valid = false;
        } else if (terms) {
            showFieldOk(terms);
        }

        if (valid) {
            if (form.hasAttribute('data-server-auth')) {
                form.submit();
                return;
            }

            showFormSuccess(form, window.MoodTripPreferences.t('form.registerSuccess'));
        }
    });

    const confirm2 = form.querySelector('#confirm-password');
    const pass2    = form.querySelector('#password');
    if (confirm2 && pass2) {
        confirm2.addEventListener('input', () => {
            if (confirm2.value && confirm2.value !== pass2.value) showFieldError(confirm2, window.MoodTripPreferences.t('form.passwordMismatch'));
            else if (confirm2.value === pass2.value && confirm2.value) showFieldOk(confirm2);
        });
    }
})();

(function initContactForm() {
    const form = document.querySelector('.contact-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        let valid = true;
        const name    = form.querySelector('#name');
        const email   = form.querySelector('#email');
        const subject = form.querySelector('#subject');
        const message = form.querySelector('#message');

        if (!name.value.trim()) { showFieldError(name, window.MoodTripPreferences.t('form.contactName')); valid = false; }
        else showFieldOk(name);

        if (!email.value.trim()) { showFieldError(email, window.MoodTripPreferences.t('form.emailRequired')); valid = false; }
        else if (!isValidEmail(email.value.trim())) { showFieldError(email, window.MoodTripPreferences.t('form.emailInvalid')); valid = false; }
        else showFieldOk(email);

        if (!subject.value.trim()) { showFieldError(subject, window.MoodTripPreferences.t('form.contactSubject')); valid = false; }
        else showFieldOk(subject);

        if (!message.value.trim() || message.value.trim().length < 10) {
            showFieldError(message, window.MoodTripPreferences.t('form.contactMessage')); valid = false;
        } else showFieldOk(message);

        if (valid) {
            showFormSuccess(form, window.MoodTripPreferences.t('form.contactSuccess'));
            showToast(window.MoodTripPreferences.t('form.contactToast'), 'success');
        }
    });
})();

function showFormSuccess(form, message) {
    const existing = form.parentNode.querySelector('.form-success');
    if (existing) existing.remove();
    const div = document.createElement('div');
    div.className = 'form-success';
    div.textContent = message;
    form.parentNode.insertBefore(div, form);
    form.reset();
    form.querySelectorAll('input, textarea, select').forEach(el => clearFieldError(el));
    setTimeout(() => div.remove(), 5000);
}

/* ─────────────────────────────────────────────
   8b. PASSWORD TOGGLE
   ───────────────────────────────────────────── */
(function initPasswordToggles() {
    document.querySelectorAll('.password-toggle').forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.dataset.target;
            const input = document.getElementById(targetId);
            if (!input) return;
            const isHidden = input.type === 'password';
            input.type = isHidden ? 'text' : 'password';
            btn.innerHTML = isHidden ? '&#128064;' : '&#128065;';
            btn.setAttribute('aria-label', window.MoodTripPreferences.t(isHidden ? 'auth.hidePassword' : 'auth.showPassword'));
        });

        btn.setAttribute('aria-label', window.MoodTripPreferences.t('auth.showPassword'));
    });
})();

/* ─────────────────────────────────────────────
   9. TOAST NOTIFICATIONS
   ───────────────────────────────────────────── */
function showToast(message, type = 'info') {
    let container = document.querySelector('.toast-container');
    if (!container) {
        container = document.createElement('div');
        container.className = 'toast-container';
        document.body.appendChild(container);
    }
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    container.appendChild(toast);
    requestAnimationFrame(() => requestAnimationFrame(() => toast.classList.add('show')));
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 350);
    }, 3200);
}

/* ─────────────────────────────────────────────
   10. BACK TO TOP
   ───────────────────────────────────────────── */
(function initBackToTop() {
    const btn = document.createElement('button');
    btn.id = 'back-to-top';
    btn.setAttribute('aria-label', window.MoodTripPreferences.t('common.backToTop'));
    btn.innerHTML = '↑';
    document.body.appendChild(btn);
    window.addEventListener('scroll', () => btn.classList.toggle('visible', window.scrollY > 400), { passive: true });
    btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
})();

/* ─────────────────────────────────────────────
   11. SCROLL FADE-IN ANIMATIONS (replaced by Motion.dev — section 14)
   ───────────────────────────────────────────── */
(function initScrollAnimations() {
    const selectors = [
        '.section-header',
        '.card',
        '.feature-card',
        '.highlight-img',
        '.highlight-text',
        '.testimonial-card',
        '.newsletter-content',
        '.about-text',
        '.about-stats',
        '.team-card',
        '.contact-info',
        '.contact-form',
        '.tour-content-block',
        '.tour-booking-card'
    ];

    const markRevealTargets = (root = document) => {
        root.querySelectorAll(selectors.join(',')).forEach(element => {
            if (!element.classList.contains('is-visible')) {
                element.classList.add('reveal-on-scroll');
            }
        });
    };

    markRevealTargets();

    if (!('IntersectionObserver' in window)) {
        document.querySelectorAll('.reveal-on-scroll').forEach(element => element.classList.add('is-visible'));
        window.refreshMoodTripReveals = markRevealTargets;
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

    const observe = (root = document) => {
        markRevealTargets(root);
        root.querySelectorAll('.reveal-on-scroll:not(.is-visible)').forEach(element => observer.observe(element));
    };

    observe();
    window.refreshMoodTripReveals = observe;
})();

/* ─────────────────────────────────────────────
   12. COUNTER ANIMATION — Stats section
   ───────────────────────────────────────────── */
(function initCounters() {
    const statNums = document.querySelectorAll('.stat-num, .stat-number');
    if (!statNums.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const el  = entry.target;
            const raw = el.textContent;
            const num = parseFloat(raw.replace(/[^\d.]/g, ''));
            if (isNaN(num)) return;

            const suffix = raw.replace(/[\d.]/g, '');
            const isFloat = raw.includes('.');
            let current = 0;
            const duration = 1200;
            const steps = 60;
            const increment = num / steps;

            const interval = setInterval(() => {
                current += increment;
                if (current >= num) {
                    el.textContent = raw;
                    clearInterval(interval);
                } else {
                    el.textContent = (isFloat ? current.toFixed(1) : Math.floor(current)) + suffix;
                }
            }, duration / steps);

            observer.unobserve(el);
        });
    }, { threshold: 0.5 });

    statNums.forEach(el => observer.observe(el));
})();

/* ─────────────────────────────────────────────
   13. CUSTOM CURSOR
   ───────────────────────────────────────────── */
(function initCustomCursor() {
    const dot  = document.getElementById('cursor-dot');
    const ring = document.getElementById('cursor-ring');
    if (!dot || !ring) return;

    // Only on non-touch devices
    if (window.matchMedia('(pointer: coarse)').matches) return;

    let mouseX = -100, mouseY = -100;
    let ringX = -100, ringY = -100;

    // Instant dot position
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        dot.style.left = mouseX + 'px';
        dot.style.top  = mouseY + 'px';
    });

    // Smooth ring follow
    function animateRing() {
        ringX += (mouseX - ringX) * 0.15;
        ringY += (mouseY - ringY) * 0.15;
        ring.style.left = ringX + 'px';
        ring.style.top  = ringY + 'px';
        requestAnimationFrame(animateRing);
    }
    animateRing();

    // Hover effects on interactive elements
    const hoverTargets = 'a, button, .btn, .card, .filter-tab, .wishlist-btn, .gallery-thumb, .category-card';
    document.addEventListener('mouseover', (e) => {
        if (e.target.closest(hoverTargets)) {
            dot.classList.add('cursor-hover');
            ring.classList.add('cursor-hover');
        }
    });
    document.addEventListener('mouseout', (e) => {
        if (e.target.closest(hoverTargets)) {
            dot.classList.remove('cursor-hover');
            ring.classList.remove('cursor-hover');
        }
    });

    // Text inputs - line cursor
    const textTargets = 'input[type="text"], input[type="email"], input[type="password"], input[type="number"], textarea';
    document.addEventListener('mouseover', (e) => {
        if (e.target.matches(textTargets)) {
            dot.classList.add('cursor-text');
            ring.classList.add('cursor-text');
        }
    });
    document.addEventListener('mouseout', (e) => {
        if (e.target.matches(textTargets)) {
            dot.classList.remove('cursor-text');
            ring.classList.remove('cursor-text');
        }
    });

    // Click effect
    document.addEventListener('mousedown', () => {
        dot.classList.add('cursor-active');
        ring.classList.add('cursor-active');
    });
    document.addEventListener('mouseup', () => {
        dot.classList.remove('cursor-active');
        ring.classList.remove('cursor-active');
    });

    // Hide when leaving window
    document.addEventListener('mouseleave', () => {
        dot.style.opacity = '0';
        ring.style.opacity = '0';
    });
    document.addEventListener('mouseenter', () => {
        dot.style.opacity = '1';
        ring.style.opacity = '1';
    });
})();

/* ─────────────────────────────────────────────
   14. MOTION.DEV ANIMATIONS
   ───────────────────────────────────────────── */
(function initMotionAnimations() {
    if (typeof Motion === 'undefined') return;
    const { animate, stagger, scroll, inView } = Motion;

    /* --- Hero Section --- */
    const heroBadge = document.querySelector('.hero-badge');
    const heroH1    = document.querySelector('.hero-content h1');
    const heroP     = document.querySelector('.hero-content > p');
    const heroCta   = document.querySelector('.hero-cta');
    const heroGlass = document.querySelector('.hero-glass-card');

    if (heroBadge) {
        animate(heroBadge,
            { opacity: [0, 1], y: [30, 0], filter: ['blur(10px)', 'blur(0px)'] },
            { duration: 0.8, delay: 0.3, easing: [0.25, 0.46, 0.45, 0.94] }
        );
    }
    if (heroH1) {
        animate(heroH1,
            { opacity: [0, 1], y: [50, 0] },
            { duration: 1, delay: 0.5, easing: [0.25, 0.46, 0.45, 0.94] }
        );
    }
    if (heroP) {
        animate(heroP,
            { opacity: [0, 1], y: [30, 0] },
            { duration: 0.8, delay: 0.7, easing: [0.25, 0.46, 0.45, 0.94] }
        );
    }
    if (heroCta) {
        animate(heroCta,
            { opacity: [0, 1], y: [20, 0] },
            { duration: 0.8, delay: 0.9, easing: [0.25, 0.46, 0.45, 0.94] }
        );
    }
    if (heroGlass) {
        animate(heroGlass,
            { opacity: [0, 1], y: [40, 0], scale: [0.96, 1] },
            { duration: 1, delay: 1.1, easing: [0.25, 0.46, 0.45, 0.94] }
        );
    }

    /* --- Hero parallax on scroll --- */
    const heroContent = document.querySelector('.hero-content');
    const heroBg = document.querySelector('.hero-bg');
    if (heroContent) {
        scroll(
            animate(heroContent, { y: [0, 120], opacity: [1, 0] }),
            { target: document.querySelector('.hero'), offset: ['start start', 'end start'] }
        );
    }
    if (heroBg) {
        scroll(
            animate(heroBg, { scale: [1.05, 1.2] }),
            { target: document.querySelector('.hero'), offset: ['start start', 'end start'] }
        );
    }

    /* --- Stats strip — count in with spring --- */
    const statsSection = document.querySelector('.stats-section');
    if (statsSection) {
        inView(statsSection, () => {
            animate('.stat-item',
                { opacity: [0, 1], y: [40, 0] },
                { delay: stagger(0.12), duration: 0.7, easing: 'ease-out' }
            );
        }, { amount: 0.3 });
    }

    /* --- Tour cards — staggered reveal --- */
    const popularSection = document.querySelector('.popular-tours');
    if (popularSection) {
        inView(popularSection, () => {
            const header = popularSection.querySelector('.section-header');
            if (header) {
                animate(header,
                    { opacity: [0, 1], y: [30, 0] },
                    { duration: 0.7, easing: 'ease-out' }
                );
            }
            animate('.popular-tours .card',
                { opacity: [0, 1], y: [60, 0], scale: [0.92, 1] },
                { delay: stagger(0.15, { start: 0.3 }), duration: 0.8, easing: [0.25, 0.46, 0.45, 0.94] }
            );
        }, { amount: 0.15 });
    }

    /* --- Features section --- */
    const featuresSection = document.querySelector('.features-section');
    if (featuresSection) {
        inView(featuresSection, () => {
            const header = featuresSection.querySelector('.section-header');
            if (header) {
                animate(header,
                    { opacity: [0, 1], y: [30, 0] },
                    { duration: 0.7, easing: 'ease-out' }
                );
            }
            animate('.feature-card',
                { opacity: [0, 1], y: [50, 0], rotate: ['-2deg', '0deg'] },
                { delay: stagger(0.1, { start: 0.3 }), duration: 0.7, easing: [0.25, 0.46, 0.45, 0.94] }
            );
        }, { amount: 0.2 });
    }

    /* --- Highlight section — slide in --- */
    const highlightSection = document.querySelector('.highlight-section');
    if (highlightSection) {
        inView(highlightSection, () => {
            const img = highlightSection.querySelector('.highlight-img');
            const txt = highlightSection.querySelector('.highlight-text');
            if (img) {
                animate(img,
                    { opacity: [0, 1], x: [-80, 0] },
                    { duration: 1, easing: [0.25, 0.46, 0.45, 0.94] }
                );
            }
            if (txt) {
                animate(txt,
                    { opacity: [0, 1], x: [80, 0] },
                    { duration: 1, delay: 0.2, easing: [0.25, 0.46, 0.45, 0.94] }
                );
            }
        }, { amount: 0.2 });
    }

    /* --- Testimonials --- */
    const testimonialsSection = document.querySelector('.testimonials-section');
    if (testimonialsSection) {
        inView(testimonialsSection, () => {
            animate('.testimonial-card',
                { opacity: [0, 1], y: [50, 0], scale: [0.9, 1] },
                { delay: stagger(0.12, { start: 0.2 }), duration: 0.8, easing: [0.25, 0.46, 0.45, 0.94] }
            );
        }, { amount: 0.15 });
    }

    /* --- Newsletter --- */
    const newsletterSection = document.querySelector('.newsletter-section');
    if (newsletterSection) {
        inView(newsletterSection, () => {
            animate('.newsletter-content',
                { opacity: [0, 1], scale: [0.9, 1] },
                { duration: 0.8, easing: [0.25, 0.46, 0.45, 0.94] }
            );
        }, { amount: 0.3 });
    }

    /* --- Page hero (inner pages) --- */
    const pageHero = document.querySelector('.page-hero');
    if (pageHero) {
        const content = pageHero.querySelector('.page-hero-content');
        if (content) {
            animate(content,
                { opacity: [0, 1], y: [40, 0] },
                { duration: 0.9, delay: 0.2, easing: [0.25, 0.46, 0.45, 0.94] }
            );
        }
    }

    /* --- Tour detail hero --- */
    const tourHero = document.querySelector('.tour-hero');
    if (tourHero) {
        const content = tourHero.querySelector('.tour-hero-content');
        if (content) {
            animate(content,
                { opacity: [0, 1], y: [40, 0] },
                { duration: 0.9, delay: 0.3, easing: [0.25, 0.46, 0.45, 0.94] }
            );
        }
    }

    /* --- Tour content blocks --- */
    document.querySelectorAll('.tour-content-block').forEach(block => {
        inView(block, () => {
            animate(block,
                { opacity: [0, 1], y: [30, 0] },
                { duration: 0.7, easing: 'ease-out' }
            );
        }, { amount: 0.2 });
    });

    /* --- Cards on tours page (grid) --- */
    const toursGrid = document.getElementById('tours-grid');
    if (toursGrid) {
        inView(toursGrid, () => {
            animate('#tours-grid .card',
                { opacity: [0, 1], y: [40, 0], scale: [0.95, 1] },
                { delay: stagger(0.08), duration: 0.6, easing: [0.25, 0.46, 0.45, 0.94] }
            );
        }, { amount: 0.05 });
    }

    /* --- About page elements --- */
    const aboutContent = document.querySelector('.about-content');
    if (aboutContent) {
        inView(aboutContent, () => {
            const text = aboutContent.querySelector('.about-text');
            const stats = aboutContent.querySelector('.about-stats');
            if (text) animate(text, { opacity: [0, 1], x: [-40, 0] }, { duration: 0.8, easing: 'ease-out' });
            if (stats) animate(stats, { opacity: [0, 1], x: [40, 0] }, { duration: 0.8, delay: 0.2, easing: 'ease-out' });
        }, { amount: 0.2 });
    }

    /* --- Team cards --- */
    const teamCards = document.querySelectorAll('.team-card');
    if (teamCards.length) {
        inView('.about-team', () => {
            animate('.team-card',
                { opacity: [0, 1], y: [50, 0], scale: [0.9, 1] },
                { delay: stagger(0.12), duration: 0.7, easing: [0.25, 0.46, 0.45, 0.94] }
            );
        }, { amount: 0.15 });
    }

    /* --- Contact page --- */
    const contactWrapper = document.querySelector('.contact-wrapper');
    if (contactWrapper) {
        inView(contactWrapper, () => {
            const info = contactWrapper.querySelector('.contact-info');
            const form = contactWrapper.querySelector('.contact-form');
            if (info) animate(info, { opacity: [0, 1], x: [-40, 0] }, { duration: 0.8, easing: 'ease-out' });
            if (form) animate(form, { opacity: [0, 1], x: [40, 0] }, { duration: 0.8, delay: 0.15, easing: 'ease-out' });
        }, { amount: 0.2 });
    }

    /* --- Auth pages --- */
    const authForm = document.querySelector('.auth-form');
    if (authForm) {
        animate(authForm,
            { opacity: [0, 1], y: [30, 0], scale: [0.97, 1] },
            { duration: 0.7, delay: 0.2, easing: [0.25, 0.46, 0.45, 0.94] }
        );
    }

    /* --- Categories section --- */
    const categoriesSection = document.querySelector('.categories-section');
    if (categoriesSection) {
        inView(categoriesSection, () => {
            animate('.category-card',
                { opacity: [0, 1], scale: [0.85, 1] },
                { delay: stagger(0.1, { start: 0.2 }), duration: 0.7, easing: [0.25, 0.46, 0.45, 0.94] }
            );
        }, { amount: 0.15 });
    }

    /* --- Footer stagger --- */
    const footer = document.querySelector('footer');
    if (footer) {
        inView(footer, () => {
            animate('.footer-links-group',
                { opacity: [0, 1], y: [20, 0] },
                { delay: stagger(0.1), duration: 0.6, easing: 'ease-out' }
            );
        }, { amount: 0.1 });
    }

    /* --- Navbar logo subtle entrance --- */
    const logo = document.querySelector('.logo a');
    if (logo) {
        animate(logo,
            { opacity: [0, 1], x: [-20, 0] },
            { duration: 0.6, delay: 0.1, easing: 'ease-out' }
        );
    }

    /* --- Nav links stagger --- */
    const navLinks = document.querySelectorAll('.nav-links > li');
    if (navLinks.length) {
        animate('.nav-links > li',
            { opacity: [0, 1], y: [-10, 0] },
            { delay: stagger(0.06, { start: 0.2 }), duration: 0.5, easing: 'ease-out' }
        );
    }

    /* --- Magnetic button effect on hero CTA --- */
    document.querySelectorAll('.hero-cta .btn, .btn-primary').forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            btn.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
        });
        btn.addEventListener('mouseleave', () => {
            animate(btn,
                { transform: 'translate(0px, 0px)' },
                { duration: 0.4, easing: [0.25, 0.46, 0.45, 0.94] }
            );
        });
    });

    /* --- Smooth scroll progress indicator on navbar --- */
    const navbar = document.querySelector('#navbar') || document.querySelector('nav');
    if (navbar) {
        const progress = document.createElement('div');
        progress.style.cssText = 'position:absolute;bottom:0;left:0;height:2px;background:linear-gradient(90deg,var(--coral),var(--coral-light));transform-origin:left;transform:scaleX(0);width:100%;';
        navbar.style.position = 'relative';
        navbar.appendChild(progress);
        scroll(animate(progress, { transform: ['scaleX(0)', 'scaleX(1)'] }));
    }

})();

