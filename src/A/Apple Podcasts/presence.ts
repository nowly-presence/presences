import { createMediaTimestamps, PresenceType, type PresenceData } from "@nowly/sdk"
import type baseStrings from "./locales/en-US.json"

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

  {
    const podcastTitle = readText("div.svelte-iz4u89:nth-of-type(1) > span.svelte-iz4u89 > span.svelte-pwt89c > button.svelte-pwt89c")
    const image2 = readImage("div.artwork.svelte-1c6q35w > div.artwork-component.svelte-1fla0gl > picture.svelte-1fla0gl > img.svelte-1fla0gl")
    if (!podcastTitle) {
      presence.clearActivity()
      return
    }
    const data: PresenceData = {
      details: presence.formatString(strings.applePodcastsDetails, { podcastTitle }),
      largeImageKey: image2 ?? Assets.Logo,
      largeImageText: "Apple Podcasts",
      smallImageKey: Assets.Icon,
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
