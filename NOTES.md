# Notes de projet

Pour chaque section, note au fil de la semaine tes choix et tes difficultés : ce que tu as essayé, ce qui n’a pas marché, ce que tu as retenu. Quelques lignes suffisent, mais aucune section ne reste vide.

## La maquette
La charte « Contrasté énergique » repose sur des titres en Barlow Condensed, des textes en Barlow et des contrastes marqués. La maquette utilise une palette de huit couleurs, six tailles de texte et des espacements définis par des variables.

Après le retour de l’enseignant, les composants réutilisables ont été améliorés et les accroches sur image ont été étendues aux pages des cours et de l’association. Un voile sombre permet d’améliorer la lisibilité des textes sur les photographies.

## Le HTML
J’ai commencé l’intégration HTML étape par étape en m’appuyant sur le support de cours d’intégration web et sur l’aide de ChatGPT. J’ai essayé de comprendre le rôle des différentes balises, la méthode BEM et la structure des pages en appliquant les notions vues en cours. J’ai également appris à corriger certaines erreurs, notamment les problèmes d’imbrication des balises et de hiérarchie des titres.

Après avoir intégré les deux premières pages progressivement, j’ai demandé à l’IA de générer le code complet des pages restantes afin de gagner du temps et de respecter les délais de la SAÉ.

J’ai ensuite intégré le code dans VS Code, vérifié chaque page avec le validateur W3C et corrigé les erreurs signalées. J’ai également effectué plusieurs commits pour conserver une trace de mon avancement.
## Le CSS
J’ai utilisé des variables CSS pour centraliser les couleurs, les typographies, les tailles de texte et les espacements de ma charte graphique.

La méthode BEM a été utilisée pour organiser les classes et faciliter la réutilisation des styles. La mise en page repose principalement sur Flexbox.

J’ai travaillé en mobile first, en utilisant une largeur de référence de 360 px correspondant à ma maquette Figma.

J’ai demandé à ChatGPT de m’aider à écrire et à corriger les règles CSS, puis j’ai comparé le résultat dans Live Server avec la maquette.

Le validateur CSS du W3C signale deux erreurs concernant les fonctionnalités modernes allow-discrete et @starting-style, utilisées pour l’animation du menu, ainsi que douze avertissements concernant les variables CSS.

J’ai conservé ces propriétés car elles sont utiles au projet et les deux fonctionnalités d’animation sont décrites dans la spécification CSS Transitions niveau 2.

Source : https://www.w3.org/TR/css-transitions-2/

## Le défi de ma charte
Le défi de la charte « Contrasté énergique » consiste à superposer du texte sur une photographie tout en conservant une bonne lisibilité.

Pour cela, j’ai utilisé des dégradés sombres avec linear-gradient() et des images d’arrière-plan. Sur les fiches des cours, les photographies sont également associées à un voile sombre.

La principale difficulté était de trouver un équilibre entre la visibilité de la photographie et le contraste du texte blanc.

Cette technique est utilisée sur l’accueil, les cours, les deux fiches détaillées et la page de l’association.
## L’accessibilité
J’ai utilisé des alternatives textuelles pour les images informatives, des labels associés aux champs des formulaires et des balises HTML sémantiques.

Les éléments interactifs disposent d’un indicateur de focus visible pour permettre la navigation au clavier.

J’ai également vérifié le fonctionnement du menu, du carrousel, des filtres, des galeries et des formulaires au clavier.

J’ai effectué une analyse Lighthouse en mode mobile sur les huit pages du site.

| Page | Performance | Accessibilité | Bonnes pratiques | SEO |
|---|---:|---:|---:|---:|
| Accueil | 90 | 100 | 100 | 91 |
| Les cours | 92 | 100 | 100 | 91 |
| Petits grimpeurs | 98 | 100 | 100 | 91 |
| Technique et lecture de bloc | 95 | 100 | 100 | 91 |
| L’association | 96 | 100 | 100 | 91 |
| Contact | 99 | 100 | 100 | 91 |
| Mentions légales | 98 | 100 | 100 | 91 |
| 404 | 98 | 100 | 100 | 91 |
| **Moyenne** | **95,75** | **100** | **100** | **91** |

