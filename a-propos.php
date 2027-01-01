<?php
declare(strict_types=1);
require __DIR__ . '/includes/bootstrap.php';
require __DIR__ . '/includes/gallery.php';

$settings = site_settings();
$pageTitle = t('À propos', 'About');
$pageId = 'about';
$team = gallery_by_ids_order(['team.webp']);
$beach = gallery_by_ids_order(['beach.webp', 'athletes.webp', 'volleyball.webp']);
$award = gallery_by_ids_order(['signing.webp', 'award.webp']);
require __DIR__ . '/includes/header.php';
?>
<article class="section">
  <p class="eyebrow"><?= e(setting($settings, 'slogan')) ?></p>
  <h1><?= e($pageTitle) ?></h1>
  <h2><?= e(setting($settings, 'about_title')) ?></h2>
  <div class="split eden-intro">
    <p class="lead multiline"><?= e(setting($settings, 'about_description')) ?></p>
    <?php render_gallery($team, true); ?>
  </div>
  <section class="detail" id="events">
    <h2><?= e(t('Eden en action', 'Eden in Action')) ?></h2>
    <p class="eyebrow"><?= e(t('Tournoi de beach-volley', 'Beach volleyball tournament')) ?></p>
    <?php render_gallery($beach); ?>
    <h3 class="eden-sub"><?= e(t('Signature et remise de distinction', 'Signing and award presentation')) ?></h3>
    <?php render_gallery($award); ?>
  </section>
  <section class="detail">
    <h2><?= e(t('Pourquoi voyager avec nous', 'Why travel with us')) ?></h2>
    <ul class="agency-cards">
      <?php for ($i = 1; $i <= 4; $i++): ?>
        <li>
          <h3><?= e(setting($settings, 'benefit_' . $i . '_title')) ?></h3>
          <p><?= e(setting($settings, 'benefit_' . $i . '_text')) ?></p>
        </li>
      <?php endfor; ?>
    </ul>
  </section>
  <section class="detail">
    <h2><?= e(t('Notre vision', 'Our Vision')) ?></h2>
    <p class="lead multiline"><?= e(setting($settings, 'vision')) ?></p>
  </section>
  <div class="actions">
    <a class="button solid" href="<?= e(url('services.php')) ?>"><?= e(t('Nos services', 'Our Services')) ?></a>
    <a class="button quiet" href="<?= e(url('contact.php')) ?>"><?= e(t('Contactez-nous', 'Contact us')) ?></a>
  </div>
</article>
<?php require __DIR__ . '/includes/footer.php'; ?>
