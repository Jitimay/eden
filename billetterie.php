<?php
declare(strict_types=1);
require __DIR__ . '/includes/bootstrap.php';
require __DIR__ . '/includes/inquiry-form.php';

$pageTitle = t('Demande de billet', 'Ticket request');
$pageId = 'services';
require __DIR__ . '/includes/header.php';
?>
<section class="section split form-page">
  <div>
    <h1><?= e($pageTitle) ?></h1>
    <p class="lead"><?= e(t('Indiquez votre trajet, vos dates et le nombre de passagers. L’équipe Eden vous répond avec les disponibilités.', 'Share your route, dates and passenger count. The Eden team will reply with availability.')) ?></p>
  </div>
  <?php render_inquiry_form('billetterie'); ?>
</section>
<?php require __DIR__ . '/includes/footer.php'; ?>
