<?php
declare(strict_types=1);
$admin = current_admin();
$flash = flash_get();
$adminPage = $adminPage ?? '';
?>
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title><?= e($adminTitle ?? 'Administration') ?> · Eden</title>
  <link rel="stylesheet" href="<?= e(asset('admin/assets/admin.css')) ?>">
</head>
<body class="admin-body">
  <aside class="admin-side">
    <a class="admin-brand" href="<?= e(url('admin/dashboard.php')) ?>">Eden Admin</a>
    <nav>
      <a href="<?= e(url('admin/dashboard.php')) ?>"<?= $adminPage === 'dashboard' ? ' aria-current="page"' : '' ?>>Tableau de bord</a>
      <a href="<?= e(url('admin/inquiries.php')) ?>"<?= $adminPage === 'inquiries' ? ' aria-current="page"' : '' ?>>Demandes</a>
      <a href="<?= e(url('admin/settings.php')) ?>"<?= $adminPage === 'settings' ? ' aria-current="page"' : '' ?>>Paramètres</a>
      <a href="<?= e(url('admin/departures.php')) ?>"<?= $adminPage === 'departures' ? ' aria-current="page"' : '' ?>>Départs</a>
      <a href="<?= e(url('admin/services.php')) ?>"<?= $adminPage === 'services' ? ' aria-current="page"' : '' ?>>Services</a>
      <a href="<?= e(url('admin/packages.php')) ?>"<?= $adminPage === 'packages' ? ' aria-current="page"' : '' ?>>Circuits</a>
      <a href="<?= e(url('admin/campaigns.php')) ?>"<?= $adminPage === 'campaigns' ? ' aria-current="page"' : '' ?>>Campagnes</a>
      <a href="<?= e(url('admin/destinations.php')) ?>"<?= $adminPage === 'destinations' ? ' aria-current="page"' : '' ?>>Destinations</a>
      <a href="<?= e(url('admin/gallery.php')) ?>"<?= $adminPage === 'gallery' ? ' aria-current="page"' : '' ?>>Galerie</a>
      <a href="<?= e(url('admin/regions.php')) ?>"<?= $adminPage === 'regions' ? ' aria-current="page"' : '' ?>>Régions</a>
      <a href="<?= e(url('admin/pages.php')) ?>"<?= $adminPage === 'pages' ? ' aria-current="page"' : '' ?>>Pages</a>
      <?php if (is_admin()): ?>
        <a href="<?= e(url('admin/users.php')) ?>"<?= $adminPage === 'users' ? ' aria-current="page"' : '' ?>>Utilisateurs</a>
      <?php endif; ?>
      <a href="<?= e(url('index.php')) ?>" target="_blank" rel="noopener">Voir le site</a>
      <a href="<?= e(url('admin/logout.php')) ?>">Déconnexion</a>
    </nav>
    <?php if ($admin): ?>
      <p class="admin-user"><?= e($admin['name']) ?><br><span class="admin-role"><?= e($admin['role'] === 'admin' ? 'Admin' : 'User') ?></span></p>
    <?php endif; ?>
  </aside>
  <div class="admin-main">
    <header class="admin-top">
      <h1><?= e($adminTitle ?? 'Administration') ?></h1>
    </header>
    <?php if ($flash): ?>
      <div class="admin-flash admin-flash-<?= e($flash['type']) ?>"><?= e($flash['message']) ?></div>
    <?php endif; ?>
