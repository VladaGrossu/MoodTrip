<?php
declare(strict_types=1);

if (!function_exists('moodTripFetchTours')) {
    function moodTripFetchTours(PDO $pdo, ?int $limit = null): array
    {
        $sql = 'SELECT id, title, description, price, duration, image, location, created_at
                FROM tours
                ORDER BY id ASC';

        if ($limit !== null) {
            $sql .= ' LIMIT ' . max(1, $limit);
        }

        return $pdo->query($sql)->fetchAll();
    }
}

if (!function_exists('moodTripFetchTourById')) {
    function moodTripFetchTourById(PDO $pdo, int $id): ?array
    {
        $stmt = $pdo->prepare(
            'SELECT id, title, description, price, duration, image, location, created_at
             FROM tours
             WHERE id = :id
             LIMIT 1'
        );
        $stmt->execute(['id' => $id]);
        $tour = $stmt->fetch();

        return $tour ?: null;
    }
}

if (!function_exists('moodTripTourCategory')) {
    function moodTripTourCategory(array $tour): string
    {
        $text = mb_strtolower(($tour['title'] ?? '') . ' ' . ($tour['location'] ?? ''));
        $categories = [];

        if (str_contains($text, 'moldova') || str_contains($text, 'chisinau') || str_contains($text, 'chișinău') || str_contains($text, 'cricova') || str_contains($text, 'soroca') || str_contains($text, 'orhei')) {
            $categories[] = 'moldova';
        }

        if (str_contains($text, 'franta') || str_contains($text, 'franța') || str_contains($text, 'paris') || str_contains($text, 'elve') || str_contains($text, 'italia') || str_contains($text, 'grecia')) {
            $categories[] = 'europa';
        }

        if (str_contains($text, 'bali') || str_contains($text, 'japonia') || str_contains($text, 'tokyo') || str_contains($text, 'indonezia')) {
            $categories[] = 'asia';
        }

        if (str_contains($text, 'aventur') || str_contains($text, 'natura') || str_contains($text, 'natură') || str_contains($text, 'alpi')) {
            $categories[] = 'aventura';
        }

        return implode(' ', array_unique($categories ?: ['europa']));
    }
}

if (!function_exists('moodTripTourRating')) {
    function moodTripTourRating(int $tourId): string
    {
        $ratings = ['4.8', '4.9', '5.0', '4.7', '4.6', '4.8', '4.9', '4.7'];

        return $ratings[$tourId % count($ratings)];
    }
}

if (!function_exists('moodTripTourToJs')) {
    function moodTripTourToJs(array $tour): array
    {
        $description = trim((string) ($tour['description'] ?? ''));

        return [
            'title' => $tour['title'],
            'location' => $tour['location'],
            'duration' => $tour['duration'],
            'group' => 'Max. 20 pers.',
            'rating' => moodTripTourRating((int) $tour['id']),
            'price' => (float) $tour['price'],
            'image' => $tour['image'],
            'gallery' => [$tour['image']],
            'description' => [$description !== '' ? $description : 'Detaliile acestei excursii vor fi disponibile in curand.'],
            'includes' => ['Ghid local', 'Transport organizat', 'Asigurare de calatorie', 'Suport MoodTrip'],
            'itinerary' => [
                ['day' => 'Ziua 1', 'text' => 'Plecare, tur ghidat si acomodare cu destinatia.'],
                ['day' => 'Program', 'text' => 'Activitati organizate conform pachetului ales.'],
            ],
            'reviews' => [],
        ];
    }
}

if (!function_exists('moodTripToursJsMap')) {
    function moodTripToursJsMap(array $tours): array
    {
        $map = [];

        foreach ($tours as $tour) {
            $map[(string) $tour['id']] = moodTripTourToJs($tour);
        }

        $map['default'] = [
            'title' => 'Excursie MoodTrip',
            'location' => 'Destinatie surpriza',
            'duration' => 'Variabil',
            'group' => 'Max. 20 pers.',
            'rating' => '4.7',
            'price' => 0,
            'image' => 'https://images.unsplash.com/photo-1488085061387-422e29b40080?auto=format&fit=crop&w=1400&q=80',
            'gallery' => [],
            'description' => ['Excursia nu a fost gasita in baza de date.'],
            'includes' => ['Ghid local', 'Asigurare de calatorie'],
            'itinerary' => [],
            'reviews' => [],
        ];

        return $map;
    }
}
