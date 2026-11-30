"""Play Logicers: the letters Geologica's six files lack and the names of wave 4 need (chat Tail, 30 Nov 2026).
Writes portal/a/fonts/geologica-extra.v1.woff2 from Geologica's own files (SIL OFL, portal/a/fonts/OFL.txt), with the same
weight axis (200-700), each letter built from Geologica's own outlines, so it is drawn in the same hand:

  U+02BB  ʻ  (Oʻzbekcha, Hawaiʻi)      the turned comma: Geologica's ‘ (U+2018), as the two are drawn alike
  U+0263  ɣ  (Tamaziɣt)                Latin gamma: Geologica's Greek γ
  U+028B  ʋ  (Eʋegbe)                  v with hook: Geologica's Greek υ
  U+1E6D  ṭ  (laṭlaṣ)                  t with Geologica's dot below, under the foot of t, where its cedilla hangs (ţ)
  U+1E63  ṣ  (laṭlaṣ)                  s with the dot below, centred as on ạ and ọ
  U+0525  ԥ  (Аԥсшәа)                  pe with descender: Geologica's п with the descender of its ң

  cd ~/games/server/portal
  pip install fonttools brotli          (once)
  python3 scripts/fontextra.py           (then python3 scripts/glyphs.py)

portal.css names it last among the six @font-face rules of Geologica, with these code points as its unicode-range, so a
browser takes it for these letters only (the last rule is asked first). No HVAR: each glyph's width follows the weight
through its own gvar phantom points. """
import copy, os
from fontTools.ttLib import TTFont, newTable
from fontTools.ttLib.tables._g_l_y_f import Glyph, GlyphComponent, GlyphCoordinates
from fontTools.ttLib.tables.TupleVariation import TupleVariation
from fontTools import subset

HERE = os.path.dirname(os.path.abspath(__file__))
FONTS = os.path.join(HERE, "..", "..", "..", "portal", "a", "fonts")
OUT = os.path.join(FONTS, "geologica-extra.v1.woff2")
CODES = [0x02BB, 0x0263, 0x028B, 0x1E6D, 0x1E63, 0x0525]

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

base.setGlyphOrder(order)
for t in cmap.tables:
    if t.isUnicode():
        for cp, name in zip(CODES, ["uni02BB", "uni0263", "uni028B", "uni1E6D", "uni1E63", "uni0525"]):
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
