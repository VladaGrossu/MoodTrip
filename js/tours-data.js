/* =============================================
   MoodTrip — tours-data.js
   Central data store for all tours.
   Used by tour-details.html to render dynamically.
   ============================================= */

const TOURS = {
  1: {
    title: 'Paris — Orașul Luminilor',
    location: 'Paris, Franța',
    duration: '7 zile',
    group: 'Max. 15 pers.',
    rating: '4.9',
    price: 450,
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1400&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1431274172761-fcdab704f359?w=600&q=80',
      'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=600&q=80',
      'https://images.unsplash.com/photo-1543349689-9a4d426bee8e?w=600&q=80',
    ],
    description: [
      'Descoperă farmecul Parisului în 7 zile pline de cultură, artă și romantism. Vizitează Turnul Eiffel, plimbă-te pe Champs-Élysées, explorează Muzeul Louvre și savurează un croissant pe malul Senei.',
      'Seara, Montmartre te așteaptă cu atmosfera sa boémă și o vedere panoramică spectaculoasă asupra orașului. Pachetul include zbor, transfer aeroport, cazare în hotel 4★, tur ghidat și bilete la principalele atracții.',
    ],
    includes: ['Zbor dus-întors', 'Transfer aeroport – hotel', '6 nopți cazare hotel 4★', 'Mic dejun zilnic', 'Tur ghidat Paris', 'Bilet Louvre + Turnul Eiffel', 'Asigurare de călătorie'],
    itinerary: [
      { day: 'Ziua 1', text: 'Sosire Paris, transfer hotel, plimbare seara pe Champs-Élysées.' },
      { day: 'Ziua 2', text: 'Turnul Eiffel, croazieră pe Sena, Muzeul Louvre.' },
      { day: 'Ziua 3', text: 'Montmartre, Sacré-Cœur, Versailles (opțional).' },
      { day: 'Ziua 4–6', text: 'Timp liber, shopping, explorare cartiere: Le Marais, Saint-Germain.' },
      { day: 'Ziua 7', text: 'Shopping Arc de Triomphe, transfer aeroport, zbor retur.' },
    ],
    reviews: [
      { name: 'Ana M.', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&q=80', stars: 5, text: 'Experiență de vis! Ghidul a fost extraordinar, hotelul — impecabil.' },
      { name: 'Vlad T.', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&q=80', stars: 5, text: 'Am ales Paris cu soția de aniversare și totul a fost perfect. Recomand cu toată inima!' },
    ],
  },
  2: {
    title: 'Bali — Insula Zeilor',
    location: 'Bali, Indonezia',
    duration: '10 zile',
    group: 'Max. 12 pers.',
    rating: '5.0',
    price: 780,
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1400&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?w=600&q=80',
      'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=600&q=80',
      'https://images.unsplash.com/photo-1573790387438-4da905039392?w=600&q=80',
    ],
    description: [
      'Bali — o destinație spirituală și senzorială unică. Peisaje cu orezării în terase, temple sacre, plaje cu apus spectaculos și o gastronomie autentică de neuitat.',
      'Pachetul nostru combină aventura (surf, trekking la vulcan) cu relaxarea (spa, meditație, yoga) pentru o experiență completă în Insula Zeilor.',
    ],
    includes: ['Zbor dus-întors', 'Transfer de la aeroport', '9 nopți cazare hotel 4★', 'Mic dejun și cină zilnic', 'Tur temple (Tanah Lot, Uluwatu)', 'Lecție de surf', 'Trekking vulcan Batur', 'Asigurare de călătorie'],
    itinerary: [
      { day: 'Ziua 1', text: 'Sosire Denpasar, transfer resort, relaxare pe plajă Seminyak.' },
      { day: 'Ziua 2', text: 'Templu Tanah Lot, orezăriile Tegallalang, sat artizanal Ubud.' },
      { day: 'Ziua 3', text: 'Trekking vulcanul Batur, izvor termal natural.' },
      { day: 'Ziua 4–8', text: 'Surf Kuta, snorkeling Nusa Penida, sesiuni de yoga și spa.' },
      { day: 'Ziua 9', text: 'Templu Uluwatu, spectacol Kecak la apus de soare.' },
      { day: 'Ziua 10', text: 'Cumpărături piața Sukawati, transfer aeroport, zbor retur.' },
    ],
    reviews: [
      { name: 'Maria C.', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&q=80', stars: 5, text: 'Cea mai bună vacanță din viața mea! Bali e pur și simplu magic.' },
      { name: 'Ion P.', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&q=80', stars: 5, text: 'Organizare perfectă, ghid local superb. Voi reveni cu siguranță!' },
    ],
  },
  3: {
    title: 'Tokyo — Tradiție și Viitor',
    location: 'Tokyo, Japonia',
    duration: '12 zile',
    group: 'Max. 10 pers.',
    rating: '4.8',
    price: 920,
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=1400&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1492571350019-22de08371fd3?w=600&q=80',
      'https://images.unsplash.com/photo-1513407030348-c983a97b98d8?w=600&q=80',
      'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=600&q=80',
    ],
    description: [
      'Tokyo — un contrast fascinant între tradiție milenară și modernitate futuristă. Shibuya cu intersecția sa faimoasă, Asakusa cu templul Senso-ji, Akihabara cu cultura tech — totul în 12 zile de neuitat.',
      'Pachetul include și o excursie la Kyoto, capitala tradițională a Japoniei, și o zi la Muntele Fuji pentru peisaje spectaculoase.',
    ],
    includes: ['Zbor dus-întors', 'JR Pass 14 zile inclus', '11 nopți hotel boutique', 'Mic dejun zilnic', 'Tur ghidat Tokyo și Kyoto', 'Excursie Muntele Fuji', 'Curs sushi making', 'Asigurare de călătorie'],
    itinerary: [
      { day: 'Ziua 1–2', text: 'Sosire Tokyo, jet-lag recovery, plimbare Harajuku și Shibuya.' },
      { day: 'Ziua 3–4', text: 'Asakusa, Senso-ji, Akihabara, Tokyo Skytree.' },
      { day: 'Ziua 5', text: 'Excursie Muntele Fuji și Lacul Kawaguchi.' },
      { day: 'Ziua 6–8', text: 'Excursie Kyoto: Fushimi Inari, Arashiyama, Gion (geișe).' },
      { day: 'Ziua 9–11', text: 'Shinjuku, Odaiba, Teamlab Digital Art Museum, curs sushi.' },
      { day: 'Ziua 12', text: 'Cumpărături Ginza, transfer aeroport Narita, zbor retur.' },
    ],
    reviews: [
      { name: 'Radu N.', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&q=80', stars: 5, text: 'Japonia m-a schimbat complet. O cultură incomparabilă, totul organizat milimetric de MoodTrip.' },
    ],
  },
  10: {
    title: 'Tur al Vinariilor',
    location: 'Cricova, Moldova',
    duration: '2 zile',
    group: 'Max. 20 pers.',
    rating: '4.8',
    price: 89,
    image: 'https://images.unsplash.com/photo-1474014552823-cdbe9694b2e2?auto=format&fit=crop&w=1400&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=600&q=80',
      'https://images.unsplash.com/photo-1566275529824-cca6d008f3da?w=600&q=80',
      'https://images.unsplash.com/photo-1506377872008-6645d9d29ef7?w=600&q=80',
    ],
    description: [
      'Moldova — cea mai mare producătoare de vin pe cap de locuitor din lume te așteaptă cu un tur premium al marilor vinării. Cricova cu tunelurile sale spectaculoase, Mileștii Mici cu cel mai mare cellar subteran din lume (Guinness!) și Purcari cu vinuri premiate internațional.',
      'Degustări ghidate cu sommelier, prânz tradițional moldovenesc și transport cu autocar de lux din Chișinău.',
    ],
    includes: ['Transport dus-întors din Chișinău', 'Tur Cricova + degustare 5 vinuri', 'Tur Mileștii Mici + degustare', 'Tur Purcari + degustare premium', 'Prânz tradițional moldovenesc', 'Ghid somelier certificat', 'Noapte la pensiune boutique (dacă 2 zile)'],
    itinerary: [
      { day: 'Ziua 1 — dimineață', text: 'Plecare din Chișinău, sosire Cricova. Tur tuneluri și degustare 5 vinuri selecte.' },
      { day: 'Ziua 1 — după-amiază', text: 'Mileștii Mici — cel mai mare cellar din lume. Degustare și cină.' },
      { day: 'Ziua 2 — dimineață', text: 'Plecare spre Purcari. Tur podgorie și degustare vinuri premium internaționale.' },
      { day: 'Ziua 2 — după-amiază', text: 'Prânz tradițional, magazin vinuri, retur Chișinău.' },
    ],
    reviews: [
      { name: 'Vlad T.', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&q=80', stars: 5, text: 'Cricova m-a impresionat enorm! Tunelurile arată ca un oraș subteran. Vinurile — fantastice.' },
      { name: 'Elena B.', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&q=80', stars: 5, text: 'Am venit cu prietenii și a fost o zi perfectă. Sommelierul a explicat totul răbdător și cu umor.' },
    ],
  },
  11: {
    title: 'Circuit Mănăstiri',
    location: 'Orheiul Vechi, Moldova',
    duration: '1 zi',
    group: 'Max. 25 pers.',
    rating: '4.9',
    price: 65,
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1400&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=600&q=80',
      'https://images.unsplash.com/photo-1548438294-1ad5d5f4f063?w=600&q=80',
      'https://images.unsplash.com/photo-1481833761820-0509d3217039?w=600&q=80',
    ],
    description: [
      'O zi de suflet printre cele mai spectaculoase locuri spirituale ale Moldovei. Orheiul Vechi — complexul rupestru din stâncă, Saharna cu cascada și mănăstirea sa pitită în pădure, Tipova cu mănăstirile cioplite în calcar deasupra Nistrului.',
      'Tur cu autocarul + ghid local expert în istoria și spiritualitatea Moldovei. Prânz la cramă locală inclus.',
    ],
    includes: ['Transport autocar din Chișinău', 'Ghid local certificat', 'Intrări la toate obiectivele', 'Prânz tradițional la cramă', 'Apă și gustări pe traseu'],
    itinerary: [
      { day: '08:00', text: 'Plecare din Chișinău (Piața Centrală).' },
      { day: '09:30', text: 'Orheiul Vechi — Complex rupestru, mănăstire în stâncă, panoramă Răut.' },
      { day: '12:00', text: 'Prânz tradițional moldovenesc la cramă locală.' },
      { day: '13:30', text: 'Saharna — Cascadă, mănăstire, poteca prin pădure.' },
      { day: '15:30', text: 'Tipova — Mănăstiri rupestre deasupra Nistrului, loc legendar.' },
      { day: '18:30', text: 'Retur Chișinău.' },
    ],
    reviews: [
      { name: 'Cristina L.', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&q=80', stars: 5, text: 'Orheiul Vechi m-a lăsat fără cuvinte. Nu știam că în Moldova există ceva atât de spectaculos!' },
    ],
  },
  20: {
    title: 'Alpii Elvețieni',
    location: 'Zermatt, Elveția',
    duration: '8 zile',
    group: 'Max. 12 pers.',
    rating: '4.9',
    price: 890,
    image: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1400&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80',
      'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=600&q=80',
      'https://images.unsplash.com/photo-1527095035901-cffc43baf73a?w=600&q=80',
    ],
    description: [
      'Elveția — peisaje de vis, aer pur de munte și sate fermecătoare. Descoperiți Alpii cu un pachet exclusiv MoodTrip: Zermatt (Matterhorn), Interlaken, Geneva și Lucerna.',
      'Cazare de lux 5★, transfer privat, ghid personal dedicat. O vacanță care îți rămâne în suflet pentru totdeauna.',
    ],
    includes: ['Zbor dus-întors', 'Transfer privat', '7 nopți hotel 5★', 'Mic dejun și cină', 'Cursă tren Glacier Express', 'Tur ghidat Zermatt, Lucerna, Geneva', 'Asigurare de călătorie premium'],
    itinerary: [
      { day: 'Ziua 1', text: 'Sosire Geneva, transfer hotel de lux, cină pe malul lacului.' },
      { day: 'Ziua 2', text: 'Tur Geneva: Jet d\'Eau, Parcul Anglais, Palais des Nations.' },
      { day: 'Ziua 3', text: 'Tren spre Zermatt. Vedere Matterhorn, plimbare prin sat.' },
      { day: 'Ziua 4–5', text: 'Zermatt: excursie pe Klein Matterhorn (3883m), schi sau trekking.' },
      { day: 'Ziua 6', text: 'Glacier Express spre St. Moritz. Peisaje alpine spectaculoase.' },
      { day: 'Ziua 7', text: 'Interlaken, Grindelwald, Lacul Brienz.' },
      { day: 'Ziua 8', text: 'Lucerna — Podul Kapellbrücke, transfer Geneva, zbor retur.' },
    ],
    reviews: [
      { name: 'Alexandra P.', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&q=80', stars: 5, text: 'Elveția e basm real. Glacier Express a fost cea mai frumoasă călătorie cu trenul din viața mea!' },
    ],
  },
};

// Default fallback for unknown IDs
TOURS.default = {
  title: 'Excursie MoodTrip',
  location: 'Destinație surpriză',
  duration: 'Variabil',
  group: 'Max. 20 pers.',
  rating: '4.7',
  price: 0,
  image: 'https://images.unsplash.com/photo-1488085061387-422e29b40080?auto=format&fit=crop&w=1400&q=80',
  gallery: [],
  description: ['Detaliile acestei excursii vor fi disponibile în curând. Contactează-ne pentru mai multe informații.'],
  includes: ['Ghid local', 'Asigurare de călătorie'],
  itinerary: [],
  reviews: [],
};

window.TOURS = TOURS;
