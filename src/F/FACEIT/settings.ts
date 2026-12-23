import type { PresenceSetting } from "@nowly/sdk";

export default {
  privacy: {
    type: "boolean",
    default: false,
    label: {
      "en-US": "Privacy mode",
      "fr-FR": "Mode privé",
      "es-ES": "Modo privado",
    },
    description: {
      "en-US": "Hide the map, score, player nicknames and match room button.",
      "fr-FR": "Masque la carte, le score, les pseudos et le bouton de la salle.",
      "es-ES": "Oculta el mapa, el marcador, los apodos y el botón de la sala.",
    },
  },
  showBrowsing: {
    type: "boolean",
    default: true,
    label: {
      "en-US": "Show browsing activity",
      "fr-FR": "Afficher la navigation",
      "es-ES": "Mostrar navegación",
    },
    description: {
      "en-US": "Show FACEIT activity when not queuing or in a match.",
      "fr-FR": "Affiche FACEIT hors file d'attente et partie.",
      "es-ES": "Muestra FACEIT fuera de la cola y de las partidas.",
    },
  },
} satisfies Record<string, PresenceSetting>;
