import type { PresenceSetting } from "@nowly/sdk"

export default {
  showBrowsing: {
    type: "boolean",
    default: false,
    label: {
      "en-US": "Show browsing activity",
      "fr-FR": "Afficher l'activité de navigation",
      "es-ES": "Mostrar actividad de navegación",
      "de-DE": "Surfaktivität anzeigen",
      "pt-BR": "Mostrar atividade de navegação",
      "pl-PL": "Pokaż aktywność przeglądania",
      "ja-JP": "閲覧アクティビティを表示",
      "ko-KR": "탐색 활동 표시",
      "tr-TR": "Gezinme etkinliğini göster",
      "ms-MY": "Tunjukkan aktiviti melayari",
      "el-GR": "Εμφάνιση δραστηριότητας περιήγησης",
    },
    description: {
      "en-US": "Show activity on the other pages of the site.",
      "fr-FR": "Affiche l'activité sur les autres pages du site.",
      "es-ES": "Muestra actividad en las demás páginas del sitio.",
      "de-DE": "Zeigt Aktivität auf den anderen Seiten der Website.",
      "pt-BR": "Mostra atividade nas outras páginas do site.",
      "pl-PL": "Pokazuje aktywność na pozostałych stronach serwisu.",
      "ja-JP": "サイトのほかのページでもアクティビティを表示します。",
      "ko-KR": "사이트의 다른 페이지에서도 활동을 표시합니다.",
      "tr-TR": "Sitenin diğer sayfalarında da etkinlik gösterir.",
      "ms-MY": "Tunjukkan aktiviti pada halaman lain di laman ini.",
      "el-GR": "Εμφανίζει δραστηριότητα και στις άλλες σελίδες του ιστότοπου.",
    },
  },
} satisfies Record<string, PresenceSetting>
