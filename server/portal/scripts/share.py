"""Play Logicers: the share picture, portal/a/share.jpg (22 Dec 2026; claude/play-next-22dec.md, chat Small). 1200 x 630, under 150 KB.

What it shows: Play's own icon (portal/a/icon.svg: an ink coin, an inset ring in a ring colour, a white sign) as real coins on a wall bent
around the viewer, over a polished floor: lit at the sides, dark in the middle, where the name stands: "Play" in its four colours, as the
rings look draws it, and "Logicers" under its P. No other word, so one picture serves every language. The signs are icons.svg's own (the
kinds, the dice, the crown and Logicers' drawings). Nothing in it is a photo or another site's picture.

  python3.11 -m venv v && v/bin/pip install bpy==5.0.1 playwright fonttools brotli uharfbuzz opencv-python-headless pillow
  v/bin/playwright install chromium
  v/bin/python scripts/share.py --small          a quick look: share-small.jpg here (half a minute)
  v/bin/python scripts/share.py                  portal/a/share.jpg (about ten minutes on two cores), then: npm run stamp

What to change: SEED (which sign and colour stands where), DARK (how wide the dark middle is, in degrees), SIZE (the name)."""
import io, json, math, os, random, re, sys, tempfile
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__)); A = os.path.join(HERE, "..", "..", "..", "portal", "a")
SMALL = "--small" in sys.argv
SEED, DARK, SIZE, LIMIT = 13, (31, 48), 282, 128 * 1024        # the file grows a little when it is delivered (its Content Credentials label): LIMIT leaves room
RING = ["#FF5A36", "#2E6BFF", "#10B981", "#FF3D9A", "#E0A800", "#11B8D4", "#9B5CFF", "#FF8A1F", "#7FB800", "#E5243B"]       # portal.css --c0 ... --c10, Slate and Teal left out
PLAY = ["#FF5A36", "#6F95FF", "#10B981", "#FF3D9A"]                                                                          # "Play" on a dark ground (portal.css, dark: --w0 --w1 --w2 --w5)
INK, WHITE, GROUND = "#12141A", "#F2F4F7", "#0E1014"
SIGNS = ["k-maps", "k-numbers", "k-music", "k-knowledge", "k-screen", "k-words", "k-sport", "i-dice", "i-crown", "lg-hundred", "lg-club", "lg-o24", "lg-altitude", "i-rate", "i-flame", "lg-every"]
R, STEP, PITCH, ROWS, COLS, UP, FLOOR, EYE, LENS = 9, 7.6, 1.2, 5, 13, 2.6, -3.6, 5.6, 22      # the wall (radius, degrees, rows), the floor, the camera
TMP = tempfile.mkdtemp(prefix="play-share-")


def lin(h):
    h = h.lstrip("#"); c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple(x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4 for x in c)


# ---- the faces: each sign and the ring as a mask, drawn by the browser from icons.svg, in icon.svg's proportions
def faces(b):
    s = open(os.path.join(A, "icons.svg"), encoding="utf-8").read(); n = 768; pg = b.new_page(viewport={"width": n, "height": n})
    sym = {i: (v, x) for i, v, x in re.findall(r'<symbol id="([^"]+)" viewBox="([^"]+)"[^>]*>(.*?)</symbol>', s, re.S)}
    def shot(name, inner): pg.set_content(f'<body style="margin:0;background:#000"><svg viewBox="2 2 60 60" width="{n}" height="{n}">{inner}</svg>'); pg.screenshot(path=os.path.join(TMP, name + ".png"))
    for g in SIGNS:
        v, x = sym[g]; big = v.endswith("100 100"); k = 31 if big else 23
        shot(g, f'<svg x="{32 - k / 2}" y="{32 - k / 2}" width="{k}" height="{k}" viewBox="{v}" fill="none" stroke="#fff" color="#fff" stroke-width="{1 if big else 2}" stroke-linecap="round" stroke-linejoin="round">{x}</svg>')
    shot("ring", '<rect x="8.6" y="8.6" width="46.8" height="46.8" rx="13" fill="none" stroke="#fff" stroke-width="1.7"/>')
    pg.close()


