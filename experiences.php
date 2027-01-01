<?php
declare(strict_types=1);
require __DIR__ . '/includes/bootstrap.php';
require __DIR__ . '/includes/gallery.php';
require __DIR__ . '/includes/inquiry-form.php';

$slug = trim((string) ($_GET['slug'] ?? ''));
$campaign = $slug !== '' ? fetch_one('SELECT * FROM campaigns WHERE slug = ? LIMIT 1', [$slug]) : null;

if ($slug !== '' && !$campaign) {
    http_response_code(404);
    $pageTitle = t('Expérience introuvable', 'Experience not found');
    $pageId = 'experiences';
    require __DIR__ . '/includes/header.php';
    echo '<section class="section"><h1>' . e($pageTitle) . '</h1></section>';
    require __DIR__ . '/includes/footer.php';
    exit;
}

if ($campaign) {
    $pageTitle = loc($campaign, 'title');
    $pageId = 'experiences';
    $gallery = gallery_by_ids_order(['press.webp', 'signing.webp']);
    require __DIR__ . '/includes/header.php';
    ?>
    <article class="section">
      <a class="text-link" href="<?= e(url('experiences.php')) ?>">← <?= e(t('Expériences', 'Experiences')) ?></a>
      <h1><?= e(loc($campaign, 'title')) ?></h1>
      <p class="lead"><?= e(loc($campaign, 'description')) ?></p>
      <?php if (!empty($campaign['image'])): ?>
        <figure class="picture"><img src="<?= e(asset($campaign['image'])) ?>" alt="<?= e(loc($campaign, 'title')) ?>"></figure>
      <?php endif; ?>
      <?php if ($campaign['slug'] === 'adventure-brunch-karera'): ?>
        <section class="detail">
          <h2><?= e(t('Les coulisses de la campagne', 'Behind the campaign')) ?></h2>
          <p><?= e(t('Rencontre avec la presse et séance de signature autour d’Adventure Brunch Karera.', 'A press event and signing for Adventure Brunch Karera.')) ?></p>
          <?php render_gallery($gallery); ?>
        </section>
      <?php endif; ?>
    </article>
    <?php
    require __DIR__ . '/includes/footer.php';
    exit;
}

$pageTitle = t('Expériences', 'Experiences');
$pageId = 'experiences';
$departures = fetch_all("SELECT * FROM departures WHERE status = 'upcoming' ORDER BY departure_date ASC, display_order ASC");
$campaigns = fetch_all('SELECT * FROM campaigns ORDER BY display_order, id');
require __DIR__ . '/includes/header.php';
?>
<section class="section">
  <h1><?= e($pageTitle) ?></h1>
  <?php if ($departures): ?>
    <div class="cards">
      <?php foreach ($departures as $departure): ?>
        <article class="card">
          <?php if (!empty($departure['image'])): ?>
            <figure class="picture"><img src="<?= e(asset($departure['image'])) ?>" alt="<?= e(loc($departure, 'title')) ?>"></figure>
          <?php endif; ?>
          <div class="card-body">
            <p class="eyebrow"><?= e((int) $departure['spots_available'] > 0 ? t('Places disponibles', 'Spots available') : t('Complet', 'Sold out')) ?></p>
            <h2><?= e(loc($departure, 'title')) ?></h2>
            <p><?= e(format_date($departure['departure_date'], true)) ?></p>
            <p><?= e(trim(loc($departure, 'destination') . ' · ' . format_price($departure['price'], $departure['currency']), ' ·')) ?></p>
            <p><?= e(loc($departure, 'description')) ?></p>
          </div>
        </article>
      <?php endforeach; ?>
    </div>
  <?php else: ?>
    <div class="empty">
      <p><?= e(t('Aucun départ à venir pour le moment. Envie de partir avec votre groupe ?', 'There are no upcoming departures right now. Want to go with your own group?')) ?></p>
      <a class="text-link" href="<?= e(url('voyages-prives.php')) ?>"><?= e(t('Planifier un voyage privé', 'Plan a private trip')) ?> ↗</a>
    </div>
  <?php endif; ?>

  <?php if ($campaigns): ?>
    <section class="detail">
      <h2><?= e(t('Campagnes & événements', 'Campaigns & events')) ?></h2>
      <div class="cards">
        <?php foreach ($campaigns as $item): ?>
          <article class="card">
            <?php if (!empty($item['image'])): ?>
              <figure class="picture"><img src="<?= e(asset($item['image'])) ?>" alt="<?= e(loc($item, 'title')) ?>"></figure>
            <?php endif; ?>
            <div class="card-body">
              <p class="eyebrow"><?= e(loc($item, 'badge_text')) ?></p>
              <h3><a href="<?= e(url('experiences.php?slug=' . rawurlencode($item['slug']))) ?>"><?= e(loc($item, 'title')) ?> ↗</a></h3>
              <p><?= e(loc($item, 'description')) ?></p>
            </div>
          </article>
        <?php endforeach; ?>
      </div>
    </section>
  <?php endif; ?>
</section>
<?php require __DIR__ . '/includes/footer.php'; ?>
