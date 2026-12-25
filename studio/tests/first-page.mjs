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
console.log("3. the front page with no game on the list, the last question, the share sheet, a maker with no game left (24 Dec 2026)");
{
  for (const lang of ["en", "it", "es", "pt", "fr", "tr"]) for (const w of [375, 1366]) {
    const ctx = await context(B, S, { viewport: { width: w, height: 768 }, mobile: w < 600, dpr: 1 });
    await ctx.addInitScript((l) => { try { localStorage.setItem("lg.studio.lang", l); localStorage.setItem("lg.findout.lang", l); } catch (e) { /* none */ } }, lang);
    const p = await page(ctx), was = Object.values(db.games).map((g) => [g, g.listed]);
    was.forEach(([g]) => { g.listed = false; });
    await p.goto(S.base + "/?lang=" + lang); await p.waitForSelector(".st-front");
    const top = await p.textContent(".st-main"); check(!(await p.locator(".st-empty").count()), lang + " " + w + ": no page that says it is empty"); check(await p.locator(".st-front a.ed-tpl").count() === 6 && await p.locator(".st-codebox").count() === 1, lang + " " + w + ": the six templates, and the code field");
    check(!/dir\.|ed\.|site\./.test(top) && await noOverflow(p), lang + " " + w + ": words there, no sideways scroll"); await p.screenshot({ path: path.join(SHOTS, "front-" + lang + "-" + w + ".png") });
    was.forEach(([g, l]) => { g.listed = l; });
    if (w === 375) { await p.click(".st-front [data-t=rank]"); await p.waitForSelector(".ed-tpls [role=radio]"); check((await p.getAttribute(".ed-tpls [data-v=rank]", "aria-checked")) === "true" && await p.locator('.ed-tpls [aria-checked="true"]').count() === 1, lang + ": a template chosen there is chosen on the next page"); }
    check(!p.__errors.length, lang + " " + w + ": no errors " + p.__errors.join(" | ")); await ctx.close();
  }
  /* the last question of a daily game: nothing is promised for tomorrow; the one before it: "A new one tomorrow." */
  for (const [left, says] of [[1, true], [0, false]]) {
    const ctx = await context(B, S), p = await page(ctx), all = hist.items, day = Math.round((Date.parse(hist.start_day) - Date.parse(S.today || new Date().toISOString().slice(0, 10))) / -864e5);
    hist.items = all.concat(all.map((x, i) => ({ ...x, id: "more" + i }))).slice(0, day + 1 + left); const n = hist.items.length === day + 1 + left;
    await p.goto(S.base + "/anna-rossi/history-a-day/"); await p.waitForSelector(".st-main button"); await p.locator(".st-main [role=radio], .st-choice, .st-opt").first().click().catch(() => {}); await wait(300);
    const lock = p.locator(".st-main .btn.solid").first(); if (await lock.count()) await lock.click().catch(() => {}); await wait(1500);
    check(n, "the stand-in has " + left + " after today's"); check((await p.locator(".st-links").count()) > 0, "answered"); check((await p.locator(".st-tomorrow").count() > 0) === says, left ? "more to come: said" : "the last question: nothing about tomorrow");
    hist.items = all; await ctx.close();
  }
  /* a maker whose games are all deleted: the name is there, and can be deleted */
  const ctx = await context(B, S, { viewport: { width: 1366, height: 768 }, dpr: 1 }), r = await (await fetch(S.base + "/maker/new", { method: "POST", body: JSON.stringify({ name: "Ms Hartley" }) })).json();
  await ctx.addInitScript((m) => { if (location.port && !localStorage.getItem("lg.studio.mine")) localStorage.setItem("lg.studio.mine", m); }, JSON.stringify({ v: 1, maker: { slug: r.slug, name: "Ms Hartley", key: r.key, t: 1 }, games: [] }));
  const p = await page(ctx); await p.goto(S.base + "/new/"); await p.waitForSelector(".ed-delname:not([hidden])");
  check(/Ms Hartley/.test(await p.textContent(".st-main")), "a maker with no game left sees the name"); await p.screenshot({ path: path.join(SHOTS, "no-games.png"), fullPage: true });
  await p.click(".ed-delname"); await p.waitForSelector("dialog[open], .st-sheet"); await p.locator("dialog[open] .btn.solid, .st-sheet .btn.solid").first().click(); await p.waitForSelector("#f-name");
  check(!db.makers[r.slug], "and deletes it, on the server"); check(!JSON.parse(await p.evaluate(() => localStorage.getItem("lg.studio.mine"))).maker, "and here"); check(!p.__errors.length, "no errors " + p.__errors.join(" | ")); await ctx.close();
  const c2 = await context(B, S, { viewport: { width: 1366, height: 768 }, dpr: 1 }); await c2.addInitScript((m) => { if (location.port && !localStorage.getItem("lg.studio.mine")) localStorage.setItem("lg.studio.mine", m); }, mine(one));
  const p2 = await page(c2); await p2.goto(S.base + "/new/"); await p2.waitForSelector(".ed-mine-row"); await wait(600); check(!(await p2.locator(".ed-delname").isVisible()), "a maker with games does not meet that button"); await c2.close();
}
await B.close(); S.close();
process.exit(report() ? 1 : 0);
