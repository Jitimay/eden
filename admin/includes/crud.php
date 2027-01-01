<?php
declare(strict_types=1);

function admin_modules(): array
{
    return [
        'departures' => [
            'table' => 'departures',
            'title' => 'Départs',
            'page' => 'departures',
            'order' => 'display_order ASC, departure_date ASC, id ASC',
            'upload' => 'general',
            'image' => 'image',
            'list' => ['title', 'destination', 'departure_date', 'status', 'spots_available'],
            'fields' => [
                ['title', 'Titre (FR)', 'text'],
                ['title_en', 'Titre (EN)', 'text'],
                ['destination', 'Destination (FR)', 'text'],
                ['destination_en', 'Destination (EN)', 'text'],
                ['departure_date', 'Date de départ', 'datetime'],
                ['return_date', 'Date de retour', 'datetime'],
                ['spots_available', 'Places disponibles', 'number'],
                ['price', 'Prix', 'number'],
                ['currency', 'Devise', 'text'],
                ['status', 'Statut', 'select', ['upcoming' => 'À venir', 'past' => 'Passé', 'cancelled' => 'Annulé']],
                ['description', 'Description (FR)', 'textarea'],
                ['description_en', 'Description (EN)', 'textarea'],
                ['image', 'Image', 'image'],
                ['display_order', 'Ordre', 'number'],
            ],
        ],
        'services' => [
            'table' => 'services',
            'title' => 'Services',
            'page' => 'services',
            'order' => 'display_order ASC, id ASC',
            'upload' => 'general',
            'image' => 'icon_or_image',
            'list' => ['title', 'slug', 'display_order', 'is_active'],
            'fields' => [
                ['title', 'Titre (FR)', 'text'],
                ['title_en', 'Titre (EN)', 'text'],
                ['slug', 'Slug', 'text'],
                ['short_description', 'Résumé (FR)', 'textarea'],
                ['short_description_en', 'Résumé (EN)', 'textarea'],
                ['full_description', 'Description (FR)', 'textarea'],
                ['full_description_en', 'Description (EN)', 'textarea'],
                ['icon_or_image', 'Icône ou image', 'image'],
                ['display_order', 'Ordre', 'number'],
                ['is_active', 'Actif', 'checkbox'],
            ],
        ],
        'packages' => [
            'table' => 'couple_packages',
            'title' => 'Circuits pour deux',
            'page' => 'packages',
            'order' => 'display_order ASC, id ASC',
            'upload' => 'packages',
            'image' => 'image',
            'list' => ['title', 'price', 'is_featured', 'display_order', 'is_active'],
            'fields' => [
                ['title', 'Titre (FR)', 'text'],
                ['title_en', 'Titre (EN)', 'text'],
                ['slug', 'Slug', 'text'],
                ['price', 'Prix', 'number'],
                ['currency', 'Devise', 'text'],
                ['duration_text', 'Durée (FR)', 'text'],
                ['duration_text_en', 'Durée (EN)', 'text'],
                ['highlights', 'Points forts (FR)', 'textarea'],
                ['highlights_en', 'Points forts (EN)', 'textarea'],
                ['included_items', 'Inclus (FR)', 'textarea'],
                ['included_items_en', 'Inclus (EN)', 'textarea'],
                ['image', 'Image', 'image'],
                ['whatsapp_message', 'Message WhatsApp (FR)', 'textarea'],
                ['whatsapp_message_en', 'Message WhatsApp (EN)', 'textarea'],
                ['is_featured', 'Mis en avant', 'checkbox'],
                ['display_order', 'Ordre', 'number'],
                ['is_active', 'Actif', 'checkbox'],
            ],
        ],
        'campaigns' => [
            'table' => 'campaigns',
            'title' => 'Campagnes',
            'page' => 'campaigns',
            'order' => 'display_order ASC, id ASC',
            'upload' => 'campaigns',
            'image' => 'image',
            'list' => ['title', 'event_date', 'status', 'display_order'],
            'fields' => [
                ['title', 'Titre (FR)', 'text'],
                ['title_en', 'Titre (EN)', 'text'],
                ['slug', 'Slug', 'text'],
                ['event_date', 'Date', 'date'],
                ['badge_text', 'Badge (FR)', 'text'],
                ['badge_text_en', 'Badge (EN)', 'text'],
                ['description', 'Description (FR)', 'textarea'],
                ['description_en', 'Description (EN)', 'textarea'],
                ['image', 'Image', 'image'],
                ['status', 'Statut', 'select', ['active' => 'Active', 'past' => 'Passée']],
                ['display_order', 'Ordre', 'number'],
            ],
        ],
        'destinations' => [
            'table' => 'burundi_destinations',
            'title' => 'Destinations',
            'page' => 'destinations',
            'order' => 'display_order ASC, id ASC',
            'upload' => 'destinations',
            'image' => 'image',
            'list' => ['name', 'province', 'display_order', 'is_active'],
            'fields' => [
                ['name', 'Nom (FR)', 'text'],
                ['name_en', 'Nom (EN)', 'text'],
                ['slug', 'Slug', 'text'],
                ['province', 'Province', 'text'],
                ['short_description', 'Résumé (FR)', 'textarea'],
                ['short_description_en', 'Résumé (EN)', 'textarea'],
                ['full_description', 'Description (FR)', 'textarea'],
                ['full_description_en', 'Description (EN)', 'textarea'],
                ['image', 'Image', 'image'],
                ['photo_credit', 'Crédit photo', 'text'],
                ['display_order', 'Ordre', 'number'],
                ['is_active', 'Actif', 'checkbox'],
            ],
        ],
        'gallery' => [
            'table' => 'agency_gallery',
            'title' => 'Galerie',
            'page' => 'gallery',
            'order' => 'display_order ASC, id ASC',
            'upload' => 'gallery',
            'image' => 'image',
            'list' => ['caption', 'category', 'display_order'],
            'fields' => [
                ['caption', 'Légende (FR)', 'text'],
                ['caption_en', 'Légende (EN)', 'text'],
                ['image', 'Image', 'image'],
                ['category', 'Catégorie', 'select', ['office' => 'Bureau', 'team' => 'Équipe', 'events' => 'Événements']],
                ['display_order', 'Ordre', 'number'],
            ],
        ],
        'regions' => [
            'table' => 'world_regions',
            'title' => 'Régions du monde',
            'page' => 'regions',
            'order' => 'display_order ASC, id ASC',
            'upload' => 'regions',
            'image' => 'image',
            'list' => ['name', 'slug', 'display_order', 'is_active'],
            'fields' => [
                ['name', 'Nom (FR)', 'text'],
                ['name_en', 'Nom (EN)', 'text'],
                ['slug', 'Slug', 'text'],
                ['tagline', 'Accroche (FR)', 'text'],
                ['tagline_en', 'Accroche (EN)', 'text'],
                ['description', 'Description (FR)', 'textarea'],
                ['description_en', 'Description (EN)', 'textarea'],
                ['image', 'Image', 'image'],
                ['display_order', 'Ordre', 'number'],
                ['is_active', 'Actif', 'checkbox'],
            ],
        ],
        'pages' => [
            'table' => 'pages',
            'title' => 'Pages',
            'page' => 'pages',
            'order' => 'id ASC',
            'upload' => 'general',
            'image' => '',
            'list' => ['title', 'slug', 'updated_at'],
            'fields' => [
                ['slug', 'Slug', 'text'],
                ['title', 'Titre (FR)', 'text'],
                ['title_en', 'Titre (EN)', 'text'],
                ['content', 'Contenu (FR)', 'textarea'],
                ['content_en', 'Contenu (EN)', 'textarea'],
            ],
        ],
    ];
}

