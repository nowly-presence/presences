import { PresenceType, type PresenceData } from "@nowly/sdk"
import { getFacebookPage, getPublicUrl, type FacebookPage, type FacebookPageKind } from "./utils/page"
import type enUS from "./locales/en-US.json"

// Discord caps details and state at 128 characters.
const clip = (value: string): string => (value.length > 128 ? `${value.slice(0, 127).trimEnd()}…` : value)

// Pages that point at one public piece of content and can be linked from Discord.
const CONTENT_KINDS: Partial<Record<FacebookPageKind, true>> = {
  video: true, reel: true, post: true, photo: true, profile: true, group: true, listing: true, event: true
}

const presence = new Presence()

const getDetails = (page: FacebookPage, strings: typeof enUS): string => {
  switch (page.kind) {
    case "video": return strings.watchingVideo
    case "reel": return strings.watchingReel
    case "post": return strings.viewingPost
    case "photo": return strings.viewingPhoto
    case "profile": return strings.viewingProfile
    case "group": return strings.browsingGroup
    case "listing": return strings.viewingListing
    case "event": return strings.viewingEvent
    case "messaging": return strings.usingMessenger
    case "feed": return strings.browsingFeed
    case "videos": return strings.browsingVideos
    case "reels": return strings.browsingReels
    case "groups": return strings.browsingGroups
    case "marketplace": return strings.browsingMarketplace
    case "events": return strings.browsingEvents
    case "gaming": return strings.browsingGaming
    case "search": return strings.searching
    case "notifications": return strings.checkingNotifications
    case "friends": return strings.browsingFriends
    case "saved": return strings.viewingSaved
    case "stories": return strings.viewingStories
    case "settings": return strings.inSettings
    default: return strings.usingFacebook
  }
}

const getButtonLabel = (page: FacebookPage, strings: typeof enUS): string => {
  if (page.kind === "profile") return strings.viewProfile
  if (page.kind === "video" || page.kind === "reel") return strings.viewVideo
  if (page.kind === "post" || page.kind === "photo") return strings.viewPost
  return strings.viewPage
}

presence.on("UpdateData", async (ctx) => {
  const strings = await presence.getStrings<typeof enUS>()
  const privacy = Boolean(ctx.settings.privacy)
  const page = getFacebookPage()
  const isContent = CONTENT_KINDS[page.kind] === true

  if (!isContent && page.kind !== "messaging" && !ctx.settings.showBrowsing) {
    presence.clearActivity()
    return
  }

  const state = !privacy && page.name ? clip(page.name) : undefined
  const data: PresenceData = {
    details: getDetails(page, strings),
    state,
    largeImageKey: Assets.Logo,
    largeImageText: "Facebook",
    type: PresenceType.Watching,
  }
  if (page.kind === "search") data.smallImageKey = "search"

  if (!privacy && isContent) {
    const url = getPublicUrl()
    data.detailsUrl = url
    if (state) data.stateUrl = url
    if (ctx.settings.showButtons !== false) data.buttons = [{ label: getButtonLabel(page, strings), url }]
  }

  await presence.setActivity(data)
})
