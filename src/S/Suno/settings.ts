import type { PresenceSetting } from "@nowly/sdk"

export default {
  showButtons: {
    type: "boolean",
    default: true,
    label: {
      "fr-FR": "Afficher les boutons",
      "en-US": "Show buttons",
      "es-ES": "Mostrar botones",
      "de-DE": "Schaltflächen anzeigen",
      "pt-BR": "Mostrar botões",
      "pl-PL": "Pokaż przyciski",
      "ja-JP": "ボタンを表示",
      "ko-KR": "버튼 표시",
      "tr-TR": "Düğmeleri göster",
      "ms-MY": "Tunjukkan butang",
      "el-GR": "Εμφάνιση κουμπιών",
    },
    description: {
      "fr-FR": "Affiche un bouton pour ouvrir la page en cours.",
      "en-US": "Show a button to open the current page.",
      "es-ES": "Muestra un botón para abrir la página actual.",
      "de-DE": "Zeigt eine Schaltfläche zum Öffnen der aktuellen Seite.",
      "pt-BR": "Mostra um botão para abrir a página atual.",
      "pl-PL": "Pokazuje przycisk otwierający bieżącą stronę.",
      "ja-JP": "現在のページを開くボタンを表示します。",
      "ko-KR": "현재 페이지를 여는 버튼을 표시합니다.",
      "tr-TR": "Geçerli sayfayı açan bir düğme gösterir.",
      "ms-MY": "Tunjukkan butang untuk membuka halaman semasa.",
      "el-GR": "Εμφανίζει ένα κουμπί για άνοιγμα της τρέχουσας σελίδας.",
    },
  },
  hideMusic: {
    "type": "boolean",
    "default": false,
    "label": {
      "fr-FR": "Masquer la musique",
      "en-US": "Hide music",
      "es-ES": "Ocultar música",
      "de-DE": "Musik ausblenden",
      "pt-BR": "Música de esconder",
      "pl-PL": "Ukryj muzykę",
      "ja-JP": "音楽を隠す",
      "ko-KR": "음악 숨기기",
      "tr-TR": "Müziği gizle",
      "ms-MY": "Sembunyikan muzik",
      "el-GR": "Απόκρυψη μουσικής"
    },
    "description": {
      "fr-FR": "Ne montre pas le morceau en cours d'écoute.",
      "en-US": "Does not show the track while playing.",
      "es-ES": "No muestra la pista mientras se reproduce.",
      "de-DE": "Zeigt die Spur beim Spielen nicht an.",
      "pt-BR": "Não mostra a faixa enquanto está jogando.",
      "pl-PL": "Nie pokazuje utworu podczas odtwarzania.",
      "ja-JP": "プレイ中にトラックが表示されません。",
      "ko-KR": "재생 중에 트랙이 표시되지 않습니다.",
      "tr-TR": "Çalarken parça gösterilmez.",
      "ms-MY": "Tidak memaparkan trek semasa dimainkan.",
      "el-GR": "Δεν εμφανίζει το κομμάτι κατά την αναπαραγωγή."
    }
  },
  hideStats: {
    "type": "boolean",
    "default": false,
    "label": {
      "fr-FR": "Masquer les statistiques",
      "en-US": "Hide statistics",
      "es-ES": "Ocultar estadísticas",
      "de-DE": "Statistiken ausblenden",
      "pt-BR": "Ocultar estatísticas",
      "pl-PL": "Ukryj statystyki",
      "ja-JP": "統計を非表示",
      "ko-KR": "통계 숨기기",
      "tr-TR": "İstatistikleri gizle",
      "ms-MY": "Sembunyikan statistik",
      "el-GR": "Απόκρυψη στατιστικών"
    },
    "description": {
      "fr-FR": "Cache les écoutes, les sons et les abonnés.",
      "en-US": "Hides listens, sounds, and subscribers.",
      "es-ES": "Oculta escuchas, sonidos y suscriptores.",
      "de-DE": "Verbirgt Zuhören, Geräusche und Abonnenten.",
      "pt-BR": "Esconde ouvidas, sons e assinantes.",
      "pl-PL": "Ukrywa słuchania, dźwięki i subskrybentów.",
      "ja-JP": "聴く、音を聞く、購読者を隠します。",
      "ko-KR": "청취, 소리, 구독자를 숨깁니다.",
      "tr-TR": "Dinlemeleri, sesleri ve aboneleri gizler.",
      "ms-MY": "Menyembunyikan pendengaran, bunyi, dan pelanggan.",
      "el-GR": "Κρύβει ακουστικά, ήχους και συνδρομητές."
    }
  },
  hideProfile: {
    "type": "boolean",
    "default": false,
    "label": {
      "fr-FR": "Masquer les profils",
      "en-US": "Hide profiles",
      "es-ES": "Ocultar perfiles",
      "de-DE": "Profile ausblenden",
      "pt-BR": "Ocultar perfis",
      "pl-PL": "Ukryj profile",
      "ja-JP": "プロファイルを非表示にする",
      "ko-KR": "프로필 숨기기",
      "tr-TR": "Profilleri gizle",
      "ms-MY": "Sembunyikan profil",
      "el-GR": "Απόκρυψη προφίλ"
    },
    "description": {
      "fr-FR": "Cache le nom, la photo et les boutons sur les pages de profil.",
      "en-US": "Hides the name, photo, and buttons on profile pages.",
      "es-ES": "Oculta el nombre, la foto y los botones en las páginas de perfil.",
      "de-DE": "Verbirgt Name, Foto und Schaltflächen auf Profilseiten.",
      "pt-BR": "Oculta o nome, a foto e os botões nas páginas de perfil.",
      "pl-PL": "Ukrywa imię, zdjęcie i przyciski na stronach profilu.",
      "ja-JP": "プロフィールページ上の名前、写真、ボタンを非表示にします。",
      "ko-KR": "프로필 페이지의 이름, 사진, 버튼을 숨깁니다.",
      "tr-TR": "Profil sayfalarındaki ismi, fotoğrafı ve düğmeleri gizler.",
      "ms-MY": "Menyembunyikan nama, foto, dan butang pada halaman profil.",
      "el-GR": "Κρύβει το όνομα, τη φωτογραφία και τα κουμπιά στις σελίδες προφίλ."
    }
  },
} satisfies Record<string, PresenceSetting>
