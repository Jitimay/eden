<?php
declare(strict_types=1);

function render_inquiry_form(string $type, array $options = []): void
{
    $packageId = $options['package_id'] ?? '';
    $interest = $options['interest'] ?? '';
    $subject = $options['subject'] ?? '';
    $guests = (int) ($options['guests'] ?? 1);
    $partner = !empty($options['partner']);
    ?>
    <form class="form" method="post" action="<?= e(url('inquiry.php')) ?>">
      <?= csrf_field() ?>
      <input type="hidden" name="type" value="<?= e($type) ?>">
      <input type="hidden" name="redirect" value="<?= e($_SERVER['REQUEST_URI'] ?? url('index.php')) ?>">
      <?php if ($packageId !== ''): ?>
        <input type="hidden" name="package_or_region_id" value="<?= e((string) $packageId) ?>">
      <?php endif; ?>
      <?php if ($interest !== '' && $type !== 'voyage_prive'): ?>
        <input type="hidden" name="interest" value="<?= e($interest) ?>">
      <?php endif; ?>
      <?php if ($type === 'voyage_prive'): ?>
        <label><?= e(t('Type de groupe', 'Group type')) ?>
          <select name="group">
            <option value="family"<?= $partner ? '' : ' selected' ?>><?= e(t('Famille', 'Family')) ?></option>
            <option value="company"><?= e(t('Entreprise', 'Company')) ?></option>
            <option value="partner"<?= $partner ? ' selected' : '' ?>><?= e(t('Partenaire de voyage', 'Travel partner')) ?></option>
            <option value="other"><?= e(t('Autre groupe', 'Other group')) ?></option>
          </select>
        </label>
        <label><?= e(t('Dates souhaitées', 'Preferred dates')) ?><input name="travel_date" required maxlength="160"></label>
        <label><?= e(t('Expérience souhaitée', 'Experience of interest')) ?><input name="interest" value="<?= e($interest) ?>" required maxlength="200"></label>
        <label><?= e(t('Besoins de transport', 'Transport needs')) ?><input name="transport" required maxlength="160"></label>
        <label><?= e(t('Nombre de personnes', 'Number of guests')) ?><input type="number" min="1" max="1000" name="passengers_count" value="<?= (int) $guests ?>" required></label>
      <?php endif; ?>
      <?php if ($type === 'devis_circuit'): ?>
        <label><?= e(t('Dates souhaitées', 'Preferred dates')) ?><input name="travel_date" maxlength="160"></label>
        <label><?= e(t('Nombre de personnes', 'Number of guests')) ?><input type="number" min="1" max="50" name="passengers_count" value="<?= (int) $guests ?>" required></label>
      <?php endif; ?>
      <?php if ($type === 'billetterie'): ?>
        <label><?= e(t('Date de voyage', 'Travel date')) ?><input name="travel_date" maxlength="160"></label>
        <label><?= e(t('Nombre de passagers', 'Number of passengers')) ?><input type="number" min="1" max="50" name="passengers_count" value="1" required></label>
      <?php endif; ?>
      <label><?= e(t('Nom complet', 'Full name')) ?><input name="full_name" autocomplete="name" required minlength="2" maxlength="120"></label>
      <label><?= e(t('E-mail', 'Email')) ?><input type="email" name="email" autocomplete="email" maxlength="190"></label>
      <label><?= e(t('Téléphone', 'Phone')) ?><input name="phone" autocomplete="tel" maxlength="60"></label>
      <?php if ($type === 'contact' && $subject !== ''): ?>
        <label><?= e(t('Service souhaité', 'Service of interest')) ?><input name="subject" maxlength="120" value="<?= e($subject) ?>"></label>
      <?php endif; ?>
      <label><?= e($type === 'contact' ? t('Message', 'Message') : t('Informations complémentaires (facultatif)', 'Additional details (optional)')) ?>
        <textarea name="message" rows="4" maxlength="3000"<?= $type === 'contact' ? ' required minlength="5"' : '' ?>></textarea>
      </label>
      <button class="button solid" type="submit"><?= e(t('Envoyer', 'Send')) ?></button>
    </form>
    <?php
}
