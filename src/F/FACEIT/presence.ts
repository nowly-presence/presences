import { PresenceType } from "@nowly/sdk"
import type enUS from "./locales/en-US.json"

type MatchPhase =
  | "checkIn"
  | "voting"
  | "configuring"
  | "ready"
  | "ongoing"
  | "finished"

interface MatchInfo {
  id: string
  game: string
  phase: MatchPhase
  map?: string
  score?: string
  startedAt?: number
}

interface CacheEntry {
  at: number
  ttl: number
  value: unknown
}

interface SectionInfo {
  details: string
  state?: string
}

interface FaceitSession {
  id?: string
  nickname?: string
  country?: string
  region?: string
  settings?: { region?: string }
  geo?: { region?: string }
  games?: Record<string, { region?: string }>
}

const MATCH_PHASES: Record<string, MatchPhase> = {
  CHECK_IN: "checkIn",
  VOTING: "voting",
  CAPTAIN_PICK: "voting",
  CONFIGURING: "configuring",
  READY: "ready",
  ONGOING: "ongoing",
  MANUAL_RESULT: "finished",
  FINISHED: "finished",
}

const GAME_NAMES: Record<string, string> = {
  cs2: "CS2",
  csgo: "CS:GO",
  cs16: "CS 1.6",
  dota2: "Dota 2",
  lol: "League of Legends",
  valorant: "Valorant",
  ow: "Overwatch",
  ow2: "Overwatch 2",
  overwatch: "Overwatch",
  overwatch2: "Overwatch 2",
  pubg: "PUBG",
  r6: "Rainbow Six",
  rainbow_six: "Rainbow Six",
  apex: "Apex Legends",
  tf2: "TF2",
  rl: "Rocket League",
  rocket_league: "Rocket League",
  deadlock: "Deadlock",
  ea_sports_fc: "EA Sports FC",
  fc24: "EA Sports FC 24",
  fc25: "EA Sports FC 25",
  warcraft3: "Warcraft III",
  starcraft2: "StarCraft II",
  temperia: "Temperia",
  brawl_stars: "Brawl Stars",
  mobile_legends: "Mobile Legends",
  clash_royale: "Clash Royale",
  trackmania: "Trackmania",
  quake: "Quake",
  halo: "Halo",
  cod: "Call of Duty",
  warzone: "Warzone",
  fortnite: "Fortnite",
  hearthstone: "Hearthstone",
  dbd: "Dead by Daylight",
  wot: "World of Tanks",
  brawlhalla: "Brawlhalla",
  smite: "Smite",
  tekken8: "Tekken 8",
  sf6: "Street Fighter 6",
}

const REGION_NAMES: Record<string, string> = {
  NA: "North America",
  US: "North America",
  USA: "North America",
  NORTH_AMERICA: "North America",
  "NORTH AMERICA": "North America",
  EU: "Europe",
  EUR: "Europe",
  EUROPE: "Europe",
  SA: "South America",
  SOUTH_AMERICA: "South America",
  "SOUTH AMERICA": "South America",
  OCE: "Oceania",
  OC: "Oceania",
  OCEANIA: "Oceania",
  SEA: "Southeast Asia",
  SOUTHEAST_ASIA: "Southeast Asia",
  "SOUTHEAST ASIA": "Southeast Asia",
  ASIA: "Asia",
  APAC: "Asia",
  AS: "Asia",
  MENA: "Middle East",
  ME: "Middle East",
  MIDDLE_EAST: "Middle East",
  "MIDDLE EAST": "Middle East",
  AF: "Africa",
  AFRICA: "Africa",
  CIS: "Europe",
}

