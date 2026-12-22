import { PresenceType, type PresenceData } from "@nowly/sdk"
import type baseStrings from "./locales/fr-FR.json"

const presence = new Presence()
let currentPath = ""
let pageStartedAt = Math.floor(Date.now() / 1000)

const readAddressSegment = (index: number): string | undefined => {
  const value = window.location.pathname.split("/").filter(Boolean)[index - 1]
  if (!value) return undefined
  try {
    return decodeURIComponent(value)
  } catch {
    return value
  }
}

presence.on("UpdateData", async () => {
  const strings = await presence.getStrings<typeof baseStrings>()
  const { pathname } = window.location
  if (pathname !== currentPath) {
    currentPath = pathname
    pageStartedAt = Math.floor(Date.now() / 1000)
  }

  if (pathname.startsWith("/learn")) {
    const data: PresenceData = {
      details: strings.pageLearnDetails,
      state: strings.pageLearnState,
      largeImageKey: Assets.Logo,
      largeImageText: "Duolingo",
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (pathname.startsWith("/lesson")) {
    const data: PresenceData = {
      details: strings.pageLeconDetails,
      state: strings.pageLeconState,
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
      details: strings.testDetails,
      state: strings.testState,
      largeImageKey: Assets.Logo,
      largeImageText: "Duolingo",
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (pathname.startsWith("/leaderboard")) {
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

  if (pathname.startsWith("/quests")) {
    const data: PresenceData = {
      details: strings.quetesDetails,
      state: strings.quetesState,
      largeImageKey: Assets.Logo,
      largeImageText: "Duolingo",
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (pathname.startsWith("/shop")) {
    const data: PresenceData = {
      details: strings.boutiqueDetails,
      state: strings.boutiqueState,
      largeImageKey: Assets.Logo,
      largeImageText: "Duolingo",
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (new RegExp("^/profile/[^/]+/?$", "i").test(pathname)) {
    const id = readAddressSegment(2)
    const data: PresenceData = {
      details: strings.profilDetails,
      state: presence.formatString(strings.profilState, { id: id ?? "" }),
      largeImageKey: Assets.Logo,
      largeImageText: "Duolingo",
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (new RegExp("^/settings/[^/]+/?$", "i").test(pathname)) {
    const data: PresenceData = {
      details: strings.parametresDetails,
      state: strings.parametresState,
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
