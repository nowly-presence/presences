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

const readAddressSegment = (index: number): string | undefined => {
  const value = window.location.pathname.split("/").filter(Boolean)[index - 1]
  if (!value) return undefined
  try {
    return decodeURIComponent(value)
  } catch {
    return value
  }
}

const textStepBefore = (value: string | undefined, separator: string): string | undefined => {
  const at = value?.indexOf(separator) ?? -1
  return (at < 0 ? value : value?.slice(0, at))?.trim() || undefined
}

const textStepReplace = (value: string | undefined, find: string, replacement: string): string | undefined =>
  value?.split(find).join(replacement) || undefined

const textStepTrim = (value: string | undefined): string | undefined => value?.trim() || undefined

presence.on("UpdateData", async () => {
  const strings = await presence.getStrings<typeof baseStrings>()
  const { pathname } = window.location
  if (pathname !== currentPath) {
    currentPath = pathname
    pageStartedAt = Math.floor(Date.now() / 1000)
  }

  if (pathname === "/") {
    const data: PresenceData = {
      details: strings.accueilDetails,
      largeImageKey: Assets.Logo,
      largeImageText: "Letterboxd",
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (pathname === "/films" || pathname === "/films/") {
    const data: PresenceData = {
      details: strings.catalogueDesFilmsDetails,
      state: strings.catalogueDesFilmsState,
      largeImageKey: Assets.Logo,
      largeImageText: "Letterboxd",
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (pathname === "/lists" || pathname === "/lists/") {
    const data: PresenceData = {
      details: strings.catalogueDesListesDetails,
      state: strings.catalogueDesListesState,
      largeImageKey: Assets.Logo,
      largeImageText: "Letterboxd",
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (pathname === "/members" || pathname === "/members/") {
    const data: PresenceData = {
      details: strings.catalogueDesMembresDetails,
      state: strings.catalogueDesMembresState,
      largeImageKey: Assets.Logo,
      largeImageText: "Letterboxd",
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (pathname === "/journal" || pathname === "/journal/") {
    const data: PresenceData = {
      details: strings.journalLetterboxdDetails,
      state: strings.journalLetterboxdState,
      largeImageKey: Assets.Logo,
      largeImageText: "Letterboxd",
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (pathname === "/activity" || pathname === "/activity/") {
    const data: PresenceData = {
      details: strings.fluxDActiviteDetails,
      state: strings.fluxDActiviteState,
      largeImageKey: Assets.Logo,
      largeImageText: "Letterboxd",
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (pathname === "/activity/you" || pathname === "/activity/you/") {
    const data: PresenceData = {
      details: strings.monActiviteDetails,
      state: strings.monActiviteState,
      largeImageKey: Assets.Logo,
      largeImageText: "Letterboxd",
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (pathname === "/activity/incoming" || pathname === "/activity/incoming/") {
    const data: PresenceData = {
      details: strings.activiteDuReseauDetails,
      state: strings.activiteDuReseauState,
      largeImageKey: Assets.Logo,
      largeImageText: "Letterboxd",
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (pathname.startsWith("/about/")) {
    const data: PresenceData = {
      details: strings.aProposDetails,
      state: strings.aProposState,
      largeImageKey: Assets.Logo,
      largeImageText: "Letterboxd",
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (pathname === "/pro" || pathname === "/pro/") {
    const data: PresenceData = {
      details: strings.letterboxdProDetails,
      state: strings.letterboxdProState,
      largeImageKey: Assets.Logo,
      largeImageText: "Letterboxd",
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (pathname === "/apps" || pathname === "/apps/") {
    const data: PresenceData = {
      details: strings.applicationsDetails,
      state: strings.applicationsState,
      largeImageKey: Assets.Logo,
      largeImageText: "Letterboxd",
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (pathname === "/gift-guide" || pathname === "/gift-guide/") {
    const data: PresenceData = {
      details: strings.guideCadeauDetails,
      state: strings.guideCadeauState,
      largeImageKey: Assets.Logo,
      largeImageText: "Letterboxd",
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (pathname === "/api-beta" || pathname === "/api-beta/") {
    const data: PresenceData = {
      details: strings.apiBetaDetails,
      state: strings.apiBetaState,
      largeImageKey: Assets.Logo,
      largeImageText: "Letterboxd",
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (pathname === "/contact" || pathname === "/contact/") {
    const data: PresenceData = {
      details: strings.contactDetails,
      state: strings.contactState,
      largeImageKey: Assets.Logo,
      largeImageText: "Letterboxd",
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (pathname === "/video-store/library" || pathname === "/video-store/library/") {
    const data: PresenceData = {
      details: strings.bibliothequeVideoDetails,
      state: strings.bibliothequeVideoState,
      largeImageKey: Assets.Logo,
      largeImageText: "Letterboxd",
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (pathname.startsWith("/settings/")) {
    const data: PresenceData = {
      details: strings.parametresDuCompteDetails,
      state: strings.parametresDuCompteState,
      largeImageKey: Assets.Logo,
      largeImageText: "Letterboxd",
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (pathname === "/settings/subscriptions" || pathname === "/settings/subscriptions/") {
    const data: PresenceData = {
      details: strings.abonnementsLetterboxdDetails,
      state: strings.abonnementsLetterboxdState,
      largeImageKey: Assets.Logo,
      largeImageText: "Letterboxd",
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (new RegExp("^/[^/]+/?$", "i").test(pathname)) {
    const pseudo = readAddressSegment(1)
    const photo = readImage("div.profile-avatar > span.avatar.-large > img")
    const data: PresenceData = {
      details: strings.profilDetails,
      state: presence.formatString(strings.profilState, { pseudo: pseudo ?? "" }),
      largeImageKey: photo ?? Assets.Logo,
      largeImageText: "Letterboxd",
      smallImageKey: Assets.Icon,
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (new RegExp("^/[^/]+/films(?:/page/[0-9]+)?/?$", "i").test(pathname)) {
    const pseudo = readAddressSegment(1)
    const photo = readImage("a.avatar.-a24 > img")
    const data: PresenceData = {
      details: strings.filmsVusDetails,
      state: presence.formatString(strings.filmsVusState, { pseudo: pseudo ?? "" }),
      largeImageKey: photo ?? Assets.Logo,
      largeImageText: "Letterboxd",
      smallImageKey: Assets.Icon,
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (new RegExp("^/[^/]+/diary(?:/page/[0-9]+)?/?$", "i").test(pathname)) {
    const photo = readImage("a.avatar.-a24 > img")
    const pseudo = readAddressSegment(1)
    const data: PresenceData = {
      details: strings.journalDetails,
      state: presence.formatString(strings.journalState, { pseudo: pseudo ?? "" }),
      largeImageKey: photo ?? Assets.Logo,
      largeImageText: "Letterboxd",
      smallImageKey: Assets.Icon,
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (new RegExp("^/[^/]+/reviews(?:/page/[0-9]+)?/?$", "i").test(pathname)) {
    const pseudo = readAddressSegment(1)
    const photo = readImage("a.avatar.-a24 > img")
    const data: PresenceData = {
      details: strings.critiquesDetails,
      state: presence.formatString(strings.critiquesState, { pseudo: pseudo ?? "" }),
      largeImageKey: photo ?? Assets.Logo,
      largeImageText: "Letterboxd",
      smallImageKey: Assets.Icon,
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (new RegExp("^/[^/]+/watchlist(?:/page/[0-9]+)?/?$", "i").test(pathname)) {
    const pseudo = readAddressSegment(1)
    const photo = readImage("a.avatar.-a24 > img")
    const data: PresenceData = {
      details: strings.filmsAVoirDetails,
      state: presence.formatString(strings.filmsAVoirState, { pseudo: pseudo ?? "" }),
      largeImageKey: photo ?? Assets.Logo,
      largeImageText: "Letterboxd",
      smallImageKey: Assets.Icon,
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (new RegExp("^/[^/]+/lists(?:/page/[0-9]+)?/?$", "i").test(pathname)) {
    const photo = readImage("a.avatar.-a24 > img")
    const pseudo = readAddressSegment(1)
    const data: PresenceData = {
      details: strings.listesDetails,
      state: presence.formatString(strings.listesState, { pseudo: pseudo ?? "" }),
      largeImageKey: photo ?? Assets.Logo,
      largeImageText: "Letterboxd",
      smallImageKey: Assets.Icon,
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (new RegExp("^/[^/]+/likes(?:/[^/]+)?/?$", "i").test(pathname)) {
    const pseudo = readAddressSegment(1)
    const photo = readImage("a.avatar.-a24 > img")
    const data: PresenceData = {
      details: strings.coupsDeCUrDetails,
      state: presence.formatString(strings.coupsDeCUrState, { pseudo: pseudo ?? "" }),
      largeImageKey: photo ?? Assets.Logo,
      largeImageText: "Letterboxd",
      smallImageKey: Assets.Icon,
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (new RegExp("^/[^/]+/tags(?:/page/[0-9]+)?/?$", "i").test(pathname)) {
    const pseudo = readAddressSegment(1)
    const photo = readImage("a.avatar.-a24 > img")
    const data: PresenceData = {
      details: strings.etiquettesDetails,
      state: presence.formatString(strings.etiquettesState, { pseudo: pseudo ?? "" }),
      largeImageKey: photo ?? Assets.Logo,
      largeImageText: "Letterboxd",
      smallImageKey: Assets.Icon,
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (new RegExp("^/[^/]+/following(?:/page/[0-9]+)?/?$", "i").test(pathname)) {
    const pseudo = readAddressSegment(1)
    const photo = readImage("a.avatar.-a24 > img")
    const data: PresenceData = {
      details: strings.abonnementsDetails,
      state: presence.formatString(strings.abonnementsState, { pseudo: pseudo ?? "" }),
      largeImageKey: photo ?? Assets.Logo,
      largeImageText: "Letterboxd",
      smallImageKey: Assets.Icon,
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (new RegExp("^/[^/]+/followers(?:/page/[0-9]+)?/?$", "i").test(pathname)) {
    const pseudo = readAddressSegment(1)
    const photo = readImage("a.avatar.-a24 > img")
    const data: PresenceData = {
      details: strings.abonnesDetails,
      state: presence.formatString(strings.abonnesState, { pseudo: pseudo ?? "" }),
      largeImageKey: photo ?? Assets.Logo,
      largeImageText: "Letterboxd",
      smallImageKey: Assets.Icon,
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (new RegExp("^/[^/]+/activity(?:/page/[0-9]+)?/?$", "i").test(pathname)) {
    const photo = readImage("a.avatar.-a24 > img")
    const data: PresenceData = {
      details: strings.activiteDuProfilDetails,
      state: strings.activiteDuProfilState,
      largeImageKey: photo ?? Assets.Logo,
      largeImageText: "Letterboxd",
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (new RegExp("^/film/[^/]+/?$", "i").test(pathname)) {
    const nomdufilm = readText("span.frame.has-menu > span.frame-title")
    const affiche = readImage("section.poster-list.-single > div.react-component > div.poster.film-poster > img.image")
    const data: PresenceData = {
      details: strings.filmDetails,
      state: presence.formatString(strings.filmState, { nomdufilm: nomdufilm ?? "" }),
      largeImageKey: affiche ?? Assets.Logo,
      largeImageText: "Letterboxd",
      smallImageKey: Assets.Icon,
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (new RegExp("^/[^/]+/film/[^/]+/?$", "i").test(pathname)) {
    const nomdufilm = readText("a.frame.has-menu > span.frame-title")
    const affiche = readImage("section.poster-list.el > div.react-component > div.poster.film-poster > img.image")
    const data: PresenceData = {
      details: strings.filmDepuisUnProfilDetails,
      state: presence.formatString(strings.filmDepuisUnProfilState, { nomdufilm: nomdufilm ?? "" }),
      largeImageKey: affiche ?? Assets.Logo,
      largeImageText: "Letterboxd",
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (pathname === "/journal/archive" || pathname === "/journal/archive/") {
    const data: PresenceData = {
      details: strings.archivesDuJournalDetails,
      state: strings.archivesDuJournalState,
      largeImageKey: Assets.Logo,
      largeImageText: "Letterboxd",
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (new RegExp("^/journal/[^/]+/?$", "i").test(pathname)) {
    const titreComplet = readText("h1.article-title.headline")
    const nomarticle = textStepTrim(textStepBefore(titreComplet, ":"))
    const photo = readMeta("og:image")
    const data: PresenceData = {
      details: strings.articleDuJournalDetails,
      state: presence.formatString(strings.articleDuJournalState, { nomarticle: nomarticle ?? "" }),
      largeImageKey: photo ?? Assets.Logo,
      largeImageText: "Letterboxd",
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (new RegExp("^/journal/archive/topic/[^/]+(/tag/[^/]+)?/?$", "i").test(pathname)) {
    const rubriqueComplete = readText("h1.article-title.headline")
    const rubrique = textStepTrim(textStepBefore(textStepBefore(rubriqueComplete, " articles"), " episodes"))
    const data: PresenceData = {
      details: strings.archivesParThemeDetails,
      state: presence.formatString(strings.archivesParThemeState, { rubrique: rubrique ?? "" }),
      largeImageKey: Assets.Logo,
      largeImageText: "Letterboxd",
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (new RegExp("^/journal/archive/tag/[^/]+/?$", "i").test(pathname)) {
    const etiquetteBrute = readText("li.listitem > span.label")
    const etiquette = textStepTrim(textStepReplace(etiquetteBrute, "faq", "FAQ"))
    const data: PresenceData = {
      details: strings.archivesParEtiquetteDetails,
      state: presence.formatString(strings.archivesParEtiquetteState, { etiquette: etiquette ?? "" }),
      largeImageKey: Assets.Logo,
      largeImageText: "Letterboxd",
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (new RegExp("^/journal/.+$", "i").test(pathname)) {
    const data: PresenceData = {
      details: strings.autresPagesDuJournalDetails,
      state: strings.autresPagesDuJournalState,
      largeImageKey: Assets.Logo,
      largeImageText: "Letterboxd",
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  presence.clearActivity()
})