const COUNTRY_TO_REGION: Record<string, string> = {
  us: "North America",
  ca: "North America",
  mx: "North America",
  pr: "North America",
  br: "South America",
  ar: "South America",
  cl: "South America",
  co: "South America",
  pe: "South America",
  uy: "South America",
  py: "South America",
  ec: "South America",
  bo: "South America",
  ve: "South America",
  au: "Oceania",
  nz: "Oceania",
  gb: "Europe",
  uk: "Europe",
  ie: "Europe",
  fr: "Europe",
  de: "Europe",
  es: "Europe",
  pt: "Europe",
  it: "Europe",
  nl: "Europe",
  be: "Europe",
  ch: "Europe",
  at: "Europe",
  pl: "Europe",
  cz: "Europe",
  sk: "Europe",
  hu: "Europe",
  ro: "Europe",
  bg: "Europe",
  gr: "Europe",
  hr: "Europe",
  rs: "Europe",
  si: "Europe",
  ba: "Europe",
  mk: "Europe",
  al: "Europe",
  se: "Europe",
  no: "Europe",
  dk: "Europe",
  fi: "Europe",
  is: "Europe",
  ee: "Europe",
  lv: "Europe",
  lt: "Europe",
  ua: "Europe",
  ru: "Europe",
  by: "Europe",
  md: "Europe",
  tr: "Europe",
  kz: "Europe",
  ge: "Europe",
  il: "Middle East",
  ae: "Middle East",
  sa: "Middle East",
  qa: "Middle East",
  kw: "Middle East",
  bh: "Middle East",
  om: "Middle East",
  jo: "Middle East",
  lb: "Middle East",
  eg: "Middle East",
  sg: "Southeast Asia",
  th: "Southeast Asia",
  ph: "Southeast Asia",
  my: "Southeast Asia",
  id: "Southeast Asia",
  vn: "Southeast Asia",
  jp: "Asia",
  kr: "Asia",
  cn: "Asia",
  tw: "Asia",
  hk: "Asia",
  in: "Asia",
  pk: "Asia",
  mn: "Asia",
  za: "Africa",
  ma: "Africa",
  tn: "Africa",
  dz: "Africa",
  ng: "Africa",
}

const MAX_CACHE_ENTRIES = 50
const ERROR_BACKOFF_MS = 5_000
const FINISHED_HOLD_MS = 180_000

const QUEUE_TEXT_RE =
  /^(finding (a )?match|searching( for (a )?match)?|looking for (a )?match|queuing|in queue|recherche d['’]une partie|en file d['’]attente|buscando partida|en cola)\s*(\.{3}|…)?$/i
const MATCH_FOUND_RE =
  /^(match found|match ready|your match is ready|partie trouvée|votre partie est prête|partida encontrada|tu partida está lista)!?$/i
const HAS_REGION_RE =
  /\b(north america|south america|europe|asia|southeast asia|oceania|middle east|africa|na|eu|sa|oce|sea|mena)\b/i
const QUEUE_REGION_RE =
  /\b(north america|south america|europe|asia|southeast asia|oceania|middle east|africa|na|eu|sa|oce|sea|mena)\b.{0,30}\b(5v5|2v2|1v1|super match|verified|premium|free|queue|wingman|ranked|unranked|matchmaking)\b/i
const QUEUE_MODE_RE =
  /\b(5v5|2v2|1v1|super match|wingman)\b.{0,24}\b(queue|super match|verified|premium|ranked|unranked|matchmaking)\b/i

const cache = new Map<string, CacheEntry>()

async function fetchApi<T>(path: string, ttl: number): Promise<T | undefined> {
  const now = Date.now()
  const hit = cache.get(path)
  if (hit && now - hit.at < hit.ttl) return hit.value as T | undefined

  let value: T | undefined
  let ok = false

  try {
    const res = await fetch(`/api${path}`, { credentials: "include" })
    if (res.ok) {
      const json = (await res.json()) as { payload?: T }
      value = json?.payload
      ok = true
    }
  } catch {
    value = undefined
  }

  if (cache.size >= MAX_CACHE_ENTRIES) {
    for (const [key, entry] of cache) {
      if (now - entry.at >= entry.ttl) cache.delete(key)
    }
    if (cache.size >= MAX_CACHE_ENTRIES) {
      const oldest = cache.keys().next().value
      if (oldest !== undefined) cache.delete(oldest)
    }
  }

  cache.set(path, { at: now, ttl: ok ? ttl : ERROR_BACKOFF_MS, value })
  return value
}

function normalizeRegion(raw: unknown): string {
  if (typeof raw !== "string") return ""
  return REGION_NAMES[raw.trim().toUpperCase()] || ""
}

function parseTime(val: unknown): number | undefined {
  const ms = typeof val === "string" ? Date.parse(val) : NaN
  return ms > 0 ? Math.floor(ms / 1000) : undefined
}

async function getMySession(): Promise<FaceitSession | undefined> {
  return fetchApi<FaceitSession>("/users/v1/sessions/me", 60_000)
}

