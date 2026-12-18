"""Play Logicers: the letters Geologica's six files lack and the names of wave 4 need (chat Tail, 30 Nov 2026; four more,
v2: chat R, 16 Dec 2026, and one more, v3: chat R2, 17 Dec 2026; claude/play-langs-16dec.md).
Writes portal/a/fonts/geologica-extra.v3.woff2 from Geologica's own files (SIL OFL, portal/a/fonts/OFL.txt), with the same
weight axis (200-700), each letter built from Geologica's own outlines, so it is drawn in the same hand:

  U+02BB  ʻ  (Oʻzbekcha, Hawaiʻi)      the turned comma: Geologica's ‘ (U+2018), as the two are drawn alike
  U+0263  ɣ  (Tamaziɣt)                Latin gamma: Geologica's Greek γ
  U+028B  ʋ  (Eʋegbe)                  v with hook: Geologica's Greek υ
  U+1E6D  ṭ  (laṭlaṣ)                  t with Geologica's dot below, under the foot of t, where its cedilla hangs (ţ)
  U+1E63  ṣ  (laṭlaṣ)                  s with the dot below, centred as on ạ and ọ
  U+0525  ԥ  (Аԥсшәа)                  pe with descender: Geologica's п with the descender of its ң
  U+0289  ʉ  (Nʉmʉ Tekwapʉ̱)            u with the bar of Geologica's ŧ and ħ, a little wider than its two stems
  U+0331  ̱   (Nʉmʉ Tekwapʉ̱, Gitsenimx̱)  the line below a letter: Geologica's macron, hung as low as its dot below. It has no width
                                       of its own and stands under the letter before it. For these two names only: a page whose
                                       words need it takes the visitor's own font (portal.css, html:lang)
  U+0078  x  (Gitsenimx̱)               Geologica's own x again: a browser draws a letter and its mark from one file or leaves both
                                       to another font, so the name Gitsenimx̱ asks this file for both (portal.css, "Geologica
                                       line"); every other x is the Latin file's
  U+1F08  Ἀ  (Ἀρχαία ἑλληνική)         Α with the smooth breathing: Geologica's comma below, raised to where Ά has its accent
  U+1F11  ἑ  (Ἀρχαία ἑλληνική)         ε with the rough breathing: the same comma, turned over, where έ has its accent
  U+026C  ɬ  (Albaamo innaaɬiilka)     l with a belt: Geologica's l, and a belt as heavy as the bar of its ŧ: a small round loop on
                                       the left that runs through the stem and out to the right

  A new set of letters is a new file (v3, v4...): browsers keep a font for a year (portal/_headers).

  cd ~/games/server/portal
  pip install fonttools brotli          (once)
  python3 scripts/fontextra.py           (then python3 scripts/glyphs.py)

portal.css names it last among the six @font-face rules of Geologica, with these code points as its unicode-range, so a
browser takes it for these letters only (the last rule is asked first). No HVAR: each glyph's width follows the weight
through its own gvar phantom points. """
import copy, os
from fontTools.ttLib import TTFont, newTable
from fontTools.ttLib.tables._g_l_y_f import Glyph, GlyphComponent, GlyphCoordinates
from fontTools.ttLib.tables.ttProgram import Program
from fontTools.ttLib.tables.TupleVariation import TupleVariation
from fontTools import subset
from fontTools.varLib.instancer import instantiateVariableFont

HERE = os.path.dirname(os.path.abspath(__file__))
FONTS = os.path.join(HERE, "..", "..", "..", "portal", "a", "fonts")
OUT = os.path.join(FONTS, "geologica-extra.v3.woff2")
CODES = [0x02BB, 0x0263, 0x028B, 0x1E6D, 0x1E63, 0x0525, 0x0289, 0x0331, 0x1F08, 0x1F11, 0x026C, 0x0078]

def load(name):
    t = TTFont(os.path.join(FONTS, f"geologica-{name}.v1.woff2"))
    t.flavor = None
    return t

base = load("latin-ext")              # holds t, s, dotbelowcomb, ţ and ş (the cedilla's place on t and s)
latin, greek, cyr, cyrx = load("latin"), load("greek"), load("cyrillic"), load("cyrillic-ext")
glyf, hmtx, gvar, cmap = base["glyf"], base["hmtx"], base["gvar"], base["cmap"]
order = base.getGlyphOrder()

def add(name, glyph, metrics, variations):
    order.append(name)
    glyf.glyphs[name] = glyph
    hmtx.metrics[name] = metrics
    gvar.variations[name] = variations

