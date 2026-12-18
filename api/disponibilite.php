<?php
header('Content-Type: application/json; charset=utf-8');

$repondre = static function (int $code, bool $disponible, string $message): void {
    http_response_code($code);
    echo json_encode(
        ['disponible' => $disponible, 'message' => $message],
        JSON_UNESCAPED_UNICODE | JSON_INVALID_UTF8_SUBSTITUTE
    );
    exit;
};

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    $repondre(405, false, 'Méthode non autorisée.');
}

$pseudo = $_POST['pseudo'] ?? '';
if (!is_string($pseudo)) {
    $repondre(400, false, 'Le pseudo doit être du texte.');
}

$pseudo = trim($pseudo);
if ($pseudo === '' || preg_match('/^[A-Za-z0-9_-]{1,50}$/D', $pseudo) !== 1) {
    $repondre(400, false, 'Saisis un pseudo de 1 à 50 caractères (lettres sans accent, chiffres, tirets ou soulignements).');
}

$pseudosUtilises = [
    'alex_bot',
    'robo_master',
    'technova_admin',
    'circuit_pro',
    'cyber_uqar',
    'mech_guru',
];
$pseudosMinuscules = array_map('strtolower', $pseudosUtilises);
$estPris = in_array(strtolower($pseudo), $pseudosMinuscules, true);

$repondre(
    200,
    !$estPris,
    $estPris ? 'Ce pseudo est déjà utilisé.' : 'Ce pseudo est disponible. Aucune inscription n’a été enregistrée.'
);