# ---- the name: Geologica's own outlines and kerning; as paths for the picture, as polygons for the light the letters throw on the wall
def name():
    import uharfbuzz as hb
    from fontTools.ttLib import TTFont
    from fontTools.varLib.instancer import instantiateVariableFont
    from fontTools.pens.basePen import BasePen
    from fontTools.pens.boundsPen import BoundsPen
    from fontTools.pens.svgPathPen import SVGPathPen
    from fontTools.pens.transformPen import TransformPen

    class Flat(BasePen):
        def __init__(s, gs): super().__init__(gs); s.polys = []; s.c = None
        def _moveTo(s, p): s.c = [p]
        def _lineTo(s, p): s.c.append(p)
        def _qCurveToOne(s, a, c): p = s.c[-1]; s.c += [tuple((1 - t) ** 2 * p[k] + 2 * (1 - t) * t * a[k] + t * t * c[k] for k in (0, 1)) for t in [i / 10 for i in range(1, 11)]]
        def _curveToOne(s, a, b, c): p = s.c[-1]; s.c += [tuple((1 - t) ** 3 * p[k] + 3 * (1 - t) ** 2 * t * a[k] + 3 * (1 - t) * t * t * b[k] + t ** 3 * c[k] for k in (0, 1)) for t in [i / 12 for i in range(1, 13)]]
        def _closePath(s): s.polys.append(s.c)
        _endPath = _closePath

    def run(w, text, size, ls):                                    # [(glyph, x)] in px, the glyphs, px a unit
        f = instantiateVariableFont(TTFont(os.path.join(A, "fonts", "geologica-latin.v1.woff2")), {"wght": w}); f.flavor = None; b = io.BytesIO(); f.save(b)
        ft = hb.Font(hb.Face(b.getvalue())); bu = hb.Buffer(); bu.add_str(text); bu.guess_segment_properties(); hb.shape(ft, bu, {"kern": True, "liga": False})
        k, x, out, names = size / f["head"].unitsPerEm, 0, [], f.getGlyphOrder()
        for i, p in zip(bu.glyph_infos, bu.glyph_positions): out.append((names[i.codepoint], x + p.x_offset * k)); x += p.x_advance * k + ls * size
        return out, f.getGlyphSet(), k

    def box(r, gs, k, x0, y0):
        q = []
        for g, x in r:
            p = BoundsPen(gs); gs[g].draw(p); a = p.bounds; q.append((x0 + x + a[0] * k, y0 - a[3] * k, x0 + x + a[2] * k, y0 - a[1] * k))
        return min(a[0] for a in q), min(a[1] for a in q), max(a[2] for a in q), max(a[3] for a in q)

    big, small = run(600, "Play", SIZE, -.035), run(500, "Logicers", SIZE * .272, -.015)
    a, b = box(*big, 0, 0), box(*small, 0, 0); p = BoundsPen(small[1]); small[1]["L"].draw(p)
    bx, by = a[0] - b[0], .105 * SIZE + p.bounds[3] * small[2]     # its L under P's stem, a small gap under the line
    b = box(*small, bx, by); dx = 600 - (min(a[0], b[0]) + max(a[2], b[2])) / 2; dy = 315 - (min(a[1], b[1]) + max(a[3], b[3])) / 2 - 6
    paths, polys = [], []
    for (g, x), c in zip(big[0], PLAY):
        t = (big[2], 0, 0, -big[2], dx + x, dy); s = SVGPathPen(big[1], lambda v: f"{v:.2f}"); big[1][g].draw(TransformPen(s, t)); f = Flat(big[1]); big[1][g].draw(TransformPen(f, t))
        paths.append((s.getCommands(), c)); polys.append((f.polys, c))
    s = SVGPathPen(small[1], lambda v: f"{v:.2f}")
    for g, x in small[0]: small[1][g].draw(TransformPen(s, (small[2], 0, 0, -small[2], dx + bx + x, dy + by)))
    return paths + [(s.getCommands(), WHITE)], polys


