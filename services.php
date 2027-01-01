<?php
declare(strict_types=1);
require __DIR__ . '/includes/bootstrap.php';
require __DIR__ . '/includes/partials-packages.php';

$pageTitle = t('Nos services', 'Our Services');
$pageId = 'services';
$services = fetch_all('SELECT * FROM services WHERE is_active = 1 ORDER BY display_order, id');
require __DIR__ . '/includes/header.php';
?>
<section class="section">
  <h1><?= e($pageTitle) ?></h1>
  <?php render_services($services, true); ?>
</section>
<?php require __DIR__ . '/includes/footer.php'; ?>