async function getMyRegion(
  session: FaceitSession,
  gameSlug: string
): Promise<string> {
  const extractRegion = (obj?: FaceitSession): string => {
    if (!obj) return ""
    if (obj.games && typeof obj.games === "object") {
      const candidates: Array<{ region?: string } | undefined> = []
      if (gameSlug && obj.games[gameSlug]) candidates.push(obj.games[gameSlug])
      if (obj.games.cs2) candidates.push(obj.games.cs2)
      if (obj.games.csgo) candidates.push(obj.games.csgo)
      candidates.push(...Object.values(obj.games))
      for (const game of candidates) {
        const region = normalizeRegion(game?.region)
        if (region) return region
      }
    }

    const direct =
      normalizeRegion(obj.region) ||
      normalizeRegion(obj.settings?.region) ||
      normalizeRegion(obj.geo?.region)
    if (direct) return direct

    const country =
      typeof obj.country === "string" ? obj.country.trim().toLowerCase() : ""
    return COUNTRY_TO_REGION[country] || ""
  }

  const fromSession = extractRegion(session)
  if (fromSession) return fromSession

  if (session.nickname) {
    const profile = await fetchApi<FaceitSession>(
      `/users/v1/nicknames/${encodeURIComponent(session.nickname)}`,
      300_000
    )
    const fromProfile = extractRegion(profile)
    if (fromProfile) return fromProfile
  }

  return ""
}

async function getMatch(
  matchId: string,
  myId: string
): Promise<MatchInfo | undefined> {
  const match = await fetchApi<Record<string, any>>(
    `/match/v2/match/${encodeURIComponent(matchId)}`,
    10_000
  )
  const phase = MATCH_PHASES[match?.state ?? match?.status]
  if (!phase) return undefined

  const teamIdx = [match?.teams?.faction1, match?.teams?.faction2].findIndex(
    (team) => team?.roster?.some((player: { id?: string }) => player.id === myId)
  )
  if (teamIdx === -1) return undefined

  const factions = match?.results?.[0]?.factions
  const myScore = factions?.[`faction${teamIdx + 1}`]?.score
  const oppScore = factions?.[`faction${2 - teamIdx}`]?.score
  const mapPick: string | undefined = match?.voting?.map?.pick?.[0]

  return {
    id: matchId,
    game: typeof match?.game === "string" ? match.game : "cs2",
    phase,
    map: mapPick
      ?.replace(/^(de|cs|cp|koth|pl|plr|ctf|ar|dz)_/i, "")
      .replace(/^./, (ch) => ch.toUpperCase()),
    score:
      myScore !== undefined && oppScore !== undefined
        ? `${myScore} - ${oppScore}`
        : undefined,
    startedAt: parseTime(match?.startedAt),
  }
}

async function getActiveMatchId(userId: string): Promise<string | undefined> {
  const grouped = await fetchApi<Record<string, Array<{ id?: string }>>>(
    `/match/v1/matches/groupByState?userId=${encodeURIComponent(userId)}`,
    10_000
  )
  for (const state of [
    "ONGOING",
    "READY",
    "CONFIGURING",
    "VOTING",
    "CAPTAIN_PICK",
    "CHECK_IN",
  ]) {
    const id = grouped?.[state]?.[0]?.id
    if (id) return id
  }
  return undefined
}

const QUEUE_STATE_SELECTOR = [
  "[role='alert']",
  "[role='status']",
  "[role='dialog'] :is(h1, h2, h3, h4, p, span, div)",
  "[data-testid*='queue' i]",
  "[data-testid*='match' i]",
  "[class*='queue' i] :is(button, span, div, p)",
  "[class*='matchmaking' i] :is(button, span, div, p)",
  "[class*='match' i][class*='found' i] :is(h1, h2, h3, h4, p, span, div)",
  "button",
  "h1",
  "h2",
  "h3",
  "h4",
].join(", ")

function detectQueueState(): "matchFound" | "queuing" | undefined {
  const nodes = document.querySelectorAll(QUEUE_STATE_SELECTOR)
  let found: "queuing" | undefined

  for (const el of nodes) {
    if (el.children.length > 1) continue
    const text = el.textContent?.trim()
    if (!text || text.length > 40) continue
    const isMatchFound = MATCH_FOUND_RE.test(text)
    if (!isMatchFound && !QUEUE_TEXT_RE.test(text)) continue
    if (!el.getClientRects().length || el.closest("[class*='chat' i]")) {
      continue
    }
    if (isMatchFound) return "matchFound"
    found = "queuing"
  }

  return found
}

