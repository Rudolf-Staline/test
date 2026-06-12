# Format des données bibliques

L'application Omed Scripture attend des fichiers JSON statiques pour charger le contenu des Bibles. Ce choix permet une grande scalabilité, une facilité de mise en cache (PWA/CDN) et une intégration simple de nouvelles traductions.

Tous les fichiers doivent être placés dans : `/public/bibles/{translationId}/`

## 1. L'Index de traduction : `index.json`

Ce fichier décrit la traduction et liste tous les livres disponibles.

```json
{
  "translationId": "lsg",
  "name": "Louis Segond 1910",
  "language": "fr",
  "license": "public-domain",
  "books": [
    {
      "id": "gen",
      "name": "Genèse",
      "abbreviation": "Gn",
      "testament": "old",
      "chapterCount": 50,
      "order": 1
    },
    {
      "id": "exo",
      "name": "Exode",
      "abbreviation": "Ex",
      "testament": "old",
      "chapterCount": 40,
      "order": 2
    }
  ]
}
```

## 2. Le contenu d'un livre : `{bookId}.json`

Chaque livre possède son propre fichier. Par exemple, pour la Genèse : `gen.json`.

```json
{
  "bookId": "gen",
  "chapters": [
    {
      "number": 1,
      "verses": [
        { "number": 1, "text": "Au commencement, Dieu créa les cieux et la terre." },
        { "number": 2, "text": "La terre était informe et vide: il y avait des ténèbres à la surface de l'abîme..." }
      ]
    },
    {
      "number": 2,
      "verses": [
        { "number": 1, "text": "Ainsi furent achevés les cieux et la terre, et toute leur armée." }
      ]
    }
  ]
}
```

## Instructions pour l'ajout massif

Pour importer une Bible complète, il est recommandé de créer un script Node.js ou Python qui parse un format XML biblique (comme OSIS ou Zefania) et qui génère cette arborescence JSON.