def copy_simple(src, g, name):
    G = src["glyf"][g]
    assert not G.isComposite(), g
    add(name, copy.deepcopy(G), src["hmtx"][g], copy.deepcopy(src["gvar"].variations.get(g, [])))

copy_simple(latin, "quoteleft", "uni02BB")
copy_simple(greek, "gamma", "uni0263")
copy_simple(greek, "upsilon", "uni028B")
copy_simple(latin, "x", "x.line")

def dot_below(name, base_glyph, like, dot_x):
    """base_glyph with the dot below at dot_x (the dot's centre, x), its offsets varying as `like` (the cedilla composite) does"""
    dot = glyf["dotbelowcomb"]; dot.recalcBounds(glyf)
    G = Glyph(); G.numberOfContours = -1; G.components = []
    for gname, x in ((base_glyph, 0), ("dotbelowcomb", round(dot_x - (dot.xMin + dot.xMax) / 2))):
        c = GlyphComponent(); c.glyphName = gname; c.x = x; c.y = 0; c.flags = 0x4 if gname == "dotbelowcomb" else 0x204
        G.components.append(c)
    add(name, G, hmtx[base_glyph], copy.deepcopy(gvar.variations.get(like, [])))

def attach_x(composite):
    """where a cedilla composite hangs its mark: the x of the cedilla's top (its points at the base's foot)"""
    G = glyf[composite]; mark = [c for c in G.components if c.glyphName == "uni0327"][0]
    co, _e, _f = glyf["uni0327"].getCoordinates(glyf)
    top = max(y for _x, y in co)
    xs = [x for x, y in co if y == top]
    return mark.x + (min(xs) + max(xs)) / 2

dot_below("uni1E6D", "t", "uni0163", attach_x("uni0163"))                    # ṭ: under the foot of t, as ţ
s = glyf["s"]; s.recalcBounds(glyf)
dot_below("uni1E63", "s", "scedilla", (s.xMin + s.xMax) / 2)                # ṣ: centred, as ạ and ọ

# ԥ: п with the descender of ң (ң is н plus that one contour; п's right stem stands 2 units left of н's)
def contours(font, g):
    co, ends, flags = font["glyf"][g].getCoordinates(font["glyf"])
    out, s0 = [], 0
    for e in ends:
        out.append((list(co[s0:e + 1]), list(flags[s0:e + 1]))); s0 = e + 1
    return out
pe, en_ = contours(cyr, "uni043F"), contours(cyr, "uni043D")
en_d = contours(cyrx, "uni04A3")
assert len(pe) == 1 and len(en_d) == 2 and en_d[1][0] == en_[0][0], "п, н and ң are not as this script expects"
shift = pe[0][0][3][0] - en_[0][0][7][0]                                     # the right stems' outer edges (1025 and 1027)
desc_pts = [(x + shift, y) for x, y in en_d[0][0]]
pts = pe[0][0] + desc_pts
G = Glyph(); G.numberOfContours = 2
G.coordinates = GlyphCoordinates(pts)
G.flags = bytearray(pe[0][1] + en_d[0][1])
G.endPtsOfContours = [len(pe[0][0]) - 1, len(pts) - 1]
G.program = copy.deepcopy(cyr["glyf"]["uni043F"].program)
adv = cyr["hmtx"]["uni043F"][0] + (cyrx["hmtx"]["uni04A3"][0] - cyr["hmtx"]["uni043D"][0])
vp, vd = cyr["gvar"].variations["uni043F"], cyrx["gvar"].variations["uni04A3"]
assert len(vp) == len(vd) == 1 and vp[0].axes == vd[0].axes
n_pe, n_d = len(pe[0][0]), len(en_d[0][0])
coords = list(vp[0].coordinates[:n_pe]) + list(vd[0].coordinates[:n_d]) + list(vd[0].coordinates[-4:])   # ң's phantoms: its width's growth
add("uni0525", G, (adv, cyr["hmtx"]["uni043F"][1]), [TupleVariation(dict(vp[0].axes), coords)])
G.recalcBounds(glyf)

# ---- v2 (chat R, 16 Dec 2026): ʉ, the line below, Ἀ, ἑ. Each is drawn at both ends of the weight axis (200 and 700) from
# Geologica's outlines there; the difference is its variation, so every weight between follows.
bold = {n: instantiateVariableFont(load(n), {"wght": 700}) for n in ("latin", "latin-ext", "greek")}
light = {"latin": latin, "latin-ext": load("latin-ext"), "greek": greek}

