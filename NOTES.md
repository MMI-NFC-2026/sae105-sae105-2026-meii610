# Notes de projet

Pour chaque section, note au fil de la semaine tes choix et tes difficultés : ce que tu as essayé, ce qui n’a pas marché, ce que tu as retenu. Quelques lignes suffisent, mais aucune section ne reste vide.

## La maquette
Ce que j'ai essayé : mettre en place les variables Figma par rôle (fond, texte, accent, bordure…) pour la charte « Clé de 15 », créer les styles de texte séparément, et tester un titre en dégradé de couleur.

Ce qui n'a pas marché : la collection de variables a buggé à plusieurs reprises pendant la manipulation ; certains styles de texte ne s'appliquaient pas correctement ; le texte en dégradé (background-clip: text en CSS / équivalent Figma) a été compliqué à obtenir proprement ; j'ai aussi galéré un moment sur la gestion des images (export, remplacement, tailles).

Ce que j'ai retenu : une meilleure organisation des variables par rôle plutôt que par teinte, une meilleure gestion générale de Figma (styles, structure des calques, export d'images), avec l'aide d'un assistant IA pour comprendre certains blocages.

## Le HTML
Ce que j'ai essayé : corriger moi-même, sans IA, le code HTML généré pour mes 7 pages ; face à la difficulté, j'ai fait appel à Gemini pour m'aider à corriger le code que Claude m'avait fourni.

Ce qui n'a pas marché : bien préciser à l'IA ce que je voulais qu'elle corrige, pour qu'elle m'aide efficacement sur les erreurs découvertes.

Ce que j'ai retenu : ne pas faire entièrement confiance à l'IA et toujours vérifier/comprendre ce qu'elle produit.

## Le CSS
Ce que j'ai essayé : coder moi-même le CSS (variables, système, mise en page), en m'aidant de l'IA quand nécessaire.

Ce qui n'a pas marché : le dégradé de couleur sur les titres était compliqué à obtenir proprement ; la grille (mise en page) également. Le reste s'est bien passé.

Ce que j'ai retenu : ces deux points précis (dégradé de texte, grille) demandent plus d'attention et de pratique que le reste du CSS, qui était plus simple à maîtriser seul.

## Le défi de ma charte
Ce que j'ai essayé : mettre en œuvre le défi technique de ma charte « Minimal technique » (fond quadrillé derrière l'en-tête, titre en dégradé bleu), avec l'aide de l'IA pour le CSS (`repeating-linear-gradient()`, `background-clip: text`).

Ce qui n'a pas marché : le dégradé de couleur sur les titres et la mise en grille sont restés les points les plus compliqués à obtenir proprement, comme pour le reste du CSS.

Ce que j'ai retenu : mon prof a confirmé que le défi est bien engagé et que la charte est reconnaissable (titres en chasse fixe, boutons indigo à angles droits, étiquettes sobres) — ce qui valide la direction prise malgré les difficultés rencontrées.

## L’accessibilité
Ce que j'ai essayé : refaire entièrement la maquette, en la rendant compatible desktop et mobile (menu hamburger).

Ce qui n'a pas marché : certaines parties ne sont pas encore complétées (vidéos, partenaires).

Ce que j'ai retenu : bien écouter le client pour obtenir un résultat satisfaisant.

## Le poids des pages
Ce que j'ai essayé : réduire le poids de mes pages en travaillant le format des images (JPEG demandé au départ → AVIF → finalement WebP), toutes redimensionnées à 1920px max, et en gardant du HTML/CSS natif sans framework ni librairie externe.

Ce qui n'a pas marché : j'ai changé de format d'image plusieurs fois avant de me stabiliser sur WebP, ce qui m'a demandé de revérifier à chaque fois toutes les balises `<img>` de mes 8 pages.

Ce que j'ai retenu : le format d'image a un vrai impact sur le poids d'un site, et il faut être rigoureux quand on change une convention de nommage/format : vérifier systématiquement que toutes les références (HTML, voire CSS) sont mises à jour partout.

## Le JavaScript
Ce que j'ai essayé : écrire du JavaScript natif (DOM, événements, `querySelector`, délégation d'événements) sans framework, en m'appuyant sur l'IA pour comprendre certains mécanismes ou débloquer des erreurs.

Ce qui n'a pas marché : comprendre certains concepts du premier coup (par exemple la délégation d'événements, ou la différence entre `NodeList` et `HTMLCollection`) sans les retester plusieurs fois moi-même.

Ce que j'ai retenu : le JS natif demande de bien comprendre le DOM avant de coder, et l'IA aide à expliquer un concept mais ne remplace pas la pratique — je retiens mieux en testant le code moi-même qu'en recopiant une solution toute faite.

## L’IA
Ce que j'ai essayé : utiliser l'IA (Claude, et Gemini en complément) à plusieurs étapes du projet — génération du HTML, aide sur le CSS, aide à résoudre des blocages sur la maquette Figma, et choix techniques (format des images).

Ce qui n'a pas marché : je n'ai pas toujours été assez précis dans mes demandes, ce qui m'a parfois fait perdre du temps à corriger ou reformuler ; j'ai aussi dû vérifier et modifier ce que l'IA produisait plutôt que de l'utiliser tel quel.

Ce que j'ai retenu : l'IA est un bon outil d'aide et de gain de temps, mais elle ne remplace pas la compréhension du code ni la vérification du résultat — je dois systématiquement relire, tester et corriger ce qu'elle me donne, et être le plus précis possible dans mes demandes pour qu'elle réponde correctement à mes besoins.