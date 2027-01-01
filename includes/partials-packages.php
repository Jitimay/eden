<?php
declare(strict_types=1);

function render_packages(array $packages, bool $featured = false): void
{
    $heading = $featured ? 'h2' : 'h1';
    $tourHeading = $featured ? 'h3' : 'h2';
    echo '<section class="section">';
    echo '<p class="eyebrow">' . e(t('Burundi · 2 jours, 1 nuit', 'Burundi · 2 days, 1 night')) . '</p>';
    echo '<' . $heading . '>' . e(t('Circuits pour deux', 'Tours for two')) . '</' . $heading . '>';
    echo '<p>' . e(t('Tarifs indicatifs pour deux personnes. Eden confirme le prix et les disponibilités selon vos dates.', 'Prices are estimates for two guests. Eden confirms the price and availability for your dates.')) . '</p>';
    echo '<div class="eden-packages">';
    foreach ($packages as $item) {
        $name = loc($item, 'title');
        $message = loc($item, 'whatsapp_message');
        if ($message === '') {
            $message = t('Bonjour Eden, je souhaite un devis pour deux personnes pour le circuit ', 'Hello Eden, please send me a quote for two guests for ') . $name . '.';
        }
        echo '<article id="' . e($item['slug']) . '">';
        echo '<div class="tour-heading"><div class="tour-art">';
        echo '<img src="' . e(asset($item['image'])) . '" width="1200" height="1698" alt="' . e(t('Affiche du circuit ', 'Tour poster for ') . $name) . '">';
        echo '<span aria-hidden="true">EDEN</span></div><div>';
        echo '<' . $tourHeading . '>' . e($name) . '</' . $tourHeading . '>';
        echo '<p class="tour-price"><strong>' . e(format_price($item['price'], $item['currency'])) . '</strong> ' . e(t('pour deux', 'for two')) . '</p>';
        echo '<span>' . e(loc($item, 'duration_text')) . '</span></div></div>';
        echo '<p>' . e(loc($item, 'highlights')) . '</p>';
        echo '<details><summary>' . e(t('Ce qui est inclus', 'What’s included')) . '</summary>';
        echo '<p>' . e(loc($item, 'included_items')) . '</p></details>';
        echo '<div class="actions">';
        echo '<a class="button solid" href="' . e(url('voyages-prives.php?package=' . rawurlencode($item['slug']))) . '">' . e(t('Demander un devis', 'Request a quote')) . '</a>';
        echo '<a class="text-link" href="' . e(whatsapp_link($message)) . '">WhatsApp <span aria-hidden="true">↗</span></a>';
        echo '</div></article>';
    }
    echo '</div>';
    if ($featured) {
        echo '<div class="actions"><a class="button quiet" href="' . e(url('circuits.php')) . '">' . e(t('Voir les 8 circuits', 'Explore all 8 tours')) . ' →</a></div>';
    }
    echo '</section>';
}

function render_regions(array $regions): void
{
    echo '<section class="section regions-section" id="world-regions">';
    echo '<div class="destination-heading"><h2>' . e(t('Explorer par région', 'Explore by region')) . '</h2>';
    echo '<a class="text-link" href="' . e(url('voyages-prives.php')) . '">' . e(t('Planifier un voyage', 'Plan a trip')) . ' ↗</a></div>';
    echo '<p class="lead">' . e(t('Du Burundi au reste du monde, choisissez une région et parlez-nous de votre projet de voyage.', 'From Burundi to the rest of the world, choose a region and tell us what kind of trip you have in mind.')) . '</p>';
    echo '<ul class="regions-grid">';
    foreach ($regions as $region) {
        $name = loc($region, 'name');
        $desc = loc($region, 'description');
        echo '<li><a class="region-card" href="' . e(url('voyages-prives.php?region=' . rawurlencode($region['slug']))) . '">';
        echo '<div class="region-image"><img src="' . e(asset($region['image'])) . '" alt="' . e($name . ' — ' . $desc) . '"></div>';
        echo '<div class="region-copy"><h3>' . e($name) . '</h3><p>' . e($desc) . '</p><span class="region-arrow" aria-hidden="true">↗</span></div>';
        echo '</a></li>';
    }
    echo '</ul>';
    echo '<p class="region-credit">' . e(t('Photos d’illustration', 'Illustrative photos')) . '</p>';
    echo '</section>';
}

function render_destinations(array $items, bool $eager = false): void
{
    if (!$items) {
        echo '<p>' . e(t('Aucune destination publiée pour le moment.', 'No destinations are published yet.')) . '</p>';
        return;
    }
    echo '<div class="destination-grid">';
    foreach ($items as $i => $item) {
        $name = loc($item, 'name');
        echo '<a class="destination-tile" href="' . e(url('destination-detail.php?slug=' . rawurlencode($item['slug']))) . '">';
        if (!empty($item['image'])) {
            echo '<img src="' . e(asset($item['image'])) . '" alt="' . e($name) . '" loading="' . ($eager && $i < 3 ? 'eager' : 'lazy') . '">';
        }
        echo '<span class="destination-arrow" aria-hidden="true">↗</span>';
        echo '<div class="destination-copy"><h3>' . e($name) . '</h3></div></a>';
    }
    echo '</div>';
}

function render_services(array $services, bool $topLevel = false): void
{
    $heading = $topLevel ? 'h2' : 'h3';
    echo '<ul class="service-list">';
    foreach ($services as $service) {
        echo '<li><a class="service-row" href="' . e(url('contact.php?service=' . rawurlencode($service['slug']))) . '">';
        echo '<' . $heading . '>' . e(loc($service, 'title')) . '</' . $heading . '>';
        echo '<p>' . e(loc($service, 'short_description')) . '</p>';
        echo '<span class="service-action">' . e(t('Faire une demande', 'Send an inquiry')) . ' <span aria-hidden="true">↗</span></span>';
        echo '</a></li>';
    }
    echo '</ul>';
}
