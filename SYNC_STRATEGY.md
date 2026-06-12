# Architecture de Synchronisation

L'application est conçue "Offline-first" mais préparée pour être connectée à un backend (Supabase, Firebase, ou backend sur mesure) pour synchroniser les données utilisateurs entre les appareils.

## Stratégie : Local First

La source de vérité pour l'expérience utilisateur est locale (IndexedDB via Dexie).
Toutes les lectures et écritures se font d'abord dans la base locale, garantissant une UI fluide sans délai réseau.

## Modèle de données (SyncEntity)

Chaque entité (Note, Favori, Historique) possède les champs suivants pour faciliter la synchronisation :
- `id` : Un UUID généré côté client.
- `createdAt` : Timestamp de création.
- `updatedAt` : Timestamp de la dernière modification.
- `deletedAt` : (Optionnel) Timestamp de suppression (Soft delete).
- `syncStatus` : État de la synchronisation locale (`synced`, `pending`, `conflict`, `deleted`).

## Implémentation future avec Supabase/Firebase

Le fichier `src/services/sync/syncService.ts` est prévu pour accueillir cette logique.

### Flux Push (Client -> Serveur)
1. Le client requête la base locale pour trouver les entités dont `syncStatus` est `pending` ou `deleted`.
2. Le client envoie ces modifications au backend en batch.
3. Le backend valide et applique les changements (Upsert).
4. En cas de succès, le client met à jour le statut local de ces entités à `synced`. (Si `deleted`, l'entité peut être purgée de la base locale).

### Flux Pull (Serveur -> Client)
1. Le client stocke un "lastSyncTimestamp".
2. Le client demande au backend toutes les entités modifiées depuis "lastSyncTimestamp".
3. Le client fusionne les changements dans sa base locale.

### Résolution de conflits
La stratégie la plus simple pour Omed Scripture est "Last Write Wins" (La dernière modification l'emporte), basée sur le champ `updatedAt`.
Si une entité a été modifiée localement et sur le serveur, on compare les `updatedAt` pour savoir quelle version garder.
