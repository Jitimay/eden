<?php
declare(strict_types=1);
require __DIR__ . '/includes/bootstrap.php';
require __DIR__ . '/includes/gallery.php';
require __DIR__ . '/includes/partials-packages.php';

$settings = site_settings();
$pageTitle = t('Accueil', 'Home');
$pageId = 'home';

$next = fetch_one("SELECT * FROM departures WHERE status = 'upcoming' ORDER BY departure_date ASC, display_order ASC LIMIT 1");
$services = fetch_all('SELECT * FROM services WHERE is_active = 1 ORDER BY display_order, id LIMIT 2');
$packages = fetch_all('SELECT * FROM couple_packages WHERE is_active = 1 AND is_featured = 1 ORDER BY display_order, id LIMIT 3');
if (!$packages) {
    $packages = fetch_all('SELECT * FROM couple_packages WHERE is_active = 1 ORDER BY display_order, id LIMIT 3');
}
$campaign = fetch_one('SELECT * FROM campaigns ORDER BY display_order, id LIMIT 1');
$destinations = fetch_all('SELECT * FROM burundi_destinations WHERE is_active = 1 ORDER BY display_order, id LIMIT 6');
$regions = fetch_all('SELECT * FROM world_regions WHERE is_active = 1 ORDER BY display_order, id');
$officeGallery = gallery_by_ids_order(['office.webp']);
$actionGallery = gallery_by_ids_order(['press.webp', 'athletes.webp', 'volleyball.webp']);
$heroImage = $settings['hero_image'] ?: 'assets/uploads/campaigns/karera.webp';
$heroIsKarera = strpos($heroImage, 'karera') !== false;

require __DIR__ . '/includes/header.php';
?>
<section class="hero<?= $heroIsKarera ? ' hero-karera' : '' ?>">
  <div class="hero-copy">
    <p class="eyebrow hero-eyebrow"><?= e(setting($settings, 'hero_eyebrow')) ?></p>
    <h1><?= e(setting($settings, 'hero_title')) ?></h1>
    <p><?= e(setting($settings, 'hero_subtitle')) ?></p>
    <div class="actions">
      <a class="button solid" href="<?= e(url('experiences.php')) ?>"><?= e(t('Explorer les prochaines sorties', 'Explore upcoming experiences')) ?> <span aria-hidden="true">↗</span></a>
      <a class="button quiet" href="<?= e(url('voyages-prives.php')) ?>"><?= e(t('Planifier un voyage privé', 'Plan a private trip')) ?> <span aria-hidden="true">↗</span></a>
    </div>
  </div>
  <figure class="hero-picture">
    <img src="<?= e(asset($heroImage)) ?>" alt="<?= e(setting($settings, 'hero_title')) ?>">
  </figure>
</section>

<section class="section split">
  <div>
    <p class="eyebrow"><?= e(t('Le calendrier', 'The calendar')) ?></p>
    <h2><?= e(t('Prochain départ', 'Next departure')) ?></h2>
  </div>
  <?php if ($next): ?>
    <article class="card">
      <?php if (!empty($next['image'])): ?>
        <figure class="picture"><img src="<?= e(asset($next['image'])) ?>" alt="<?= e(loc($next, 'title')) ?>"></figure>
      <?php endif; ?>
      <div class="card-body">
        <p class="eyebrow"><?= e(t('Places disponibles', 'Spots available')) ?></p>
        <h3><a href="<?= e(url('experiences.php')) ?>"><?= e(loc($next, 'title')) ?> ↗</a></h3>
        <p><?= e(format_date($next['departure_date'], true)) ?></p>
        <p><?= e(trim(loc($next, 'destination') . ' · ' . format_price($next['price'], $next['currency']), ' ·')) ?></p>
      </div>
    </article>
  <?php else: ?>
    <div class="empty">
      <p><?= e(t('Aucun départ à venir pour le moment. Envie de partir avec votre groupe ?', 'There are no upcoming departures right now. Want to go with your own group?')) ?></p>
      <a class="text-link" href="<?= e(url('voyages-prives.php')) ?>"><?= e(t('Planifier un voyage privé', 'Plan a private trip')) ?> ↗</a>
    </div>
  <?php endif; ?>
</section>

<section class="section split eden-intro">
  <div>
    <p class="eyebrow"><?= e(setting($settings, 'slogan')) ?></p>
    <h2><?= e(setting($settings, 'about_title')) ?></h2>
    <p><?= e(setting($settings, 'about_description')) ?></p>
    <a class="text-link" href="<?= e(url('a-propos.php')) ?>"><?= e(t('À propos', 'About')) ?> ↗</a>
  </div>
  <?php render_gallery($officeGallery); ?>
</section>

<section class="section">
  <h2><?= e(t('Nos services', 'Our Services')) ?></h2>
  <?php render_services($services); ?>
  <div class="actions">
    <a class="button quiet" href="<?= e(url('services.php')) ?>"><?= e(t('Voir plus', 'See more')) ?> <span aria-hidden="true">↗</span></a>
  </div>
</section>

<?php render_packages($packages, true); ?>

<?php if ($campaign): ?>
<section class="section split">
  <div>
    <p class="eyebrow"><?= e(loc($campaign, 'badge_text')) ?></p>
    <h2><?= e(loc($campaign, 'title')) ?></h2>
  </div>
  <div>
    <p><?= e(loc($campaign, 'description')) ?></p>
    <a class="text-link" href="<?= e(url('experiences.php?slug=' . rawurlencode($campaign['slug']))) ?>"><?= e(t('Voir la campagne', 'View campaign')) ?> ↗</a>
  </div>
</section>
<?php endif; ?>

<section class="section">
  <div class="destination-heading">
    <h2><?= e(t('Découvrir le Burundi', 'Discover Burundi')) ?></h2>
    <a class="text-link" href="<?= e(url('destinations.php')) ?>"><?= e(t('Toutes les destinations', 'All destinations')) ?> ↗</a>
  </div>
  <?php render_destinations($destinations); ?>
</section>

<section class="section">
  <p class="eyebrow"><?= e(t('Vie de l’agence', 'Agency events')) ?></p>
  <h2><?= e(t('Eden en action', 'Eden in Action')) ?></h2>
  <?php render_gallery($actionGallery); ?>
  <div class="actions"><a class="text-link" href="<?= e(url('a-propos.php#events')) ?>"><?= e(t('Les événements en images', 'Explore our events')) ?> →</a></div>
</section>

<?php render_regions($regions); ?>
<?php require __DIR__ . '/includes/footer.php'; ?>
