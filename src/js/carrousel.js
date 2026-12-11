// *** CARROUSEL des prochains ateliers (R112) ***
//
// Source : code généré avec l'IA Claude Opus 5.5 (Anthropic), à partir du TP3 « carousel » du cours R112
// (même structure : querySelector, addEventListener, scrollBy, scroll-snap).
// Prompt : « tu peux me coder le caroussel demandé comme celui des cours de mon prof
// [zip du TP3 fourni] et me faire le caroussel sur ma maquette figma »
//
// Page où on le voit :
//   https://cle-de-15-x-minimal-technique.netlify.app/   (accueil, « Les prochains ateliers »)
//
// Même principe que le TP3 : le conteneur défile en CSS (scroll-snap),
// les boutons Précédent / Suivant le font défiler d'une carte avec scrollBy().

const carousel = document.querySelector(".carousel__container");
const prevButton = document.querySelector(".carousel__button--prev");
const nextButton = document.querySelector(".carousel__button--next");

if (carousel && prevButton && nextButton) {
  // Largeur de défilement = largeur d'une carte + l'espace entre deux cartes,
  // calculée au moment du clic : elle reste juste si l'écran change de taille.
  function largeurDefilement() {
    const premierItem = carousel.querySelector(".carousel__item");
    const espace = parseFloat(getComputedStyle(carousel).columnGap) || 0;
    return premierItem.clientWidth + espace;
  }

  // Pas d'animation si la personne a demandé à réduire les animations.
  const sansAnimation = window.matchMedia("(prefers-reduced-motion: reduce)");

  function defiler(sens) {
    carousel.scrollBy({
      left: sens * largeurDefilement(),
      behavior: sansAnimation.matches ? "auto" : "smooth",
    });
  }

  // Scroll au clic sur le bouton précédent
  prevButton.addEventListener("click", () => {
    defiler(-1);
  });

  // Scroll au clic sur le bouton suivant
  nextButton.addEventListener("click", () => {
    defiler(+1);
  });

  // Désactive le bouton inutile quand on est au début ou à la fin.
  function majBoutons() {
    const fin = carousel.scrollWidth - carousel.clientWidth - 1;
    prevButton.disabled = carousel.scrollLeft <= 0;
    nextButton.disabled = carousel.scrollLeft >= fin;
  }

  carousel.addEventListener("scroll", majBoutons);
  window.addEventListener("resize", majBoutons);
  majBoutons();
}
