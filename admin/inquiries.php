<?php
declare(strict_types=1);
require __DIR__ . '/_init.php';

$adminTitle = 'Demandes clients';
$adminPage = 'inquiries';

if (isset($_GET['export']) && $_GET['export'] === 'csv') {
    $rows = fetch_all('SELECT * FROM inquiries ORDER BY created_at DESC');
    header('Content-Type: text/csv; charset=utf-8');
    header('Content-Disposition: attachment; filename="demandes-eden.csv"');
    $out = fopen('php://output', 'w');
    fprintf($out, chr(0xEF) . chr(0xBB) . chr(0xBF));
    fputcsv($out, ['id', 'type', 'package_or_region_id', 'full_name', 'email', 'phone', 'travel_date', 'passengers_count', 'message', 'status', 'created_at'], ';');
    foreach ($rows as $row) {
        fputcsv($out, [$row['id'], $row['type'], $row['package_or_region_id'], $row['full_name'], $row['email'], $row['phone'], $row['travel_date'], $row['passengers_count'], $row['message'], $row['status'], $row['created_at']], ';');
    }
    fclose($out);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (!csrf_verify()) {
        flash_set('error', 'Jeton CSRF invalide.');
        redirect(url('admin/inquiries.php'));
    }
    $id = (int) ($_POST['id'] ?? 0);
    $status = (string) ($_POST['status'] ?? '');
    if ($id && in_array($status, ['nouveau', 'en_cours', 'traite'], true)) {
        db()->prepare('UPDATE inquiries SET status = ? WHERE id = ?')->execute([$status, $id]);
        flash_set('success', 'Statut mis à jour.');
    }
    redirect(url('admin/inquiries.php?id=' . $id));
}

$filter = (string) ($_GET['status'] ?? '');
$sql = 'SELECT * FROM inquiries';
$params = [];
if (in_array($filter, ['nouveau', 'en_cours', 'traite'], true)) {
    $sql .= ' WHERE status = ?';
    $params[] = $filter;
}
$sql .= ' ORDER BY created_at DESC';
$rows = fetch_all($sql, $params);
$current = isset($_GET['id']) ? fetch_one('SELECT * FROM inquiries WHERE id = ?', [(int) $_GET['id']]) : null;

require __DIR__ . '/includes/header.php';
?>
<p class="admin-actions">
  <a href="<?= e(url('admin/inquiries.php')) ?>">Toutes</a>
  <a href="<?= e(url('admin/inquiries.php?status=nouveau')) ?>">Nouvelles</a>
  <a href="<?= e(url('admin/inquiries.php?status=en_cours')) ?>">En cours</a>
  <a href="<?= e(url('admin/inquiries.php?status=traite')) ?>">Traitées</a>
  <a class="solid" href="<?= e(url('admin/inquiries.php?export=csv')) ?>">Export CSV</a>
</p>

<?php if ($current): ?>
  <article class="admin-card" style="margin-bottom:1.2rem">
    <h2><?= e($current['full_name']) ?></h2>
    <p><strong>Type :</strong> <?= e($current['type']) ?></p>
    <p><strong>E-mail :</strong> <?= e($current['email']) ?> · <strong>Téléphone :</strong> <?= e($current['phone']) ?></p>
    <p><strong>Date :</strong> <?= e($current['travel_date']) ?> · <strong>Personnes :</strong> <?= e((string) $current['passengers_count']) ?></p>
    <p class="multiline"><?= nl2br(e($current['message'])) ?></p>
    <form method="post" class="admin-form">
      <?= csrf_field() ?>
      <input type="hidden" name="id" value="<?= (int) $current['id'] ?>">
      <label>Statut
        <select name="status">
          <?php foreach (['nouveau' => 'Nouveau', 'en_cours' => 'En cours', 'traite' => 'Traité'] as $value => $label): ?>
            <option value="<?= e($value) ?>"<?= $current['status'] === $value ? ' selected' : '' ?>><?= e($label) ?></option>
          <?php endforeach; ?>
        </select>
      </label>
      <button class="button solid" type="submit">Mettre à jour</button>
    </form>
  </article>
<?php endif; ?>

<table class="admin-table">
  <thead><tr><th>Date</th><th>Type</th><th>Nom</th><th>Contact</th><th>Statut</th></tr></thead>
  <tbody>
  <?php foreach ($rows as $row): ?>
    <tr>
      <td><?= e($row['created_at']) ?></td>
      <td><?= e($row['type']) ?></td>
      <td><a href="<?= e(url('admin/inquiries.php?id=' . $row['id'])) ?>"><?= e($row['full_name']) ?></a></td>
      <td><?= e($row['email'] ?: $row['phone']) ?></td>
      <td><?= e($row['status']) ?></td>
    </tr>
  <?php endforeach; ?>
  <?php if (!$rows): ?><tr><td colspan="5">Aucune demande.</td></tr><?php endif; ?>
  </tbody>
</table>
<?php require __DIR__ . '/includes/footer.php'; ?>
