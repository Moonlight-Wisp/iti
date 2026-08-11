# ÌTÌ — Identité de marque & brand guide interactif

Charte de marque d'un torréfacteur de spécialité, consultable en ligne : logo,
cinq teintes, trois familles typographiques, ton de marque et applications.

**[Voir le site →](https://iti-delta.vercel.app/)**

## Le parti pris

Une charte livrée en PDF se périme le jour où on la range. Celle-ci est un site
— six sections navigables, mises à jour en un déploiement.

- **Navigable plutôt qu'imprimable.** On cherche une teinte, on la trouve, on
  la copie. Pas de page 34 à faire défiler.
- **Une section « voix » au même rang que le logo.** La plupart des chartes
  traitent le ton de marque en annexe, alors que c'est ce qui sert tous les
  jours. Ici elle a le même poids, et elle montre la même phrase avant et
  après réécriture plutôt que d'opposer deux listes : c'est le travail réel.
- **La structure suit la torréfaction.** Les sections ne sont pas numérotées
  01→05 mais nommées par les phases d'un roast — charge, point de bascule,
  séchage, Maillard, premier crack, développement, drop — chacune avec sa
  minute et sa température. Une courbe se trace à gauche à mesure qu'on
  descend. Le repère dit quelque chose de vrai du métier au lieu de décorer.
- **Un système, pas une planche.** Cinq teintes et trois familles
  typographiques, chacune avec sa règle d'emploi — de quoi produire une page
  neuve sans redemander l'avis du concepteur.

## Stack

Vite · HTML, CSS et JavaScript sans framework · Vercel

Pas de framework : c'est un document, pas une application. HTML, CSS et JS
pèsent 16 ko compressés à eux trois.

- **Aucune requête vers un tiers.** Les quatre polices sont servies depuis le
  domaine (80 ko, sous-ensemble latin) : pas de Google Fonts dans le chemin
  critique, pas de saut de police au chargement, rien à déclarer côté données
  personnelles.
- **Images responsives.** `npm run images` génère les variantes 480 et 900 px
  du moodboard. Un téléphone télécharge 582 ko au lieu de 1,6 Mo.
- **Feuille d'impression.** Une charte finit sur une table, à côté d'un BAT :
  elle sort en encre sur blanc, sans les photos ni la navigation.

## Statut

Projet de démonstration : ÌTÌ est une marque fictive, créée pour l'exercice.
Identité, contenus et applications sont conçus de bout en bout.

## Étude de cas

Les décisions de conception sont détaillées ici :
**[michaelkodji.com/fr/projects/iti-brand-guide](https://michaelkodji.com/fr/projects/iti-brand-guide)**

---

Michael Kodji — développeur web full stack, Abidjan · [michaelkodji.com](https://michaelkodji.com)
