/* Logicers Studio: the first page (/new/) at every width, and what a maker without a My Logicers code finds there once they have one
   (24 Dec 2026). Run: node studio/tests/first-page.mjs (needs playwright; the same two local servers as run.mjs) */
import path from "node:path";
import { servers, browser, context, page, check, report, noOverflow, wait, SHOTS } from "./lib.mjs";

const S = await servers();
const B = await browser();
const db = S.st.db;
const hist = db.games["anna-rossi/history-a-day"], mk = db.makers["anna-rossi"];
const mine = (games) => JSON.stringify({ v: 1, maker: { slug: "anna-rossi", name: "Anna Rossi", key: mk.key, t: 1 }, games });
const one = [{ maker: "anna-rossi", slug: "history-a-day", title: "History a day", edit: hist.edit_key, t: 1765000000000 }];

console.log("1. the first page is one column at every width");
for (const w of [320, 768, 1000, 1024, 1247, 1280, 1366, 1920]) for (const known of [false, true]) {
  const ctx = await context(B, S, { viewport: { width: w, height: 768 }, mobile: w < 600, dpr: 1 });
  if (known) await ctx.addInitScript((m) => { if (location.port && !localStorage.getItem("lg.studio.mine")) localStorage.setItem("lg.studio.mine", m); }, mine(one));
  const p = await page(ctx);
  await p.goto(S.base + "/new/");
  await p.waitForSelector(".ed-tpls");
  await wait(500);
  const boxes = await p.evaluate(() => [...document.querySelector(".st-main").children].filter((e) => e.offsetHeight).map((e) => { const r = e.getBoundingClientRect(); return { t: r.top, b: r.bottom, l: r.left, r: r.right }; }));
  let over = false;
  for (let i = 1; i < boxes.length; i++) if (boxes[i].t < boxes[i - 1].b - 0.5) over = true;
  const name = w + " px" + (known ? ", a known maker" : "");
  check(!over, name + ": nothing over anything");
  check(boxes.every((b) => Math.abs(b.l - boxes[0].l) < 1), name + ": one left edge");
  check(await noOverflow(p), name + ": no sideways scroll");
  check(!p.__errors.length, name + ": no errors " + p.__errors.join(" | "));
  await p.screenshot({ path: path.join(SHOTS, "first-" + w + (known ? "-known" : "") + ".png"), fullPage: true });
  await ctx.close();
}

console.log("2. games made before the code reach My Logicers with it");
{
  const ctx = await context(B, S, { viewport: { width: 1280, height: 800 }, dpr: 1 });
  const site = await ctx.newPage();
  await site.goto(S.siteBase + "/robots.txt");
  const has = (k) => site.evaluate((x) => JSON.parse(localStorage.getItem(x) || "null"), k);
  const p = await page(ctx);
  await p.goto(S.base + "/terms/");
  await p.evaluate((m) => localStorage.setItem("lg.studio.mine", m), mine(one));
  await p.goto(S.base + "/new/"); await p.waitForSelector(".ed-tpls"); await wait(900);
  check(!!(await has("logicers-studio:made")), "without a code: the mark that something was made");
  check(!(await has("logicers-studio:games")) && !(await has("logicers-studio:maker")), "and nothing else, no key");
  await site.evaluate(() => localStorage.setItem("lg.me.v1", JSON.stringify({ v: 1, code: "river-bluer-camel-42" })));
  await p.goto(S.base + "/new/"); await p.waitForSelector(".ed-tpls"); await wait(1500);
  const g = await has("logicers-studio:games"), m = await has("logicers-studio:maker");
  check(Array.isArray(g) && g.length === 1 && g[0].slug === "history-a-day" && g[0].edit === hist.edit_key && g[0].t === one[0].t, "with a code: the game, with its key and its day " + JSON.stringify(g));
  check(m && m.slug === "anna-rossi" && m.key === mk.key, "and the maker");
  await site.evaluate(() => localStorage.setItem("logicers-studio:games", "[]"));
  await p.goto(S.base + "/new/"); await p.waitForSelector(".ed-tpls"); await wait(1500);
  check((await has("logicers-studio:games")).length === 0, "one taken off My Logicers does not come back");
  check(!p.__errors.length, "no errors " + p.__errors.join(" | "));
  await ctx.close();
}
await B.close(); S.close();
process.exit(report() ? 1 : 0);
