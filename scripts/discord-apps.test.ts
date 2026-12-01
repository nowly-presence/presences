import assert from "node:assert/strict"
import { test } from "node:test"
import { checkDiscordApp } from "./discord-apps"

const ID = "1076862546658738236"
const answer = (status: number, body: unknown = {}) => async (url: string) => {
  assert.equal(url, `https://discord.com/api/v10/applications/${ID}/rpc`)
  return new Response(JSON.stringify(body), { status })
}
const unused = async (): Promise<Response> => assert.fail("Discord must not be called")

test("skips presences without an application id", async () => {
  assert.deepEqual(await checkDiscordApp({}, unused), { errors: [], application: null })
})

test("rejects malformed ids without calling Discord", async () => {
  for (const discordAppId of ["", "123", 42]) {
    const result = await checkDiscordApp({ discordAppId }, unused)
    assert.deepEqual(result.errors, ["metadata.discordAppId must be a Discord application ID (a string of 17 to 20 digits)"])
  }
})

test("names the application Discord knows", async () => {
  assert.deepEqual(await checkDiscordApp({ discordAppId: ID }, answer(200, { id: ID, name: "YouTube" })), { errors: [], application: "YouTube" })
})

test("fails when the application does not exist or cannot be checked", async () => {
  assert.deepEqual((await checkDiscordApp({ discordAppId: ID }, answer(404))).errors, [`Discord has no application ${ID}`])
  assert.deepEqual((await checkDiscordApp({ discordAppId: ID }, answer(429))).errors, [`Discord application ${ID} could not be checked (HTTP 429), run the check again`])
  const offline = async (): Promise<Response> => { throw new Error("offline") }
  assert.deepEqual((await checkDiscordApp({ discordAppId: ID }, offline)).errors, [`Discord application ${ID} could not be checked (offline), run the check again`])
})
