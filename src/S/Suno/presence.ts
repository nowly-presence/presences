import { createMediaTimestamps, PresenceType, type PresenceData } from "@nowly/sdk"
import type baseStrings from "./locales/fr-FR.json"

const presence = new Presence()
const isEnabled = (value: unknown): boolean => value === true || value === "true"
let currentPath = ""
let pageStartedAt = Math.floor(Date.now() / 1000)

const readText = (selector: string): string | undefined =>
  document.querySelector(selector)?.textContent?.replace(/\s+/g, " ").trim() || undefined

const readImage = (selector: string): string | undefined => {
  const element = document.querySelector(selector)
  const source = element instanceof HTMLImageElement ? element.currentSrc || element.src : element?.getAttribute("src") ?? undefined
  return source?.startsWith("https://") ? source : undefined
}

const readPageUrl = (): string => window.location.href

const readTabTitle = (): string | undefined => document.title.trim() || undefined

const readAddressSegment = (index: number): string | undefined => {
  const value = window.location.pathname.split("/").filter(Boolean)[index - 1]
  if (!value) return undefined
  try {
    return decodeURIComponent(value)
  } catch {
    return value
  }
}

const readAddressQuery = (name: string): string | undefined => new URLSearchParams(window.location.search).get(name) || undefined

const textStepSplit = (value: string | undefined, separator: string, index: number): string | undefined => {
  const parts = value?.split(separator) ?? []
  return parts[index < 0 ? parts.length + index : index - 1]?.trim() || undefined
}

const textOf = (value: string | undefined): string => (value ?? "").toLowerCase()

