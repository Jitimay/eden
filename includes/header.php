<?php
declare(strict_types=1);

$settings = site_settings();
$agencyName = $settings['agency_name'] ?? 'Eden Global Travels';
$pageTitle = $pageTitle ?? $agencyName;
$pageId = $pageId ?? 'home';
$isHome = $pageId === 'home';
$flash = flash_get();
$otherLang = lang() === 'fr' ? 'en' : 'fr';
$navExplore = [
    ['experiences.php', t('Expériences', 'Experiences')],
    ['circuits.php', t('Circuits pour deux', 'Tours for two')],
    ['destinations.php', t('Découvrir le Burundi', 'Discover Burundi')],
    ['voyages-monde.php', t('Voyages dans le monde', 'Worldwide travel')],
];
$navAgency = [
    ['a-propos.php', t('À propos', 'About')],
    ['services.php', t('Nos services', 'Our Services')],
    ['contact.php', t('Contact', 'Contact')],
    ['voyages-prives.php?group=partner', t('Partenariats', 'Partnerships')],
];
?>
<!DOCTYPE html>
<html lang="<?= e(lang()) ?>">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title><?= e($pageTitle) ?> · <?= e($agencyName) ?></title>
  <meta name="description" content="<?= e(setting($settings, 'hero_subtitle')) ?>">
  <link rel="icon" href="<?= e(asset('assets/img/eden-logo.png')) ?>">
  <link rel="stylesheet" href="<?= e(asset('assets/css/site.css')) ?>">
</head>
<body>
  <a class="skip" href="#main"><?= e(t('Aller au contenu', 'Skip to content')) ?></a>
  <header class="header<?= $isHome ? ' header-home' : '' ?>">
    <div class="header-inner">
      <a class="brand-logo" href="<?= e(url('index.php')) ?>" aria-label="<?= e($agencyName) ?>">
        <img src="<?= e(asset('assets/img/eden-logo.png')) ?>" alt="<?= e(t('Logo de ', 'Logo of ') . $agencyName) ?>" width="2748" height="1625">
      </a>
      <nav class="desktop-nav" aria-label="<?= e(t('Navigation principale', 'Main navigation')) ?>">
        <div class="header-group">
          <button type="button" class="header-trigger" aria-expanded="false" aria-controls="header-panel-0">
            <?= e(t('Explorer', 'Explore')) ?><span class="header-chevron" aria-hidden="true"></span>
          </button>
          <div id="header-panel-0" class="header-panel" hidden>
            <?php foreach ($navExplore as $item): ?>
              <a href="<?= e(url($item[0])) ?>"<?= active_nav(strtok($item[0], '?')) === 'page' ? ' aria-current="page"' : '' ?>><?= e($item[1]) ?></a>
            <?php endforeach; ?>
          </div>
        </div>
        <div class="header-group">
          <button type="button" class="header-trigger" aria-expanded="false" aria-controls="header-panel-1">
            <?= e(t('Notre agence', 'Our agency')) ?><span class="header-chevron" aria-hidden="true"></span>
          </button>
          <div id="header-panel-1" class="header-panel" hidden>
            <?php foreach ($navAgency as $item): ?>
              <a href="<?= e(url($item[0])) ?>"><?= e($item[1]) ?></a>
            <?php endforeach; ?>
          </div>
        </div>
        <a class="header-private" href="<?= e(url('voyages-prives.php')) ?>"<?= $pageId === 'private' ? ' aria-current="page"' : '' ?>>
          <?= e(t('Planifier un voyage privé', 'Plan a private trip')) ?> <span aria-hidden="true">↗</span>
        </a>
      </nav>
      <div class="header-actions">
        <a class="language" href="<?= e(lang_switch_url()) ?>" hreflang="<?= e($otherLang) ?>" lang="<?= e($otherLang) ?>">
          <?= $otherLang === 'en' ? 'English' : 'Français' ?>
        </a>
      </div>
      <details class="mobile-nav">
        <summary>Menu</summary>
        <nav aria-label="<?= e(t('Navigation principale', 'Main navigation')) ?>">
          <?php foreach (array_merge($navExplore, $navAgency) as $item): ?>
            <a href="<?= e(url($item[0])) ?>"><?= e($item[1]) ?></a>
          <?php endforeach; ?>
          <a href="<?= e(url('voyages-prives.php')) ?>"><?= e(t('Planifier un voyage privé', 'Plan a private trip')) ?></a>
        </nav>
      </details>
    </div>
  </header>
  <main id="main">
    <?php if ($flash): ?>
      <div class="section" style="padding-bottom:0">
        <div class="notice" role="status"><?= e($flash['message']) ?></div>
      </div>
    <?php endif; ?>
