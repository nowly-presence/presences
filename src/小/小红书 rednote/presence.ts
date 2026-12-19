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

  if (pathname.includes("/discovery/item/")) {
    const postAuthor = readText("div.author-container > div.author-wrapper > div.info > a.name > span.username")
    const postTitle = readText("#detail-title")
    const image = readImage("div.author-wrapper > div.info > div.avatar-click > div.avatar-container > a > img.avatar-item")
    if (!postAuthor) {
      presence.clearActivity()
      return
    }
    const data: PresenceData = {
      details: presence.formatString(strings.xhsPostDetails, { postAuthor }),
      state: presence.formatString(strings.xhsPostState, { postTitle: postTitle ?? "" }),
      largeImageKey: image ?? Assets.Logo,
      largeImageText: "小红书 rednote",
      smallImageKey: Assets.Icon,
      type: PresenceType.Watching,
    }
    const media = document.querySelector<HTMLMediaElement>("video, audio")
    if (media) Object.assign(data, createMediaTimestamps(media))
    else data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  {
    const data: PresenceData = {
      details: strings.homepageDetails,
      largeImageKey: Assets.Logo,
      largeImageText: "小红书 rednote",
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  presence.clearActivity()
})
