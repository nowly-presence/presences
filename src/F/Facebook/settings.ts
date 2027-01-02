import type { PresenceSetting } from "@nowly/sdk"

export default {
  privacy: {
    type: "boolean",
    default: true,
    label: {
      "en-US": "Privacy mode",
      "fr-FR": "Mode privé",
      "es-ES": "Modo privado"
    },
    description: {
      "en-US": "Hide video titles and the names of profiles and groups.",
      "fr-FR": "Masque les titres des vidéos et les noms des profils et des groupes.",
      "es-ES": "Oculta los títulos de los vídeos y los nombres de perfiles y grupos."
    }
  },
  showBrowsing: {
    type: "boolean",
    default: true,
    label: {
      "en-US": "Show browsing activity",
      "fr-FR": "Afficher la navigation",
      "es-ES": "Mostrar navegación"
    },
    description: {
      "en-US": "Show activity on the feed, Marketplace, and other browsing pages.",
      "fr-FR": "Affiche l'activité sur le fil, Marketplace et les autres pages de navigation.",
      "es-ES": "Muestra la actividad en el feed, Marketplace y las demás páginas de navegación."
    }
  },
  showButtons: {
    type: "boolean",
    default: true,
    label: {
      "en-US": "Show buttons",
      "fr-FR": "Afficher les boutons",
      "es-ES": "Mostrar botones"
    },
    description: {
      "en-US": "Show a button to open the current video, post, profile, or page.",
      "fr-FR": "Affiche un bouton pour ouvrir la vidéo, la publication, le profil ou la page en cours.",
      "es-ES": "Muestra un botón para abrir el vídeo, la publicación, el perfil o la página actual."
    }
  }
} satisfies Record<string, PresenceSetting>
