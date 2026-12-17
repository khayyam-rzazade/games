/* Play Logicers — the day as a picture (chat Score, 16 Dec 2026; claude/play-best-14dec.md S5). portal.js loads it only on a device that
   has played five games today, and it runs there: nothing is sent. window.PLDay.draw(o) draws a card of 1080 by 1350 and gives back a PNG:
   Play and the language's name, the day, up to five games as their coins, each with the result pasted for it (or a tick) and its name under
   it, the days in a row, the Logicer number and the address of the language's page.
     o   { name: [play, rest], date, games: [{ name, ring, pic, logo, l, say }], streak, no, url, rtl, icons }, every word and number as it
         is written in the page's language (portal.js dayData). l: a coin's letters, where it has no picture or the picture does not come;
         icons: the sprite's address
   The look is the Today card's: ink, with the Play letters' colours along its top. Colours as in portal.css (test/test_score.mjs compares). */
(function () {
  "use strict";
  var doc = document, W = 1080, H = 1350, PAD = 84, F = "sans-serif";
  var INK = "#0B0C10", PAPER = "#FFFFFF", SOFT = "#9AA3B2", LINE = "#262B35";
  var STRIP = ["#FF5A36", "#2E6BFF", "#10B981", "#FF3D9A"], PLAY = ["#FF5A36", "#6F95FF", "#10B981", "#FF3D9A", "#E0A800", "#11B8D4"], FLAME = "#FF8A1F";
  /* a coin's ground and its letters' colour, .t0 to .t11 (--rf, --ro) */
  var RING = [["#CC482B", PAPER], ["#2D69FA", PAPER], ["#10B981", INK], ["#E0A800", INK], ["#8B53E6", PAPER], ["#D1327E", PAPER], ["#11B8D4", INK], ["#FF8A1F", INK],
    ["#6D7583", PAPER], ["#E0233A", PAPER], ["#7FB800", INK], ["#277E9B", PAPER]];
  var SIMPLE = null;                                        // letters that stand apart, each in its colour; any other script in one (pages.js ringLetters)
  try { SIMPLE = new RegExp("^[\\p{Script=Latin}\\p{Script=Cyrillic}\\p{Script=Greek}]{1,12}$", "u"); } catch (e) { SIMPLE = /^[A-Za-z]{1,12}$/; }

  /* a picture, or null where it does not come in time */
  function load(src) {
    return new Promise(function (ok) {
      var i = new Image(), t = window.setTimeout(function () { ok(null); }, 6000);
      i.onload = function () { window.clearTimeout(t); ok(i); };
      i.onerror = function () { window.clearTimeout(t); ok(null); };
      i.src = src;
    });
  }
  /* one drawing of the sprite in one colour, as a picture */
  function drawing(sheet, id, colour, look) {
    var s = sheet && sheet.getElementById(id), x = new XMLSerializer(), inside = "";
    if (!s) return Promise.resolve(null);
    Array.prototype.forEach.call(s.childNodes, function (n) { inside += x.serializeToString(n); });
    return load("data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="' + s.getAttribute("viewBox") + '" color="' + colour + '" '
      + (look === "line" ? 'fill="none" stroke="' + colour + '" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"' : 'fill="' + colour + '"') + ">" + inside + "</svg>"));
  }
  function box(c, x, y, w, h, r) {
    c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
  }
  function font(c, weight, px) { c.font = weight + " " + px + "px " + F; }
  /* the size a text takes to keep to a width: px, or smaller */
  function fit(c, t, weight, px, max) { font(c, weight, px); var w = c.measureText(t).width; if (w > max) font(c, weight, Math.floor(px * max / w)); }
  /* a name too long for its place: the words in brackets at its end are Play's own and go first, then it is cut at a letter */
  function cut(c, t, max) {
    if (c.measureText(t).width > max) t = t.replace(/\s*[(（][^()（）]*[)）]\s*$/, "") || t;
    if (c.measureText(t).width <= max) return t;
    var a = window.Intl && Intl.Segmenter ? Array.from(new Intl.Segmenter("en", { granularity: "grapheme" }).segment(t), function (x) { return x.segment; }) : Array.from(t);
    while (a.length > 1 && c.measureText(a.join("").trim() + "…").width > max) a.pop();
    return a.join("").trim() + "…";
  }
  function coin(c, g, pic, x, y, n) {
    var r = n * 0.28, ring = RING[+(/^t(\d{1,2})$/.exec(g.ring || "") || [])[1]] || RING[8];
    c.save();
    box(c, x, y, n, n, r); c.clip();
    c.fillStyle = g.logo || pic ? PAPER : ring[0]; c.fillRect(x, y, n, n);
    if (pic && g.logo) { var k = n * 0.72; c.drawImage(pic, x + (n - k) / 2, y + (n - k) / 2, k, k); }
    else if (pic) { var w = pic.naturalWidth || n, h = pic.naturalHeight || n, s = Math.max(n / w, n / h); c.drawImage(pic, x + (n - w * s) / 2, y + (n - h * s) / 2, w * s, h * s); }
    else { c.fillStyle = ring[1]; c.textAlign = "center"; c.textBaseline = "middle"; font(c, 500, Math.round(n * 0.42)); c.fillText(g.l || "", x + n / 2, y + n * 0.53); }
    c.restore();
    c.lineWidth = 3; c.strokeStyle = "rgba(255, 255, 255, .14)"; box(c, x + 1.5, y + 1.5, n - 3, n - 3, r - 1.5); c.stroke();   // a dark picture keeps its edge
  }
  function paint(c, o, pics, tick, flame) {
    var rtl = !!o.rtl, at = function (x) { return rtl ? W - x : x; }, side = function () { c.textAlign = rtl ? "right" : "left"; }, i;
    c.fillStyle = INK; c.fillRect(0, 0, W, H);
    for (i = 0; i < 4; i++) { c.fillStyle = STRIP[i]; c.fillRect(i * W / 4, 0, W / 4 + 1, 14); }
    c.direction = rtl ? "rtl" : "ltr"; c.textBaseline = "alphabetic"; side();
    /* the name, its Play in its colours (letters that stand apart run left to right on a right-to-left page too) */
    var play = o.name[0], parts = SIMPLE.test(play) ? Array.from(play) : [play], x = PAD, w = 0, from;
    fit(c, (play + " " + o.name[1]).trim(), 600, 92, W - 2 * PAD);
    parts.forEach(function (p) { w += c.measureText(p).width; });
    from = rtl ? W - PAD - w : PAD; c.textAlign = "left";
    parts.forEach(function (p, k) { c.fillStyle = parts.length > 1 ? PLAY[k % 6] : PAPER; c.fillText(p, from, 184); from += c.measureText(p).width; });
    side(); c.fillStyle = PAPER;
    if (o.name[1]) c.fillText(o.name[1], at(PAD + w + c.measureText(" ").width), 184);
    c.fillStyle = SOFT; font(c, 400, 42); c.fillText(o.date, at(PAD), 250);
    /* the games: three and two */
    var n = 236, col = (W - 2 * PAD) / 3, rowH = n + 122, gap = 40, g = o.games, rows = g.length > 4 ? [g.slice(0, 3), g.slice(3)] : g.length > 3 ? [g.slice(0, 2), g.slice(2)] : [g], k = 0;
    var top = 322 + (2 * rowH + gap - rows.length * rowH - (rows.length - 1) * gap) / 2;
    rows.forEach(function (row, r) {
      row.forEach(function (x2, j) {
        var mid = at(W / 2 + (j - (row.length - 1) / 2) * col), y = top + r * (rowH + gap), p = pics[k++];
        coin(c, x2, p, mid - n / 2, y, n);
        c.textAlign = "center"; c.textBaseline = "alphabetic"; c.fillStyle = PAPER;
        if (x2.say) { c.direction = "ltr"; fit(c, x2.say, 600, 58, col - 24); c.fillText(x2.say, mid, y + n + 68); c.direction = rtl ? "rtl" : "ltr"; }
        else if (tick) c.drawImage(tick, mid - 29, y + n + 18, 58, 58);
        c.fillStyle = SOFT; font(c, 400, 29); c.fillText(cut(c, x2.name, col - 22), mid, y + n + 114);
      });
    });
    /* the foot: the days in a row and the Logicer number, the address at the other end */
    c.fillStyle = LINE; c.fillRect(PAD, 1162, W - 2 * PAD, 2);
    side(); c.textBaseline = "alphabetic";
    if (o.streak) {
      if (flame) { c.drawImage(flame, rtl ? W - x - 56 : x - 4, 1201, 60, 60); x += 62; }
      c.fillStyle = PAPER; font(c, 600, 50); c.fillText(o.streak, at(x), 1249); x += c.measureText(o.streak).width + 30;
    }
    if (o.no) { c.fillStyle = SOFT; font(c, 400, 36); c.fillText(o.no, at(x), 1247); x += c.measureText(o.no).width + 30; }
    c.direction = "ltr"; c.textAlign = rtl ? "left" : "right"; c.fillStyle = PAPER;
    var url = o.url.replace(/^https?:\/\//, "");
    fit(c, url, 500, 36, W - PAD - x - 10); c.fillText(url, at(W - PAD), 1247);
  }
  function draw(o) {
    var cv = doc.createElement("canvas"), c = cv.getContext("2d"), words = [o.name.join(" "), o.date, o.streak, o.no, o.url].concat(o.games.map(function (g) { return g.name + g.say + g.l; })).join("");
    if (!c) return Promise.reject(new Error("no canvas"));
    cv.width = W; cv.height = H;
    F = window.getComputedStyle(doc.body).fontFamily || F;
    var fonts = doc.fonts && doc.fonts.load ? Promise.all(["400 40px Geologica", "600 90px Geologica"].map(function (f) { return doc.fonts.load(f, words + "…"); })).catch(function () { return null; }) : null;
    var sheet = window.fetch(o.icons, { credentials: "omit" }).then(function (r) { return r.ok ? r.text() : ""; })
      .then(function (t) { return t ? new DOMParser().parseFromString(t, "image/svg+xml") : null; }).catch(function () { return null; });
    return Promise.all([sheet, fonts]).then(function (x) {
      var s = x[0];
      return Promise.all([drawing(s, "i-check", PAPER, "line"), o.streak ? drawing(s, "i-flame", FLAME, "fill") : null]
        .concat(o.games.map(function (g) { return /^[a-z0-9]{2,12}$/.test(g.logo || "") ? drawing(s, "lg-" + g.logo, INK, "fill") : /^\/p\/[a-z0-9-]{1,40}\/[0-9a-f]{16}\.(png|jpg|webp)$/.test(g.pic || "") ? load(g.pic) : null; })));
    }).then(function (a) {
      paint(c, o, a.slice(2), a[0], a[1]);
      return new Promise(function (ok, no) { cv.toBlob(function (b) { if (b) ok(b); else no(new Error("no picture")); }, "image/png"); });
    });
  }
  window.PLDay = { draw: draw };
})();