function cleanText(str: string | null | undefined, max = 64): string {
  if (!str) return ""
  const out = str.replace(/\s+/g, " ").trim()
  return out.length > max ? `${out.slice(0, max - 1)}…` : out
}

function titleCase(str: string): string {
  return cleanText(
    str.replace(/[-_]+/g, " ").replace(/\b\w/g, (ch) => ch.toUpperCase())
  )
}

function safeDecode(str: string): string {
  try {
    return decodeURIComponent(str)
  } catch {
    return str
  }
}

function isVisibleNonNav(el: Element | null): boolean {
  if (!el || !el.getClientRects().length) return false
  if (el.closest("[class*='chat' i], nav, footer")) return false
  return true
}

function getPageHeading(): string {
  for (const selector of ["main h1", "h1", "main h2", "h2"]) {
    const nodes = document.querySelectorAll(selector)
    for (const el of nodes) {
      if (!isVisibleNonNav(el)) continue
      if (
        el.closest(
          "[class*='hero' i], [class*='banner' i], [class*='marketing' i], [class*='landing' i], [class*='promo' i]"
        )
      ) {
        continue
      }
      const text = cleanText(el.textContent, 56)
      if (
        text &&
        text.length >= 2 &&
        !/^(faceit|competitive .+ starts here|play .+ on faceit)$/i.test(text)
      ) {
        return text
      }
    }
  }
  return ""
}

function getShopItemName(): string {
  for (const selector of [
    "[class*='NameAndTags__'] h1, [class*='NameAndTags__'] h2, [class*='NameAndTags__'] h3, [class*='NameAndTags__'] h4",
    "[class*='ProductInfo__'] h1, [class*='ProductInfo__'] h2, [class*='ProductInfo__'] h3, [class*='ProductInfo__'] h4",
    "[class*='ShopProductPage__'] h1, [class*='ShopProductPage__'] h2, [class*='ShopProductPage__'] h3, [class*='ShopProductPage__'] h4",
  ]) {
    const nodes = document.querySelectorAll(selector)
    for (const el of nodes) {
      if (!isVisibleNonNav(el)) continue
      const text = cleanText(el.textContent, 64)
      if (text && text.length >= 2) return text
    }
  }
  return ""
}

function detectQueueLabel(playerRegion: string): string {
  let bestMode = ""
  const nodes = document.querySelectorAll(
    "h1, h2, h3, [role='tab'][aria-selected='true'], [data-testid*='queue' i], [class*='queue' i] span, [class*='queue' i] div"
  )

  for (const el of nodes) {
    if (!isVisibleNonNav(el) || el.children.length > 2) continue
    const text = cleanText(el.textContent, 60)
    if (!text || text.length < 4) continue
    if (QUEUE_REGION_RE.test(text)) return text
    if (!bestMode && QUEUE_MODE_RE.test(text)) bestMode = text
  }

  if (bestMode) {
    if (playerRegion && !HAS_REGION_RE.test(bestMode)) {
      return cleanText(`${playerRegion} ${bestMode}`, 64)
    }
    return bestMode
  }

  return playerRegion ? `${playerRegion} Queue` : ""
}

function getPathParts(): string[] {
  const parts = document.location.pathname
    .split("/")
    .filter(Boolean)
    .map(safeDecode)
  if (parts[0] && /^[a-z]{2}(-[a-z]{2})?$/i.test(parts[0])) parts.shift()
  return parts
}

function getGameSlugFromPath(): string {
  const parts = getPathParts()
  if (parts[0] && GAME_NAMES[parts[0].toLowerCase()]) {
    return parts[0].toLowerCase()
  }
  return ""
}

