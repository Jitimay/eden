<?php
declare(strict_types=1);
require __DIR__ . '/includes/bootstrap.php';

$slug = trim((string) ($_GET['slug'] ?? ''));
$page = $slug !== '' ? fetch_one('SELECT * FROM pages WHERE slug = ? LIMIT 1', [$slug]) : null;
if (!$page) {
    http_response_code(404);
    $pageTitle = t('Page introuvable', 'Page not found');
    $pageId = 'page';
    require __DIR__ . '/includes/header.php';
    echo '<section class="section readable"><h1>' . e($pageTitle) . '</h1></section>';
    require __DIR__ . '/includes/footer.php';
    exit;
}

$pageTitle = loc($page, 'title');
$pageId = 'page';
require __DIR__ . '/includes/header.php';
?>
<section class="section readable">
  <h1><?= e($pageTitle) ?></h1>
  <p class="lead multiline"><?= e(loc($page, 'content')) ?></p>
  <a class="text-link" href="<?= e(url('contact.php')) ?>"><?= e(t('Contact', 'Contact')) ?> ↗</a>
</section>
<?php require __DIR__ . '/includes/footer.php'; ?>
