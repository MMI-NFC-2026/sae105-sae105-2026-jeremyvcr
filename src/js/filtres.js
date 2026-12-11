const formulaire = document.querySelector(".filters");
const publicChoisi = document.querySelector("#public");
const niveauChoisi = document.querySelector("#niveau");
const cartes = document.querySelectorAll(".course-card");
const compteur = document.querySelector(".courses__count");
formulaire.addEventListener("submit", (event) => {
    event.preventDefault();

    cartes.forEach((carte) => {
        const publicValide =
            publicChoisi.value === "tous" ||
            carte.dataset.public.split(" ").includes(publicChoisi.value);

        const niveauValide =
            niveauChoisi.value === "tous" ||
            carte.dataset.niveau === niveauChoisi.value;

        carte.hidden = !(publicValide && niveauValide);
    });

    const nombreVisible =
        document.querySelectorAll(".course-card:not([hidden])").length;

    compteur.textContent = nombreVisible + " cours cette saison";
});