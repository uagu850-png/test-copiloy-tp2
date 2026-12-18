"use strict";

document.addEventListener("DOMContentLoaded", function () {
  const champSuggestion = document.getElementById("recherche-suggestion");
  const listeSuggestions = document.getElementById("liste-suggestions");
  let idSuggestion = 0;

  if (champSuggestion && listeSuggestions) {
    champSuggestion.addEventListener("input", function () {
      const terme = champSuggestion.value.trim();
      const idCourant = ++idSuggestion;
      listeSuggestions.replaceChildren();
      listeSuggestions.hidden = true;

      if (!terme) {
        champSuggestion.setAttribute("aria-busy", "false");
        return;
      }

      champSuggestion.setAttribute("aria-busy", "true");
      $.ajax({
        url: "api/suggestions.php",
        method: "GET",
        data: { q: terme },
        dataType: "text"
      })
        .done(function (texte) {
          if (idCourant !== idSuggestion) return;

          let suggestions;
          try {
            suggestions = JSON.parse(texte);
          } catch {
            afficherErreurSuggestion("Le serveur a retourné une réponse invalide.");
            return;
          }

          if (!Array.isArray(suggestions)) {
            afficherErreurSuggestion("Le serveur a retourné une réponse invalide.");
            return;
          }

          const uniques = [...new Set(suggestions.filter(
            (element) => typeof element === "string" && element.length > 0
          ))];

          if (uniques.length === 0) {
            afficherMessageSuggestion("Aucune suggestion trouvée.", "text-muted");
          } else {
            uniques.forEach(function (texteSuggestion) {
              const element = document.createElement("li");
              element.className = "list-group-item list-group-item-action";
              element.textContent = texteSuggestion;
              element.setAttribute("role", "option");
              element.addEventListener("click", function () {
                champSuggestion.value = texteSuggestion;
                listeSuggestions.replaceChildren();
                listeSuggestions.hidden = true;
              });
              listeSuggestions.appendChild(element);
            });
          }

          listeSuggestions.hidden = false;
        })
        .fail(function () {
          if (idCourant === idSuggestion) {
            afficherErreurSuggestion("Erreur lors du chargement des suggestions.");
          }
        })
        .always(function () {
          if (idCourant === idSuggestion) {
            champSuggestion.setAttribute("aria-busy", "false");
          }
        });
    });

    function afficherMessageSuggestion(message, classe) {
      const element = document.createElement("li");
      element.className = "list-group-item " + classe;
      element.textContent = message;
      listeSuggestions.appendChild(element);
    }

    function afficherErreurSuggestion(message) {
      afficherMessageSuggestion(message, "text-danger");
      listeSuggestions.hidden = false;
    }
  }

  const formulaire = document.getElementById("formInscription");
  const champPseudo = document.getElementById("pseudo");
  const resultat = document.getElementById("resultat-inscription");
  let verificationId = 0;

  if (formulaire && champPseudo && resultat) {
    formulaire.addEventListener("submit", function (event) {
      event.preventDefault();
      const pseudo = champPseudo.value.trim();
      const idCourant = ++verificationId;

      if (!pseudo) {
        afficherResultat("Veuillez saisir un pseudo.", "warning");
        champPseudo.focus();
        return;
      }

      afficherResultat("Vérification en cours…", "info");
      $.ajax({
        url: "api/disponibilite.php",
        method: "POST",
        data: $(formulaire).serialize(),
        dataType: "text"
      })
        .done(function (texte) {
          if (idCourant !== verificationId || champPseudo.value.trim() !== pseudo) return;

          let reponse;
          try {
            reponse = JSON.parse(texte);
          } catch {
            afficherResultat("Le serveur a retourné une réponse invalide.", "danger");
            return;
          }

          if (!reponse || typeof reponse.disponible !== "boolean" ||
              typeof reponse.message !== "string") {
            afficherResultat("Le serveur a retourné une réponse invalide.", "danger");
            return;
          }

          afficherResultat(reponse.message, reponse.disponible ? "success" : "danger");
        })
        .fail(function () {
          if (idCourant === verificationId) {
            afficherResultat("Erreur lors de la vérification du pseudo.", "danger");
          }
        });
    });

    function afficherResultat(message, type) {
      resultat.textContent = message;
      resultat.className = "alert alert-" + type + " mt-3";
    }
  }
});
