# Architecture de l'Application

Omed Scripture utilise une architecture modulaire centrée autour des fonctionnalités (Feature-Sliced Design).

## Structure des répertoires

```
src/
├── app/                  # Initialisation, providers, routeur principal
├── components/           # Composants partagés (UI, layout)
├── features/             # Modules fonctionnels encapsulés
│   ├── bible/            # Logique du lecteur, navigation
│   ├── history/          # Suivi de l'historique
│   ├── home/             # Tableau de bord principal
│   ├── notes/            # Notes et Favoris
│   ├── onboarding/       # Flow d'accueil
│   ├── reading-plans/    # Plans de lecture
│   ├── search/           # Recherche textuelle
│   └── settings/         # Paramètres et gestion des données
├── hooks/                # Hooks globaux (Zustand stores)
├── services/             # Accès aux données et services externes
│   ├── bible/            # Fetching des fichiers statiques
│   ├── storage/          # Dexie IndexedDB
│   └── sync/             # Placeholder pour la synchro
├── tests/                # Configuration des tests
├── types/                # Types métier (TS Interfaces)
└── utils/                # Utilitaires (cn pour tailwind)
```

## Gestion d'état

L'état est divisé en deux catégories :
1. **État persistant de l'utilisateur :** Géré par IndexedDB (via Dexie). Les composants utilisent `useLiveQuery` pour observer les changements en temps réel. (Notes, Favoris, Historique).
2. **État de l'application (UI) :** Géré par Zustand. (Thème courant, livre courant, chapitre courant).

## Base de données locale (Dexie)

Le schéma est défini dans `src/services/storage/db.ts`.
Nous utilisons des index pour optimiser les requêtes, par exemple `id, reference.bookId, createdAt` pour filtrer les notes par livre rapidement.
