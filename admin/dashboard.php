<?php
declare(strict_types=1);
require __DIR__ . '/_init.php';

$adminTitle = 'Tableau de bord';
$adminPage = 'dashboard';
$newInquiries = (int) fetch_one("SELECT COUNT(*) AS n FROM inquiries WHERE status = 'nouveau'")['n'];
$activePackages = (int) fetch_one('SELECT COUNT(*) AS n FROM couple_packages WHERE is_active = 1')['n'];
$usersCount = (int) fetch_one('SELECT COUNT(*) AS n FROM users')['n'];
$next = fetch_one("SELECT * FROM departures WHERE status = 'upcoming' ORDER BY departure_date ASC LIMIT 1");
$latest = fetch_all('SELECT * FROM inquiries ORDER BY created_at DESC LIMIT 8');

require __DIR__ . '/includes/header.php';
?>
<div class="admin-cards">
  <div class="admin-card"><span>Demandes non lues</span><strong><?= $newInquiries ?></strong></div>
  <div class="admin-card"><span>Circuits actifs</span><strong><?= $activePackages ?></strong></div>
  <div class="admin-card"><span>Prochain départ</span><strong><?= $next ? e(format_date($next['departure_date'])) : 'Aucun' ?></strong></div>
  <?php if (is_admin()): ?>
    <div class="admin-card"><span>Utilisateurs</span><strong><?= $usersCount ?></strong></div>
  <?php endif; ?>
</div>
<h2>Dernières demandes</h2>
<table class="admin-table">
  <thead><tr><th>Date</th><th>Type</th><th>Nom</th><th>Statut</th></tr></thead>
  <tbody>
  <?php foreach ($latest as $row): ?>
    <tr>
      <td><?= e($row['created_at']) ?></td>
      <td><?= e($row['type']) ?></td>
      <td><a href="<?= e(url('admin/inquiries.php?id=' . $row['id'])) ?>"><?= e($row['full_name']) ?></a></td>
      <td><?= e($row['status']) ?></td>
    </tr>
  <?php endforeach; ?>
  <?php if (!$latest): ?><tr><td colspan="4">Aucune demande pour le moment.</td></tr><?php endif; ?>
  </tbody>
</table>
<?php require __DIR__ . '/includes/footer.php'; ?>