# ---- the wall: which sign and colour stands where (no like beside its like), and how lit it is
def coins():
    rnd, used, out = random.Random(SEED), {}, []
    for row in range(-ROWS, ROWS + 1):
        for q in range(-COLS, COLS + 1):
            d = q * STEP; a = math.radians(d); t = max(0, min(1, (abs(d) - DARK[0]) / (DARK[1] - DARK[0]))); t = t * t * (3 - 2 * t)
            near = [used[k] for k in ((q - 1, row), (q, row - 1), (q - 1, row - 1), (q + 1, row - 1), (q - 2, row), (q, row - 2)) if k in used]
            s = rnd.choice([x for x in SIGNS if x not in [n[0] for n in near]]); c = rnd.choice([x for x in RING if x not in [n[1] for n in near]]); used[(q, row)] = (s, c)
            out.append((s, c, (R * math.sin(a), (row + UP) * PITCH, -R * math.cos(a)), -a, round(t, 3), round(.5 * t, 3)))
    return out


def render(polys, w, h, spp, out):
    import bpy, bmesh
    from mathutils import Euler, Vector
    bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; col = sc.collection

    def coin():                                                    # a rounded square, 1 wide, with a soft edge; its top face apart (the sign's)
        bm = bmesh.new(); uv = bm.loops.layers.uv.new("u"); r, d, bev = .3, .17, .028
        pts = [(cx + r * math.cos(math.radians(a0 + 90 * i / 14)), cy + r * math.sin(math.radians(a0 + 90 * i / 14))) for cx, cy, a0 in ((.2, .2, 0), (-.2, .2, 90), (-.2, -.2, 180), (.2, -.2, 270)) for i in range(15)]
        def ring(inset, z): k = (.5 - inset) / .5; return [bm.verts.new((x * k, y * k, z)) for x, y in pts]
        rings = [ring(bev, -d), ring(0, -d + bev), ring(0, -bev)] + [ring(bev * (1 - math.cos(math.radians(15 * i))), -bev + bev * math.sin(math.radians(15 * i))) for i in range(1, 7)]
        for a, b in zip(rings, rings[1:]):
            for i in range(len(pts)): f = bm.faces.new((a[i], a[(i + 1) % len(pts)], b[(i + 1) % len(pts)], b[i])); f.smooth = True
        bm.faces.new(rings[-1]).material_index = 1; bm.faces.new(list(reversed(rings[0])))
        for f in bm.faces:
            for l in f.loops: l[uv].uv = (l.vert.co.x + .5, l.vert.co.y + .5)
        me = bpy.data.meshes.new("coin"); bm.to_mesh(me); bm.free(); return me

    def material(nm): m = bpy.data.materials.new(nm); m.use_nodes = True; m.node_tree.nodes.clear(); return m, m.node_tree, m.node_tree.nodes.new("ShaderNodeOutputMaterial")
    def body(nt):
        p = nt.nodes.new("ShaderNodeBsdfPrincipled"); p.inputs["Base Color"].default_value = (*lin(INK), 1); p.inputs["Roughness"].default_value = .34
        p.inputs["Coat Weight"].default_value = .5; p.inputs["Coat Roughness"].default_value = .12; return p
    images = {}
    def face(sign, colour, ring, white):                           # the ring and the sign shine; what they throw on the wall is five times what the eye sees
        m, nt, o = material("face"); link = nt.links.new; lp = nt.nodes.new("ShaderNodeLightPath"); last = body(nt)
        for f, c, see in (("ring", colour, ring), (sign, WHITE, white)):
            if f not in images: images[f] = bpy.data.images.load(os.path.join(TMP, f + ".png")); images[f].colorspace_settings.name = "Non-Color"
            t = nt.nodes.new("ShaderNodeTexImage"); t.image = images[f]; t.interpolation = "Cubic"; t.extension = "CLIP"
            e = nt.nodes.new("ShaderNodeEmission"); e.inputs[0].default_value = (*lin(c), 1); x = nt.nodes.new("ShaderNodeMix"); x.data_type = "FLOAT"; x.inputs[2].default_value = see * 5; x.inputs[3].default_value = see
            link(lp.outputs["Is Camera Ray"], x.inputs[0]); link(x.outputs[0], e.inputs[1]); s = nt.nodes.new("ShaderNodeMixShader")
            link(t.outputs[0], s.inputs[0]); link(last.outputs[0], s.inputs[1]); link(e.outputs[0], s.inputs[2]); last = s
        link(last.outputs[0], o.inputs[0]); return m

    base = coin(); side, nt, o = material("side"); nt.links.new(body(nt).outputs[0], o.inputs[0]); seen = {}
    for sign, colour, at, turn, ring, white in coins():
        k = (sign, colour, ring, white)
        if k not in seen: seen[k] = face(*k)
        me = base.copy(); me.materials.append(side); me.materials.append(seen[k]); ob = bpy.data.objects.new("coin", me); ob.location = at; ob.rotation_euler = Euler((0, turn, 0)); col.objects.link(ob)
    # the floor, and one long soft light above that only draws the edges
    bpy.ops.mesh.primitive_plane_add(size=400, location=(0, FLOOR, 0), rotation=(math.radians(-90), 0, 0)); m = bpy.data.materials.new("floor"); m.use_nodes = True
    q = m.node_tree.nodes["Principled BSDF"]; q.inputs["Base Color"].default_value = (*lin("#0B0C10"), 1); q.inputs["Roughness"].default_value = .12; bpy.context.object.data.materials.append(m)
    li = bpy.data.lights.new("a", "AREA"); li.shape = "RECTANGLE"; li.size, li.size_y, li.energy = 14, .8, 55; ob = bpy.data.objects.new("a", li); ob.location = (0, 9, -1)
    ob.rotation_euler = (Vector((0, 0, 1 - R)) - ob.location).to_track_quat("-Z", "Y").to_euler(); ob.visible_camera = False; col.objects.link(ob)
    # the letters of Play as light: the picture has them as type (finish), the coins and the floor see them
    k = (EYE + 4.6) / (LENS / 36 * 1200)
    for poly, c in polys:
        cu = bpy.data.curves.new("l", "CURVE"); cu.dimensions = "2D"; cu.fill_mode = "BOTH"
        for pts in poly:
            sp = cu.splines.new("POLY"); sp.points.add(len(pts) - 1); sp.use_cyclic_u = True
            for i, (x, y) in enumerate(pts): sp.points[i].co = ((x - 600) * k, (315 - y) * k, 0, 1)
        m, nt, o = material("l"); e = nt.nodes.new("ShaderNodeEmission"); e.inputs[0].default_value = (*lin(c), 1); e.inputs[1].default_value = .8; nt.links.new(e.outputs[0], o.inputs[0]); cu.materials.append(m)
        ob = bpy.data.objects.new("l", cu); ob.location = (0, 0, -4.6); ob.visible_camera = False; col.objects.link(ob)
    wd = bpy.data.worlds.new("w"); sc.world = wd; wd.use_nodes = True; wd.node_tree.nodes["Background"].inputs[0].default_value = (*lin(GROUND), 1)
    cam = bpy.data.cameras.new("c"); ob = bpy.data.objects.new("c", cam); ob.location = (0, 0, EYE); col.objects.link(ob); sc.camera = ob; cam.lens = LENS; cam.sensor_width = 36
    cam.dof.use_dof = True; cam.dof.aperture_fstop = .12; cam.dof.focus_distance = 11.2
    sc.render.engine = "CYCLES"; cy = sc.cycles; cy.device = "CPU"; cy.samples = spp; cy.use_denoising = True; cy.denoiser = "OPENIMAGEDENOISE"; cy.max_bounces = 6
    cy.use_adaptive_sampling = True; cy.adaptive_threshold = .012; cy.caustics_reflective = False; cy.sample_clamp_indirect = 6
    sc.render.resolution_x, sc.render.resolution_y, sc.render.resolution_percentage = w, h, 100; sc.view_settings.view_transform = "Standard"
    sc.render.image_settings.file_format = "PNG"; sc.render.image_settings.color_depth = "16"; sc.render.filepath = out; bpy.ops.render.render(write_still=True)


