<?php
declare(strict_types=1);
require __DIR__ . '/includes/bootstrap.php';
require __DIR__ . '/includes/partials-packages.php';

$pageTitle = t('Circuits pour deux', 'Tours for two');
$pageId = 'packages';
$packages = fetch_all('SELECT * FROM couple_packages WHERE is_active = 1 ORDER BY display_order, id');

require __DIR__ . '/includes/header.php';
render_packages($packages, false);
require __DIR__ . '/includes/footer.php';
