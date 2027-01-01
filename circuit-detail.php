<?php
declare(strict_types=1);
require __DIR__ . '/includes/bootstrap.php';
require __DIR__ . '/includes/inquiry-form.php';

$slug = trim((string) ($_GET['slug'] ?? ''));
$package = $slug !== '' ? fetch_one('SELECT * FROM couple_packages WHERE slug = ? AND is_active = 1 LIMIT 1', [$slug]) : null;
if (!$package) {
    http_response_code(404);
    $pageTitle = t('Circuit introuvable', 'Tour not found');
    $pageId = 'packages';
    require __DIR__ . '/includes/header.php';
    echo '<section class="section"><h1>' . e($pageTitle) . '</h1><a class="text-link" href="' . e(url('circuits.php')) . '">← ' . e(t('Circuits pour deux', 'Tours for two')) . '</a></section>';
    require __DIR__ . '/includes/footer.php';
    exit;
}

$name = loc($package, 'title');
$pageTitle = $name;
$pageId = 'packages';
$message = loc($package, 'whatsapp_message');
require __DIR__ . '/includes/header.php';
?>
<article class="section">
  <a class="text-link" href="<?= e(url('circuits.php')) ?>">← <?= e(t('Circuits pour deux', 'Tours for two')) ?></a>
  <h1><?= e($name) ?></h1>
  <p class="lead"><?= e(loc($package, 'highlights')) ?></p>
  <div class="split">
    <div class="tour-art">
      <img src="<?= e(asset($package['image'])) ?>" alt="<?= e($name) ?>" width="1200" height="1698">
    </div>
    <div>
      <p class="tour-price"><strong><?= e(format_price($package['price'], $package['currency'])) ?></strong> <?= e(t('pour deux', 'for two')) ?></p>
      <p><?= e(loc($package, 'duration_text')) ?></p>
      <p><?= e(loc($package, 'included_items')) ?></p>
      <div class="actions">
        <a class="button solid" href="#devis"><?= e(t('Demander un devis', 'Request a quote')) ?></a>
        <a class="text-link" href="<?= e(whatsapp_link($message)) ?>">WhatsApp ↗</a>
      </div>
    </div>
  </div>
  <section class="detail" id="devis">
    <h2><?= e(t('Demander un devis', 'Request a quote')) ?></h2>
    <?php render_inquiry_form('devis_circuit', ['package_id' => $package['id'], 'guests' => 2, 'interest' => $name]); ?>
  </section>
</article>
<?php require __DIR__ . '/includes/footer.php'; ?>
