<?php
header('Content-Type: application/json; charset=utf-8');

$envoyerErreur = static function (int $code, string $message): void {
    http_response_code($code);
    echo json_encode(['erreur' => $message]);
    exit;
};

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    header('Allow: GET');
    $envoyerErreur(405, 'Méthode non autorisée.');
}

$requeteBrute = $_GET['q'] ?? '';
if (!is_string($requeteBrute)) {
    $envoyerErreur(400, 'Le terme de recherche doit être du texte.');
}

$requete = trim($requeteBrute);
if (strlen($requete) > 200 || preg_match('//u', $requete) !== 1) {
    $envoyerErreur(400, 'Le terme de recherche est invalide ou trop long.');
}

$activites = [
    "Robotique mobile",
    "Systèmes embarqués",
    "Défis et compétitions",
    "Arduino et capteurs",
    "Conception et impression 3D",
    "Vision par ordinateur",
    "Atelier Arduino et capteurs",
    "Atelier impression 3D",
    "Atelier ROS et navigation autonome",
    "Atelier soudure et électronique",
    "Atelier vision par ordinateur",
    "Competition robot suiveur de ligne",
    "Competition sumo robotique",
    "Conference robotique industrielle",
    "Hackathon programmation embarquee",
    "Initiation aux drones autonomes",
    "Maintenance et calibration des robots",
    "Rencontre nouveaux membres TECHNOVA"
];

$resultats = [];

if ($requete !== '') {
    foreach ($activites as $activite) {
        if (preg_match('/^' . preg_quote($requete, '/') . '/iu', $activite) === 1) {
            if (!in_array($activite, $resultats, true)) {
                $resultats[] = $activite;
            }
        }
    }
}

echo json_encode($resultats);