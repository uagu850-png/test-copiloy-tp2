<?php
$annonces = [
    'Calendrier des ateliers du mois',
    'Liste du matériel disponible',
    'Guide de démarrage en robotique',
];
?>
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Espace membres - TECHNOVA</title>
  <link rel="stylesheet" href="../css/style.css">
</head>
<body>
  <main class="container my-5">
    <h1>Bienvenue dans l’espace membres de TECHNOVA</h1>
    <h2>Documents et annonces</h2>
    <ul>
      <?php foreach ($annonces as $annonce): ?>
        <li><?= htmlspecialchars($annonce, ENT_QUOTES, 'UTF-8') ?></li>
      <?php endforeach; ?>
    </ul>
    <a href="../index.html">Retour au site public</a>
  </main>
</body>
</html>
