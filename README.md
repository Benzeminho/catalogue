# Catalogue Rick and Morty

Projet final du cours React (B3) : un catalogue des personnages de la série Rick and Morty, alimenté par l'API publique [rickandmortyapi.com](https://rickandmortyapi.com).

**Site en ligne : https://benzeminho.github.io/catalogue/**

> Ce README a été rédigé par une IA.

## Fonctionnalités

- Liste des 826 personnages, 20 par page, avec pagination.
- Recherche par nom et filtre par statut (Alive, Dead, unknown).
- Fiche détaillée de chaque personnage : espèce, type, genre, origine, dernier lieu connu, nombre d'épisodes.
- Écrans dédiés au chargement, aux erreurs, à une recherche sans résultat, à un personnage introuvable et aux adresses inconnues (404).

## Consigne

| Exigence | Où dans le code |
|---|---|
| **Barre de navigation** : `NavLink`, lien actif, `aria-current` | `src/components/Navbar/Navbar.jsx` |
| **Liste `/catalogue`** : service, 3 états, `key`, pagination | `src/services/api.js`, `src/pages/CataloguePage.jsx`, `src/components/CharacterGrid/`, `src/components/Pagination/` |
| **Fiche `/catalogue/:id`** : `useParams`, élément inexistant, 404 | `src/pages/CharacterPage/CharacterPage.jsx`, `src/pages/NotFoundPage.jsx` |
| **Recherche et filtre** : formulaires contrôlés avec `label` | `src/components/SearchForm/SearchForm.jsx` |
| *Facultatif* : déploiement sur GitHub Pages | `.github/workflows/deploy.yml` |

Quelques détails :

- **3 états** : chaque page qui charge des données gère `isLoading`, `error` et les données, dans un `useEffect` qui ignore les réponses arrivées trop tard (variable `ignore`).
- **Élément inexistant** : un identifiant inconnu (`/catalogue/99999`) ou non numérique (`/catalogue/abc`) affiche « Personnage introuvable ». Une adresse qui ne correspond à aucune route affiche la page 404.
- **Recherche sans résultat** : l'API répond 404 quand rien ne correspond ; le service le traite comme une liste vide, pas comme une erreur.
- **Pagination** : changer la recherche ou le filtre revient à la page 1.

## Technologies

- [React 19](https://fr.react.dev) avec [Vite](https://vite.dev)
- [React Router](https://reactrouter.com) en mode déclaratif
- CSS simple, un fichier par composant
- [Oxlint](https://oxc.rs) pour le lint

## Installation et lancement

Il faut [Node.js](https://nodejs.org) (version 22 ou plus).

```bash
git clone https://github.com/Benzeminho/catalogue.git
cd catalogue
npm install
npm run dev
```

Le site s'ouvre sur http://localhost:5173.

| Commande | Rôle |
|---|---|
| `npm run dev` | Lance le serveur de développement |
| `npm run build` | Construit le site dans `dist/` (avec un `404.html` pour GitHub Pages) |
| `npm run preview` | Sert le build sur http://localhost:4173/catalogue/ |
| `npm run lint` | Vérifie le code avec Oxlint |

## Structure du projet

```
src/
├── main.jsx            Point d'entrée : BrowserRouter et App
├── App.jsx             Navbar, lien d'évitement et déclaration des routes
├── index.css           Styles globaux, couleurs, polices et décor
├── services/
│   └── api.js          Tous les appels à l'API Rick and Morty
├── components/         Composants réutilisables, chacun avec son CSS
│   ├── Navbar/
│   ├── SearchForm/
│   ├── CharacterGrid/
│   ├── CharacterCard/
│   ├── Pagination/
│   ├── Loader/
│   └── ErrorMessage/
├── pages/              Une page par route
│   ├── HomePage.jsx        /
│   ├── CataloguePage.jsx   /catalogue
│   ├── CharacterPage/      /catalogue/:id
│   └── NotFoundPage.jsx    toutes les autres adresses
└── assets/             Polices et formes du décor
```

## Déploiement

Le site est publié sur GitHub Pages par GitHub Actions à chaque push sur `main`. Comme il est servi dans le sous-dossier `/catalogue/` :

- `vite.config.js` définit `base: '/catalogue/'` pour le build ;
- `BrowserRouter` reçoit ce même chemin en `basename` ;
- le build copie `index.html` en `404.html`, pour qu'un rechargement (F5) sur une fiche affiche l'application au lieu de la page 404 de GitHub.
