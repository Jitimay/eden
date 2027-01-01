<?php
declare(strict_types=1);
require dirname(__DIR__) . '/includes/bootstrap.php';

if (!empty($_SESSION['admin_id'])) {
    redirect(url('admin/dashboard.php'));
}

$error = '';
if (isset($_GET['timeout'])) {
    $error = 'Votre session a expiré. Reconnectez-vous.';
}
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (!csrf_verify()) {
        $error = 'Session expirée. Réessayez.';
    } else {
        $email = post_string('email', 190);
        $password = (string) ($_POST['password'] ?? '');
        $user = fetch_one('SELECT * FROM users WHERE email = ? LIMIT 1', [$email]);
        if ($user && password_verify($password, $user['password_hash'])) {
            session_regenerate_id(true);
            $_SESSION['admin_id'] = (int) $user['id'];
            $_SESSION['login_at'] = time();
            redirect(url('admin/dashboard.php'));
        }
        $error = 'Identifiants incorrects.';
    }
}
?>
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Connexion · Eden Admin</title>
  <link rel="stylesheet" href="<?= e(asset('admin/assets/admin.css')) ?>">
</head>
<body>
  <div class="login-wrap">
    <form class="login-card admin-form" method="post">
      <h1>Connexion</h1>
      <?php if ($error): ?><p><?= e($error) ?></p><?php endif; ?>
      <?= csrf_field() ?>
      <label>E-mail <input type="email" name="email" required></label>
      <label>Mot de passe <input type="password" name="password" required></label>
      <button class="button solid" type="submit">Se connecter</button>
    </form>
  </div>
</body>
</html>
