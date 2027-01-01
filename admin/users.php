<?php
declare(strict_types=1);
require __DIR__ . '/_init.php';
require_admin_role();

$adminTitle = 'Utilisateurs';
$adminPage = 'users';
$current = current_admin();
$editing = null;
$error = '';

if (isset($_GET['id'])) {
    $editing = fetch_one('SELECT id, name, email, role, created_at FROM users WHERE id = ? LIMIT 1', [(int) $_GET['id']]);
    if ($editing) {
        $editing['role'] = (($editing['role'] ?? '') === 'user') ? 'user' : 'admin';
    }
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (!csrf_verify()) {
        flash_set('error', 'Jeton CSRF invalide.');
        redirect(url('admin/users.php'));
    }

    $action = (string) ($_POST['action'] ?? '');
    $userId = (int) ($_POST['id'] ?? 0);
    $name = post_string('name', 120);
    $email = strtolower(post_string('email', 190));
    $password = (string) ($_POST['password'] ?? '');
    $passwordConfirm = (string) ($_POST['password_confirm'] ?? '');
    $role = (string) ($_POST['role'] ?? 'user');
    if (!in_array($role, ['admin', 'user'], true)) {
        $role = 'user';
    }

    try {
        if ($action === 'create' || $action === 'update') {
            if ($name === '' || strlen($name) < 2) {
                throw new RuntimeException('Indiquez le nom de l’utilisateur.');
            }
            if (!is_valid_email($email)) {
                throw new RuntimeException('Adresse e-mail invalide.');
            }
            $duplicate = fetch_one('SELECT id FROM users WHERE email = ? AND id <> ? LIMIT 1', [$email, $userId]);
            if ($duplicate) {
                throw new RuntimeException('Cet e-mail est déjà utilisé.');
            }

            if ($action === 'create') {
                if ($password === '') {
                    throw new RuntimeException('Le mot de passe est obligatoire.');
                }
                if (strlen($password) < 8) {
                    throw new RuntimeException('Le mot de passe doit contenir au moins 8 caractères.');
                }
                if ($password !== $passwordConfirm) {
                    throw new RuntimeException('Les mots de passe ne correspondent pas.');
                }
                db()->prepare('INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)')
                    ->execute([$name, $email, password_hash($password, PASSWORD_DEFAULT), $role]);
                flash_set('success', 'Utilisateur créé.');
            } else {
                if ($userId < 1) {
                    throw new RuntimeException('Utilisateur introuvable.');
                }
                $existing = fetch_one('SELECT id, role FROM users WHERE id = ? LIMIT 1', [$userId]);
                if (!$existing) {
                    throw new RuntimeException('Utilisateur introuvable.');
                }
                if ($existing['role'] === 'admin' && $role !== 'admin' && count_admins() <= 1) {
                    throw new RuntimeException('Impossible de rétrograder le dernier administrateur.');
                }
                if ($password !== '') {
                    if (strlen($password) < 8) {
                        throw new RuntimeException('Le mot de passe doit contenir au moins 8 caractères.');
                    }
                    if ($password !== $passwordConfirm) {
                        throw new RuntimeException('Les mots de passe ne correspondent pas.');
                    }
                    db()->prepare('UPDATE users SET name = ?, email = ?, role = ?, password_hash = ? WHERE id = ?')
                        ->execute([$name, $email, $role, password_hash($password, PASSWORD_DEFAULT), $userId]);
                } else {
                    db()->prepare('UPDATE users SET name = ?, email = ?, role = ? WHERE id = ?')
                        ->execute([$name, $email, $role, $userId]);
                }
                flash_set('success', 'Utilisateur mis à jour.');
            }
            redirect(url('admin/users.php'));
        }

        if ($action === 'delete') {
            if (!can_delete()) {
                throw new RuntimeException('Vous n’avez pas le droit de supprimer un utilisateur.');
            }
            if ($userId < 1) {
                throw new RuntimeException('Utilisateur introuvable.');
            }
            if ($userId === (int) ($current['id'] ?? 0)) {
                throw new RuntimeException('Vous ne pouvez pas supprimer votre propre compte.');
            }
            $target = fetch_one('SELECT id, role FROM users WHERE id = ? LIMIT 1', [$userId]);
            if (!$target) {
                throw new RuntimeException('Utilisateur introuvable.');
            }
            if ($target['role'] === 'admin' && count_admins() <= 1) {
                throw new RuntimeException('Impossible de supprimer le dernier administrateur.');
            }
            db()->prepare('DELETE FROM users WHERE id = ?')->execute([$userId]);
            flash_set('success', 'Utilisateur supprimé.');
            redirect(url('admin/users.php'));
        }
    } catch (Throwable $e) {
        $error = $e->getMessage();
        if ($action === 'update' && $userId > 0) {
            $editing = [
                'id' => $userId,
                'name' => $name,
                'email' => $email,
                'role' => $role,
            ];
        }
    }
}