function admin_handle_crud(string $key): void
{
    $modules = admin_modules();
    if (!isset($modules[$key])) {
        http_response_code(404);
        exit('Module inconnu');
    }
    $mod = $modules[$key];
    $table = $mod['table'];
    $self = url('admin/' . $key . '.php');

    if ($_SERVER['REQUEST_METHOD'] === 'POST') {
        if (!csrf_verify()) {
            flash_set('error', 'Jeton CSRF invalide.');
            redirect($self);
        }
        $action = (string) ($_POST['action'] ?? '');
        try {
            if ($action === 'delete') {
                if (!can_delete()) {
                    throw new RuntimeException('Vous n’avez pas le droit de supprimer.');
                }
                $id = (int) ($_POST['id'] ?? 0);
                db()->prepare('DELETE FROM `' . $table . '` WHERE id = ?')->execute([$id]);
                flash_set('success', 'Élément supprimé.');
            } elseif ($action === 'move') {
                $id = (int) ($_POST['id'] ?? 0);
                $dir = ($_POST['dir'] ?? '') === 'up' ? -1 : 1;
                $row = fetch_one('SELECT id, display_order FROM `' . $table . '` WHERE id = ?', [$id]);
                if ($row && isset($row['display_order'])) {
                    db()->prepare('UPDATE `' . $table . '` SET display_order = ? WHERE id = ?')
                        ->execute([(int) $row['display_order'] + $dir, $id]);
                }
                flash_set('success', 'Ordre mis à jour.');
            } elseif ($action === 'save') {
                admin_save_row($mod);
                flash_set('success', 'Enregistrement effectué.');
            }
        } catch (Throwable $e) {
            flash_set('error', $e->getMessage());
        }
        redirect($self . (isset($_POST['id']) && $action === 'save' ? '?edit=' . (int) $_POST['id'] : ''));
    }

    $editId = isset($_GET['edit']) ? (int) $_GET['edit'] : 0;
    $creating = isset($_GET['new']);
    $row = $editId ? fetch_one('SELECT * FROM `' . $table . '` WHERE id = ?', [$editId]) : null;
    $rows = fetch_all('SELECT * FROM `' . $table . '` ORDER BY ' . $mod['order']);

    $adminTitle = $mod['title'];
    $adminPage = $mod['page'];
    require __DIR__ . '/header.php';

    if ($creating || $row) {
        admin_render_form($mod, $row ?: []);
    } else {
        echo '<p><a class="button solid" href="' . e($self) . '?new=1">Ajouter</a></p>';
        echo '<table class="admin-table"><thead><tr>';
        if (!empty($mod['image'])) {
            echo '<th>Image</th>';
        }
        foreach ($mod['list'] as $col) {
            echo '<th>' . e($col) . '</th>';
        }
        echo '<th>Actions</th></tr></thead><tbody>';
        foreach ($rows as $item) {
            echo '<tr>';
            if (!empty($mod['image'])) {
                $src = $item[$mod['image']] ?? '';
                echo '<td>' . ($src ? '<img src="' . e(asset($src)) . '" alt="">' : '') . '</td>';
            }
            foreach ($mod['list'] as $col) {
                echo '<td>' . e((string) ($item[$col] ?? '')) . '</td>';
            }
            echo '<td class="admin-actions">';
            echo '<a href="' . e($self) . '?edit=' . (int) $item['id'] . '">Modifier</a>';
            if (in_array('display_order', array_column($mod['fields'], 0), true)) {
                echo '<form method="post">' . csrf_field() . '<input type="hidden" name="action" value="move"><input type="hidden" name="id" value="' . (int) $item['id'] . '"><input type="hidden" name="dir" value="up"><button type="submit">Monter</button></form>';
                echo '<form method="post">' . csrf_field() . '<input type="hidden" name="action" value="move"><input type="hidden" name="id" value="' . (int) $item['id'] . '"><button type="submit">Descendre</button></form>';
            }
            if (can_delete()) {
                echo '<form method="post" onsubmit="return confirm(\'Supprimer cet élément ?\')">' . csrf_field() . '<input type="hidden" name="action" value="delete"><input type="hidden" name="id" value="' . (int) $item['id'] . '"><button type="submit">Supprimer</button></form>';
            }
            echo '</td></tr>';
        }
        echo '</tbody></table>';
    }

    require __DIR__ . '/footer.php';
}