def both(name, g):
    """a letter's contours at 200 and at 700: [(points at 200, points at 700, flags), ...]; a composite as its parts stand"""
    (a, ends, flags), (b, ends_b, _f) = (f["glyf"][g].getCoordinates(f["glyf"]) for f in (light[name], bold[name]))
    assert list(ends) == list(ends_b) and len(a) == len(b), g
    out, s0 = [], 0
    for e in ends:
        out.append((list(a[s0:e + 1]), list(b[s0:e + 1]), [f & 1 for f in flags[s0:e + 1]])); s0 = e + 1
    return out
def box(cs, k):
    pts = [p for c in cs for p in c[k]]
    return min(x for x, _y in pts), min(y for _x, y in pts), max(x for x, _y in pts), max(y for _x, y in pts)
def width(name, g): return light[name]["hmtx"][g][0], bold[name]["hmtx"][g][0]
def fit(cs, to200, to700, flip=False):
    """the contours laid into a box at each end: (x0, y0, x1, y1); flip: turned over left to right (and the points' order with it)"""
    out = []
    for pa, pb, fl in cs:
        new = []
        for k, (pts, to) in enumerate(((pa, to200), (pb, to700))):
            x0, y0, x1, y1 = box(cs, k)
            fx = lambda x: (x1 - x if flip else x - x0) * (to[2] - to[0]) / (x1 - x0) + to[0]
            new.append([(round(fx(x)), round((y - y0) * (to[3] - to[1]) / (y1 - y0) + to[1])) for x, y in pts])
        out.append((new[0][::-1], new[1][::-1], fl[::-1]) if flip else (new[0], new[1], fl))
    return out
def draw(name, cs, adv):
    G = Glyph(); G.numberOfContours = len(cs)
    a, b = [p for c in cs for p in c[0]], [p for c in cs for p in c[1]]
    flags = [f for c in cs for f in c[2]]; flags[0] |= 0x40                  # its contours may cross (the bar over the stems)
    G.coordinates, G.flags, G.endPtsOfContours, n = GlyphCoordinates(a), bytearray(flags), [], -1
    for c in cs: n += len(c[0]); G.endPtsOfContours.append(n)
    G.program = Program(); G.program.fromBytecode(b"")
    deltas = [(q[0] - p[0], q[1] - p[1]) for p, q in zip(a, b)] + [(0, 0), (adv[1] - adv[0], 0), (0, 0), (0, 0)]
    add(name, G, (adv[0], min(x for x, _y in a)), [TupleVariation({"wght": (0.0, 1.0, 1.0)}, deltas)])
    G.recalcBounds(glyf)

u, u_w, x_w = both("latin", "u"), width("latin", "u"), width("latin", "x")
(l0, _b, r0, _t), (l1, _b1, r1, _t1) = box(u, 0), box(u, 1)
bar = both("latin-ext", "uni0335")                                            # the bar of ŧ and ħ: its height and weight as they are
(_x, b0, _x, t0), (_x, b1, _x, t1) = box(bar, 0), box(bar, 1)
draw("uni0289", u + fit(bar, (l0 - 100, b0, r0 + 100, t0), (l1 - 78, b1, r1 + 78, t1)), u_w)
line = both("latin-ext", "uni0304")                                           # the macron, as wide and as heavy; its top where the dot below starts
(m0, h0, n0, k0), (m1, h1, n1, k1) = box(line, 0), box(line, 1)
c0, c1 = -(x_w[0] + u_w[0]) / 4, -(x_w[1] + u_w[1]) / 4                       # the middle of the letter before it, between x and ʉ
draw("uni0331", fit(line, (c0 - (n0 - m0) / 2, -265 - (k0 - h0), c0 + (n0 - m0) / 2, -265), (c1 - (n1 - m1) / 2, -215 - (k1 - h1), c1 + (n1 - m1) / 2, -215)), (0, 0))
comma = both("latin-ext", "uni0326")                                          # the comma below (ș): the curl of the breathings
A, A_w, eps, eps_w = both("greek", "Alpha"), width("greek", "Alpha"), both("greek", "epsilon"), width("greek", "epsilon")
def slope(k, y):                                                              # A's left edge at a height
    (x0, y0), (x1, y1) = A[0][k][0], A[0][k][1]
    return x0 + (y - y0) * (x1 - x0) / (y1 - y0)