$users = fetch_all('SELECT id, name, email, role, created_at FROM users ORDER BY created_at DESC, id DESC');
require __DIR__ . '/includes/header.php';
?>
<?php if ($error): ?>
  <div class="admin-flash admin-flash-error"><?= e($error) ?></div>
<?php endif; ?>

<p class="admin-lead">Gérez les comptes du back-office. Un <strong>Admin</strong> peut tout modifier et supprimer. Un <strong>User</strong> peut gérer le contenu, sans supprimer ni administrer les comptes.</p>

<section class="admin-panel">
  <h2>Liste des utilisateurs</h2>
  <table class="admin-table">
    <thead>
      <tr>
        <th>Nom</th>
        <th>E-mail</th>
        <th>Rôle</th>
        <th>Créé le</th>
        <th>Actions</th>
      </tr>
    </thead>
    <tbody>
    <?php if (!$users): ?>
      <tr><td colspan="5">Aucun utilisateur.</td></tr>
    <?php else: ?>
      <?php foreach ($users as $row): ?>
        <?php $role = (($row['role'] ?? '') === 'user') ? 'user' : 'admin'; ?>
        <tr>
          <td><?= e($row['name']) ?></td>
          <td><?= e($row['email']) ?></td>
          <td><span class="badge badge-<?= e($role) ?>"><?= $role === 'admin' ? 'Admin' : 'User' ?></span></td>
          <td><?= e(date('d/m/Y H:i', strtotime((string) $row['created_at']))) ?></td>
          <td class="admin-actions">
            <a href="<?= e(url('admin/users.php?id=' . (int) $row['id'])) ?>">Modifier</a>
            <?php if (can_delete() && (int) $row['id'] !== (int) ($current['id'] ?? 0)): ?>
              <form method="post" onsubmit="return confirm('Supprimer cet utilisateur ?');">
                <?= csrf_field() ?>
                <input type="hidden" name="action" value="delete">
                <input type="hidden" name="id" value="<?= (int) $row['id'] ?>">
                <button type="submit">Supprimer</button>
              </form>
            <?php endif; ?>
          </td>
        </tr>
      <?php endforeach; ?>
    <?php endif; ?>
    </tbody>
  </table>
</section>

<section class="admin-panel">
  <h2><?= $editing ? 'Modifier l’utilisateur' : 'Nouvel utilisateur' ?></h2>
  <form class="admin-form" method="post">
    <?= csrf_field() ?>
    <input type="hidden" name="action" value="<?= $editing ? 'update' : 'create' ?>">
    <?php if ($editing): ?>
      <input type="hidden" name="id" value="<?= (int) $editing['id'] ?>">
    <?php endif; ?>
    <div class="row">
      <label>Nom
        <input type="text" name="name" required minlength="2" maxlength="120" value="<?= e((string) ($editing['name'] ?? '')) ?>">
      </label>
      <label>E-mail
        <input type="email" name="email" required maxlength="190" value="<?= e((string) ($editing['email'] ?? '')) ?>">
      </label>
    </div>
    <div class="row">
      <label>Rôle
        <select name="role" required>
          <option value="admin"<?= (($editing['role'] ?? 'user') === 'admin') ? ' selected' : '' ?>>Admin</option>
          <option value="user"<?= (($editing['role'] ?? 'user') === 'user') ? ' selected' : '' ?>>User</option>
        </select>
      </label>
      <label>Mot de passe
        <input type="password" name="password" autocomplete="new-password"<?= $editing ? '' : ' required' ?>>
        <?php if ($editing): ?><small>Laissez vide pour conserver le mot de passe actuel.</small><?php endif; ?>
      </label>
    </div>
    <label>Confirmer le mot de passe
      <input type="password" name="password_confirm" autocomplete="new-password"<?= $editing ? '' : ' required' ?>>
    </label>
    <div class="admin-actions">
      <button class="button solid" type="submit">Enregistrer</button>
      <?php if ($editing): ?>
        <a href="<?= e(url('admin/users.php')) ?>">Annuler</a>
      <?php endif; ?>
    </div>
  </form>
</section>
<?php require __DIR__ . '/includes/footer.php'; ?>
