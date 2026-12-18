# TECHNOVA

Site du club étudiant fictif TECHNOVA, réalisé pour le travail pratique 2 du cours INF16107.

## Installation locale avec XAMPP

1. Copiez le projet dans `C:\xampp\htdocs\club`.
2. Créez `C:\xampp\private\club-auth`.
3. Copiez `config/htgroup.example` dans `C:\xampp\private\club-auth\.htgroup`.
4. Depuis l'invite de commandes, créez les quatre comptes avec Apache fourni par XAMPP :

   ```bat
   C:\xampp\apache\bin\htpasswd.exe -cB C:\xampp\private\club-auth\.htpasswd membre1
   C:\xampp\apache\bin\htpasswd.exe -B C:\xampp\private\club-auth\.htpasswd membre2
   C:\xampp\apache\bin\htpasswd.exe -B C:\xampp\private\club-auth\.htpasswd bureau1
   C:\xampp\apache\bin\htpasswd.exe -B C:\xampp\private\club-auth\.htpasswd bureau2
   ```

   Saisissez un mot de passe unique à chaque invite. Ne mettez jamais de mots de passe en clair dans le dépôt. Le fichier `.htpasswd` est ignoré par Git et doit rester hors de `htdocs`.
5. Vérifiez que les modules Apache `mod_auth_basic`, `mod_authn_file` et `mod_authz_groupfile` sont activés et que `AllowOverride All` est permis pour `htdocs` (les fichiers `.htaccess` utilisent des directives d'authentification et `FilesMatch`).
6. Démarrez Apache dans XAMPP et ouvrez <http://localhost/club/>.

Les chemins d'authentification des deux `.htaccess` correspondent à cette installation. Adaptez-les si le projet est installé ailleurs. L'authentification Basic est destinée à l'usage local du TP; ne l'exposez pas sur un réseau sans HTTPS.

## Vérification des accès

| Compte | Groupe | `/club/membres/` | `/club/bureau/` |
|---|---|---:|---:|
| `membre1` | membres | autorisé | refusé |
| `membre2` | membres | autorisé | refusé |
| `bureau1` | bureau | autorisé | autorisé |
| `bureau2` | bureau | autorisé | autorisé |

Testez chaque compte dans une fenêtre privée distincte, car le navigateur conserve les identifiants HTTP Basic.

## Archive de remise

Pour l'archive `.zip` demandée par l'énoncé, ajoutez les fichiers `.htgroup` et `.htpasswd` générés localement. Ne les ajoutez pas au dépôt public. L'archive doit inclure les fichiers cachés; vérifiez son contenu après compression.

## Licence et sécurité

Le code du projet est distribué sous licence MIT (voir `LICENSE`). Les identifiants sont locaux et ne doivent pas être publiés. Si des empreintes de mots de passe ont déjà été poussées dans l'historique d'un dépôt public, supprimer le fichier dans un nouveau commit ne les retire pas de l'historique : changez ces mots de passe et purgez l'historique avant de partager à nouveau le dépôt.
