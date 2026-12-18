<?php
$annoncesMembres = [
    "Horaires d'ouverture de l'atelier de robotique (mardi et jeudi, 17h30 - 20h30)",
    "Guide de démarrage rapide : kits Arduino, capteurs et alimentation",
    "Appel à participation pour la prochaine compétition interne de robots suiveurs de ligne"
];
?>
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Espace Membres - TECHNOVA</title>
   <link href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.3/css/bootstrap.min.css" rel="stylesheet">
</head>
<body class="bg-light">
  <main class="container my-5">
    <h1 class="mb-3">Bienvenue dans l'espace membres - TECHNOVA</h1>
    <p class="lead">Zone réservée aux membres et aux responsables du bureau du club.</p>
    <div class="card shadow-sm mt-4">
      <div class="card-body">
        <h2 class="h5 card-title mb-3">Documents et annonces des membres</h2>
        <ul class="list-group list-group-flush">
          <?php foreach ($annoncesMembres as $annonce): ?>
            <li class="list-group-item"><?= htmlspecialchars($annonce, ENT_QUOTES, 'UTF-8') ?></li>
          <?php endforeach; ?>
        </ul>
      </div>
    </div>
    <div class="mt-4">
      <a href="../index.html" class="btn btn-dark">Retour à l'accueil</a>
    </div>
  </main>
</body>
</html>