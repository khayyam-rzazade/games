/* Khayyam's own page, his name under the texts and guides, and no AI named on Play's pages (30 Dec 2026) */
import test from "node:test"; import assert from "node:assert/strict"; import { existsSync } from "node:fs";
import { env, get, admin, importGames, resetBrakes, A } from "./lib.mjs";
import { ME } from "../src/khayyam.js";
const text = (h) => h.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, " ").replace(/<[^>]+>/g, " ");
const seeded = async () => { resetBrakes(); const e = env(); await importGames(e, [{ url: "https://one.example.org/", name: "One Game", lang: "en", kind: "words", line: "Guess the word" }, { url: "https://two.example.org/", name: "Two Game", lang: "en", kind: "words", line: "Guess the word" }]); return e; };

test("/khayyam/: his name, photo, work and links; in the sitemap; for Google one person", async () => {
  const e = await seeded(), r = await get(e, "/khayyam/"); assert.equal(r.status, 200);
  assert.match(r.text, /<h1 class="kh-h">Khayyam Rzazade<\/h1>/); assert.match(r.text, /rel="canonical" href="[^"]+\/khayyam\/"/);
  for (const x of ME.rows) for (const i of x.items) assert.ok(text(r.text).includes((i.b || i.t).replace(/'/g, "&#39;")) || r.text.includes(i.b || i.t), i.b || i.t);
  assert.ok(existsSync(new URL("../../../portal" + ME.photo, import.meta.url)) && existsSync(new URL("../../../portal" + ME.small, import.meta.url)), "both pictures are there");
  const ld = JSON.parse(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/.exec(r.text)[1])["@graph"];
  assert.equal(ld.find((x) => x["@type"] === "Person")["@id"], ME.id); assert.equal(ld.find((x) => x["@type"] === "ProfilePage").mainEntity["@id"], ME.id);
  assert.ok((await get(e, "/sitemap-root.xml")).text.includes("/khayyam/"));
  assert.doesNotMatch(r.text, /noindex/);
});
test("his name stands under a game's text, and only there", async () => {
  const e = await seeded(); const r0 = await get(e, "/en/g/one-game/"); assert.equal(r0.status, 200); assert.doesNotMatch(r0.text, /class="by"/);
  const w = await admin(e, "how", { key: A, games: [{ lang: "en", slug: "one-game", how: "You get six tries to find the word of the day. After each try you see which letters are right. A new word comes every day at midnight." }] }); assert.equal(w.status, 200, JSON.stringify(w.json));
  const r1 = await get(e, "/en/g/one-game/"); assert.match(r1.text, /<p class="game-how">[^<]+<\/p>\n<p class="by"><a class="by-a" href="\/khayyam\/"/);
  assert.doesNotMatch((await get(e, "/en/g/two-game/")).text, /class="by"/);
});
test("no page names Claude or Anthropic", async () => {
  const e = await seeded();
  for (const p of ["/", "/about/", "/khayyam/", "/langs/", "/playdle/", "/en/", "/en/words/", "/en/g/one-game/"]) assert.doesNotMatch(text((await get(e, p)).text), /\bClaude\b|Anthropic/, p);
});
