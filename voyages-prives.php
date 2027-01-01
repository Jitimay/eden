<?php
declare(strict_types=1);
require __DIR__ . '/includes/bootstrap.php';
require __DIR__ . '/includes/inquiry-form.php';

$settings = site_settings();
$partner = (($_GET['group'] ?? '') === 'partner');
$packageSlug = trim((string) ($_GET['package'] ?? ''));
$regionSlug = trim((string) ($_GET['region'] ?? ''));
$package = $packageSlug !== '' ? fetch_one('SELECT * FROM couple_packages WHERE slug = ? AND is_active = 1 LIMIT 1', [$packageSlug]) : null;
$region = $regionSlug !== '' ? fetch_one('SELECT * FROM world_regions WHERE slug = ? AND is_active = 1 LIMIT 1', [$regionSlug]) : null;
$interest = $package ? loc($package, 'title') : ($region ? loc($region, 'name') : '');
$relatedId = $package ? $package['id'] : ($region ? $region['id'] : '');
$pageTitle = $partner ? t('Partenariats', 'Partnerships') : t('Voyages privés', 'Private trips');
$pageId = 'private';
require __DIR__ . '/includes/header.php';
?>
<section class="section split form-page">
  <div>
    <h1><?= e($pageTitle) ?></h1>
    <p class="lead"><?= e($partner
        ? t('Vous représentez une agence, un voyagiste ou une communauté de voyageurs ? Parlez-nous du projet que vous aimeriez organiser au Burundi.', 'Represent a travel agency, tour operator, or travel community? Tell us what you’d like to organize in Burundi.')
        : setting($settings, 'private_intro')) ?></p>
  </div>
  <?php render_inquiry_form($package ? 'devis_circuit' : 'voyage_prive', [
      'package_id' => $relatedId,
      'interest' => $interest,
      'guests' => $package ? 2 : 1,
      'partner' => $partner,
  ]); ?>
</section>
<?php require __DIR__ . '/includes/footer.php'; ?>
