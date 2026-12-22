import { PresenceType, type PresenceData } from "@nowly/sdk"
import type baseStrings from "./locales/fr-FR.json"

const presence = new Presence()
let currentPath = ""
let pageStartedAt = Math.floor(Date.now() / 1000)

const readText = (selector: string): string | undefined =>
  document.querySelector(selector)?.textContent?.replace(/\s+/g, " ").trim() || undefined

const readImage = (selector: string): string | undefined => {
  const element = document.querySelector(selector)
  const source = element instanceof HTMLImageElement ? element.currentSrc || element.src : element?.getAttribute("src") ?? undefined
  return source?.startsWith("https://") ? source : undefined
}

const readMeta = (property: string): string | undefined =>
  document.querySelector<HTMLMetaElement>(`meta[property="${property}"]`)?.content.trim() || undefined

const readAddressQuery = (name: string): string | undefined => new URLSearchParams(window.location.search).get(name) || undefined

const textStepAfter = (value: string | undefined, separator: string): string | undefined => {
  const at = value?.indexOf(separator) ?? -1
  return at < 0 ? undefined : value?.slice(at + separator.length).trim() || undefined
}

const textStepRemovePrefix = (value: string | undefined, text: string): string | undefined =>
  value?.startsWith(text) ? value.slice(text.length).trim() || undefined : value

const textStepTrim = (value: string | undefined): string | undefined => value?.trim() || undefined

const textStepFallback = (value: string | undefined, text: string): string | undefined => value || text

