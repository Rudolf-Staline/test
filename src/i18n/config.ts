import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  fr: {
    translation: {
      "app.title": "Omed",
      "app.subtitle": "Étude et méditation biblique",
      "nav.read": "Lire",
      "nav.search": "Rech.",
      "nav.plans": "Plans",
      "nav.saved": "Notes",
      "nav.settings": "Param.",
      "home.votd": "Verset du jour",
      "home.continue": "Continuer la lecture",
      "home.continue_desc": "Reprendre où vous en étiez",
      "home.recent_favs": "Favoris récents",
      "home.recent_history": "Historique récent",
      "home.see_all": "Voir tout",
      "home.empty_favs": "Aucun favori pour le moment.",
      "home.empty_history": "Aucun historique récent.",
      "home.quick_nav": "Navigation rapide",
      "reader.chapter_not_found": "Ce chapitre n'est pas disponible.",
      "reader.prev": "Précédent",
      "reader.next": "Suivant",
      "reader.copy": "Copier",
      "reader.highlight": "Surligner",
      "reader.note": "Note",
      "reader.favorite": "Favori",
      "reader.add_note": "Ajouter une note",
      "reader.cancel": "Annuler",
      "reader.save": "Enregistrer",
      "reader.thoughts": "Vos pensées...",
      "reader.select_passage": "Sélectionner un passage",
      "reader.close": "Fermer",
      "settings.title": "Paramètres",
      "settings.appearance": "Apparence",
      "settings.theme": "Thème",
      "settings.theme.light": "Clair",
      "settings.theme.sepia": "Sépia",
      "settings.theme.dark": "Sombre",
      "settings.font_size": "Taille du texte",
      "settings.reading": "Lecture",
      "settings.default_translation": "Traduction par défaut",
      "settings.immersive_mode": "Mode Immersif",
      "settings.immersive_desc": "Masquer la navigation pendant la lecture",
      "settings.data": "Données",
      "settings.export": "Exporter mes données",
      "settings.import": "Importer des données",
      "settings.reset": "Réinitialiser l'application",
    }
  },
  en: {
    translation: {
      "app.title": "Omed",
      "app.subtitle": "Bible study and meditation",
      "nav.read": "Read",
      "nav.search": "Search",
      "nav.plans": "Plans",
      "nav.saved": "Notes",
      "nav.settings": "Settings",
      "home.votd": "Verse of the Day",
      "home.continue": "Continue Reading",
      "home.continue_desc": "Pick up where you left off",
      "home.recent_favs": "Recent Favorites",
      "home.recent_history": "Recent History",
      "home.see_all": "See all",
      "home.empty_favs": "No favorites yet.",
      "home.empty_history": "No recent history.",
      "home.quick_nav": "Quick Navigation",
      "reader.chapter_not_found": "This chapter is not available.",
      "reader.prev": "Previous",
      "reader.next": "Next",
      "reader.copy": "Copy",
      "reader.highlight": "Highlight",
      "reader.note": "Note",
      "reader.favorite": "Favorite",
      "reader.add_note": "Add a note",
      "reader.cancel": "Cancel",
      "reader.save": "Save",
      "reader.thoughts": "Your thoughts...",
      "reader.select_passage": "Select a passage",
      "reader.close": "Close",
      "settings.title": "Settings",
      "settings.appearance": "Appearance",
      "settings.theme": "Theme",
      "settings.theme.light": "Light",
      "settings.theme.sepia": "Sepia",
      "settings.theme.dark": "Dark",
      "settings.font_size": "Font Size",
      "settings.reading": "Reading",
      "settings.default_translation": "Default Translation",
      "settings.immersive_mode": "Immersive Mode",
      "settings.immersive_desc": "Hide navigation during reading",
      "settings.data": "Data",
      "settings.export": "Export my data",
      "settings.import": "Import data",
      "settings.reset": "Reset application",
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: "fr", // Fallback, will be overridden by store
    fallbackLng: "fr",
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
