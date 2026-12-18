<?php
$annonces = [
    'Ordre du jour de la prochaine réunion',
    'Budget prévisionnel du club',
    'Compte rendu de la dernière réunion',
];
?>
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Espace bureau - TECHNOVA</title>
  <link rel="stylesheet" href="../css/style.css">
</head>
<body>
  <main class="container my-5">
    <h1>Bienvenue dans l’espace bureau de TECHNOVA</h1>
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