function admin_save_row(array $mod): void
{
    $table = $mod['table'];
    $id = (int) ($_POST['id'] ?? 0);
    $data = [];

    foreach ($mod['fields'] as $field) {
        $name = $field[0];
        $type = $field[2];
        if ($type === 'image') {
            continue;
        }
        if ($type === 'checkbox') {
            $data[$name] = isset($_POST[$name]) ? 1 : 0;
            continue;
        }
        if ($type === 'password') {
            continue;
        }
        $value = trim((string) ($_POST[$name] ?? ''));
        if ($type === 'number') {
            $data[$name] = $value === '' ? 0 : $value;
        } elseif ($type === 'datetime') {
            $data[$name] = $value === '' ? null : str_replace('T', ' ', $value) . (strlen($value) === 16 ? ':00' : '');
        } elseif ($type === 'date') {
            $data[$name] = $value === '' ? null : $value;
        } else {
            $data[$name] = $value;
        }
    }

    if (isset($data['slug']) && $data['slug'] === '') {
        $source = $data['title'] ?? $data['name'] ?? 'item';
        $data['slug'] = slugify((string) $source);
    }

    if (!empty($mod['image']) && !empty($_FILES[$mod['image']])) {
        $uploaded = upload_image($_FILES[$mod['image']], $mod['upload']);
        if ($uploaded) {
            $data[$mod['image']] = $uploaded;
        } elseif ($id) {
            $current = fetch_one('SELECT `' . $mod['image'] . '` FROM `' . $table . '` WHERE id = ?', [$id]);
            $data[$mod['image']] = $current[$mod['image']] ?? '';
        } else {
            $data[$mod['image']] = '';
        }
    }

    if ($id > 0) {
        $sets = [];
        $params = [];
        foreach ($data as $col => $value) {
            $sets[] = '`' . $col . '` = ?';
            $params[] = $value;
        }
        $params[] = $id;
        db()->prepare('UPDATE `' . $table . '` SET ' . implode(', ', $sets) . ' WHERE id = ?')->execute($params);
        $_POST['id'] = $id;
    } else {
        $cols = array_keys($data);
        $placeholders = implode(', ', array_fill(0, count($cols), '?'));
        $sql = 'INSERT INTO `' . $table . '` (`' . implode('`, `', $cols) . '`) VALUES (' . $placeholders . ')';
        db()->prepare($sql)->execute(array_values($data));
        $_POST['id'] = (int) db()->lastInsertId();
    }
}