Ces résultats ont été obtenus en local avec Live Server le 11 décembre 2026. Un score de 100 en accessibilité ne garantit pas à lui seul une accessibilité complète, d’où les vérifications manuelles complémentaires.

## Le poids des pages
J’ai utilisé Squoosh pour convertir les onze photographies JPEG au format WebP. J’ai adapté leur largeur selon leur utilisation : 1080 px pour l’accroche principale, 960 px pour certaines accroches secondaires, 720 px pour les cartes et 480 px pour les petites images des galeries.

J’ai choisi une qualité de compression comprise entre 75 et 80 pour conserver un bon rendu visuel tout en réduisant le poids des images. Par exemple, la photographie accroche.webp pèse 68,9 Ko, soit une réduction de 81 %.

J’ai également utilisé le chargement différé des images secondaires et des polices locales au format WOFF2.

J’ai contrôlé le poids des pages avec l’onglet Réseau des outils de développement du navigateur. Les résultats m’ont paru satisfaisants.

La vidéo de la page Association est au format MP4 et ne se lance pas automatiquement.
## Le JavaScript
Les scripts JavaScript sont placés dans le dossier src/js/.

Les interactions réalisées sont :

Le menu mobile rétractable avec l’API Popover et une animation CSS.

Le carrousel horizontal de la page d’accueil.

Le filtrage des cours selon le public et le niveau.

L’agrandissement des photographies des deux fiches de cours, avec navigation entre les images et fermeture de la galerie.

La recherche par titres et mots-clés sur la page 404.

J’ai demandé à ChatGPT de m’accompagner dans la réalisation de ces interactions et de générer certaines parties du code.Tout en lui demandant de m'expliquer le code, afin que je comprennes.

Les notions abordées comprennent la sélection des éléments HTML, les événements, les tableaux, les conditions, le filtrage des données et la modification du DOM.

J’ai testé les interactions dans mon navigateur après leur intégration.

La recherche repose sur un catalogue local de mots-clés et non sur une indexation complète du site. Elle est sensible aux accents.

## L’IA
J’ai utilisé ChatGPT pour m’accompagner dans les différentes étapes de la SAÉ concernant  l’intégration HTML.

Pour le HTML, j’ai d’abord demandé des explications sur les balises, la méthode BEM et la structure des pages. J’ai réalisé les deux premières pages étape par étape en m’appuyant également sur mon cours. Pour gagner du temps, j’ai ensuite demandé à ChatGPT de générer le code complet des pages restantes.

J’ai vérifié moi-même la validité des sept pages avec le validateur W3C et utilisé l’IA pour comprendre et corriger les erreurs rencontrées.

| Sujet de mes demandes | Notions abordées | Vérifications effectuées |
|---|---|---|
| Structure HTML et erreurs de balises | Balisage sémantique et imbrication | Validateur HTML du W3C |
| Intégration de la maquette en CSS | Variables, Flexbox et méthode BEM | Comparaison avec Figma dans Live Server |
| Lisibilité du texte sur les images | Dégradés et contraste | Vérification visuelle |
| Optimisation des photographies | WebP, dimensions et compression | Comparaison des poids des images |
| Menu et carrousel | Événements, défilement et animation | Tests dans le navigateur |
| Filtres des cours | Conditions et sélection des éléments | Essais des différents filtres |
| Galeries photographiques | Dialogues, événements et navigation | Ouverture, navigation et fermeture |
| Recherche sur la page 404 | Tableaux, filter(), includes() et DOM | Recherche avec différents mots-clés |
| Harmonisation de Figma | Composants, variables et états interactifs | Comparaison avec le site |
| Validation du site | Compréhension des signalements et des audits | W3C, Lighthouse et tests manuels |

J'utilise l'IA pour realiser l'integration de la maquette, cependant j'essyae toujours d'appliquer les cours et notions vu en cours. Quand j'ajoute du code l'IA m'explique correctement les fonctions ajoutées afin que je comprennes correctement.