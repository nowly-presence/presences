// Only titles ending in "| Facebook" describe the page: while a chat message arrives the tab
// flashes a title naming the sender, which must never reach Discord.
const cleanFacebookTitle = (title: string): string =>
  /^(?:\(\d+\+?\)\s*)?(.*?)\s*\|\s*Facebook\s*$/i.exec(title)?.[1] ?? ""

// Video and reel titles read "caption | author".
const dropAuthor = (title: string): string => {
  const segments = title.split(/\s+\|\s+/)
  return segments.length > 1 ? segments.slice(0, -1).join(" | ") : title
}

// Signed-in reel tabs are titled just "Facebook". Neighbouring reels are preloaded,
// so the author is read only from the card whose id matches the URL.
const getReelAuthor = (id: string | undefined): string | undefined =>
  isId(id) ? document.querySelector(`[data-video-id="${id}"] h2 a[href]`)?.textContent?.trim() || undefined : undefined

// Signed-in profile tabs are titled just "Facebook" and have no h1, so the name
// comes from a post heading that links back to the same profile.
const getProfileNameFromHeadings = (): string | undefined => {
  const { origin, pathname, search } = document.location
  const root = pathname.split("/")[1]
  const id = new URLSearchParams(search).get("id")
  for (const link of document.querySelectorAll<HTMLAnchorElement>('[role="main"] h2 a[href], [role="main"] h3 a[href]')) {
    const target = new URL(link.href, origin)
    // Section headings such as "Photos" link to sub-paths, so only a link to the profile itself counts.
    if (target.pathname.replace(/\/$/, "") !== `/${root}` || target.searchParams.get("id") !== id || target.searchParams.has("sk")) continue
    const name = link.textContent?.trim()
    if (name) return name
  }
}

export type FacebookPageKind =
  | "video" | "reel" | "post" | "photo" | "profile" | "group" | "listing" | "event" | "messaging"
  | "feed" | "videos" | "reels" | "groups" | "marketplace" | "events" | "gaming" | "search"
  | "notifications" | "friends" | "saved" | "stories" | "settings" | "other"

// `name` is the public text shown under the activity: a clip title or author, a profile or a group.
export type FacebookPage = { kind: FacebookPageKind; name?: string }

const PHOTO_PATH = /^\/photo(\/|\.php|$)|\/photos?\/(a\.\d+|fbid\/|\d+)/
// Paths whose content is identified by a query parameter instead of the path.
const QUERY_ID_PARAMS: Record<string, string[]> = {
  "/watch": ["v"],
  "/watch/live": ["v"],
  "/profile.php": ["id"],
  "/video.php": ["v", "id"],
  "/photo.php": ["fbid"],
  "/photo": ["fbid"],
  "/story.php": ["story_fbid", "id"],
  "/permalink.php": ["story_fbid", "id"]
}
// Root sections whose kind does not depend on the rest of the path.
const SECTION_KINDS: Record<string, FacebookPageKind> = {
  feed: "feed", "home.php": "feed", reels: "reels", gaming: "gaming", games: "gaming", play: "gaming",
  search: "search", notifications: "notifications", friends: "friends", friendrequests: "friends",
  saved: "saved", stories: "stories", settings: "settings", privacy: "settings", help: "settings",
  support: "settings", security: "settings", language: "settings"
}
// Root sections that no profile or page can use as its username.
const RESERVED_SECTIONS: Record<string, true> = {
  video: true, live: true, login: true, reg: true, recover: true, pages: true, watchparty: true, fbwatch: true,
  sharer: true, plugins: true, dialog: true, connect: true, api: true, business: true, about: true, ads: true,
  careers: true, developer: true, developers: true, legal: true, policies: true, terms: true, download: true,
  dating: true, memories: true, bookmarks: true, fundraisers: true, jobs: true, offers: true, checkpoint: true
}
// Sections under /groups/ that are not a group.
const GROUP_SECTIONS: Record<string, true> = {
  feed: true, discover: true, joins: true, create: true, search: true, notifications: true, categories: true
}
const PROFILE_TABS: Record<string, true> = {
  about: true, photos: true, videos: true, reels: true, reviews: true, followers: true, likes: true, friends: true,
  mentions: true, community: true, transparency: true, services: true, shop: true, events: true, groups: true,
  posts: true, media: true
}

const isId = (value: string | null | undefined): value is string => Boolean(value && /^(\d+|pfbid\w+)$/.test(value))

// Facebook ships obfuscated class names, so the URL and document.title are the
// reliable sources here.
export const getFacebookPage = (): FacebookPage => {
  const { pathname, search } = document.location
  const segs = pathname.split("/").filter(Boolean)
  const first = segs[0] ?? ""
  const title = cleanFacebookTitle(document.title)
  const idAfter = (segment: string): boolean => {
    const index = segs.indexOf(segment)
    return index !== -1 && isId(segs[index + 1])
  }

  if (!first) return { kind: "feed" }
  if (first === "messages" || first === "messenger") return { kind: "messaging" }

  if (idAfter("posts") || idAfter("permalink") || idAfter("notes") || first === "story.php" || first === "permalink.php") return { kind: "post" }
  if (PHOTO_PATH.test(pathname)) return { kind: "photo" }

  if (first === "reel") return { kind: "reel", name: dropAuthor(title) || getReelAuthor(segs[1]) }
  if (idAfter("videos") || first === "video.php" || (first === "watch" && (isId(segs[1]) || isId(new URLSearchParams(search).get("v"))))) {
    return { kind: "video", name: dropAuthor(title) || undefined }
  }

  if (first === "groups") {
    // A member's page inside a group would name a person, so it counts as browsing.
    const isGroup = segs[1] && !Object.hasOwn(GROUP_SECTIONS, segs[1]) && segs[2] !== "user"
    return isGroup ? { kind: "group", name: title || undefined } : { kind: "groups" }
  }
  if (first === "marketplace") return { kind: segs[1] === "item" ? "listing" : "marketplace" }
  if (first === "events") return { kind: isId(segs[1]) ? "event" : "events" }
  if (first === "watch") return { kind: "videos" }
  if (Object.hasOwn(SECTION_KINDS, first)) return { kind: SECTION_KINDS[first] }

  const isProfilePath = (segs.length === 1 || Object.hasOwn(PROFILE_TABS, segs[1])) && !first.endsWith(".php") && !Object.hasOwn(RESERVED_SECTIONS, first)
  if (first === "profile.php" || first === "me" || isProfilePath) return { kind: "profile", name: title || getProfileNameFromHeadings() }
  return { kind: "other" }
}

// Drops tracking and referrer parameters and keeps only the query parameter that identifies the content.
export const getPublicUrl = (): string => {
  const { origin, pathname, search } = document.location
  const keys = QUERY_ID_PARAMS[pathname.replace(/\/$/, "")]
  if (!keys) return origin + pathname
  const params = new URLSearchParams(search)
  const ids = keys.flatMap((key) => {
    const value = params.get(key)
    return isId(value) ? [`${key}=${value}`] : []
  })
  return `${origin}${pathname}${ids.length ? `?${ids.join("&")}` : ""}`
}
