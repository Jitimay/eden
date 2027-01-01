<?php
declare(strict_types=1);

function lang(): string
{
    return (isset($_SESSION['lang']) && $_SESSION['lang'] === 'en') ? 'en' : 'fr';
}

function t(string $fr, string $en): string
{
    return lang() === 'en' ? $en : $fr;
}

function loc(array $row, string $field): string
{
    if (lang() === 'en') {
        $enKey = $field . '_en';
        if (isset($row[$enKey]) && trim((string) $row[$enKey]) !== '') {
            return (string) $row[$enKey];
        }
        if (isset($row['name_en']) && $field === 'name' && trim((string) $row['name_en']) !== '') {
            return (string) $row['name_en'];
        }
        if (isset($row['title_en']) && $field === 'title' && trim((string) $row['title_en']) !== '') {
            return (string) $row['title_en'];
        }
        if (isset($row['caption_en']) && $field === 'caption' && trim((string) $row['caption_en']) !== '') {
            return (string) $row['caption_en'];
        }
        if (isset($row['content_en']) && $field === 'content' && trim((string) $row['content_en']) !== '') {
            return (string) $row['content_en'];
        }
    }
    return isset($row[$field]) ? (string) $row[$field] : '';
}

function e(?string $value): string
{
    return htmlspecialchars((string) $value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

function base_path(): string
{
    static $base = null;
    if ($base !== null) {
        return $base;
    }
    $script = str_replace('\\', '/', dirname($_SERVER['SCRIPT_NAME'] ?? ''));
    if (substr($script, -6) === '/admin') {
        $script = substr($script, 0, -6);
    }
    $base = rtrim($script, '/');
    return $base;
}

function url(string $path = ''): string
{
    $path = ltrim($path, '/');
    $base = base_path();
    if ($path === '') {
        return ($base === '' ? '/' : $base . '/');
    }
    return ($base === '' ? '' : $base) . '/' . $path;
}

function asset(string $path): string
{
    if ($path === '') {
        return '';
    }
    if (preg_match('#^https?://#i', $path)) {
        return $path;
    }
    return url(ltrim($path, '/'));
}

function current_query(array $overrides = []): string
{
    $query = $_GET;
    foreach ($overrides as $key => $value) {
        if ($value === null) {
            unset($query[$key]);
        } else {
            $query[$key] = $value;
        }
    }
    return $query ? ('?' . http_build_query($query)) : '';
}

function lang_switch_url(): string
{
    $other = lang() === 'fr' ? 'en' : 'fr';
    $script = basename($_SERVER['SCRIPT_NAME'] ?? 'index.php');
    return url($script) . current_query(['lang' => $other]);
}

function csrf_token(): string
{
    if (empty($_SESSION['csrf_token'])) {
        $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
    }
    return $_SESSION['csrf_token'];
}

function csrf_field(): string
{
    return '<input type="hidden" name="csrf_token" value="' . e(csrf_token()) . '">';
}

function csrf_verify(): bool
{
    $token = $_POST['csrf_token'] ?? '';
    return is_string($token) && isset($_SESSION['csrf_token']) && hash_equals($_SESSION['csrf_token'], $token);
}

function flash_set(string $type, string $message): void
{
    $_SESSION['flash'] = ['type' => $type, 'message' => $message];
}

function flash_get(): ?array
{
    if (empty($_SESSION['flash'])) {
        return null;
    }
    $flash = $_SESSION['flash'];
    unset($_SESSION['flash']);
    return $flash;
}

function redirect(string $path): void
{
    header('Location: ' . $path);
    exit;
}

function slugify(string $text): string
{
    $text = iconv('UTF-8', 'ASCII//TRANSLIT//IGNORE', $text);
    $text = strtolower((string) $text);
    $text = preg_replace('/[^a-z0-9]+/', '-', $text);
    return trim((string) $text, '-') ?: 'item';
}

function setting(?array $settings, string $field): string
{
    if (!$settings) {
        return '';
    }
    return loc($settings, $field);
}

function site_settings(): array
{
    static $row = null;
    if ($row === null) {
        $stmt = db()->query('SELECT * FROM site_settings WHERE id = 1 LIMIT 1');
        $row = $stmt->fetch() ?: [];
    }
    return $row;
}

function fetch_all(string $sql, array $params = []): array
{
    $stmt = db()->prepare($sql);
    $stmt->execute($params);
    return $stmt->fetchAll();
}

function fetch_one(string $sql, array $params = []): ?array
{
    $stmt = db()->prepare($sql);
    $stmt->execute($params);
    $row = $stmt->fetch();
    return $row ?: null;
}

function whatsapp_link(string $message = ''): string
{
    $settings = site_settings();
    $number = preg_replace('/\D+/', '', (string) ($settings['whatsapp_number'] ?? ''));
    $href = 'https://wa.me/' . $number;
    if ($message !== '') {
        $href .= '?text=' . rawurlencode($message);
    }
    return $href;
}

function phone_href(string $phone): string
{
    return 'tel:' . preg_replace('/[^+\d]/', '', $phone);
}

function format_price($amount, string $currency, string $locale = ''): string
{
    $locale = $locale ?: lang();
    $amount = (float) $amount;
    if (strtoupper($currency) === 'USD') {
        $formatted = rtrim(rtrim(number_format($amount, 2, '.', ''), '0'), '.');
        return $locale === 'en' ? ('$' . $formatted) : ($formatted . ' $');
    }
    return number_format($amount, 0, ',', ' ') . ' ' . $currency;
}

function format_date(?string $value, bool $withTime = false): string
{
    if (!$value) {
        return '';
    }
    $ts = strtotime($value);
    if ($ts === false) {
        return $value;
    }
    if (lang() === 'en') {
        return $withTime ? date('j F Y, H:i', $ts) : date('j F Y', $ts);
    }
    $months = [1 => 'janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
    $out = date('j', $ts) . ' ' . $months[(int) date('n', $ts)] . ' ' . date('Y', $ts);
    if ($withTime) {
        $out .= ', ' . date('H:i', $ts);
    }
    return $out;
}

function upload_image(array $file, string $module): ?string
{
    if (($file['error'] ?? UPLOAD_ERR_NO_FILE) === UPLOAD_ERR_NO_FILE) {
        return null;
    }
    if (($file['error'] ?? UPLOAD_ERR_OK) !== UPLOAD_ERR_OK) {
        throw new RuntimeException(t('Le téléversement a échoué.', 'The upload failed.'));
    }
    if (($file['size'] ?? 0) > 5 * 1024 * 1024) {
        throw new RuntimeException(t('L’image dépasse 5 Mo.', 'The image exceeds 5 MB.'));
    }

    $allowedModules = ['destinations', 'packages', 'campaigns', 'gallery', 'regions', 'general'];
    if (!in_array($module, $allowedModules, true)) {
        throw new RuntimeException('Module de téléversement invalide.');
    }

    $finfo = new finfo(FILEINFO_MIME_TYPE);
    $mime = $finfo->file($file['tmp_name']);
    $map = [
        'image/jpeg' => 'jpg',
        'image/png' => 'png',
        'image/webp' => 'webp',
    ];
    if (!isset($map[$mime])) {
        throw new RuntimeException(t('Formats acceptés : JPG, PNG ou WebP.', 'Accepted formats: JPG, PNG or WebP.'));
    }

    $imageInfo = @getimagesize($file['tmp_name']);
    if ($imageInfo === false) {
        throw new RuntimeException(t('Le fichier n’est pas une image valide.', 'The file is not a valid image.'));
    }

    $dir = dirname(__DIR__) . '/assets/uploads/' . $module;
    if (!is_dir($dir) && !mkdir($dir, 0755, true) && !is_dir($dir)) {
        throw new RuntimeException('Impossible de créer le dossier de téléversement.');
    }

    $name = $module . '-' . date('YmdHis') . '-' . bin2hex(random_bytes(4)) . '.' . $map[$mime];
    $dest = $dir . '/' . $name;
    if (!move_uploaded_file($file['tmp_name'], $dest)) {
        throw new RuntimeException(t('Impossible d’enregistrer l’image.', 'Unable to save the image.'));
    }

    return 'assets/uploads/' . $module . '/' . $name;
}

function require_admin(): void
{
    if (empty($_SESSION['admin_id'])) {
        redirect(url('admin/login.php'));
    }

    $loginAt = (int) ($_SESSION['login_at'] ?? 0);
    if ($loginAt > 0 && (time() - $loginAt) > 28800) {
        unset($_SESSION['admin_id'], $_SESSION['login_at']);
        redirect(url('admin/login.php?timeout=1'));
    }
    $_SESSION['login_at'] = time();

    if (!current_admin()) {
        unset($_SESSION['admin_id'], $_SESSION['login_at']);
        redirect(url('admin/login.php'));
    }
}

function current_admin(): ?array
{
    if (empty($_SESSION['admin_id'])) {
        return null;
    }
    $user = fetch_one('SELECT id, name, email, role FROM users WHERE id = ? LIMIT 1', [$_SESSION['admin_id']]);
    if (!$user) {
        return null;
    }
    $role = strtolower(trim((string) ($user['role'] ?? '')));
    $user['role'] = $role === 'user' ? 'user' : 'admin';
    return $user;
}

function is_admin(): bool
{
    $user = current_admin();
    return $user && ($user['role'] ?? '') === 'admin';
}

function can_delete(): bool
{
    return is_admin();
}

function require_admin_role(): void
{
    require_admin();
    if (!is_admin()) {
        flash_set('error', 'Cette section est réservée aux administrateurs.');
        redirect(url('admin/dashboard.php'));
    }
}

function count_admins(): int
{
    return (int) fetch_one("SELECT COUNT(*) AS n FROM users WHERE role = 'admin'")['n'];
}

function post_string(string $key, int $max = 500): string
{
    $value = trim((string) ($_POST[$key] ?? ''));
    if (function_exists('mb_substr')) {
        return mb_substr($value, 0, $max);
    }
    return substr($value, 0, $max);
}

function is_valid_email(string $email): bool
{
    return (bool) filter_var($email, FILTER_VALIDATE_EMAIL);
}

function is_valid_phone(string $phone): bool
{
    return (bool) preg_match('/^[+\d][\d\s().-]{6,30}$/', $phone);
}

function active_nav(string $page): string
{
    $script = basename($_SERVER['SCRIPT_NAME'] ?? '');
    return $script === $page ? 'page' : 'false';
}
