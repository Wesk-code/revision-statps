# Révisions L3 STAPS — Management du sport

Application de révision personnelle, gratuite et sans publicité, pour trois matières :
**Économie du sport**, **Comptabilité** et **Droit institutionnel**.

## Architecture

Site 100 % statique : HTML, CSS et JavaScript, sans framework ni installation.

```
revision-staps/
├── index.html            page unique de l'application
├── css/style.css         design (couleurs, typographie, mise en page)
├── js/app.js             logique : navigation, sessions, progression
└── data/                 ← LES CONTENUS, à modifier librement
    ├── economie.js       flashcards + questions de cours
    ├── comptabilite.js   QCM (6 séries) + flashcards + questions de cours
    └── droit.js          flashcards + questions de cours
```

- La progression (cartes notées, questions révisées, scores QCM, brouillons) est stockée
  dans le `localStorage` du navigateur. Elle reste sur l'appareil ; la page « Progression »
  permet de l'exporter et de l'importer sur un autre appareil.
- Les contenus sont en `.js` (et non en `.json`) pour que l'application fonctionne aussi
  en double-cliquant sur `index.html`, sans serveur.

## Utiliser l'application

- **En local** : double-clique sur `index.html`.
- **Netlify (le plus simple)** : va sur https://app.netlify.com/drop et glisse le dossier
  `revision-staps`. Tu obtiens une adresse en ligne gratuite.
- **GitHub Pages** : crée un dépôt, dépose le contenu du dossier à la racine, puis
  Settings → Pages → Branch `main` / dossier `/ (root)`.

## Modifier les contenus

Ouvre un fichier de `data/` dans n'importe quel éditeur (VS Code, Bloc-notes…).
Chaque fichier commence par un mode d'emploi commenté. En résumé :

- copie un bloc `{ ... }` existant, colle-le, change son `id` (unique) et son texte ;
- `theme` doit correspondre à un thème listé en haut du fichier ;
- QCM : `bonne` est le numéro de la bonne réponse **en comptant à partir de 0** ;
- mise en forme : `**gras**`, `` `607` `` pour un numéro de compte, lignes `- ` pour des puces ;
- écriture au journal (compta) : lignes `D compte libellé | montant` / `C …` entre `[ecriture]` et `[/ecriture]`.

Ne change pas l'`id` d'un élément déjà révisé : la progression y est rattachée.

## Raccourcis clavier

- Flashcards : `Espace` retourner, `1` À revoir, `2` Moyen, `3` Maîtrisé, `→` passer
- QCM : `1`–`4` ou `A`–`D` répondre, `Entrée` question suivante

## Sur téléphone

- Le plus simple : ouvrir le lien de l'artifact claude.ai dans le navigateur du téléphone, connecté à son compte Claude.
- Pour une vraie « appli » avec icône : glisser le dossier `revision-staps` sur https://app.netlify.com/drop (gratuit), ouvrir le lien obtenu sur le téléphone, puis Safari › Partager › « Sur l'écran d'accueil » (Android/Chrome : menu ⋮ › « Ajouter à l'écran d'accueil »). Le manifeste et les icônes sont déjà prêts.
- La progression est enregistrée par navigateur : utiliser « Copier ma progression » puis « Importer » pour la passer de l'ordinateur au téléphone.
