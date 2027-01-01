<?php
declare(strict_types=1);
require __DIR__ . '/includes/bootstrap.php';

$slug = trim((string) ($_GET['slug'] ?? ''));
$destination = $slug !== '' ? fetch_one('SELECT * FROM burundi_destinations WHERE slug = ? AND is_active = 1 LIMIT 1', [$slug]) : null;
if (!$destination) {
    http_response_code(404);
    $pageTitle = t('Destination introuvable', 'Destination not found');
    $pageId = 'destinations';
    require __DIR__ . '/includes/header.php';
    echo '<section class="section"><h1>' . e($pageTitle) . '</h1><a class="text-link" href="' . e(url('destinations.php')) . '">← ' . e(t('Découvrir le Burundi', 'Discover Burundi')) . '</a></section>';
    require __DIR__ . '/includes/footer.php';
    exit;
}

$pageTitle = loc($destination, 'name');
$pageId = 'destinations';
require __DIR__ . '/includes/header.php';
?>
<section class="section">
  <a class="text-link" href="<?= e(url('destinations.php')) ?>">← <?= e(t('Découvrir le Burundi', 'Discover Burundi')) ?></a>
  <h1><?= e(loc($destination, 'name')) ?></h1>
  <?php if (!empty($destination['province'])): ?>
    <p class="eyebrow"><?= e($destination['province']) ?></p>
  <?php endif; ?>
  <p class="lead"><?= e(loc($destination, 'short_description')) ?></p>
  <?php if (!empty($destination['image'])): ?>
    <div class="cards">
      <figure class="picture">
        <img src="<?= e(asset($destination['image'])) ?>" alt="<?= e(loc($destination, 'name')) ?>">
      </figure>
    </div>
  <?php endif; ?>
  <?php if (loc($destination, 'full_description') !== ''): ?>
    <p class="multiline"><?= e(loc($destination, 'full_description')) ?></p>
  <?php endif; ?>
  <?php if (!empty($destination['photo_credit'])): ?>
    <p><small><?= e($destination['photo_credit']) ?></small></p>
  <?php endif; ?>
  <div class="actions">
    <a class="button solid" href="<?= e(url('voyages-prives.php')) ?>"><?= e(t('Planifier un voyage privé', 'Plan a private trip')) ?></a>
  </div>
</section>
<?php require __DIR__ . '/includes/footer.php'; ?>
