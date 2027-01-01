<?php
declare(strict_types=1);
require __DIR__ . '/includes/bootstrap.php';
require __DIR__ . '/includes/inquiry-form.php';

$settings = site_settings();
$pageTitle = t('Contact', 'Contact');
$pageId = 'contact';
$serviceSlug = trim((string) ($_GET['service'] ?? ''));
$service = $serviceSlug !== '' ? fetch_one('SELECT * FROM services WHERE slug = ? AND is_active = 1 LIMIT 1', [$serviceSlug]) : null;
$socials = [
    'Facebook' => $settings['facebook_url'] ?? '',
    'Instagram' => $settings['instagram_url'] ?? '',
    'LinkedIn' => $settings['linkedin_url'] ?? '',
    'X' => $settings['x_url'] ?? '',
    'TikTok' => $settings['tiktok_url'] ?? '',
];
require __DIR__ . '/includes/header.php';
?>
<section class="section contact-page">
  <header class="contact-intro">
    <h1><?= e($pageTitle) ?></h1>
    <p class="lead"><?= e(setting($settings, 'contact_intro')) ?></p>
  </header>
  <div class="contact-layout">
    <section class="contact-message">
      <h2><?= e(t('Écrivez-nous', 'Send us a message')) ?></h2>
      <?php render_inquiry_form('contact', ['subject' => $service ? loc($service, 'title') : '']); ?>
    </section>
    <aside class="contact-office">
      <h2><?= e(t('Notre agence', 'Our office')) ?></h2>
      <address class="agency-address">
        <strong><?= e($settings['agency_name']) ?></strong>
        <?php if (!empty($settings['address'])): ?><p class="multiline"><?= e($settings['address']) ?></p><?php endif; ?>
        <div class="contact-direct">
          <?php if (!empty($settings['phone_1'])): ?><a href="<?= e(phone_href($settings['phone_1'])) ?>"><?= e($settings['phone_1']) ?></a><?php endif; ?>
          <?php if (!empty($settings['phone_2'])): ?><a href="<?= e(phone_href($settings['phone_2'])) ?>"><?= e($settings['phone_2']) ?></a><?php endif; ?>
          <?php if (!empty($settings['email'])): ?><a href="mailto:<?= e($settings['email']) ?>"><?= e($settings['email']) ?></a><?php endif; ?>
        </div>
      </address>
      <nav class="contact-social" aria-label="<?= e(t('Réseaux sociaux', 'Social media')) ?>">
        <?php foreach ($socials as $label => $href): ?>
          <?php if ($href): ?><a href="<?= e($href) ?>"><?= e($label) ?> <span aria-hidden="true">↗</span></a><?php endif; ?>
        <?php endforeach; ?>
      </nav>
    </aside>
  </div>
  <section class="contact-location">
    <div class="destination-heading">
      <h2><?= e(t('Nous trouver', 'Find us')) ?></h2>
      <?php if (!empty($settings['google_maps_url'])): ?>
        <a class="button quiet" href="<?= e($settings['google_maps_url']) ?>"><?= e(t('Ouvrir dans Google Maps', 'Open in Google Maps')) ?> <span aria-hidden="true">↗</span></a>
      <?php endif; ?>
    </div>
    <?php if (!empty($settings['maps_embed_url'])): ?>
      <iframe class="contact-map" title="<?= e(t('Carte du bureau Eden Global Travels', 'Map of the Eden Global Travels office')) ?>"
        src="<?= e($settings['maps_embed_url']) ?>" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
    <?php endif; ?>
  </section>
</section>
<?php require __DIR__ . '/includes/footer.php'; ?>