function admin_render_form(array $mod, array $row): void
{
    $self = url('admin/' . $mod['page'] . '.php');
    echo '<p><a href="' . e($self) . '">← Retour à la liste</a></p>';
    echo '<form class="admin-form" method="post" enctype="multipart/form-data">';
    echo csrf_field();
    echo '<input type="hidden" name="action" value="save">';
    echo '<input type="hidden" name="id" value="' . (int) ($row['id'] ?? 0) . '">';
    foreach ($mod['fields'] as $field) {
        $name = $field[0];
        $label = $field[1];
        $type = $field[2];
        $value = $row[$name] ?? '';
        echo '<label>' . e($label);
        if ($type === 'textarea') {
            echo '<textarea name="' . e($name) . '" rows="5">' . e((string) $value) . '</textarea>';
        } elseif ($type === 'select') {
            echo '<select name="' . e($name) . '">';
            foreach ($field[3] as $opt => $optLabel) {
                echo '<option value="' . e((string) $opt) . '"' . ((string) $value === (string) $opt ? ' selected' : '') . '>' . e($optLabel) . '</option>';
            }
            echo '</select>';
        } elseif ($type === 'checkbox') {
            echo '<input type="checkbox" name="' . e($name) . '" value="1"' . (!empty($value) ? ' checked' : '') . '>';
        } elseif ($type === 'image') {
            if ($value) {
                echo '<img src="' . e(asset((string) $value)) . '" alt="" style="max-width:220px;height:auto">';
            }
            echo '<input type="file" name="' . e($name) . '" accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp">';
        } elseif ($type === 'datetime') {
            $formatted = $value ? date('Y-m-d\TH:i', strtotime((string) $value)) : '';
            echo '<input type="datetime-local" name="' . e($name) . '" value="' . e($formatted) . '">';
        } elseif ($type === 'password') {
            echo '<input type="password" name="password" autocomplete="new-password">';
        } else {
            $inputType = $type === 'number' ? 'number' : ($type === 'date' ? 'date' : 'text');
            $step = $type === 'number' ? ' step="any"' : '';
            echo '<input type="' . $inputType . '"' . $step . ' name="' . e($name) . '" value="' . e((string) $value) . '">';
        }
        echo '</label>';
    }
    echo '<button class="button solid" type="submit">Enregistrer</button>';
    echo '</form>';
}
