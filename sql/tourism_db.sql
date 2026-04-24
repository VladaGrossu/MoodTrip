DROP DATABASE IF EXISTS tourism_db;
CREATE DATABASE tourism_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE tourism_db;

CREATE TABLE users (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('user', 'admin') NOT NULL DEFAULT 'user',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE tours (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    description TEXT NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    duration VARCHAR(100) NOT NULL,
    image VARCHAR(255) NOT NULL,
    location VARCHAR(150) NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE bookings (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id INT UNSIGNED NOT NULL,
    tour_id INT UNSIGNED NOT NULL,
    booking_date DATE NOT NULL,
    num_people INT UNSIGNED NOT NULL,
    status ENUM('pending', 'confirmed', 'cancelled') NOT NULL DEFAULT 'pending',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_bookings_user
        FOREIGN KEY (user_id) REFERENCES users(id)
        ON DELETE CASCADE,
    CONSTRAINT fk_bookings_tour
        FOREIGN KEY (tour_id) REFERENCES tours(id)
        ON DELETE CASCADE,
    INDEX idx_bookings_user_id (user_id),
    INDEX idx_bookings_tour_id (tour_id)
) ENGINE=InnoDB;

CREATE TABLE contacts (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL,
    subject VARCHAR(200) NOT NULL,
    message TEXT NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE reviews (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id INT UNSIGNED NOT NULL,
    tour_id INT UNSIGNED NOT NULL,
    rating TINYINT UNSIGNED NOT NULL,
    comment TEXT NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_reviews_user
        FOREIGN KEY (user_id) REFERENCES users(id)
        ON DELETE CASCADE,
    CONSTRAINT fk_reviews_tour
        FOREIGN KEY (tour_id) REFERENCES tours(id)
        ON DELETE CASCADE,
    CONSTRAINT chk_reviews_rating CHECK (rating BETWEEN 1 AND 5),
    INDEX idx_reviews_user_id (user_id),
    INDEX idx_reviews_tour_id (tour_id)
) ENGINE=InnoDB;

INSERT INTO tours (id, title, description, price, duration, image, location) VALUES
(1, 'Paris - Orasul Luminilor', 'Turnul Eiffel, Louvre, Montmartre si croaziera pe Sena intr-un city break premium.', 450.00, '7 zile', 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1400&q=80', 'Paris, Franta'),
(2, 'Bali - Insula Zeilor', 'Temple sacre, orezarii in terase, plaje tropicale si relaxare intr-un resort premium.', 780.00, '10 zile', 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1400&q=80', 'Bali, Indonezia'),
(3, 'Tokyo - Traditie si Viitor', 'Shibuya, Asakusa, Akihabara, Kyoto si Muntele Fuji intr-o calatorie completa prin Japonia.', 920.00, '12 zile', 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=1400&q=80', 'Tokyo, Japonia'),
(10, 'Tur al Vinariilor', 'Cricova, Milestii Mici si Purcari cu degustari ghidate, pranz traditional si transport inclus.', 89.00, '2 zile', 'https://images.unsplash.com/photo-1474014552823-cdbe9694b2e2?auto=format&fit=crop&w=1400&q=80', 'Cricova, Moldova'),
(11, 'Circuit Manastiri', 'Orheiul Vechi, Saharna si Tipova cu ghid local, istorie si peisaje autentice.', 65.00, '1 zi', 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1400&q=80', 'Orheiul Vechi, Moldova'),
(12, 'Aventura in Natura', 'Drumetii prin Codrii Moldovei, camping si activitati outdoor pentru grupuri mici.', 55.00, '3 zile', 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1400&q=80', 'Codrii Moldovei'),
(13, 'Chisinau City Tour', 'Tur urban prin Parcul Catedralei, Casa Guvernului, Piata Centrala si cafenele locale.', 35.00, '4 ore', 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1400&q=80', 'Chisinau, Moldova'),
(20, 'Alpii Elvetieni', 'Zermatt, Interlaken, Geneva si Matterhorn cu peisaje alpine si cazare premium.', 890.00, '8 zile', 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1400&q=80', 'Zermatt, Elvetia');
