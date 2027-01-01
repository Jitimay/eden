<?php
declare(strict_types=1);
require __DIR__ . '/includes/bootstrap.php';
require __DIR__ . '/includes/partials-packages.php';

$pageTitle = t('Découvrir le Burundi', 'Discover Burundi');
$pageId = 'destinations';
$destinations = fetch_all('SELECT * FROM burundi_destinations WHERE is_active = 1 ORDER BY display_order, id');

require __DIR__ . '/includes/header.php';
?>
<section class="section">
  <h1><?= e($pageTitle) ?></h1>
  <?php render_destinations($destinations, true); ?>
</section>
<?php require __DIR__ . '/includes/footer.php'; ?>