def curl(k, scale):
    x0, y0, x1, y1 = box(comma, k)
    return (x1 - x0) * scale, (y1 - y0) * scale
(w0, g0), (w1, g1) = curl(0, 0.95), curl(1, 0.78)
ra, rb = slope(0, 1300) - 70, slope(1, 1300) - 45
draw("uni1F08", A + fit(comma, (ra - w0, 1470 - g0, ra, 1470), (rb - w1, 1470 - g1, rb, 1470)), A_w)
e0, e1 = box(eps, 0), box(eps, 1)
m0, m1 = (e0[0] + e0[2]) / 2, (e1[0] + e1[2]) / 2
draw("uni1F11", eps + fit(comma, (m0 - w0 / 2, e0[3] + 120, m0 + w0 / 2, e0[3] + 120 + g0), (m1 - w1 / 2, e1[3] + 85, m1 + w1 / 2, e1[3] + 85 + g1), flip=True), eps_w)

# ---- v3 (chat R2, 17 Dec 2026): ɬ, l with a belt, at both ends of the weight axis as above. The belt is a ring left of the stem, its
# bottom the bar, which goes through the stem and a little past it; the bar's weight and height are those of ŧ's
from math import cos, sin, pi
def ring(cx, cy, rx, ry, inner=False):
    """an ellipse in eight arcs (on-curve points and the corners between them), clockwise; the inner one the other way, so it is a hole"""
    pts, fl, k = [], [], 1 / cos(pi / 8)
    for i in range(16):
        a = (pi / 2 - i * pi / 8) if not inner else (pi / 2 + i * pi / 8)
        r = k if i % 2 else 1
        pts.append((round(cx + rx * r * cos(a)), round(cy + ry * r * sin(a)))); fl.append(0 if i % 2 else 1)
    return pts, fl
def belted(k, stem, belt):
    """one end of the axis: stem = the width of l's stem; belt = the bar's bottom and top; the loop's size and the sides by k (0 light, 1 bold)"""
    lsb, w, h, reach, rsb = ((78, 440, 440, 190, 84), (54, 570, 550, 150, 70))[k]
    y0, y1 = belt; t = y1 - y0
    cx = lsb + w / 2; x0 = round(cx + w / 2 - 62 - 34 * k); x1 = x0 + stem           # the loop's right side stands inside the stem
    tx = t * (0.98 if k == 0 else 0.9)                                                # a loop's sides a little lighter than its flats, as in o
    return ([(x0, 0), (x0, 1440), (x1, 1440), (x1, 0)], [(round(cx), y0), (round(cx), y1), (x1 + reach, y1), (x1 + reach, y0)],
            ring(cx, y0 + h / 2, w / 2, h / 2), ring(cx, y0 + h / 2, w / 2 - tx, h / 2 - t, True), x1 + reach + rsb)
l0 = both("latin", "l")
(sx0, _y, sx1, _y), (bx0, _y, bx1, _y) = box(l0, 0), box(l0, 1)
L, B = belted(0, sx1 - sx0, (b0, t0)), belted(1, bx1 - bx0, (b1, t1))
draw("uni026C", [(L[0], B[0], [1] * 4), (L[1], B[1], [1] * 4), (L[2][0], B[2][0], L[2][1]), (L[3][0], B[3][0], L[3][1])], (L[4], B[4]))

base.setGlyphOrder(order)
for t in cmap.tables:
    if t.isUnicode():
        for cp, name in zip(CODES, ["uni02BB", "uni0263", "uni028B", "uni1E6D", "uni1E63", "uni0525", "uni0289", "uni0331", "uni1F08", "uni1F11", "uni026C", "x.line"]):
            t.cmap[cp] = name
del base["HVAR"]                                                              # widths from each glyph's phantom points
if "post" in base: base["post"].formatType = 3.0                              # no glyph names to carry
base["maxp"].numGlyphs = len(order)

opts = subset.Options()
opts.flavor = "woff2"
opts.layout_features = ["*"]
opts.name_IDs = ["*"]
opts.notdef_outline = True
opts.drop_tables += ["HVAR"]
sub = subset.Subsetter(opts)
sub.populate(unicodes=CODES)
sub.subset(base)
base.flavor = "woff2"
base.save(OUT)
check = TTFont(OUT)
cm = check.getBestCmap()
assert all(cp in cm for cp in CODES), "a letter went missing"
print(f"wrote {OUT}: {len(check.getGlyphOrder())} glyphs, {os.path.getsize(OUT)} bytes, letters " + "".join(chr(c) for c in CODES))
