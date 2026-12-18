<?php
header('Content-Type: application/json; charset=utf-8');

$repondre = static function (int $code, bool $disponible, string $message): void {
    http_response_code($code);
    echo json_encode(
        [
            'disponible' => $disponible,
            'message' => $message,
        ],
        JSON_UNESCAPED_UNICODE | JSON_INVALID_UTF8_SUBSTITUTE
    );
    exit;
};

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    $repondre(405, false, 'Méthode non autorisée.');
}

$pseudoBrut = $_POST['pseudo'] ?? '';
if (!is_string($pseudoBrut)) {
    $repondre(400, false, 'Le pseudo doit être du texte.');
}

$pseudo = trim($pseudoBrut);
if ($pseudo === '') {
    $repondre(400, false, 'Veuillez entrer un pseudo.');
}

if (preg_match('/^[A-Za-z0-9_-]{1,50}$/D', $pseudo) !== 1) {
    $repondre(
        400,
        false,
        'Le pseudo doit contenir au plus 50 lettres sans accent, chiffres, tirets ou traits de soulignement.'
    );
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

if ($estPris) {
    $repondre(
        200,
        false,
        'Ce pseudo (« ' . $pseudo . ' ») est déjà utilisé.'
    );
}

$repondre(
    200,
    true,
    'Ce pseudo (« ' . $pseudo . ' ») est disponible. Aucune inscription n’a été enregistrée.'
);
