<?php
declare(strict_types=1);
require __DIR__ . '/includes/bootstrap.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    redirect(url('contact.php'));
}

$redirect = (string) ($_POST['redirect'] ?? url('contact.php'));
if (strpos($redirect, 'http') === 0 || strpos($redirect, '//') === 0) {
    $redirect = url('contact.php');
}

if (!csrf_verify()) {
    flash_set('error', t('Session expirée. Merci de renvoyer le formulaire.', 'Session expired. Please submit the form again.'));
    redirect($redirect);
}

$type = (string) ($_POST['type'] ?? '');
$allowed = ['devis_circuit', 'billetterie', 'voyage_prive', 'contact'];
if (!in_array($type, $allowed, true)) {
    flash_set('error', t('Type de demande invalide.', 'Invalid inquiry type.'));
    redirect($redirect);
}

$fullName = post_string('full_name', 160);
$email = post_string('email', 190);
$phone = post_string('phone', 60);
$travelDate = post_string('travel_date', 160);
$message = post_string('message', 3000);
$passengers = $_POST['passengers_count'] ?? null;
$passengersCount = ($passengers === null || $passengers === '') ? null : (int) $passengers;
$relatedId = $_POST['package_or_region_id'] ?? null;
$relatedId = ($relatedId === null || $relatedId === '') ? null : (int) $relatedId;

if (strlen($fullName) < 2) {
    flash_set('error', t('Indiquez votre nom complet.', 'Please enter your full name.'));
    redirect($redirect);
}
if ($email === '' && $phone === '') {
    flash_set('error', t('Indiquez un e-mail ou un téléphone.', 'Please enter an email or a phone number.'));
    redirect($redirect);
}
if ($email !== '' && !is_valid_email($email)) {
    flash_set('error', t('Adresse e-mail invalide.', 'Invalid email address.'));
    redirect($redirect);
}
if ($phone !== '' && !is_valid_phone($phone)) {
    flash_set('error', t('Numéro de téléphone invalide.', 'Invalid phone number.'));
    redirect($redirect);
}
if ($type === 'contact' && strlen($message) < 5) {
    flash_set('error', t('Votre message est trop court.', 'Your message is too short.'));
    redirect($redirect);
}

$extra = [];
foreach (['group', 'interest', 'transport', 'subject'] as $field) {
    $value = post_string($field, 200);
    if ($value !== '') {
        $extra[] = $field . ': ' . $value;
    }
}
if ($extra) {
    $message = trim($message . "\n\n" . implode("\n", $extra));
}

$stmt = db()->prepare('INSERT INTO inquiries (type, package_or_region_id, full_name, email, phone, travel_date, passengers_count, message, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)');
$stmt->execute([$type, $relatedId, $fullName, $email, $phone, $travelDate, $passengersCount, $message, 'nouveau']);

flash_set('success', t('Message reçu. Notre équipe vous contactera après examen de votre demande.', 'Message received. Our team will contact you after reviewing your request.'));
redirect($redirect);