# ---- the picture: a breath of bloom, quieter corners, the name on top, no bands in the dark, one JPEG under LIMIT
def finish(b, src, paths, out):
    import cv2
    from PIL import Image
    im = cv2.imread(src, cv2.IMREAD_UNCHANGED)[:, :, :3].astype(np.float32) / 65535; k = im.shape[1] / 1800
    x = np.where(im <= .04045, im / 12.92, ((im + .055) / 1.055) ** 2.4).astype(np.float32); hot = np.clip(x - .18, 0, None)
    x = cv2.resize(x + cv2.GaussianBlur(hot, (0, 0), 9 * k) * .22 + cv2.GaussianBlur(hot, (0, 0), 34 * k) * .16, (1200, 630), interpolation=cv2.INTER_AREA if k >= 1 else cv2.INTER_CUBIC)
    yy, xx = np.mgrid[0:630, 0:1200].astype(np.float32); r = np.hypot((xx - 600) / 600, (yy - 315) / 315); x *= (1 - .22 * np.clip((r - .95) / .5, 0, 1) ** 1.5)[..., None]
    rgb = np.where(x <= .0031308, x * 12.92, 1.055 * np.clip(x, 0, None) ** (1 / 2.4) - .055)[:, :, ::-1]
    pg = b.new_page(viewport={"width": 1200, "height": 630}, device_scale_factor=4)
    pg.set_content('<body style="margin:0;background:transparent"><svg width="1200" height="630" viewBox="0 0 1200 630" style="position:absolute;inset:0">' + "".join(f'<path d="{d}" fill="{c}"/>' for d, c in paths) + "</svg>")
    t = np.asarray(Image.open(io.BytesIO(pg.screenshot(omit_background=True))).convert("RGBA")).astype(np.float32) / 255; t[..., :3] *= t[..., 3:]; t = cv2.resize(t, (1200, 630), interpolation=cv2.INTER_AREA)
    rgb = np.clip((rgb * (1 - t[..., 3:]) + t[..., :3]) * 255 + np.random.default_rng(1).uniform(-.5, .5, rgb.shape), 0, 255).round().astype(np.uint8); pic = Image.fromarray(rgb)
    for q in range(94, 60, -1):
        f = io.BytesIO(); pic.save(f, "JPEG", quality=q, subsampling=0, optimize=True, progressive=True)
        if f.tell() <= LIMIT: open(out, "wb").write(f.getvalue()); print(f"{out}: quality {q}, {f.tell()} bytes"); return
    raise SystemExit("too large at any quality")


if __name__ == "__main__":
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:                                   # the browser first and last: Blender wants the process for itself in between
        b = p.chromium.launch(args=["--no-sandbox"]); faces(b); b.close()
    paths, polys = name(); shot = os.path.join(TMP, "wall.png")
    render(polys, *((600, 315, 64) if SMALL else (1800, 945, 160)), shot)
    with sync_playwright() as p:
        b = p.chromium.launch(args=["--no-sandbox"]); finish(b, shot, paths, os.path.abspath("share-small.jpg") if SMALL else os.path.normpath(os.path.join(A, "share.jpg"))); b.close()
