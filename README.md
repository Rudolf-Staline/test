# Omed Scripture

Omed Scripture est une application web moderne de lecture, d'étude, d'annotation et d'organisation biblique. Elle est conçue pour offrir une expérience utilisateur calme, profonde et élégante, optimisée pour la lecture longue, que ce soit en ligne ou hors ligne.

## Objectifs du produit

-   **Lecture immersive :** Interfaces épurées, modes visuels (Clair, Sépia, Sombre), et réglages de la taille du texte.
-   **Étude approfondie :** Surlignage de versets, ajout de notes personnelles, mémorisation de favoris.
-   **Organisation :** Historique de lecture, recherche rapide, plans de lecture.
-   **Disponibilité constante :** Application Progressive (PWA) fonctionnant offline avec mise en cache des textes lus.
-   **Architecture solide :** Prête pour la synchronisation des données (Supabase/Firebase) et l'ajout facile de nouvelles traductions.

## Stack technique

-   **Frontend :** React 19, TypeScript
-   **Build & Dev :** Vite, Vitest
-   **Style :** Tailwind CSS 4.0
-   **Routage :** React Router DOM
-   **Gestion d'état :** Zustand
-   **Stockage local :** Dexie.js (IndexedDB)
-   **PWA :** vite-plugin-pwa

## Architecture

L'application est découpée par fonctionnalités (Feature-Sliced Design simplifié) :
-   `src/app` : Entrée de l'application, routeur.
-   `src/components` : Composants UI réutilisables et composants de layout globaux.
-   `src/features` : Modules fonctionnels (Lecteur, Onboarding, Recherche, Historique, etc.).
-   `src/services` : Logique métier et accès aux données (BibleService, StorageService, SyncService).
-   `src/types` : Types de données métier partagés.

Des documents complémentaires détaillent :
-   [ARCHITECTURE.md](./ARCHITECTURE.md) : Modèle de données complet et flux de données.
-   [DATA_FORMAT.md](./DATA_FORMAT.md) : Format attendu pour les fichiers de Bibles.
-   [SYNC_STRATEGY.md](./SYNC_STRATEGY.md) : Stratégie de synchronisation préparée.

## Installation et lancement local

1.  **Cloner le dépôt** et naviguer à la racine.
2.  **Installer les dépendances :**
    ```bash
    npm install
    ```
3.  **Lancer le serveur de développement :**
    ```bash
    npm run dev
    ```
4.  **Builder pour la production :**
    ```bash
    npm run build
    ```
5.  **Lancer les tests :**
    ```bash
    npm run test
    ```

## Limites connues et feuille de route

-   **Données Bibliques :** Actuellement, seule une partie de la Genèse est fournie pour démonstration. Il est nécessaire de télécharger et de formater une Bible complète (voir `DATA_FORMAT.md`).
-   **Recherche Performante :** La recherche actuelle parcourt séquentiellement les fichiers JSON. Pour une Bible complète, une future version inclura un index de recherche complet précompilé.
-   **Synchronisation :** L'architecture des données (horodatages, statuts de synchro) est en place, mais le backend (ex: Supabase/Firebase) n'est pas encore branché. Les données restent strictement locales (import/export manuel disponible).

## Comment ajouter une Bible complète

1.  Assurez-vous que la Bible est libre de droits.
2.  Créez un dossier dans `/public/bibles/{translationId}/`.
3.  Ajoutez un fichier `index.json` décrivant la traduction et listant les livres.
4.  Ajoutez un fichier `{bookId}.json` pour chaque livre, respectant la structure définie dans `DATA_FORMAT.md`.

## Fonctionnement offline (PWA)

L'application utilise un Service Worker (`vite-plugin-pwa`) pour mettre en cache les assets vitaux et les index des bibles. Les données utilisateur (notes, favoris) sont persistées dans IndexedDB via Dexie et restent toujours disponibles hors ligne. Les livres déjà ouverts sont également mis en cache localement par le navigateur et le BibleService.
