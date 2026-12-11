// *** LIGHTBOX : photo en grand (R112, ticket #3) ***
//
// Source : code généré avec l'IA Claude Opus 5.5 (Anthropic), à partir du TP5 « lightbox » du cours R112
// (même structure : <dialog>, showModal(), data-full-img lu par dataset.fullImg).
// Prompt : la demande du client (ticket #3) collée telle quelle — « sur les fiches,
// chaque photo peut s'ouvrir en grand, boutons précédent / suivant / fermer, légende
// sous la photo » — avec le zip du TP5 et la consigne « comme le TP de mon prof ».
//
// Pages où on la voit :
//   https://cle-de-15-x-minimal-technique.netlify.app/atelier-crevaison.html
//   https://cle-de-15-x-minimal-technique.netlify.app/atelier-freins.html
//
// Même principe que le TP5 : un <dialog id="lightbox"> ouvert avec showModal(),
// et un clic sur une photo qui porte l'attribut data-full-img l'ouvre en grand
// (lu avec dataset.fullImg). En plus du TP, demandé par le client :
//   - boutons Photo précédente / Photo suivante (en boucle sur les photos de la fiche) ;
//   - bouton Fermer (et touche Échap) : retour à la fiche, au même endroit ;
//   - la légende de la photo sous l'image, quand elle en a une.
// Chaque photo est dans un <button> : elle s'ouvre aussi au clavier (Entrée, Espace).

const lightBox = document.querySelector("#lightbox");
const img = document.querySelector("#lightbox img");
const legende = document.querySelector("#lightbox .lightbox__legende");
const compteur = document.querySelector("#lightbox-compteur");
const boutonFermer = document.querySelector(".lightbox__bouton--fermer");
const boutonPrecedent = document.querySelector(".lightbox__bouton--prec");
const boutonSuivant = document.querySelector(".lightbox__bouton--suiv");

// Toutes les photos de la fiche qui peuvent s'ouvrir en grand, dans l'ordre de la page
const photos = [...document.querySelectorAll("img[data-full-img]")];
let photoActuelle = 0;

if (lightBox && img && photos.length > 0) {
  // Affiche dans le dialogue la photo n° index (avec sa légende si elle en a une)
  function afficher(index) {
    // en boucle : après la dernière on revient à la première, et inversement
    photoActuelle = (index + photos.length) % photos.length;
    const vignette = photos[photoActuelle];

    img.src = vignette.dataset.fullImg;
    img.alt = vignette.alt;

    // La légende est le <figcaption> de la photo, s'il existe
    const texteLegende = vignette.closest("figure")?.querySelector("figcaption")?.textContent.trim();
    legende.textContent = texteLegende || "";
    legende.hidden = !texteLegende;

    compteur.textContent = `Photo ${photoActuelle + 1} sur ${photos.length}`;
  }

  // Ouverture : un clic (ou Entrée / Espace) sur une photo de la fiche
  document.body.addEventListener("click", (evt) => {
    const bouton = evt.target.closest(".lightbox-vignette");
    if (!bouton) return;
    const vignette = bouton.querySelector("img[data-full-img]");
    if (!vignette) return;

    afficher(photos.indexOf(vignette));
    lightBox.showModal();
  });

  // Photo précédente / suivante
  boutonPrecedent?.addEventListener("click", () => afficher(photoActuelle - 1));
  boutonSuivant?.addEventListener("click", () => afficher(photoActuelle + 1));

  // Comme dans le TP : un clic sur la photo agrandie la ferme
  img.addEventListener("click", () => lightBox.close());

  // Le bouton Fermer
  boutonFermer?.addEventListener("click", () => lightBox.close());

  // Un clic sur le fond sombre, autour de la photo, ferme aussi
  lightBox.addEventListener("click", (evt) => {
    if (evt.target === lightBox) lightBox.close();
  });

  // Au clavier : flèches gauche / droite pour changer de photo
  // (la touche Échap ferme déjà le <dialog> toute seule)
  lightBox.addEventListener("keydown", (evt) => {
    if (evt.key === "ArrowLeft") afficher(photoActuelle - 1);
    if (evt.key === "ArrowRight") afficher(photoActuelle + 1);
  });

  // À la fermeture (bouton, Échap, clic) : retour sur la fiche, au même endroit.
  // Le focus revient sur la photo affichée, sans faire défiler la page.
  lightBox.addEventListener("close", () => {
    photos[photoActuelle].closest(".lightbox-vignette")?.focus({ preventScroll: true });
  });
}