function getPageSection(
  strings: typeof enUS,
  privacy: boolean,
  playerRegion: string
): SectionInfo {
  const parts = getPathParts()

  let gameSlug = ""
  if (parts[0] && GAME_NAMES[parts[0].toLowerCase()]) {
    gameSlug = parts.shift()!.toLowerCase()
  }
  const gameLabel = GAME_NAMES[gameSlug] || ""

  const section = (parts[0] || "").toLowerCase()
  const sub1 = parts[1] || ""
  const sub2 = parts[2] || ""
  const sub3 = parts[3] || ""

  const joinState = (
    ...items: Array<string | undefined>
  ): string | undefined => {
    const out = cleanText(items.filter(Boolean).join(" · "), 80)
    return out.length >= 2 ? out : undefined
  }

  if (!section || section === "home" || section === "dashboard") {
    return {
      details: strings.home || strings.browsing,
      state: gameLabel || undefined,
    }
  }

  if (
    section === "matchmaking" ||
    section === "play" ||
    section === "queue" ||
    section === "queues"
  ) {
    const queueLabel = detectQueueLabel(playerRegion)
    return {
      details: strings.browsingQueue || strings.browsing,
      state: queueLabel
        ? cleanText(queueLabel, 80)
        : joinState(
            gameLabel,
            playerRegion
              ? `${playerRegion} Queue`
              : sub1
                ? titleCase(sub1)
                : "Queue"
          ),
    }
  }

  if (section === "players" || section === "players-modal") {
    const nick = privacy ? "" : cleanText(sub1, 32)
    const tab = sub2.toLowerCase()
    const statsGame = GAME_NAMES[sub3.toLowerCase()] || gameLabel

    if (tab === "stats") {
      return {
        details: strings.viewingStats || strings.viewingProfile,
        state: joinState(statsGame, nick),
      }
    }
    if (tab) {
      return {
        details: strings.viewingProfile || strings.browsing,
        state: joinState(nick, titleCase(tab)),
      }
    }
    return {
      details: strings.viewingProfile || strings.browsing,
      state: joinState(nick),
    }
  }

  if (section === "room") {
    return {
      details: strings.viewingMatchRoom || strings.browsing,
      state: gameLabel || undefined,
    }
  }

  if (
    section === "clubs" ||
    section === "club" ||
    section === "hubs" ||
    section === "hub"
  ) {
    if (!sub1) {
      return {
        details: strings.browsingClubs || strings.browsing,
        state: gameLabel || undefined,
      }
    }
    const heading = getPageHeading()
    return {
      details: strings.browsingClub || strings.browsing,
      state: joinState(heading || gameLabel, sub2 ? titleCase(sub2) : ""),
    }
  }

  if (
    section === "tournaments" ||
    section === "tournament" ||
    section === "championships" ||
    section === "championship"
  ) {
    const heading = sub1 ? getPageHeading() : ""
    return {
      details: strings.browsingTournaments || strings.browsing,
      state: joinState(heading || gameLabel, sub2 ? titleCase(sub2) : ""),
    }
  }

  if (
    section === "league" ||
    section === "leagues" ||
    section === "esea" ||
    section === "season" ||
    section === "seasons"
  ) {
    const heading = getPageHeading()
    return {
      details: strings.browsingLeague || strings.browsing,
      state: joinState(heading || gameLabel, sub1 ? titleCase(sub1) : ""),
    }
  }

  if (section === "parties" || section === "party" || section === "lobby") {
    return {
      details: strings.browsingParty || strings.browsing,
      state: gameLabel || undefined,
    }
  }

  if (section === "teams" || section === "team") {
    const heading = sub1 ? getPageHeading() : ""
    return {
      details: strings.viewingTeam || strings.browsing,
      state: joinState(heading || gameLabel),
    }
  }

  if (
    section === "ranking" ||
    section === "rankings" ||
    section === "leaderboard" ||
    section === "leaderboards"
  ) {
    return {
      details: strings.viewingLeaderboard || strings.browsing,
      state: joinState(gameLabel, sub1 ? titleCase(sub1) : ""),
    }
  }

  if (section === "missions" || section === "challenges") {
    return {
      details: strings.browsingMissions || strings.browsing,
      state: gameLabel || undefined,
    }
  }

  if (section === "shop" || section === "store") {
    const lowerSub1 = sub1.toLowerCase()
    if (lowerSub1 === "item" || lowerSub1 === "items") {
      const itemName = getShopItemName()
      return {
        details: strings.browsingShop || strings.browsing,
        state: itemName || gameLabel || undefined,
      }
    }
    return {
      details: strings.browsingShop || strings.browsing,
      state: sub1
        ? GAME_NAMES[lowerSub1] || titleCase(sub1)
        : gameLabel || undefined,
    }
  }

  if (
    section === "watch" ||
    section === "highlights" ||
    section === "demos"
  ) {
    return {
      details: strings.viewingHighlights || strings.browsing,
      state: gameLabel || undefined,
    }
  }

  if (section === "track") {
    return {
      details: strings.viewingTrack || strings.browsing,
      state: gameLabel || undefined,
    }
  }

  if (section === "settings") {
    return {
      details: strings.inSettings || strings.browsing,
      state: sub1 ? titleCase(sub1) : undefined,
    }
  }

  if (section === "notifications") {
    return {
      details: strings.checkingNotifications || strings.browsing,
      state: undefined,
    }
  }

  if (section === "search") {
    return {
      details: strings.searchingSite || strings.browsing,
      state: undefined,
    }
  }

  const heading = getPageHeading()
  const isSentenceLike = heading.split(/\s+/).length > 5 || /[.!]$/.test(heading)
  const fallbackState =
    (!isSentenceLike && heading) ||
    titleCase(section) ||
    cleanText(
      document.title.replace(/\s*[-|•]\s*FACEIT(\.com)?.*$/i, ""),
      56
    )

  return {
    details: strings.browsing,
    state: joinState(gameLabel, fallbackState),
  }
}

