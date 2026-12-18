"use strict";

document.addEventListener("DOMContentLoaded", function () {
  const champSuggestion = document.getElementById("recherche-suggestion");
  const listeSuggestions = document.getElementById("liste-suggestions");
  let requeteSuggestionId = 0;

  if (champSuggestion && listeSuggestions) {
    champSuggestion.addEventListener("input", function () {
      const terme = champSuggestion.value.trim();
      const idCourant = ++requeteSuggestionId;
      listeSuggestions.replaceChildren();
      listeSuggestions.hidden = true;
      champSuggestion.setAttribute("aria-busy", "false");

      if (terme.length === 0) {
        return;
      }

      champSuggestion.setAttribute("aria-busy", "true");
      $.ajax({
        url: "api/suggestions.php",
        method: "GET",
        data: { q: terme },
        dataType: "text"
      })
        .done(function (texteBrut) {
          if (idCourant !== requeteSuggestionId) {
            return;
          }

          let suggestions;
          try {
            suggestions = JSON.parse(texteBrut);
          } catch (error) {
            showSuggestionError("Le serveur a retourné une réponse invalide.");
            return;
          }

          if (!Array.isArray(suggestions)) {
            showSuggestionError("Le serveur a retourné une réponse invalide.");
            return;
          }

          const uniques = [...new Set(suggestions.filter(function (item) {
            return typeof item === "string" && item.length > 0;
          }))];

          if (uniques.length === 0) {
            appendSuggestionMessage("Aucune suggestion trouvée.", "text-muted");
          } else {
            uniques.forEach(function (texte) {
              const element = document.createElement("li");
              element.className = "list-group-item list-group-item-action";
              element.textContent = texte;
              element.setAttribute("role", "option");
              element.addEventListener("click", function () {
                champSuggestion.value = texte;
                listeSuggestions.replaceChildren();
                listeSuggestions.hidden = true;
              });
              listeSuggestions.appendChild(element);
            });
          }

          listeSuggestions.hidden = false;
        })
        .fail(function () {
          if (idCourant === requeteSuggestionId) {
            showSuggestionError("Erreur lors du chargement des suggestions.");
          }
        })
        .always(function () {
          if (idCourant === requeteSuggestionId) {
            champSuggestion.setAttribute("aria-busy", "false");
          }
        });
    });

    function appendSuggestionMessage(message, className) {
      const element = document.createElement("li");
      element.className = "list-group-item " + className;
      element.textContent = message;
      listeSuggestions.appendChild(element);
    }

    function showSuggestionError(message) {
      appendSuggestionMessage(message, "text-danger");
      listeSuggestions.hidden = false;
    }
  }

  const champPseudo = document.getElementById("pseudo");
  const feedbackPseudo = document.getElementById("pseudo-feedback");
  const formInscription = document.getElementById("formInscription");
  const messageStatut = document.getElementById("resultat-inscription");
  let timerPseudo = null;
  let verificationPseudoId = 0;

  function parseReponse(texteBrut) {
    try {
      return JSON.parse(texteBrut);
    } catch (error) {
      return null;
    }
  }

  function afficherErreurPseudo(message) {
    if (feedbackPseudo) {
      feedbackPseudo.textContent = message;
      feedbackPseudo.classList.remove("text-success");
      feedbackPseudo.classList.add("text-danger");
    }
  }

  function afficherStatut(message, type) {
    if (!messageStatut) {
      return;
    }
    messageStatut.textContent = message;
    messageStatut.className = "alert alert-" + type + " mt-4";
  }

  if (champPseudo && feedbackPseudo) {
    champPseudo.addEventListener("input", function () {
      const pseudo = champPseudo.value.trim();
      const idCourant = ++verificationPseudoId;
      window.clearTimeout(timerPseudo);
      feedbackPseudo.textContent = "";
      feedbackPseudo.classList.remove("text-success", "text-danger");

      if (pseudo.length === 0) {
        return;
      }

      timerPseudo = window.setTimeout(function () {
        $.ajax({
          url: "api/disponibilite.php",
          method: "POST",
          data: $(formInscription).serialize(),
          dataType: "text"
        })
          .done(function (texteBrut) {
            if (idCourant !== verificationPseudoId) {
              return;
            }
            const reponse = parseReponse(texteBrut);
            if (!reponse || typeof reponse.disponible !== "boolean") {
              afficherErreurPseudo("Le serveur a retourné une réponse invalide.");
              return;
            }
            feedbackPseudo.textContent = reponse.message;
            feedbackPseudo.classList.toggle("text-success", reponse.disponible);
            feedbackPseudo.classList.toggle("text-danger", !reponse.disponible);
          })
          .fail(function (requete) {
            if (idCourant === verificationPseudoId) {
                const reponse = parseReponse(requete.responseText);
              afficherErreurPseudo(
                reponse && typeof reponse.message === "string"
                  ? reponse.message
                  : "Impossible de vérifier la disponibilité pour le moment."
              );

  if (formInscription && champPseudo) {
    formInscription.addEventListener("submit", function (event) {
      event.preventDefault();
      const pseudo = champPseudo.value.trim();

      if (pseudo.length === 0) {
        afficherStatut("Veuillez saisir un pseudo avant de soumettre le formulaire.", "warning");
        champPseudo.focus();
        return;
      }

      const idCourant = ++verificationPseudoId;
      window.clearTimeout(timerPseudo);
      afficherStatut("Vérification du pseudo en cours…", "info");

      $.ajax({
        url: "api/disponibilite.php",
        method: "POST",
        data: $(formInscription).serialize(),
        dataType: "text"
      })
        .done(function (texteBrut) {
          if (idCourant !== verificationPseudoId || champPseudo.value.trim() !== pseudo) {
            return;
          }
          const reponse = parseReponse(texteBrut);
          if (!reponse || typeof reponse.disponible !== "boolean") {
            afficherStatut("Le serveur a retourné une réponse invalide.", "danger");
            return;
          }
          afficherStatut(reponse.message, reponse.disponible ? "success" : "danger");
        })
        data: $(formInscription).serialize(),
          if (idCourant === verificationPseudoId) {
             const reponse = parseReponse(requete.responseText);
            afficherStatut(
              reponse && typeof reponse.message === "string"
                ? reponse.message
                : "Erreur lors de la vérification du pseudo.",
              "danger"
            );
          }
        });
    });
  }
});