presence.on("UpdateData", async () => {
  const strings = await presence.getStrings<typeof baseStrings>()
  const { pathname } = window.location
  if (pathname !== currentPath) {
    currentPath = pathname
    pageStartedAt = Math.floor(Date.now() / 1000)
  }

  if (pathname === "/" || pathname === "/live" || pathname === "/live/") {
    const data: PresenceData = {
      details: strings.accueilDetails,
      state: strings.accueilState,
      largeImageKey: Assets.Logo,
      largeImageText: "SensCritique",
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (new RegExp("^(?:https?://[^/]+)?/films(?!/(?:actualite|streaming|sorties-cinema|prochaines-sorties|sondages|les-meilleures)(?:[/?#]|$))(?:[/?#]|$)", "i").test(pathname)) {
    const data: PresenceData = {
      details: strings.rubriqueFilmsDetails,
      state: strings.rubriqueFilmsState,
      largeImageKey: Assets.Logo,
      largeImageText: "SensCritique",
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (new RegExp("^(?:https?://[^/]+)?/film/[^/?#]+/\\d+(?!\\d|/critiques)", "i").test(pathname)) {
    const h = readText("h1")
    const titre = textStepFallback(textStepTrim(h), "sélectionné")
    const cover = readMeta("og:image")
    const data: PresenceData = {
      details: strings.ficheFilmDetails,
      state: presence.formatString(strings.ficheFilmState, { titre: titre ?? "" }),
      largeImageKey: cover ?? Assets.Logo,
      largeImageText: "SensCritique",
      smallImageKey: Assets.Icon,
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (new RegExp("^(?:https?://[^/]+)?/series(?!/(?:actualite|streaming|sorties-cinema|prochaines-sorties|sondages|les-meilleures)(?:[/?#]|$))(?:[/?#]|$)", "i").test(pathname)) {
    const data: PresenceData = {
      details: strings.rubriqueSeriesDetails,
      state: strings.rubriqueSeriesState,
      largeImageKey: Assets.Logo,
      largeImageText: "SensCritique",
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (new RegExp("^(?:https?://[^/]+)?/serie/[^/?#]+/\\d+(?!\\d|/critiques)", "i").test(pathname)) {
    const h = readText("h1")
    const titre = textStepFallback(textStepTrim(h), "sélectionnée")
    const cover = readMeta("og:image")
    const data: PresenceData = {
      details: strings.ficheSerieDetails,
      state: presence.formatString(strings.ficheSerieState, { titre: titre ?? "" }),
      largeImageKey: cover ?? Assets.Logo,
      largeImageText: "SensCritique",
      smallImageKey: Assets.Icon,
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (new RegExp("^(?:https?://[^/]+)?/jeuxvideo(?!/(?:actualite|streaming|sorties-cinema|prochaines-sorties|sondages|les-meilleures)(?:[/?#]|$))(?:[/?#]|$)", "i").test(pathname)) {
    const data: PresenceData = {
      details: strings.rubriqueJeuxVideoDetails,
      state: strings.rubriqueJeuxVideoState,
      largeImageKey: Assets.Logo,
      largeImageText: "SensCritique",
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (new RegExp("^(?:https?://[^/]+)?/jeuvideo/[^/?#]+/\\d+(?!\\d|/critiques)", "i").test(pathname)) {
    const h = readText("h1")
    const titre = textStepFallback(textStepTrim(h), "sélectionné")
    const cover = readMeta("og:image")
    const data: PresenceData = {
      details: strings.ficheJeuVideoDetails,
      state: presence.formatString(strings.ficheJeuVideoState, { titre: titre ?? "" }),
      largeImageKey: cover ?? Assets.Logo,
      largeImageText: "SensCritique",
      smallImageKey: Assets.Icon,
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (new RegExp("^(?:https?://[^/]+)?/livres(?!/(?:actualite|streaming|sorties-cinema|prochaines-sorties|sondages|les-meilleures)(?:[/?#]|$))(?:[/?#]|$)", "i").test(pathname)) {
    const data: PresenceData = {
      details: strings.rubriqueLivresDetails,
      state: strings.rubriqueLivresState,
      largeImageKey: Assets.Logo,
      largeImageText: "SensCritique",
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (new RegExp("^(?:https?://[^/]+)?/livre/[^/?#]+/\\d+(?!\\d|/critiques)", "i").test(pathname)) {
    const h = readText("h1")
    const titre = textStepFallback(textStepTrim(h), "sélectionné")
    const cover = readMeta("og:image")
    const data: PresenceData = {
      details: strings.ficheLivreDetails,
      state: presence.formatString(strings.ficheLivreState, { titre: titre ?? "" }),
      largeImageKey: cover ?? Assets.Logo,
      largeImageText: "SensCritique",
      smallImageKey: Assets.Icon,
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (new RegExp("^(?:https?://[^/]+)?/bd(?!/(?:actualite|streaming|sorties-cinema|prochaines-sorties|sondages|les-meilleures)(?:[/?#]|$))(?:[/?#]|$)", "i").test(pathname)) {
    const data: PresenceData = {
      details: strings.rubriqueBdDetails,
      state: strings.rubriqueBdState,
      largeImageKey: Assets.Logo,
      largeImageText: "SensCritique",
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (new RegExp("^(?:https?://[^/]+)?/bd/[^/?#]+/\\d+(?!\\d|/critiques)", "i").test(pathname)) {
    const h = readText("h1")
    const titre = textStepFallback(textStepTrim(h), "sélectionnée")
    const cover = readMeta("og:image")
    const data: PresenceData = {
      details: strings.ficheBdDetails,
      state: presence.formatString(strings.ficheBdState, { titre: titre ?? "" }),
      largeImageKey: cover ?? Assets.Logo,
      largeImageText: "SensCritique",
      smallImageKey: Assets.Icon,
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (new RegExp("^(?:https?://[^/]+)?/musique(?!/(?:actualite|streaming|sorties-cinema|prochaines-sorties|sondages|les-meilleures)(?:[/?#]|$))(?:[/?#]|$)", "i").test(pathname)) {
    const data: PresenceData = {
      details: strings.rubriqueMusiqueDetails,
      state: strings.rubriqueMusiqueState,
      largeImageKey: Assets.Logo,
      largeImageText: "SensCritique",
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (new RegExp("^(?:https?://[^/]+)?/(?:album|morceau)/[^/?#]+/\\d+(?!\\d|/critiques)", "i").test(pathname)) {
    const h = readText("h1")
    const titre = textStepFallback(textStepTrim(h), "un album ou un morceau")
    const cover = readMeta("og:image")
    const data: PresenceData = {
      details: strings.ficheAlbumOuMorceauDetails,
      state: presence.formatString(strings.ficheAlbumOuMorceauState, { titre: titre ?? "" }),
      largeImageKey: cover ?? Assets.Logo,
      largeImageText: "SensCritique",
      smallImageKey: Assets.Icon,
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (new RegExp("^(?:https?://[^/]+)?/(?:films|series|jeuxvideo|livres|bd|musique)/actualite(?:[/?#]|$)", "i").test(pathname)) {
    const data: PresenceData = {
      details: strings.actualitesCulturellesDetails,
      state: strings.actualitesCulturellesState,
      largeImageKey: Assets.Logo,
      largeImageText: "SensCritique",
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (new RegExp("^(?:https?://[^/]+)?/(?:films|series)/streaming(?:[/?#]|$)", "i").test(pathname)) {
    const data: PresenceData = {
      details: strings.streamingDetails,
      state: strings.streamingState,
      largeImageKey: Assets.Logo,
      largeImageText: "SensCritique",
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (new RegExp("^(?:https?://[^/]+)?/(?:films|series|jeuxvideo|livres|bd|musique)/(?:sorties-cinema|prochaines-sorties)(?:[/?#]|$)", "i").test(pathname)) {
    const data: PresenceData = {
      details: strings.prochainesSortiesDetails,
      state: strings.prochainesSortiesState,
      largeImageKey: Assets.Logo,
      largeImageText: "SensCritique",
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (new RegExp("^(?:https?://[^/]+)?/(?:films|series|jeuxvideo|livres|bd|musique)/sondages(?:[/?#]|$)", "i").test(pathname)) {
    const data: PresenceData = {
      details: strings.sondagesEtTopsDetails,
      state: strings.sondagesEtTopsState,
      largeImageKey: Assets.Logo,
      largeImageText: "SensCritique",
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (new RegExp("^(?:https?://[^/]+)?/(?:films|series|jeuxvideo|livres|bd|musique)/les-meilleures(?:[/?#]|$)", "i").test(pathname)) {
    const data: PresenceData = {
      details: strings.meilleuresUvresDetails,
      state: strings.meilleuresUvresState,
      largeImageKey: Assets.Logo,
      largeImageText: "SensCritique",
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (pathname.includes("/critique/")) {
    const cover = readMeta("og:image")
    const brut = readText("a:is([href^=\"/film/\"],[href^=\"/serie/\"],[href^=\"/jeuvideo/\"],[href^=\"/livre/\"],[href^=\"/bd/\"],[href^=\"/album/\"],[href^=\"/morceau/\"]):not(:has(img)):not([href*=\"critique\"])")
    const oeuvre = textStepFallback(textStepTrim(brut), "cette œuvre")
    const data: PresenceData = {
      details: strings.critiqueDUneUvreDetails,
      state: presence.formatString(strings.critiqueDUneUvreState, { oeuvre: oeuvre ?? "" }),
      largeImageKey: cover ?? Assets.Logo,
      largeImageText: "SensCritique",
      smallImageKey: Assets.Icon,
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (new RegExp("^(?:https?://[^/]+)?/(?:film|serie|jeuvideo|livre|bd|album|morceau)/[^/?#]+/\\d+/critiques(?:[/?#]|$)", "i").test(pathname)) {
    const h = readText("h1")
    const oeuvre = textStepFallback(textStepTrim(textStepRemovePrefix(h, "Critiques de ")), "cette œuvre")
    const data: PresenceData = {
      details: strings.critiquesDUneUvreDetails,
      state: presence.formatString(strings.critiquesDUneUvreState, { oeuvre: oeuvre ?? "" }),
      largeImageKey: Assets.Logo,
      largeImageText: "SensCritique",
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (new RegExp("^(?:https?://[^/]+)?/liste/[^/?#]+/\\d+", "i").test(pathname)) {
    const entete = readText("h1")
    const cover = readMeta("og:image")
    const nom = textStepFallback(textStepTrim(entete), "une sélection d'œuvres")
    const data: PresenceData = {
      details: strings.listeDetails,
      state: presence.formatString(strings.listeState, { nom: nom ?? "" }),
      largeImageKey: cover ?? Assets.Logo,
      largeImageText: "SensCritique",
      smallImageKey: Assets.Icon,
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (new RegExp("^(?:https?://[^/]+)?/top/resultats/[^/?#]+/\\d+", "i").test(pathname)) {
    const entete = readText("h1")
    const nom = textStepFallback(textStepTrim(entete), "les œuvres les mieux notées")
    const data: PresenceData = {
      details: strings.classementDetails,
      state: presence.formatString(strings.classementState, { nom: nom ?? "" }),
      largeImageKey: Assets.Logo,
      largeImageText: "SensCritique",
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (pathname.startsWith("/searchList")) {
    const data: PresenceData = {
      details: strings.rechercheDeListesDetails,
      state: strings.rechercheDeListesState,
      largeImageKey: Assets.Logo,
      largeImageText: "SensCritique",
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (new RegExp("^(?:https?://[^/]+)?/search(?:[/?#]|$)", "i").test(pathname)) {
    const saisie = readAddressQuery("query")
    const motcle = textStepFallback(textStepTrim(saisie), "films, séries, jeux, livres, BD, musique")
    const data: PresenceData = {
      details: strings.rechercheCatalogueDetails,
      state: presence.formatString(strings.rechercheCatalogueState, { motcle: motcle ?? "" }),
      largeImageKey: Assets.Logo,
      largeImageText: "SensCritique",
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (new RegExp("^(?:https?://[^/]+)?/[^/?#]+/critiques(?:[/?#]|$)", "i").test(pathname)) {
    const entete = readText("h1")
    const nom = textStepFallback(textStepTrim(textStepAfter(entete, " de ")), "un membre")
    const avatar = readImage("img[src*=\"/avatar\"]:not(header img)")
    const data: PresenceData = {
      details: strings.profilCritiquesDetails,
      state: presence.formatString(strings.profilCritiquesState, { nom: nom ?? "" }),
      largeImageKey: avatar ?? Assets.Logo,
      largeImageText: "SensCritique",
      smallImageKey: Assets.Icon,
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (new RegExp("^(?:https?://[^/]+)?/[^/?#]+/collection(?:[/?#]|$)", "i").test(pathname)) {
    const entete = readText("h1")
    const nom = textStepFallback(textStepTrim(textStepAfter(entete, " de ")), "un membre")
    const avatar = readImage("img[src*=\"/avatar\"]:not(header img)")
    const data: PresenceData = {
      details: strings.profilCollectionDetails,
      state: presence.formatString(strings.profilCollectionState, { nom: nom ?? "" }),
      largeImageKey: avatar ?? Assets.Logo,
      largeImageText: "SensCritique",
      smallImageKey: Assets.Icon,
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (new RegExp("^(?:https?://[^/]+)?/[^/?#]+/listes(?:[/?#]|$)", "i").test(pathname)) {
    const entete = readText("h1")
    const nom = textStepFallback(textStepTrim(textStepAfter(entete, " de ")), "un membre")
    const avatar = readImage("img[src*=\"/avatar\"]:not(header img)")
    const data: PresenceData = {
      details: strings.profilListesDetails,
      state: presence.formatString(strings.profilListesState, { nom: nom ?? "" }),
      largeImageKey: avatar ?? Assets.Logo,
      largeImageText: "SensCritique",
      smallImageKey: Assets.Icon,
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (new RegExp("^(?:https?://[^/]+)?/[^/?#]+/(?:contacts|abonnes|abonnements)(?:[/?#]|$)", "i").test(pathname)) {
    const entete = readText("h1")
    const nom = textStepFallback(textStepTrim(textStepAfter(entete, " de ")), "un membre")
    const avatar = readImage("img[src*=\"/avatar\"]:not(header img)")
    const data: PresenceData = {
      details: strings.profilAbonnesEtAbonnementsDetails,
      state: presence.formatString(strings.profilAbonnesEtAbonnementsState, { nom: nom ?? "" }),
      largeImageKey: avatar ?? Assets.Logo,
      largeImageText: "SensCritique",
      smallImageKey: Assets.Icon,
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (new RegExp("^(?:https?://[^/]+)?/[^/?#]+/(?:journal|badges)(?:[/?#]|$)", "i").test(pathname)) {
    const entete = readText("h1")
    const nom = textStepFallback(textStepTrim(textStepAfter(entete, " de ")), "un membre")
    const avatar = readImage("img[src*=\"/avatar\"]:not(header img)")
    const data: PresenceData = {
      details: strings.profilJournalEtBadgesDetails,
      state: presence.formatString(strings.profilJournalEtBadgesState, { nom: nom ?? "" }),
      largeImageKey: avatar ?? Assets.Logo,
      largeImageText: "SensCritique",
      smallImageKey: Assets.Icon,
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (new RegExp("^(?:https?://[^/]+)?/[^/?#]+/(?:likes|reactions)(?:[/?#]|$)", "i").test(pathname)) {
    const entete = readText("h1")
    const nom = textStepFallback(textStepTrim(textStepAfter(entete, " de ")), "un membre")
    const avatar = readImage("img[src*=\"/avatar\"]:not(header img)")
    const data: PresenceData = {
      details: strings.profilAimeEtReactionsDetails,
      state: presence.formatString(strings.profilAimeEtReactionsState, { nom: nom ?? "" }),
      largeImageKey: avatar ?? Assets.Logo,
      largeImageText: "SensCritique",
      smallImageKey: Assets.Icon,
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (new RegExp("^(?:https?://[^/]+)?/(?!(?:films|series|jeuxvideo|livres|bd|musique|search|searchList|liste|album|morceau|apropos|application|extension|l-edito|communaute|decouvrir|activity|contact|badge|live)(?:[/?#]|$))[^/?#]+/?(?:[?#].*)?$", "i").test(pathname)) {
    const avatar = readImage("img[src*=\"/170x170/avatar\"]")
    const entete = readText("h1")
    const nom = textStepFallback(textStepTrim(entete), "un membre")
    const data: PresenceData = {
      details: strings.profilPagePrincipaleDetails,
      state: presence.formatString(strings.profilPagePrincipaleState, { nom: nom ?? "" }),
      largeImageKey: avatar ?? Assets.Logo,
      largeImageText: "SensCritique",
      smallImageKey: Assets.Icon,
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (new RegExp("^(?:https?://[^/]+)?/badge/[^/?#]+", "i").test(pathname)) {
    const data: PresenceData = {
      details: strings.badgeDetails,
      state: strings.badgeState,
      largeImageKey: Assets.Logo,
      largeImageText: "SensCritique",
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (new RegExp("^(?:https?://[^/]+)?/l-edito/?(?:[?#].*)?$", "i").test(pathname)) {
    const data: PresenceData = {
      details: strings.lEditoAccueilDetails,
      state: strings.lEditoAccueilState,
      largeImageKey: Assets.Logo,
      largeImageText: "SensCritique",
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (new RegExp("^(?:https?://[^/]+)?/l-edito/post/[^/?#]+", "i").test(pathname)) {
    const h = readText("h1")
    const titre = textStepFallback(textStepTrim(h), "un article")
    const data: PresenceData = {
      details: strings.lEditoArticleDetails,
      state: presence.formatString(strings.lEditoArticleState, { titre: titre ?? "" }),
      largeImageKey: Assets.Logo,
      largeImageText: "SensCritique",
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (new RegExp("^(?:https?://[^/]+)?/communaute(?:[/?#]|$)", "i").test(pathname)) {
    const data: PresenceData = {
      details: strings.communauteDetails,
      state: strings.communauteState,
      largeImageKey: Assets.Logo,
      largeImageText: "SensCritique",
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (new RegExp("^(?:https?://[^/]+)?/decouvrir(?:[/?#]|$)", "i").test(pathname)) {
    const data: PresenceData = {
      details: strings.decouvrirDetails,
      state: strings.decouvrirState,
      largeImageKey: Assets.Logo,
      largeImageText: "SensCritique",
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (new RegExp("^(?:https?://[^/]+)?/activity/[^/?#]+", "i").test(pathname)) {
    const data: PresenceData = {
      details: strings.activiteDUnMembreDetails,
      state: strings.activiteDUnMembreState,
      largeImageKey: Assets.Logo,
      largeImageText: "SensCritique",
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (new RegExp("^(?:https?://[^/]+)?/contact/[^/?#]+/\\d+", "i").test(pathname)) {
    const h = readText("h1")
    const nom = textStepFallback(textStepTrim(h), "une personnalité")
    const portrait = readImage("div[data-testid=\"contact-poster\"] img")
    const data: PresenceData = {
      details: strings.fichePersonneDetails,
      state: presence.formatString(strings.fichePersonneState, { nom: nom ?? "" }),
      largeImageKey: portrait ?? Assets.Logo,
      largeImageText: "SensCritique",
      smallImageKey: Assets.Icon,
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (new RegExp("^(?:https?://[^/]+)?/(?:application|extension)(?:[/?#]|$)", "i").test(pathname)) {
    const data: PresenceData = {
      details: strings.applicationEtExtensionDetails,
      state: strings.applicationEtExtensionState,
      largeImageKey: Assets.Logo,
      largeImageText: "SensCritique",
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (new RegExp("^(?:https?://[^/]+)?/apropos(?:[/?#]|$)", "i").test(pathname)) {
    const data: PresenceData = {
      details: strings.aProposDetails,
      state: strings.aProposState,
      largeImageKey: Assets.Logo,
      largeImageText: "SensCritique",
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  {
    const data: PresenceData = {
      details: strings.autrePageRepliDetails,
      state: strings.autrePageRepliState,
      largeImageKey: Assets.Logo,
      largeImageText: "SensCritique",
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  presence.clearActivity()
})
