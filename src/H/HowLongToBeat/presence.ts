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
      largeImageText: "HowLongToBeat",
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (new RegExp("^/forum/[^/]+/[^/]+/[^/]+/?$", "i").test(pathname) || new RegExp("^/forum/?$", "i").test(pathname) || new RegExp("^/forum/[^/]+/[^/]+/[^/]+/[^/]+/?$", "i").test(pathname) || new RegExp("^/forum/[^/]+/[^/]+/[^/]+/[^/]+/?$", "i").test(pathname) || new RegExp("^/forum/[^/]+/?$", "i").test(pathname)) {
    const titreForum = readText("h1.shadow_text")
    const data: PresenceData = {
      details: strings.forumDetails,
      state: presence.formatString(strings.forumState, { titreForum: titreForum ?? "" }),
      largeImageKey: Assets.Logo,
      largeImageText: "HowLongToBeat",
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (pathname.startsWith("/stats")) {
    const data: PresenceData = {
      details: strings.statsDetails,
      state: strings.statsState,
      largeImageKey: Assets.Logo,
      largeImageText: "HowLongToBeat",
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (new RegExp("^/game/[^/]+/?$", "i").test(pathname) || new RegExp("^/game/[^/]+/[^/]+/[^/]+/[^/]+/?$", "i").test(pathname) || new RegExp("^/game/[^/]+/[^/]+/?$", "i").test(pathname) || new RegExp("^/game/[^/]+/[^/]+/?$", "i").test(pathname)) {
    const image = readImage("div.gx1sIG_game_image.mobile_hide > img")
    const titre = readText("div.zQS9VW_profile_header.shadow_text")
    const data: PresenceData = {
      details: strings.pageDeJeuxDetails,
      state: presence.formatString(strings.pageDeJeuxState, { titre: titre ?? "" }),
      largeImageKey: image ?? Assets.Logo,
      largeImageText: "HowLongToBeat",
      smallImageKey: Assets.Icon,
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (new RegExp("^/user/[^/]+/[^/]+/[^/]+/[^/]+/?$", "i").test(pathname) || new RegExp("^/user/[^/]+/?$", "i").test(pathname) || new RegExp("^/user/[^/]+/[^/]+/?$", "i").test(pathname)) {
    const image = readImage("div.AUvxoa_profile_header_image.mobile_hide > img._6buJXa_user_avatar_image")
    const pseudo = readText("div.AUvxoa_profile_header.shadow_text")
    const data: PresenceData = {
      details: strings.profilDetails,
      state: presence.formatString(strings.profilState, { pseudo: pseudo ?? "" }),
      largeImageKey: image ?? Assets.Logo,
      largeImageText: "HowLongToBeat",
      smallImageKey: Assets.Icon,
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (pathname.startsWith("/play")) {
    const data: PresenceData = {
      details: strings.challengeDuJourDetails,
      state: strings.challengeDuJourState,
      largeImageKey: Assets.Logo,
      largeImageText: "HowLongToBeat",
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (new RegExp("^/submit/[^/]+/[^/]+/?$", "i").test(pathname)) {
    const titreJeux = readText("h1")
    const image = readImage("div.up0YlW_tool_image_shift > a > img")
    const data: PresenceData = {
      details: strings.partagerDeProgressionDetails,
      state: presence.formatString(strings.partagerDeProgressionState, { titreJeux: titreJeux ?? "" }),
      largeImageKey: image ?? Assets.Logo,
      largeImageText: "HowLongToBeat",
      smallImageKey: Assets.Icon,
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (pathname.startsWith("/year-in-review")) {
    const annee = readText("h1._9JNBKq_year")
    const data: PresenceData = {
      details: strings.anneeEnRevueDetails,
      state: presence.formatString(strings.anneeEnRevueState, { annee: annee ?? "" }),
      largeImageKey: Assets.Logo,
      largeImageText: "HowLongToBeat",
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (pathname.startsWith("/chat")) {
    const data: PresenceData = {
      details: strings.chatDetails,
      state: strings.chatState,
      largeImageKey: Assets.Logo,
      largeImageText: "HowLongToBeat",
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  presence.clearActivity()
})