const presence = new Presence()
let queueStartTime: number | undefined
let lastMatchId: string | undefined
let finishedAt: number | undefined

presence.on("UpdateData", async (ctx) => {
  const strings = await presence.getStrings<typeof enUS>()
  const phaseLabels: Record<MatchPhase, string> = {
    checkIn: strings.checkIn,
    voting: strings.voting,
    configuring: strings.configuring,
    ready: strings.ready,
    ongoing: strings.ongoing,
    finished: strings.finished,
  }
  const roomId = document.location.pathname.match(/\/room\/([\w-]+)/)?.[1]
  const gameSlug = getGameSlugFromPath()
  const session = await getMySession()
  const myId = session?.id
  const playerRegion = session ? await getMyRegion(session, gameSlug) : ""

  let match: MatchInfo | undefined

  if (myId) {
    const activeId = await getActiveMatchId(myId)
    if (activeId && activeId !== lastMatchId) {
      lastMatchId = activeId
      finishedAt = undefined
    }

    const targetId = activeId ?? lastMatchId ?? roomId
    if (targetId) match = await getMatch(targetId, myId)

    if (!match && targetId === lastMatchId && !activeId) {
      lastMatchId = undefined
      finishedAt = undefined
    }

    if (match?.phase === "finished" && match.id === lastMatchId) {
      finishedAt ??= Date.now()
      if (Date.now() - finishedAt > FINISHED_HOLD_MS && match.id !== roomId) {
        match = undefined
      }
    }

    if (!match && !activeId && roomId && roomId !== targetId) {
      match = await getMatch(roomId, myId)
    }

    if (
      match?.phase === "finished" &&
      match.id !== roomId &&
      match.id !== lastMatchId
    ) {
      match = undefined
    }
  }

  const queueState =
    !match || match.phase === "finished" ? detectQueueState() : undefined
  if (queueState) {
    queueStartTime ??= Math.floor(Date.now() / 1000)
  } else {
    queueStartTime = undefined
  }

  const base = {
    largeImageKey: Assets.Logo,
    largeImageText: "FACEIT",
    type: PresenceType.Playing,
  }

  if (queueState) {
    const queueLabel =
      queueState === "queuing" ? detectQueueLabel(playerRegion) : ""
    await presence.setActivity({
      ...base,
      details:
        queueState === "matchFound" ? strings.matchFound : strings.queuing,
      state:
        queueState === "queuing" ? queueLabel || strings.searching : undefined,
      startTimestamp: queueStartTime,
    })
    return
  }

  if (match) {
    const privacy = Boolean(ctx?.settings?.privacy)
    const state = privacy
      ? ""
      : [match.map, match.score].filter(Boolean).join(" · ")

    await presence.setActivity({
      ...base,
      details: phaseLabels[match.phase],
      state: state || undefined,
      startTimestamp: match.phase === "ongoing" ? match.startedAt : undefined,
      buttons: privacy
        ? undefined
        : [
            {
              label: strings.openRoom,
              url: `https://www.faceit.com/en/${match.game || "cs2"}/room/${match.id}`,
            },
          ],
    })
    return
  }

  if (!ctx?.settings?.showBrowsing) {
    presence.clearActivity()
    return
  }

  const section = getPageSection(
    strings,
    Boolean(ctx?.settings?.privacy),
    playerRegion
  )
  await presence.setActivity({
    ...base,
    details: section.details,
    state: section.state,
  })
})
