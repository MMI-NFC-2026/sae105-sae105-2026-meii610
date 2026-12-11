# Portfolio — point d'étape SAÉ 105

Mathéo KHANKOUIAN · Gr A2 · client « Clé de 15 » · 11 décembre 2026

Compétence : « Développer pour le web et les médias numériques », niveau 1.

> Rédigé avec l'aide de l'IA Claude Opus 5.5 (Anthropic), à partir de mes échanges avec elle pendant la semaine et de mon historique de commits ; niveaux choisis par moi. Usage noté dans mon NOTES.md.

## Me positionner sur les quatre apprentissages critiques

| Apprentissage critique | Mon niveau | Ma preuve |
|---|---|---|
| **AC14.01** · Exploiter de manière autonome un environnement de développement efficace et productif | Fait avec aide | Historique du dépôt : 10 commits, dont 5 commits séparés le vendredi (`fcf75f1` à `dc991de`), le ticket #3 fermé par le commit `a05da92` « … closes #3 » et le tag `v1`. J'ai utilisé VS Code, GitHub Desktop, Figma et le validateur W3C, avec de l'aide pour Git. |
| **AC14.02** · Produire des pages Web statiques et fluides utilisant un balisage sémantique efficace | Fait avec aide | `atelier-crevaison.html` l. 46-47 : photo dans `<figure>` avec `<figcaption>` ; `index.html` l. 39 et 43 : `<section aria-labelledby>` et date dans `<time datetime>` ; `contact.html` l. 51 : champ `type="email"` avec `autocomplete`. Les 8 pages passent le validateur HTML du W3C. |
| **AC14.03** · Générer des pages Web ou vues à partir de données structurées incluant des interactions simples | Fait avec aide | `src/js/lightbox.js` l. 30 et 40 : les photos sont repérées par l'attribut `data-full-img`, lu avec `dataset.fullImg` (TP5) ; `src/js/carrousel.js` l. 31 : `scrollBy()` (TP3) ; `src/js/menu.js` l. 25 : `aria-expanded` mis à jour à l'ouverture du menu. |
| **AC14.04** · Mettre en ligne une application Web en utilisant une solution d'hébergement standard | Fait seul | Site publié sur Netlify sous mon nom de domaine : https://sae-105-cle-de-15.khankouian-matheo.fr/ — commit `2d8d7ca` « SITE AVEC NOM DE DOMAINE » ; page 404 et formulaire de recherche en ligne (`404.html`). |

## Ma trace : remettre de l'ordre dans mon dépôt Git

**Situer.** Jeudi soir et vendredi, sur tout le dépôt `sae105-sae105-2026-meii610` : mes fichiers modifiés n'arrivaient pas dans le dépôt de la SAÉ, et le dépôt contenait des doublons (photos en `.jpg` et en `.webp`, `gitignore.txt` à côté de `.gitignore`, un ancien dossier `js/`).

**Argumenter.** Je travaillais dans une copie du site rangée dans mes Téléchargements et j'essayais de glisser mes fichiers dans GitHub Desktop, qui ne sert pas à importer : j'ai compris qu'il faut travailler directement dans le dossier du dépôt et que GitHub Desktop ne fait que montrer ce qui y change. J'ai ensuite fait vérifier le dépôt fichier par fichier : aucun lien cassé, mais des doublons et un JavaScript hors de `src/js/`, ce que le sujet interdit. Vendredi, j'ai découpé les corrections en commits séparés, chacun avec un message clair, fermé les tickets du client et posé le tag `v1`. La prochaine fois, je travaillerais dans le dépôt dès le premier jour, je commiterais après chaque étape plutôt qu'en une fois, et je relirais les règles du sujet (dossier `src/js/`, sources en commentaire, tag) avant de commencer, pas à la fin.

**Composante essentielle illustrée.** La **méthodologie** : la validité et l'organisation du code et du dépôt, avec un historique de commits qui montre comment j'ai travaillé.
