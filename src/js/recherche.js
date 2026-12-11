const formulaire = document.querySelector(".search-form");
const recherche = document.querySelector("#recherche");
const statut = document.querySelector(".search-form__status");
const resultats = document.querySelector(".search-form__results");
const pages = [
    {
        titre: "Accueil",
        url: "/index.html",
        motsCles: "dévers escalade bloc adhésion première séance"
    },
    {
        titre: "Les cours",
        url: "/cours.html",
        motsCles: "cours horaires tarifs niveaux enfants adultes ados"
    },
    {
        titre: "Petits grimpeurs",
        url: "/petits-grimpeurs.html",
        motsCles: "enfants découverte mercredi 6 à 11 ans"
    },
    {
        titre: "Technique et lecture de bloc",
        url: "/technique-lecture-bloc.html",
        motsCles: "adultes progression technique jeudi"
    },
    {
        titre: "L’association",
        url: "/l-association.html",
        motsCles: "histoire équipe bénévoles partenaires vidéo"
    },
    {
        titre: "Contact",
        url: "/contact.html",
        motsCles: "horaires adresse téléphone réservation inscription"
    },
    {
        titre: "Mentions légales",
        url: "/mentions-legales.html",
        motsCles: "crédits licences hébergement données personnelles"
    }
];
formulaire.addEventListener("submit", (event) => {
    event.preventDefault();

    const mot = recherche.value.toLowerCase().trim();

    const pagesTrouvees = pages.filter(page => {
        const contenu = page.titre + " " + page.motsCles;

        return contenu.toLowerCase().includes(mot);
    });

    resultats.textContent = "";

    statut.textContent = pagesTrouvees.length + " résultat(s) trouvé(s)";

    pagesTrouvees.forEach(page => {
        const element = document.createElement("li");
        const lien = document.createElement("a");

        lien.href = page.url;
        lien.textContent = page.titre;

        element.append(lien);
        resultats.append(element);
    });
});