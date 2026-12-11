// Pages : /petits-grimpeurs.html
//         /technique-lecture-bloc.html
const lightbox = document.querySelector(".lightbox");
const photos = document.querySelectorAll(
    ".course-detail__image, .gallery__image"
);

const image = document.querySelector(".lightbox__image");
const legende = document.querySelector(".lightbox__caption");
const compteur = document.querySelector(".lightbox__count");

const fermer = document.querySelector(".lightbox__close");
const precedent = document.querySelector(".lightbox__prev");
const suivant = document.querySelector(".lightbox__next");

let indexActuel = 0;
function afficherPhoto(index) {
    indexActuel = index;

    const photo = photos[indexActuel];

    image.src = photo.src;
    image.alt = photo.alt;

    const figure = photo.closest("figure");
    const texte = figure?.querySelector("figcaption");

    legende.textContent = texte ? texte.textContent.trim() : "";

    compteur.textContent = (indexActuel + 1) + " / " + photos.length;
}
fermer.addEventListener("click", () => {
    lightbox.close();
});

precedent.addEventListener("click", () => {
    afficherPhoto((indexActuel - 1 + photos.length) % photos.length);
});

suivant.addEventListener("click", () => {
    afficherPhoto((indexActuel + 1) % photos.length);
});
photos.forEach((photo, index) => {
    const bouton = document.createElement("button");

    bouton.type = "button";
    bouton.className = "lightbox-trigger";
    bouton.setAttribute("aria-label", "Agrandir : " + photo.alt);

    if (photo.classList.contains("course-detail__image")) {
        bouton.classList.add("lightbox-trigger--hero");
        photo.parentElement.append(bouton);
    } else {
        photo.before(bouton);
        bouton.append(photo);
    }

    bouton.addEventListener("click", () => {
        afficherPhoto(index);
        lightbox.showModal();
    });
});