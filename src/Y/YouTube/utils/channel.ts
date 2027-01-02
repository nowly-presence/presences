import { cleanUploader, cleanTitle } from "./text"
import { $, text } from "./dom"
import { findUploaderFromData, findUploaderFromMeta } from "./youtube-data"

const ERROR_TITLE = /^(?:this video (?:isn't|is not|is) available\.?|video unavailable\.?|youtube)$/i

const cleanWatchTitle = (value: string | undefined): string | undefined => {
  const cleaned = value?.replace(/\s+/g, " ").trim()
  return cleaned && !ERROR_TITLE.test(cleaned) ? cleaned : undefined
}

export const findTitle = (pathname = location.pathname): string =>
  cleanWatchTitle(
    pathname.startsWith("/shorts/")
      ? $("yt-shorts-video-title-view-model .ytAttributedStringHost")?.textContent?.trim()
      : undefined
  )
  || cleanWatchTitle($("h1.ytd-watch-metadata yt-formatted-string")?.textContent?.trim())
  || cleanWatchTitle($("h1 yt-formatted-string")?.textContent?.trim())
  || cleanWatchTitle($("h1 .ytAttributedStringHost")?.textContent?.trim())
  || cleanWatchTitle($("ytd-watch-metadata h1")?.textContent?.trim())
  || cleanWatchTitle($<HTMLMetaElement>('meta[property="og:title"]')?.content)
  || cleanWatchTitle(document.title.replace(/ - YouTube$/, ""))
  || "YouTube"

export const findUploader = (videoId?: string): string | undefined =>
  cleanUploader($("#owner #attributed-channel-name")?.textContent?.trim())
  || cleanUploader($("#owner ytd-channel-name a")?.textContent?.trim())
  || cleanUploader($("#owner yt-formatted-string a")?.textContent?.trim())
  || cleanUploader($("#owner #channel-name a")?.textContent?.trim())
  || cleanUploader($("#owner-container a")?.textContent?.trim())
  || cleanUploader($("ytd-video-owner-renderer a[href^='/@']")?.textContent?.trim())
  || cleanUploader($("ytd-video-owner-renderer #attributed-channel-name")?.textContent?.trim())
  || cleanUploader($("ytd-video-owner-renderer ytd-channel-name a")?.textContent?.trim())
  || cleanUploader($("yt-content-metadata-view-model a[href^='/@']")?.textContent?.trim())
  || cleanUploader($("ytd-watch-metadata a[href^='/@']")?.textContent?.trim())
  || findUploaderFromData(videoId)
  || findUploaderFromMeta()
  || cleanUploader($("yt-reel-channel-bar-view-model .ytAttributedStringHost a")?.textContent?.trim())
  || cleanUploader($(".ytReelChannelBarViewModelChannelName a")?.textContent?.trim())
  || cleanUploader($("ytd-reel-player-overlay-renderer ytd-channel-name a")?.textContent?.trim())
  || cleanUploader($("ytd-reel-video-renderer #channel-name a")?.textContent?.trim())
  || cleanUploader($("ytd-channel-name a")?.textContent?.trim())
  || cleanUploader($(".ytd-channel-name a")?.textContent?.trim())

export const getChannelName = (): string | undefined => {
  const title = document.title.replace(" - YouTube", "").trim()
  return title || undefined
}

export const findUploaderUrl = (): string | undefined => {
  const link = $<HTMLAnchorElement>("#owner a[href^='/@'], #owner a[href^='/channel/'], ytd-video-owner-renderer a[href^='/@'], ytd-video-owner-renderer a[href^='/channel/']")
  const href = link?.getAttribute("href")
  if (!href) return undefined

  try {
    const url = new URL(href, "https://www.youtube.com")
    if (url.protocol !== "https:" || !["www.youtube.com", "m.youtube.com", "youtube.com"].includes(url.hostname)) return undefined
    if (!/^\/(?:@[^/]+|channel\/[^/]+|c\/[^/]+|user\/[^/]+)\/?$/.test(url.pathname)) return undefined
    return `https://www.youtube.com${url.pathname.replace(/\/$/, "")}`
  } catch {
    return undefined
  }
}

export const getChannelAvatar = (): string | undefined => {
  const img = $<HTMLImageElement>("#page-header yt-img-shadow img, ytd-tabbed-page-header yt-img-shadow img, ytd-c4-header yt-img-shadow img")
  return img?.src || undefined
}

export const getChannelSubscribers = (): string | undefined => {
  const el = $("#subscriber-count") ?? $("#owner-sub-count") ?? $("yt-formatted-string#subscriber-count")
  return text(el)
}
