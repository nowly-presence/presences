import { PresenceType, type PresenceData } from "@nowly/sdk"
import type baseStrings from "./locales/fr-FR.json"

const presence = new Presence()
let currentPath = ""
let pageStartedAt = Math.floor(Date.now() / 1000)

const readText = (selector: string): string | undefined =>
  document.querySelector(selector)?.textContent?.replace(/\s+/g, " ").trim() || undefined

const readAddressSegment = (index: number): string | undefined => {
  const value = window.location.pathname.split("/").filter(Boolean)[index - 1]
  if (!value) return undefined
  try {
    return decodeURIComponent(value)
  } catch {
    return value
  }
}

const textStepRemovePrefix = (value: string | undefined, text: string): string | undefined =>
  value?.startsWith(text) ? value.slice(text.length).trim() || undefined : value

const textStepRemoveSuffix = (value: string | undefined, text: string): string | undefined =>
  value?.endsWith(text) ? value.slice(0, value.length - text.length).trim() || undefined : value

const textStepFallback = (value: string | undefined, text: string): string | undefined => value || text

presence.on("UpdateData", async () => {
  const strings = await presence.getStrings<typeof baseStrings>()
  const { pathname } = window.location
  if (pathname !== currentPath) {
    currentPath = pathname
    pageStartedAt = Math.floor(Date.now() / 1000)
  }

  if (new RegExp("^/learn(/.*)?$", "i").test(pathname)) {
    const data: PresenceData = {
      details: strings.parcoursDetails,
      state: strings.parcoursState,
      largeImageKey: Assets.Logo,
      largeImageText: "Duolingo",
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (new RegExp("^/lesson/unit/[^/]+/[^/]+/?$", "i").test(pathname)) {
    const data: PresenceData = {
      details: strings.testDUniteDetails,
      state: strings.testDUniteState,
      largeImageKey: Assets.Logo,
      largeImageText: "Duolingo",
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (new RegExp("^/(lesson|practice)(/.*)?$", "i").test(pathname)) {
    const titre = readText("title")
    const cours = textStepRemovePrefix(titre, "Duolingo - ")
    const langue = textStepRemoveSuffix(cours, " avec des leçons efficaces")
    const data: PresenceData = {
      details: strings.leconEtExercicesDetails,
      state: presence.formatString(strings.leconEtExercicesState, { langue: langue ?? "" }),
      largeImageKey: Assets.Logo,
      largeImageText: "Duolingo",
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (new RegExp("^/courses(/.*)?$", "i").test(pathname)) {
    const data: PresenceData = {
      details: strings.choixDuCoursDetails,
      state: strings.choixDuCoursState,
      largeImageKey: Assets.Logo,
      largeImageText: "Duolingo",
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (new RegExp("^/practice-hub/?$", "i").test(pathname) || new RegExp("^/characters/?$", "i").test(pathname) || new RegExp("^/alphabets/[^/]+/pronunciation/?$", "i").test(pathname)) {
    const data: PresenceData = {
      details: strings.entrainementDetails,
      state: strings.entrainementState,
      largeImageKey: Assets.Logo,
      largeImageText: "Duolingo",
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (new RegExp("^/guidebook/[^/]+/[^/]+/?$", "i").test(pathname)) {
    const data: PresenceData = {
      details: strings.guidesDetails,
      state: strings.guidesState,
      largeImageKey: Assets.Logo,
      largeImageText: "Duolingo",
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (new RegExp("^/leaderboard(/.*)?$", "i").test(pathname)) {
    const data: PresenceData = {
      details: strings.classementDetails,
      state: strings.classementState,
      largeImageKey: Assets.Logo,
      largeImageText: "Duolingo",
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (new RegExp("^/quests(/.*)?$", "i").test(pathname)) {
    const serie = readText("span[data-test=\"streak-stat\"]")
    const data: PresenceData = {
      details: strings.quetesDetails,
      state: presence.formatString(strings.quetesState, { serie: serie ?? "" }),
      largeImageKey: Assets.Logo,
      largeImageText: "Duolingo",
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (new RegExp("^/shop(/.*)?$", "i").test(pathname)) {
    const gemmes = readText("span[data-test=\"lingot-stat\"]")
    const data: PresenceData = {
      details: strings.boutiqueDetails,
      state: presence.formatString(strings.boutiqueState, { gemmes: gemmes ?? "" }),
      largeImageKey: Assets.Logo,
      largeImageText: "Duolingo",
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (new RegExp("^/profile/[^/]+/?$", "i").test(pathname)) {
    const pseudo = readAddressSegment(2)
    const data: PresenceData = {
      details: strings.profilDetails,
      state: presence.formatString(strings.profilState, { pseudo: pseudo ?? "" }),
      largeImageKey: Assets.Logo,
      largeImageText: "Duolingo",
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (new RegExp("^/profile/[^/]+/achievements/?$", "i").test(pathname)) {
    const pseudo = readAddressSegment(2)
    const data: PresenceData = {
      details: strings.succesDetails,
      state: presence.formatString(strings.succesState, { pseudo: pseudo ?? "" }),
      largeImageKey: Assets.Logo,
      largeImageText: "Duolingo",
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (new RegExp("^/profile/[^/]+/.+$", "i").test(pathname)) {
    const pseudo = readAddressSegment(2)
    const data: PresenceData = {
      details: strings.abonnementsEtSousPagesDetails,
      state: presence.formatString(strings.abonnementsEtSousPagesState, { pseudo: pseudo ?? "" }),
      largeImageKey: Assets.Logo,
      largeImageText: "Duolingo",
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (new RegExp("^/settings(/.*)?$", "i").test(pathname)) {
    const rubrique = readText("h1")
    const section = textStepFallback(rubrique, "Réglages du compte")
    const data: PresenceData = {
      details: strings.parametresDetails,
      state: presence.formatString(strings.parametresState, { section: section ?? "" }),
      largeImageKey: Assets.Logo,
      largeImageText: "Duolingo",
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  presence.clearActivity()
})
