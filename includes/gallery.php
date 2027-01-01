<?php
declare(strict_types=1);

function render_gallery(array $items, bool $eager = false): void
{
    if (!$items) {
        return;
    }
    $count = count($items);
    echo '<div class="eden-grid count-' . (int) $count . '" data-gallery>';
    foreach ($items as $i => $item) {
        $caption = loc($item, 'caption');
        $src = asset($item['image']);
        echo '<button type="button" data-gallery-item data-src="' . e($src) . '" data-caption="' . e($caption) . '">';
        echo '<img src="' . e($src) . '" alt="' . e($caption) . '" loading="' . ($eager && $i === 0 ? 'eager' : 'lazy') . '">';
        echo '<span aria-hidden="true">⤢</span>';
        echo '</button>';
    }
    echo '</div>';
}

function gallery_by_category(string $category, int $limit = 0): array
{
    $sql = 'SELECT * FROM agency_gallery WHERE category = ? ORDER BY display_order, id';
    if ($limit > 0) {
        $sql .= ' LIMIT ' . (int) $limit;
    }
    return fetch_all($sql, [$category]);
}

function gallery_by_ids_order(array $captionsNeedles): array
{
    $all = fetch_all('SELECT * FROM agency_gallery ORDER BY display_order, id');
    $picked = [];
    foreach ($captionsNeedles as $needle) {
        foreach ($all as $row) {
            if (stripos($row['image'], $needle) !== false) {
                $picked[] = $row;
                break;
            }
        }
    }
    return $picked;
}
