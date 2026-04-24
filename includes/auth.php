<?php
declare(strict_types=1);

if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

if (!function_exists('isLoggedIn')) {
    function isLoggedIn(): bool
    {
        return isset($_SESSION['user']) && is_array($_SESSION['user']);
    }
}

if (!function_exists('currentUser')) {
    function currentUser(): ?array
    {
        return isLoggedIn() ? $_SESSION['user'] : null;
    }
}

if (!function_exists('currentUserName')) {
    function currentUserName(): string
    {
        $user = currentUser();

        return $user['name'] ?? '';
    }
}

if (!function_exists('isAdmin')) {
    function isAdmin(): bool
    {
        $user = currentUser();

        return ($user['role'] ?? '') === 'admin';
    }
}

if (!function_exists('requireLogin')) {
    function requireLogin(): void
    {
        if (isLoggedIn()) {
            return;
        }

        header('Location: login.php');
        exit;
    }
}

if (!function_exists('requireAdmin')) {
    function requireAdmin(): void
    {
        requireLogin();

        if (!isAdmin()) {
            header('Location: index.php');
            exit;
        }
    }
}
