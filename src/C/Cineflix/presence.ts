import { createMediaTimestamps, PresenceType, type PresenceData } from "@nowly/sdk"
import type baseStrings from "./locales/en-US.json"

const presence = new Presence()
let currentPath = ""
let pageStartedAt = Math.floor(Date.now() / 1000)

const readText = (selector: string): string | undefined =>
  document.querySelector(selector)?.textContent?.replace(/\s+/g, " ").trim() || undefined

const readTabTitle = (): string | undefined => document.title.trim() || undefined

presence.on("UpdateData", async () => {
  const strings = await presence.getStrings<typeof baseStrings>()
  const { pathname } = window.location
  if (pathname !== currentPath) {
    currentPath = pathname
    pageStartedAt = Math.floor(Date.now() / 1000)
  }

  if (pathname.startsWith("/media")) {
    const tabTitle = readTabTitle()
    const seasonAndEp = readText("span.font-medium.text-white")
    const epTitle = readText("span.font-medium.text-type-secondary")
    const showTitle = readText("p[title=\"Copy\\ link\"]")
    const rule1Matches = Boolean(seasonAndEp)
    if (!tabTitle) {
      presence.clearActivity()
      return
    }
    const data: PresenceData = {
      details: presence.formatString(strings.watchingDetails, { tabTitle }),
      state: rule1Matches ? presence.formatString(strings.watchingRule1Text1, { seasonAndEp: seasonAndEp ?? "", epTitle: epTitle ?? "" }) : undefined,
      largeImageKey: Assets.Logo,
      largeImageText: "Cineflix",
      type: PresenceType.Watching,
    }
    const media = document.querySelector<HTMLMediaElement>("video, audio")
    if (media) Object.assign(data, createMediaTimestamps(media))
    else data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (pathname === "/") {
    const serviceTitle = readText("span.brand-name.svelte-ckzm2f")
    const lookingAt = readText("p.line-clamp-2.text-lg")
    const lookingAtTitle = readText("#details-title")
    const rule1Matches = Boolean(lookingAt)
    const rule2Matches = Boolean(lookingAtTitle)
    if (!serviceTitle) {
      presence.clearActivity()
      return
    }
    const data: PresenceData = {
      details: presence.formatString(strings.browsingDetails, { serviceTitle }),
      state: rule2Matches ? presence.formatString(strings.browsingRule2Text1, { lookingAtTitle: lookingAtTitle ?? "" }) : rule1Matches ? presence.formatString(strings.browsingRule1Text1, { lookingAt: lookingAt ?? "" }) : undefined,
      largeImageKey: Assets.Logo,
      largeImageText: "Cineflix",
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  presence.clearActivity()
})
