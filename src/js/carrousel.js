const carrousel = document.querySelector(".courses__list");
const cartes = document.querySelectorAll(".course-card");
const commandes = document.querySelector(".courses__controls");
const precedent = document.querySelector(".courses__previous");
const suivant = document.querySelector(".courses__next");

commandes.hidden = false;
// ChatGPT GPT-6.2 — Prompt : "oui cest ca ensuite"
// Page : index.html
// Adaptation du CM 3, du TD 3 et du CM 4.

// Déplacement du carrousel
function deplacerCarrousel(direction) {
    const pas = cartes[1].getBoundingClientRect().left
        - cartes[0].getBoundingClientRect().left;

    const position = Math.round(carrousel.scrollLeft / pas);

    const destination =
        (position + direction + cartes.length) % cartes.length;

    carrousel.scrollTo({
        left: destination * pas
    });
}

// Bouton précédent
precedent.addEventListener("click", () => {
    deplacerCarrousel(-1);
});

// Bouton suivant
suivant.addEventListener("click", () => {
    deplacerCarrousel(1);
});
