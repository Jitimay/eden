<?php
declare(strict_types=1);
require __DIR__ . '/includes/bootstrap.php';
require __DIR__ . '/includes/partials-packages.php';

$pageTitle = t('Voyages dans le monde', 'Worldwide travel');
$pageId = 'world';
$regions = fetch_all('SELECT * FROM world_regions WHERE is_active = 1 ORDER BY display_order, id');
require __DIR__ . '/includes/header.php';
?>
<section class="section">
  <h1><?= e($pageTitle) ?></h1>
</section>
<?php render_regions($regions); ?>
<?php require __DIR__ . '/includes/footer.php'; ?>
