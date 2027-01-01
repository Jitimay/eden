<?php
declare(strict_types=1);
require __DIR__ . '/_init.php';

$adminTitle = 'Paramètres du site';
$adminPage = 'settings';
$settings = fetch_one('SELECT * FROM site_settings WHERE id = 1') ?: [];

$fields = [
    'agency_name' => 'Nom de l’agence',
    'slogan' => 'Slogan (FR)',
    'slogan_en' => 'Slogan (EN)',
    'hero_eyebrow' => 'Surtitre hero (FR)',
    'hero_eyebrow_en' => 'Surtitre hero (EN)',
    'hero_title' => 'Titre hero (FR)',
    'hero_title_en' => 'Titre hero (EN)',
    'hero_subtitle' => 'Sous-titre hero (FR)',
    'hero_subtitle_en' => 'Sous-titre hero (EN)',
    'about_title' => 'Titre à propos (FR)',
    'about_title_en' => 'Titre à propos (EN)',
    'about_description' => 'Présentation (FR)',
    'about_description_en' => 'Présentation (EN)',
    'vision' => 'Vision (FR)',
    'vision_en' => 'Vision (EN)',
    'signature' => 'Signature (FR)',
    'signature_en' => 'Signature (EN)',
    'contact_intro' => 'Intro contact (FR)',
    'contact_intro_en' => 'Intro contact (EN)',
    'private_intro' => 'Intro voyages privés (FR)',
    'private_intro_en' => 'Intro voyages privés (EN)',
    'address' => 'Adresse',
    'phone_1' => 'Téléphone 1',
    'phone_2' => 'Téléphone 2',
    'email' => 'E-mail',
    'whatsapp_number' => 'WhatsApp (chiffres uniquement)',
    'google_maps_url' => 'Lien Google Maps',
    'maps_embed_url' => 'URL d’intégration de la carte',
    'facebook_url' => 'Facebook',
    'instagram_url' => 'Instagram',
    'linkedin_url' => 'LinkedIn',
    'x_url' => 'X',
    'tiktok_url' => 'TikTok',
];
for ($i = 1; $i <= 4; $i++) {
    $fields['benefit_' . $i . '_title'] = 'Atout ' . $i . ' titre (FR)';
    $fields['benefit_' . $i . '_title_en'] = 'Atout ' . $i . ' titre (EN)';
    $fields['benefit_' . $i . '_text'] = 'Atout ' . $i . ' texte (FR)';
    $fields['benefit_' . $i . '_text_en'] = 'Atout ' . $i . ' texte (EN)';
}

$long = ['hero_subtitle', 'hero_subtitle_en', 'about_description', 'about_description_en', 'vision', 'vision_en', 'contact_intro', 'contact_intro_en', 'private_intro', 'private_intro_en', 'benefit_1_text', 'benefit_1_text_en', 'benefit_2_text', 'benefit_2_text_en', 'benefit_3_text', 'benefit_3_text_en', 'benefit_4_text', 'benefit_4_text_en'];

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (!csrf_verify()) {
        flash_set('error', 'Jeton CSRF invalide.');
        redirect(url('admin/settings.php'));
    }
    try {
        $data = [];
        foreach (array_keys($fields) as $name) {
            $data[$name] = trim((string) ($_POST[$name] ?? ''));
        }
        $hero = upload_image($_FILES['hero_image'] ?? ['error' => UPLOAD_ERR_NO_FILE], 'general');
        $about = upload_image($_FILES['about_image'] ?? ['error' => UPLOAD_ERR_NO_FILE], 'gallery');
        $data['hero_image'] = $hero ?: ($settings['hero_image'] ?? '');
        $data['about_image'] = $about ?: ($settings['about_image'] ?? '');

        $sets = [];
        $params = [];
        foreach ($data as $col => $value) {
            $sets[] = '`' . $col . '` = ?';
            $params[] = $value;
        }
        db()->prepare('UPDATE site_settings SET ' . implode(', ', $sets) . ' WHERE id = 1')->execute($params);
        flash_set('success', 'Paramètres enregistrés.');
    } catch (Throwable $e) {
        flash_set('error', $e->getMessage());
    }
    redirect(url('admin/settings.php'));
}

require __DIR__ . '/includes/header.php';
?>
<form class="admin-form" method="post" enctype="multipart/form-data">
  <?= csrf_field() ?>
  <?php foreach ($fields as $name => $label): ?>
    <label><?= e($label) ?>
      <?php if (in_array($name, $long, true)): ?>
        <textarea name="<?= e($name) ?>" rows="4"><?= e((string) ($settings[$name] ?? '')) ?></textarea>
      <?php else: ?>
        <input type="text" name="<?= e($name) ?>" value="<?= e((string) ($settings[$name] ?? '')) ?>">
      <?php endif; ?>
    </label>
  <?php endforeach; ?>
  <label>Image hero
    <?php if (!empty($settings['hero_image'])): ?><img src="<?= e(asset($settings['hero_image'])) ?>" alt="" style="max-width:280px"><?php endif; ?>
    <input type="file" name="hero_image" accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp">
  </label>
  <label>Image à propos
    <?php if (!empty($settings['about_image'])): ?><img src="<?= e(asset($settings['about_image'])) ?>" alt="" style="max-width:280px"><?php endif; ?>
    <input type="file" name="about_image" accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp">
  </label>
  <button class="button solid" type="submit">Enregistrer</button>
</form>
<?php require __DIR__ . '/includes/footer.php'; ?>
