<?php
declare(strict_types=1);
$settings = $settings ?? site_settings();
$agencyName = $settings['agency_name'] ?? 'Eden Global Travels';
$socials = [
    'Facebook' => $settings['facebook_url'] ?? '',
    'Instagram' => $settings['instagram_url'] ?? '',
    'LinkedIn' => $settings['linkedin_url'] ?? '',
    'X' => $settings['x_url'] ?? '',
    'TikTok' => $settings['tiktok_url'] ?? '',
];
$credits = fetch_all('SELECT name, name_en, photo_credit FROM burundi_destinations WHERE is_active = 1 AND photo_credit <> \'\' ORDER BY display_order, id');
?>
  </main>
  <footer class="footer">
    <div class="footer-inner">
      <div class="footer-main">
        <section class="footer-brand">
          <div class="footer-identity">
            <a class="brand-logo" href="<?= e(url('index.php')) ?>">
              <img src="<?= e(asset('assets/img/eden-logo.png')) ?>" alt="<?= e(t('Logo de ', 'Logo of ') . $agencyName) ?>" width="2748" height="1625">
            </a>
            <strong><?= e($agencyName) ?></strong>
          </div>
          <p><?= e(setting($settings, 'signature')) ?></p>
        </section>
        <section>
          <h2 class="footer-heading"><?= e(t('Contactez-nous', 'Contact us')) ?></h2>
          <address class="agency-address footer-contact">
            <?php if (!empty($settings['address'])): ?>
              <span class="multiline"><?= e($settings['address']) ?></span>
            <?php endif; ?>
            <?php if (!empty($settings['phone_1'])): ?>
              <a href="<?= e(phone_href($settings['phone_1'])) ?>"><?= e($settings['phone_1']) ?></a>
            <?php endif; ?>
            <?php if (!empty($settings['phone_2'])): ?>
              <a href="<?= e(phone_href($settings['phone_2'])) ?>"><?= e($settings['phone_2']) ?></a>
            <?php endif; ?>
            <?php if (!empty($settings['email'])): ?>
              <a href="mailto:<?= e($settings['email']) ?>"><?= e($settings['email']) ?></a>
            <?php endif; ?>
            <?php if (!empty($settings['google_maps_url'])): ?>
              <a href="<?= e($settings['google_maps_url']) ?>"><?= e(t('Ouvrir dans Google Maps', 'Open in Google Maps')) ?></a>
            <?php endif; ?>
          </address>
        </section>
        <nav class="footer-navigation" aria-labelledby="footer-navigation-title">
          <h2 class="footer-heading" id="footer-navigation-title"><?= e(t('Liens utiles', 'Useful links')) ?></h2>
          <ul>
            <li><a href="<?= e(url('services.php')) ?>"><?= e(t('Nos services', 'Our Services')) ?></a></li>
            <li><a href="<?= e(url('circuits.php')) ?>"><?= e(t('Circuits pour deux', 'Tours for two')) ?></a></li>
            <li><a href="<?= e(url('contact.php')) ?>"><?= e(t('Contact', 'Contact')) ?></a></li>
            <li><a href="<?= e(url('page.php?slug=conditions')) ?>"><?= e(t('Conditions de réservation', 'Booking terms')) ?></a></li>
            <li><a href="<?= e(url('page.php?slug=confidentialite')) ?>"><?= e(t('Confidentialité', 'Privacy')) ?></a></li>
          </ul>
        </nav>
      </div>
      <nav class="footer-social" aria-labelledby="footer-social-title">
        <h2 class="footer-heading" id="footer-social-title"><?= e(t('Suivez Eden', 'Follow Eden')) ?></h2>
        <ul>
          <?php foreach ($socials as $label => $href): ?>
            <?php if ($href): ?>
              <li><a href="<?= e($href) ?>"><?= e($label) ?> <span aria-hidden="true">↗</span></a></li>
            <?php endif; ?>
          <?php endforeach; ?>
        </ul>
      </nav>
      <?php if ($credits): ?>
        <details class="footer-photo-credit">
          <summary><?= e(t('Crédits photo', 'Photo credits')) ?></summary>
          <p><?= e(t('Photos provenant de Wikimedia Commons, redimensionnées et converties au format WebP.', 'Photos from Wikimedia Commons, resized and converted to WebP.')) ?></p>
          <ul>
            <?php foreach ($credits as $credit): ?>
              <li><?= e(loc($credit, 'name')) ?> — <?= e($credit['photo_credit']) ?></li>
            <?php endforeach; ?>
          </ul>
        </details>
      <?php endif; ?>
    </div>
  </footer>
  <dialog class="eden-view" id="eden-view" aria-label="<?= e(t('Galerie', 'Gallery')) ?>">
    <div class="eden-full"><img alt="" id="eden-view-image"></div>
    <div class="eden-controls">
      <button type="button" data-gallery-prev aria-label="<?= e(t('Précédente', 'Previous')) ?>">←</button>
      <span id="eden-view-caption" aria-live="polite"></span>
      <button type="button" data-gallery-next aria-label="<?= e(t('Suivante', 'Next')) ?>">→</button>
      <button type="button" data-gallery-close aria-label="<?= e(t('Fermer', 'Close')) ?>">×</button>
    </div>
  </dialog>
  <script src="<?= e(asset('assets/js/site.js')) ?>"></script>
</body>
</html>
