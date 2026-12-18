<?php
header('Content-Type: application/json; charset=utf-8');

$repondreErreur = static function (int $code, string $message): void {
    http_response_code($code);
    echo json_encode(['erreur' => $message], JSON_UNESCAPED_UNICODE);
    exit;
};

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'GET') {
    header('Allow: GET');
    $repondreErreur(405, 'Méthode non autorisée.');
}

$terme = $_GET['q'] ?? '';
if (!is_string($terme) || strlen($terme) > 200 || preg_match('//u', $terme) !== 1) {
    $repondreErreur(400, 'Terme de recherche invalide ou trop long.');
}

$terme = trim($terme);
$activites = [
    'Robotique mobile',
    'Systèmes embarqués',
    'Défis et compétitions',
    'Arduino et capteurs',
    'Conception et impression 3D',
    'Vision par ordinateur',
    'Atelier Arduino et capteurs',
    'Atelier impression 3D',
    'Atelier ROS et navigation autonome',
    'Atelier soudure et électronique',
    'Atelier vision par ordinateur',
    'Compétition robot suiveur de ligne',
    'Compétition sumo robotique',
    'Conférence robotique industrielle',
    'Hackathon programmation embarquée',
    'Initiation aux drones autonomes',
    'Maintenance et calibration des robots',
    'Rencontre des nouveaux membres TECHNOVA',
];

$resultats = [];
if ($terme !== '') {
    foreach ($activites as $activite) {
        if (preg_match('/^' . preg_quote($terme, '/') . '/iu', $activite) === 1) {
            $resultats[] = $activite;
        }
    }
}

echo json_encode($resultats, JSON_UNESCAPED_UNICODE | JSON_INVALID_UTF8_SUBSTITUTE);
