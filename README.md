# Gestion d'événements — Frontend

Interface React permettant de consulter des événements et de s'y inscrire.

## Stack

- React + Vite
- react-router-dom
- CSS natif (pas de framework UI)

## Prérequis

- Node.js 18+

## Installation

Cloner le dépôt puis installer les dépendances :

```bash
git clone <url-du-repo>
cd gestion-evenements
npm install
```

## Lancer l'application

```bash
npm run dev
```

L'application est accessible sur `http://localhost:5173`.

## Connexion à l'API

Tous les appels HTTP sont centralisés dans `src/api/events.js`.
L'URL de base est configurée en haut du fichier :

```js
const BASE_URL = "http://localhost:3000/api"
```

Pour brancher un backend local, il suffit de modifier cette seule ligne.

> En l'absence d'un backend disponible durant le développement,
> les données sont simulées dans ce même fichier pour permettre
> de travailler sur l'interface de façon autonome.

## Structure du projet
## Écrans

**Écran 1 — Liste des événements** (`/`)
- Affichage des événements en cartes
- Barre de recherche textuelle filtrante
- Indicateur visuel pour les événements complets

**Écran 2 — Détail et inscription** (`/events/:id`)
- Toutes les informations de l'événement
- Compteur de places restantes mis à jour après chaque inscription
- Formulaire d'inscription désactivé si l'événement est complet
- Retour utilisateur lisible après soumission (succès ou erreur)

## Gestion des erreurs API

Les codes HTTP retournés par l'API sont traduits en messages clairs :

| Code | Signification | Message affiché |
|      |               |                 |
| 400  | Champ invalide | Message retourné par l'API |
| 409  | Email déjà inscrit | "Cet email est déjà inscrit à cet événement."
| 422  | Événement complet | "Cet événement est complet." |
| 404  | Événement introuvable | Redirection vers l'accueil |
