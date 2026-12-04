import { createMediaTimestamps, PresenceType, type PresenceData } from "@nowly/sdk"
import type baseStrings from "./locales/en-US.json"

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

const readTabTitle = (): string | undefined => document.title.trim() || undefined

presence.on("UpdateData", async (ctx) => {
  const strings = await presence.getStrings<typeof baseStrings>()
  const { pathname } = window.location
  if (pathname !== currentPath) {
    currentPath = pathname
    pageStartedAt = Math.floor(Date.now() / 1000)
  }

  if (pathname.startsWith("/watch")) {
    const tabTitle = readTabTitle()
    const dubOrSub = readText("#base-ui-_r_dn_ > span._triggerName_2clbl_52")
    const image = readImage("img._image_1r2hh_1._coverImg_1bz3i_9")
    const episideTitle = readText("div._infoColumn_1fqw0_7._panel_17c3h_1 > div:nth-of-type(1) > div:nth-of-type(1) > span:nth-of-type(2)")
    const epNum = readText("div._infoColumn_1fqw0_7._panel_17c3h_1 > div:nth-of-type(1) > div:nth-of-type(1) > span:nth-of-type(1)")
    const totalEps = readText("div._intervalLabel_1dvwf_19._interval_1dvwf_8")
    const title = readText("h1 > a > span")
    const secondEpNum = readText("p.mb-1.flex > span:nth-of-type(1)")
    const secondEpTitle = readText("a.watch-anime-title.line-clamp-2")
    const secondEpCount = readText("span.ep-list-count.shrink-0")
    const secondCoverImage = readImage("img.h-18.w-12")
    const rule1Matches = Boolean(dubOrSub)
    const rule2Matches = Boolean(title)
    const rule3Matches = Boolean(epNum)
    const rule4Matches = Boolean(image)
    if (!(rule2Matches || !rule2Matches) && (!tabTitle)) {
      presence.clearActivity()
      return
    }
    const data: PresenceData = {
      details: !rule2Matches ? presence.formatString(strings.watchingRule2Text2, { tabTitle: tabTitle ?? "" }) : rule2Matches ? presence.formatString(strings.watchingRule2Text1, { title: title ?? "" }) : presence.formatString(strings.watchingDetails, { tabTitle: tabTitle ?? "" }),
      state: !rule3Matches ? presence.formatString(strings.watchingRule3Text2, { secondEpNum: secondEpNum ?? "", secondEpTitle: secondEpTitle ?? "", secondEpCount: secondEpCount ?? "" }) : rule3Matches ? presence.formatString(strings.watchingRule3Text1, { epNum: epNum ?? "", episideTitle: episideTitle ?? "", totalEps: totalEps ?? "" }) : rule1Matches ? presence.formatString(strings.watchingRule1Text1, { epNum: epNum ?? "", episideTitle: episideTitle ?? "", totalEps: totalEps ?? "", dubOrSub: dubOrSub ?? "" }) : undefined,
      largeImageKey: !rule4Matches && secondCoverImage ? secondCoverImage : rule4Matches && image ? image : image ?? Assets.Logo,
      largeImageText: "Miruro",
      type: PresenceType.Watching,
    }
    const media = document.querySelector<HTMLMediaElement>("video, audio")
    if (media) Object.assign(data, createMediaTimestamps(media))
    else data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (pathname.startsWith("/info")) {
    const title = readText("span._titleText_1u4xn_19")
    const description = readText("button._description_rdjqr_1._collapsed_rdjqr_17")
    const image = readImage("img._image_1r2hh_1._image_10n6u_14")
    if (!title) {
      presence.clearActivity()
      return
    }
    const data: PresenceData = {
      details: presence.formatString(strings.infoDetails, { title }),
      state: presence.formatString(strings.infoState, { description: description ?? "" }),
      largeImageKey: image ?? Assets.Logo,
      largeImageText: "Miruro",
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (pathname.startsWith("/")) {
    const data: PresenceData = {
      details: strings.homeDetails,
      largeImageKey: Assets.Logo,
      largeImageText: "Miruro",
      type: PresenceType.Watching,
    }
    data.startTimestamp = pageStartedAt
    await presence.setActivity(data)
    return
  }

  if (isEnabled(ctx.settings.showBrowsing)) {
    await presence.setActivity({ details: "Miruro", state: strings.browsing, largeImageKey: Assets.Logo, type: PresenceType.Watching })
    return
  }
  presence.clearActivity()
})