presence.on("UpdateData", async (ctx) => {
  const strings = await presence.getStrings<typeof baseStrings>()
  const { pathname } = window.location
  const showButtons = !("showButtons" in ctx.settings) || isEnabled(ctx.settings.showButtons)
  const pageUrl = `${window.location.origin}${pathname}`
  if (pathname !== currentPath) {
    currentPath = pathname
    pageStartedAt = Math.floor(Date.now() / 1000)
  }

  if (pathname === "/discover" || pathname === "/discover/") {
    const playerTitle = readText("div:nth-of-type(1) > a.text-sm.leading-5")
    const playerAuthor = readText("span.line-clamp-1.w-full")
    const playerCover = readImage("a[aria-label^=\"Playbar: Title for\"] > img")
    const isPlaying = readText("body:has(button[aria-label=\"Playbar: Pause button\"]) a[aria-label^=\"Playbar: Title for\"]:not(:has(img))")
    const hideMusic = isEnabled(ctx.settings.hideMusic) ? "true" : undefined
    const rule1Matches = Boolean(isPlaying) && !hideMusic
    const data: PresenceData = {
      details: rule1Matches ? presence.formatString(strings.discoverRule1Text1, { playerTitle: playerTitle ?? "" }) : strings.discoverDetails,
      state: rule1Matches ? presence.formatString(strings.discoverRule1Text2, { playerAuthor: playerAuthor ?? "" }) : strings.discoverState,
      largeImageKey: rule1Matches && playerCover ? playerCover : Assets.Logo,
      largeImageText: "Suno",
      type: rule1Matches ? PresenceType.Listening : PresenceType.Watching,
    }
    const timestamps = rule1Matches ? "media" : "elapsed"
    if (timestamps === "media") {
      const media = document.querySelector<HTMLMediaElement>("video, audio")
      if (media) Object.assign(data, createMediaTimestamps(media))
      else data.startTimestamp = pageStartedAt
    } else data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (pathname === "/explore" || pathname === "/explore/") {
    const playerTitle = readText("div:nth-of-type(1) > a.text-sm.leading-5")
    const playerAuthor = readText("span.line-clamp-1.w-full")
    const playerCover = readImage("a[aria-label^=\"Playbar: Title for\"] > img")
    const isPlaying = readText("body:has(button[aria-label=\"Playbar: Pause button\"]) a[aria-label^=\"Playbar: Title for\"]:not(:has(img))")
    const hideMusic = isEnabled(ctx.settings.hideMusic) ? "true" : undefined
    const rule1Matches = Boolean(isPlaying) && !hideMusic
    const data: PresenceData = {
      details: rule1Matches ? presence.formatString(strings.exploreRule1Text1, { playerTitle: playerTitle ?? "" }) : strings.exploreDetails,
      state: rule1Matches ? presence.formatString(strings.exploreRule1Text2, { playerAuthor: playerAuthor ?? "" }) : strings.exploreState,
      largeImageKey: rule1Matches && playerCover ? playerCover : Assets.Logo,
      largeImageText: "Suno",
      type: rule1Matches ? PresenceType.Listening : PresenceType.Watching,
    }
    const timestamps = rule1Matches ? "media" : "elapsed"
    if (timestamps === "media") {
      const media = document.querySelector<HTMLMediaElement>("video, audio")
      if (media) Object.assign(data, createMediaTimestamps(media))
      else data.startTimestamp = pageStartedAt
    } else data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (pathname === "/create" || pathname === "/create/") {
    const playerTitle = readText("div:nth-of-type(1) > a.text-sm.leading-5")
    const playerAuthor = readText("span.line-clamp-1.w-full")
    const playerCover = readImage("a[aria-label^=\"Playbar: Title for\"] > img")
    const isPlaying = readText("body:has(button[aria-label=\"Playbar: Pause button\"]) a[aria-label^=\"Playbar: Title for\"]:not(:has(img))")
    const hideMusic = isEnabled(ctx.settings.hideMusic) ? "true" : undefined
    const rule1Matches = Boolean(isPlaying) && !hideMusic
    const data: PresenceData = {
      details: rule1Matches ? presence.formatString(strings.createRule1Text1, { playerTitle: playerTitle ?? "" }) : strings.createDetails,
      state: rule1Matches ? presence.formatString(strings.createRule1Text2, { playerAuthor: playerAuthor ?? "" }) : strings.createState,
      largeImageKey: rule1Matches && playerCover ? playerCover : Assets.Logo,
      largeImageText: "Suno",
      type: rule1Matches ? PresenceType.Listening : PresenceType.Watching,
    }
    const timestamps = rule1Matches ? "media" : "elapsed"
    if (timestamps === "media") {
      const media = document.querySelector<HTMLMediaElement>("video, audio")
      if (media) Object.assign(data, createMediaTimestamps(media))
      else data.startTimestamp = pageStartedAt
    } else data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (pathname === "/studio" || pathname === "/studio/") {
    const projectName = readText("span.e1le52wy2")
    const playerTitle = readText("div:nth-of-type(1) > a.text-sm.leading-5")
    const playerAuthor = readText("span.line-clamp-1.w-full")
    const playerCover = readImage("a[aria-label^=\"Playbar: Title for\"] > img")
    const isPlaying = readText("body:has(button[aria-label=\"Playbar: Pause button\"]) a[aria-label^=\"Playbar: Title for\"]:not(:has(img))")
    const hideMusic = isEnabled(ctx.settings.hideMusic) ? "true" : undefined
    const rule1Matches = Boolean(isPlaying) && !hideMusic
    const data: PresenceData = {
      details: rule1Matches ? presence.formatString(strings.studioRule1Text1, { playerTitle: playerTitle ?? "" }) : strings.studioDetails,
      state: rule1Matches ? presence.formatString(strings.studioRule1Text2, { playerAuthor: playerAuthor ?? "" }) : presence.formatString(strings.studioState, { projectName: projectName ?? "" }),
      largeImageKey: rule1Matches && playerCover ? playerCover : Assets.Logo,
      largeImageText: "Suno",
      type: rule1Matches ? PresenceType.Listening : PresenceType.Watching,
    }
    const timestamps = rule1Matches ? "media" : "elapsed"
    if (timestamps === "media") {
      const media = document.querySelector<HTMLMediaElement>("video, audio")
      if (media) Object.assign(data, createMediaTimestamps(media))
      else data.startTimestamp = pageStartedAt
    } else data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (pathname === "/me" || pathname === "/me/") {
    const userName = readText("a.hxc-btn-split-inner.hxc-btn-split-inner-leading > span.hxc-btn-content.justify-start > span.hxc-btn-label.min-w-0")
    const playerTitle = readText("div:nth-of-type(1) > a.text-sm.leading-5")
    const playerAuthor = readText("span.line-clamp-1.w-full")
    const playerCover = readImage("a[aria-label^=\"Playbar: Title for\"] > img")
    const isPlaying = readText("body:has(button[aria-label=\"Playbar: Pause button\"]) a[aria-label^=\"Playbar: Title for\"]:not(:has(img))")
    const hideMusic = isEnabled(ctx.settings.hideMusic) ? "true" : undefined
    const rule1Matches = Boolean(isPlaying) && !hideMusic
    const data: PresenceData = {
      details: rule1Matches ? presence.formatString(strings.meRule1Text1, { playerTitle: playerTitle ?? "" }) : strings.meDetails,
      state: rule1Matches ? presence.formatString(strings.meRule1Text2, { playerAuthor: playerAuthor ?? "" }) : strings.meState,
      largeImageKey: rule1Matches && playerCover ? playerCover : Assets.Logo,
      largeImageText: "Suno",
      type: rule1Matches ? PresenceType.Listening : PresenceType.Watching,
    }
    const timestamps = rule1Matches ? "media" : "elapsed"
    if (timestamps === "media") {
      const media = document.querySelector<HTMLMediaElement>("video, audio")
      if (media) Object.assign(data, createMediaTimestamps(media))
      else data.startTimestamp = pageStartedAt
    } else data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (new RegExp("^/song/[^/]+/?$", "i").test(pathname)) {
    const songTitle = readText("h1.min-w-0.truncate")
    const byName = readText("div.flex.w-fit > a.hover\\:underline.flex > span.line-clamp-1")
    const aiModel = readText("div.relative.flex > span.relative.inline-flex")
    const covertArt = readImage("img[alt=\"Song Cover Image\"]")
    const playCount = readText("header span.inline-flex > span[aria-hidden=\"true\"]")
    const playerTitle = readText("div:nth-of-type(1) > a.text-sm.leading-5")
    const playerAuthor = readText("span.line-clamp-1.w-full")
    const playerCover = readImage("a[aria-label^=\"Playbar: Title for\"] > img")
    const isPlaying = readText("body:has(button[aria-label=\"Playbar: Pause button\"]) a[aria-label^=\"Playbar: Title for\"]:not(:has(img))")
    const date = readText("header div > span:first-child:has(+ span[aria-hidden=\"true\"])")
    const hideMusic = isEnabled(ctx.settings.hideMusic) ? "true" : undefined
    const hideStats = isEnabled(ctx.settings.hideStats) ? "true" : undefined
    const rule1Matches = Boolean(hideStats)
    const rule2Matches = Boolean(isPlaying) && !hideMusic
    if (!rule2Matches && (!songTitle)) {
      presence.clearActivity()
      return
    }
    const data: PresenceData = {
      details: rule2Matches ? presence.formatString(strings.songRule2Text1, { playerTitle: playerTitle ?? "" }) : presence.formatString(strings.songDetails, { songTitle: songTitle ?? "" }),
      state: rule2Matches ? presence.formatString(strings.songRule2Text2, { playerAuthor: playerAuthor ?? "" }) : rule1Matches ? presence.formatString(strings.songRule1Text1, { date: date ?? "" }) : presence.formatString(strings.songState, { playCount: playCount ?? "", date: date ?? "" }),
      largeImageKey: rule2Matches && playerCover ? playerCover : covertArt ?? Assets.Logo,
      largeImageText: "Suno",
      type: rule2Matches ? PresenceType.Listening : PresenceType.Watching,
    }
    const timestamps = rule2Matches ? "media" : "elapsed"
    if (timestamps === "media") {
      const media = document.querySelector<HTMLMediaElement>("video, audio")
      if (media) Object.assign(data, createMediaTimestamps(media))
      else data.startTimestamp = pageStartedAt
    } else data.startTimestamp = pageStartedAt
    if (showButtons) data.buttons = [{ label: strings.songButton, url: pageUrl }]
    await presence.setActivity(data)
    return
  }

  if (new RegExp("^/[^/]+/?$", "i").test(pathname)) {
    const userTag = readAddressSegment(1)
    const tabTitle = readTabTitle()
    const username = textStepSplit(tabTitle, "|", 1)
    const bio = readText("p.m-0.w-full > span")
    const profileImg = readImage("div.h-\\[3\\.75rem\\].w-\\[3\\.75rem\\] > img.h-full.w-full")
    const nbrSongs = readText("div.flex.flex-wrap > button.hxc-btn-base.hxc-btn-variant-standard-legacy:nth-of-type(1) > span.hxc-btn-content > span.hxc-btn-label")
    const songs = textStepSplit(nbrSongs, " ", 1)
    const nbrFollowers = readText("div.flex.flex-wrap > button.hxc-btn-base.hxc-btn-variant-standard-legacy:nth-of-type(2) > span.hxc-btn-content > span.hxc-btn-label")
    const followers = textStepSplit(nbrFollowers, " ", 1)
    const listenCounts = readText("div.flex.flex-row > div.flex.flex-1 > div.flex.items-center:nth-of-type(2) > span:nth-of-type(1)")
    const url = readPageUrl()
    const playerTitle = readText("div:nth-of-type(1) > a.text-sm.leading-5")
    const playerAuthor = readText("span.line-clamp-1.w-full")
    const playerCover = readImage("a[aria-label^=\"Playbar: Title for\"] > img")
    const isPlaying = readText("body:has(button[aria-label=\"Playbar: Pause button\"]) a[aria-label^=\"Playbar: Title for\"]:not(:has(img))")
    const pageTab = readAddressQuery("page")
    const likes = readText("div.flex.flex-row > div.flex.flex-1 > div.flex.items-center:nth-of-type(2) > span:nth-of-type(3)")
    const hideMusic = isEnabled(ctx.settings.hideMusic) ? "true" : undefined
    const hideStats = isEnabled(ctx.settings.hideStats) ? "true" : undefined
    const hideProfile = isEnabled(ctx.settings.hideProfile) ? "true" : undefined
    const rule1Matches = textOf(pageTab) === "songs"
    const rule2Matches = textOf(pageTab) === "albums"
    const rule3Matches = Boolean(hideStats)
    const rule4Matches = Boolean(hideProfile)
    const rule5Matches = Boolean(isPlaying) && !hideMusic
    if (!(rule1Matches || rule2Matches || rule4Matches || rule5Matches) && (!username)) {
      presence.clearActivity()
      return
    }
    const data: PresenceData = {
      details: rule5Matches ? presence.formatString(strings.userPageRule5Text1, { playerTitle: playerTitle ?? "" }) : rule4Matches ? strings.userPageRule4Text1 : rule2Matches ? presence.formatString(strings.userPageRule2Text1, { username: username ?? "" }) : rule1Matches ? presence.formatString(strings.userPageRule1Text1, { username: username ?? "" }) : presence.formatString(strings.userPageDetails, { username: username ?? "" }),
      state: rule5Matches ? presence.formatString(strings.userPageRule5Text2, { playerAuthor: playerAuthor ?? "" }) : rule3Matches ? strings.userPageRule3Text1 : rule2Matches ? presence.formatString(strings.userPageRule2Text2, { followers: followers ?? "", listenCounts: listenCounts ?? "", likes: likes ?? "" }) : rule1Matches ? presence.formatString(strings.userPageRule1Text2, { songs: songs ?? "", listenCounts: listenCounts ?? "", likes: likes ?? "" }) : presence.formatString(strings.userPageState, { songs: songs ?? "", followers: followers ?? "", listenCounts: listenCounts ?? "", likes: likes ?? "" }),
      largeImageKey: rule5Matches && playerCover ? playerCover : rule4Matches ? Assets.Logo : profileImg ?? Assets.Logo,
      largeImageText: "Suno",
      type: rule5Matches ? PresenceType.Listening : PresenceType.Watching,
    }
    const timestamps = rule5Matches ? "media" : "elapsed"
    if (timestamps === "media") {
      const media = document.querySelector<HTMLMediaElement>("video, audio")
      if (media) Object.assign(data, createMediaTimestamps(media))
      else data.startTimestamp = pageStartedAt
    } else data.startTimestamp = pageStartedAt
    if (showButtons) {
      const buttons: NonNullable<PresenceData["buttons"]> = []
      const buttonUrl1 = pageUrl
      if (!rule4Matches && buttonUrl1) buttons.push({ label: strings.userPageButton, url: buttonUrl1 })
      const buttonUrl2 = pageUrl
      if (!rule4Matches && buttonUrl2) buttons.push({ label: strings.userPageButton2, url: buttonUrl2 })
      if (buttons.length > 0) data.buttons = buttons
    }
    await presence.setActivity(data)
    return
  }

  if (pathname.startsWith("/album/")) {
    const albumTitle = readText("h1 > span")
    const albumAuthor = readText("span:has(a[title][href^=\"/@\"]) a[title] > span")
    const albumCount = readText("span:has(a[title][href^=\"/@\"]) + span + span")
    const albumSongs = textStepSplit(albumCount, " ", 1)
    const albumCover = readImage("div:has(> div > div > h1) > div > img")
    const playerTitle = readText("div:nth-of-type(1) > a.text-sm.leading-5")
    const playerAuthor = readText("span.line-clamp-1.w-full")
    const playerCover = readImage("a[aria-label^=\"Playbar: Title for\"] > img")
    const isPlaying = readText("body:has(button[aria-label=\"Playbar: Pause button\"]) a[aria-label^=\"Playbar: Title for\"]:not(:has(img))")
    const hideMusic = isEnabled(ctx.settings.hideMusic) ? "true" : undefined
    const rule1Matches = Boolean(isPlaying) && !hideMusic
    if (!rule1Matches && (!albumTitle)) {
      presence.clearActivity()
      return
    }
    const data: PresenceData = {
      details: rule1Matches ? presence.formatString(strings.albumRule1Text1, { playerTitle: playerTitle ?? "" }) : presence.formatString(strings.albumDetails, { albumTitle: albumTitle ?? "" }),
      state: rule1Matches ? presence.formatString(strings.albumRule1Text2, { playerAuthor: playerAuthor ?? "" }) : presence.formatString(strings.albumState, { albumAuthor: albumAuthor ?? "", albumSongs: albumSongs ?? "" }),
      largeImageKey: rule1Matches && playerCover ? playerCover : albumCover ?? Assets.Logo,
      largeImageText: "Suno",
      type: rule1Matches ? PresenceType.Listening : PresenceType.Watching,
    }
    const timestamps = rule1Matches ? "media" : "elapsed"
    if (timestamps === "media") {
      const media = document.querySelector<HTMLMediaElement>("video, audio")
      if (media) Object.assign(data, createMediaTimestamps(media))
      else data.startTimestamp = pageStartedAt
    } else data.startTimestamp = pageStartedAt
    if (showButtons) data.buttons = [{ label: strings.albumButton, url: pageUrl }]
    await presence.setActivity(data)
    return
  }

  if (pathname.startsWith("/playlist/")) {
    const playlistTitle = readText("h1 > span")
    const playlistAuthor = readText("span:has(a[title][href^=\"/@\"]) a[title] > span")
    const playlistCount = readText("span:has(a[title][href^=\"/@\"]) + span + span")
    const playlistSongs = textStepSplit(playlistCount, " ", 1)
    const playlistCover = readImage("div:has(> div > div > h1) > div > img")
    const playerTitle = readText("div:nth-of-type(1) > a.text-sm.leading-5")
    const playerAuthor = readText("span.line-clamp-1.w-full")
    const playerCover = readImage("a[aria-label^=\"Playbar: Title for\"] > img")
    const isPlaying = readText("body:has(button[aria-label=\"Playbar: Pause button\"]) a[aria-label^=\"Playbar: Title for\"]:not(:has(img))")
    const hideMusic = isEnabled(ctx.settings.hideMusic) ? "true" : undefined
    const rule1Matches = Boolean(isPlaying) && !hideMusic
    if (!rule1Matches && (!playlistTitle)) {
      presence.clearActivity()
      return
    }
    const data: PresenceData = {
      details: rule1Matches ? presence.formatString(strings.playlistRule1Text1, { playerTitle: playerTitle ?? "" }) : presence.formatString(strings.playlistDetails, { playlistTitle: playlistTitle ?? "" }),
      state: rule1Matches ? presence.formatString(strings.playlistRule1Text2, { playerAuthor: playerAuthor ?? "" }) : presence.formatString(strings.playlistState, { playlistAuthor: playlistAuthor ?? "", playlistSongs: playlistSongs ?? "" }),
      largeImageKey: rule1Matches && playerCover ? playerCover : playlistCover ?? Assets.Logo,
      largeImageText: "Suno",
      type: rule1Matches ? PresenceType.Listening : PresenceType.Watching,
    }
    const timestamps = rule1Matches ? "media" : "elapsed"
    if (timestamps === "media") {
      const media = document.querySelector<HTMLMediaElement>("video, audio")
      if (media) Object.assign(data, createMediaTimestamps(media))
      else data.startTimestamp = pageStartedAt
    } else data.startTimestamp = pageStartedAt
    if (showButtons) data.buttons = [{ label: strings.playlistButton, url: pageUrl }]
    await presence.setActivity(data)
    return
  }

  if (pathname.startsWith("/explore/feed")) {
    const playerTitle = readText("div:nth-of-type(1) > a.text-sm.leading-5")
    const playerAuthor = readText("span.line-clamp-1.w-full")
    const playerCover = readImage("a[aria-label^=\"Playbar: Title for\"] > img")
    const isPlaying = readText("body:has(button[aria-label=\"Playbar: Pause button\"]) a[aria-label^=\"Playbar: Title for\"]:not(:has(img))")
    const feedCover = readImage("div:has(> div > div > h1) > div > img")
    const hideMusic = isEnabled(ctx.settings.hideMusic) ? "true" : undefined
    const rule1Matches = Boolean(isPlaying) && !hideMusic
    const data: PresenceData = {
      details: rule1Matches ? presence.formatString(strings.feedRule1Text1, { playerTitle: playerTitle ?? "" }) : strings.feedDetails,
      state: rule1Matches ? presence.formatString(strings.feedRule1Text2, { playerAuthor: playerAuthor ?? "" }) : strings.feedState,
      largeImageKey: rule1Matches && playerCover ? playerCover : feedCover ?? Assets.Logo,
      largeImageText: "Suno",
      type: rule1Matches ? PresenceType.Listening : PresenceType.Watching,
    }
    const timestamps = rule1Matches ? "media" : "elapsed"
    if (timestamps === "media") {
      const media = document.querySelector<HTMLMediaElement>("video, audio")
      if (media) Object.assign(data, createMediaTimestamps(media))
      else data.startTimestamp = pageStartedAt
    } else data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  {
    const songTitle = readText("div:nth-of-type(1) > a.text-sm.leading-5")
    const authorName = readText("span.line-clamp-1.w-full")
    const now = readText("div.min-w-8.text-right")
    const max = readText("div.min-w-8.text-left")
    const playerCover = readImage("a[aria-label^=\"Playbar: Title for\"] > img")
    const isPlaying = readText("body:has(button[aria-label=\"Playbar: Pause button\"]) a[aria-label^=\"Playbar: Title for\"]:not(:has(img))")
    const hideMusic = isEnabled(ctx.settings.hideMusic) ? "true" : undefined
    const rule1Matches = !isPlaying || Boolean(hideMusic)
    if (rule1Matches) {
      presence.clearActivity()
      return
    }
    if (!songTitle) {
      presence.clearActivity()
      return
    }
    const data: PresenceData = {
      details: presence.formatString(strings.musicDetails, { songTitle }),
      state: presence.formatString(strings.musicState, { authorName: authorName ?? "" }),
      largeImageKey: playerCover ?? Assets.Logo,
      largeImageText: "Suno",
      type: PresenceType.Listening,
    }
    const media = document.querySelector<HTMLMediaElement>("video, audio")
    if (media) Object.assign(data, createMediaTimestamps(media))
    else data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  presence.clearActivity()
})
