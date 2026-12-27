/* What a player types, made plain, and the answer it is: taken word for word from who-else/who-else.js (27 Dec 2026) for Like a Local. A repair made in one of the two belongs in
   the other. FindAnswer.keys(names, own language, other spellings) makes an answer's keys once; FindAnswer.find(list, typed) gives the answer or null.
   Any of the six languages is taken; accents, capitals, articles, one or many, spaces and a wrong letter are forgiven; the page's own language is looked at first. */
window.FindAnswer = (function () {
  "use strict";
  function plain(s) {
    return String(s).toLowerCase().replace(/ı/g, "i").replace(/œ/g, "oe").replace(/æ/g, "ae").replace(/ß/g, "ss").replace(/ø/g, "o").replace(/ł/g, "l").replace(/ə/g, "e")
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
  }
  function bare(s) { return s.replace(/^(a|an|the|la|le|les|l|il|lo|i|gli|el|los|las|o|os|as|un|una|uno|une|um|uma|des|du|d|dei|bir) (?=.)/, ""); }
  function tight(s) { return s.replace(/\b(de|da|do|dos|das|du|des|di|del|della|dello|dei|al|alla|allo|au|aux|a|of|the|la|le|el|il|d|l|and|e|et|y|ve)\b/g, "").replace(/ /g, ""); }
  var ODD = { mice: "mouse", geese: "goose", feet: "foot", teeth: "tooth", men: "man", women: "woman", children: "child", people: "person", uomini: "uomo", uova: "uovo", yeux: "oeil", oxen: "ox" };
  /* one of a word that may be many, in any of the six languages: every form it could come from */
  function ones(w) {
    var out = [], m;
    function add(re, to) { if (re.test(w)) (Array.isArray(to) ? to : [to]).forEach(function (t) { m = w.replace(re, t); if (m.length > 1) out.push(m); }); }
    if (ODD[w]) out.push(ODD[w]);
    if (w.length < 3) return out;
    add(/s$/, ""); add(/es$/, ""); add(/ies$/, "y"); add(/ves$/, ["f", "fe"]); add(/ces$/, "z");                                   // English, Spanish, French
    add(/oes$|aes$|aos$/, "ao"); add(/ais$/, "al"); add(/eis$/, "el"); add(/ois$/, "ol"); add(/ns$/, "m"); add(/aux$/, ["al", "au"]); add(/x$/, "");
    if (w.length > 5) add(/l[ae]r$/, "");
    if (w.length > 3) { add(/chi$/, "co"); add(/ghi$/, "go"); add(/che$/, "ca"); add(/ghe$/, "ga"); add(/ce$/, "cia"); add(/ge$/, "gia"); add(/i$/, ["o", "e", "io", "a"]); add(/e$/, "a"); }   // Italian
    return out;
  }
  function forms(s) {                                 // the word itself, and its first, its last or all of its words as one
    var w = s.split(" "), out = [s], n = w.length;
    ones(w[n - 1]).forEach(function (x) { out.push(w.slice(0, n - 1).concat(x).join(" ")); });
    if (n > 1) ones(w[0]).forEach(function (x) { out.push([x].concat(w.slice(1)).join(" ")); ones(w[n - 1]).forEach(function (y) { out.push([x].concat(w.slice(1, n - 1), y).join(" ")); }); });
    return out;
  }
  function far(a, b) {                                // letters to change; two swapped letters count once
    var d = [], i, j;
    for (i = 0; i <= a.length; i++) { d[i] = [i]; for (j = 1; j <= b.length; j++) d[i][j] = i ? 0 : j; }
    for (i = 1; i <= a.length; i++) for (j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] !== b[j - 1] ? 1 : 0));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
    return d[a.length][b.length];
  }
  function find(list, typed) {
    var t = plain(typed), tb = bare(t), tf = forms(tb), tt = tight(tb), hit = null;
    if (!t) return null;
    function first(test) { [true, false].some(function (own) { return list.some(function (x) { if (x.keys.some(function (k) { return k.own === own && test(k); })) hit = x; return !!hit; }); }); return hit; }
    if (first(function (k) { return k.k === t; }) || first(function (k) { return k.b === tb; })) return hit;
    /* one for many, many for one: of all that fit, the one written most like what was typed, in the page's language first */
    var best = null, bd = 99;
    list.forEach(function (x) { x.keys.forEach(function (k) {
      if (!k.f) k.f = forms(k.b); if (tf.some(function (f) { return k.f.indexOf(f) >= 0; })) { var d = far(tb, k.b) + (k.own ? 0 : .5); if (d < bd) { bd = d; best = x; } }
    }); });
    if (best) return best;
    if (tt.length > 3 && first(function (k) { return k.t === tt; })) return hit;
    /* a wrong letter (two in a long word); between two answers equally near, none */
    var tie = false; bd = 99;
    if (tb.length >= 5) list.forEach(function (x) { x.keys.forEach(function (k) {
      if (Math.abs(k.b.length - tb.length) > 2) return;
      var d = far(tb, k.b); if (d > (tb.length >= 9 ? 2 : 1)) return;
      d += k.own ? 0 : .5;
      if (d < bd) { bd = d; best = x; tie = false; } else if (d === bd && x !== best) tie = true;
    }); });
    return tie ? null : best;
  }
  function keys(names, lang, others) {
    var own = typeof names === "string" ? names : names[lang] || names.en, seen = {}, out = [];
    function key(s, mine) { var k = plain(s), b; if (!k || seen[k]) return; seen[k] = 1; b = bare(k); out.push({ k: k, b: b, own: mine, f: null, t: tight(b) }); }
    key(own, true); if (typeof names !== "string") Object.keys(names).forEach(function (l) { key(names[l], false); }); (others || []).forEach(function (s) { key(s, false); });
    return out;
  }
  return { find: find, keys: keys, plain: plain };
})();
