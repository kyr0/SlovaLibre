"""The head of a tutor: skin with all expressions, eyes, teeth and tongue.

One texture for skin comes from the portrait itself. A painted skin with separate light was rejected: the app shows the
head only from the front, and the light of a photograph is what makes skin look real."""
import cv2
import numpy as np
from PIL import Image
from scipy import ndimage, sparse
from lids import SIDES, eye_front, fit_opening, lid_lines, shut, without_eyes
from lips import SHAPES, Lips
from surface import HEIGHT, WIDTH, disc, draw, facing, grow, metre, normals, pixel, refine, sample, shrink, smooth, spread, strongest, tidy

THROAT = np.array([[62, 21, 20]]), np.array([[42, 13, 13]])  # Just behind the lips and at the back.
ATLAS = 2560  # Pixels of the skin texture. The face then has more of them than the portrait.

def skin(t):
    """Refines and moves the head, colours it from the portrait and leaves its depth in `t` for what is worn on it."""
    glb, base, tutor, part, face, layer, color, folder = t.glb, t.base, t.tutor, t.part, t.face, t.layer, t.color, t.folder
    arrays, move, moved = t.arrays, t.move, t.moved
    # Each step of refinement carries all shapes and weights along.
    p, tri, uv, joints, weights, morphs = arrays(part["Human"])
    tri = tri[((p[:, 1] > 1.40) & (np.abs(p[:, 0]) < 0.125))[tri].all(1)]
    _, first, place = np.unique(np.round(p * 1e5).astype(int), axis=0, return_index=True, return_inverse=True)
    place = place.ravel()
    dense = np.zeros((len(p), len(base["joints"])))
    for k in range(4): np.add.at(dense, (np.arange(len(p)), joints[:, k]), weights[:, k])
    names = list(morphs)
    carried = np.hstack([p, *[morphs[k] for k in names], dense])[first]
    tri, corner_uv, carried = refine(place[tri], uv[tri], carried)
    p, dense = carried[:, :3], carried[:, 3 + 3 * len(names):]
    morphs = {k: carried[:, 3 + 3 * i:6 + 3 * i] for i, k in enumerate(names)}
    p, morphs = moved(p, morphs)
    lips = Lips(face)
    beneath = lips.reshape(p, morphs)
    lips.close(p, beneath)
    for key, gain in tutor.get("gains", {}).items():
        for side in ("", "Left", "Right"):
            if key + side in morphs: morphs[key + side] = morphs[key + side] * gain
    front = eye_front(part["Human.high-poly"], move)
    ball, ball_tri = np.array(part["Human.high-poly"]["position"]).reshape(-1, 3), np.array(part["Human.high-poly"]["indices"]).reshape(-1, 3)
    for side in SIDES:
        fit_opening(p, tri, move(ball), ball_tri, lid_lines(face, side))
        shut(p, morphs, side, lid_lines(face, side), front)
    # The neck gets the width that it has in the portrait.
    q = pixel(p)
    on_neck = 1 - smooth(0.25, 0.75, dense[:, base["joints"].index(glb.old["Head"])])
    _, near = draw(q, tri, p[:, :1], (HEIGHT, WIDTH), p[:, 2])
    centre, ratio = face[152, 0], {-1: [], 1: []}
    for row in range(int(face[152, 1]) - 60, int(face[152, 1]) + 70, 5):
        for side in (-1, 1):
            edges = []
            for mask in (np.isfinite(near), layer["skin"] > 0.5):
                line = mask[row, int(centre)::side]
                edges.append(np.argmin(line) if not line.all() else len(line))
            if 100 < edges[1] < 260 and edges[0] > 100: ratio[side].append((edges[1] + 3) / edges[0])
    middle = metre(np.array([[centre, 0]]))[0, 0]
    for side in (-1, 1):
        factor = np.clip(np.median(ratio[side]), 0.9, 1.3) if ratio[side] else 1.0
        print(f"  neck {'left' if side < 0 else 'right'}: {factor:.3f}")
        on = np.sign(p[:, 0] - middle) == side
        p[on, 0] += (p[on, 0] - middle) * (factor - 1) * on_neck[on]
    q = pixel(p)
    # What lies deep under the clothes is never seen.
    deep = shrink(layer["cloth"] > 0.5, 16)
    rows = np.mgrid[:HEIGHT, :WIDTH][0]
    deep |= (rows > face[152, 1] + 40) & ~grow(layer["skin"] > 0.5, 8) & ~grow(layer["hair"] > 0.5, 2) & ~grow(layer["cloth"] > 0.5, 1)
    hidden = deep[q[:, 1].astype(int).clip(0, HEIGHT - 1), q[:, 0].astype(int).clip(0, WIDTH - 1)] | (q[:, 1] > HEIGHT - 2)
    tri_keep = ~hidden[tri].all(1)
    tri, corner_uv = tri[tri_keep], corner_uv[tri_keep]

    # Islands of the texture: the head gets most of the picture.
    which, tri_uv, uv = tidy(p, tri, corner_uv)
    links = sparse.coo_matrix((np.ones(2 * len(tri_uv)), (np.concatenate([tri_uv[:, 0], tri_uv[:, 1]]), np.concatenate([tri_uv[:, 1], tri_uv[:, 2]]))), (len(uv), len(uv)))
    count, island = sparse.csgraph.connected_components(links, directed=False)
    boxes = [(uv[island == i].min(0), uv[island == i].max(0)) for i in range(count)]
    order = sorted(range(count), key=lambda i: -np.prod(boxes[i][1] - boxes[i][0]))
    edge = 6 / ATLAS
    size = boxes[order[0]][1] - boxes[order[0]][0]
    zoom = min((1 - 2 * edge) / size[1], 0.74 / size[0])
    spot = np.empty_like(uv)
    for turn, i in enumerate(order):
        mine, low, span = island == i, boxes[i][0], boxes[i][1] - boxes[i][0]
        if turn == 0: at, scale = np.array([edge, edge]), zoom; column = size[0] * zoom + 3 * edge; y = edge
        else:
            scale = min(zoom * 0.7, (1 - edge - column) / max(span[0], 1e-6), 0.3 / max(span[1], 1e-6))
            at = np.array([column, y]); y += span[1] * scale + 2 * edge
        spot[mine] = (uv[mine] - low) * scale + at
    if y > 1: raise SystemExit(f"{t.name}: the texture of the head has no room left ({y:.2f})")
    old_uv, uv, home = uv, spot, which
    p3, n3 = p[home], normals(p, tri)[home]

    shape = (HEIGHT, WIDTH)
    front, near = draw(q, tri, np.column_stack([p[:, 2]]), shape, p[:, 2])
    values, _ = draw(uv * ATLAS, tri_uv, np.column_stack([p3, n3, old_uv, on_neck[home], beneath[home], np.ones(len(p3))]), (ATLAS, ATLAS))
    covered = values[..., 10] > 0.5
    flat = values.reshape(-1, 11)[covered.ravel()]
    at = pixel(flat[:, :3])
    gap = sample(np.where(np.isfinite(near), near, -1), at) - flat[:, 2]
    ahead = flat[:, 5] / np.maximum(np.linalg.norm(flat[:, 3:6], axis=1), 1e-6)
    seen = smooth(-0.02, 0.1, ahead) * (1 - smooth(0.002, 0.004, gap))
    neck = flat[:, 8:9]
    paint = sample(without_eyes(color["all"], face), at) * (1 - neck) + sample(color["skin"], at) * neck
    weight = np.zeros((ATLAS, ATLAS), np.float32)
    weight[covered] = seen
    atlas = np.zeros((ATLAS, ATLAS, 3), np.float32)
    atlas[covered] = paint
    atlas = spread(atlas, weight)
    # The inside of the mouth keeps the red of the base, a little darker.
    original = np.array(Image.open(f"{t.here}/work/base-{tutor['base']}/Skin.webp").convert("RGB")).astype(np.float32)
    raw = sample(original, flat[:, 6:8] * (np.array(original.shape[1::-1])) - 0.5)
    lip_z = front[int(face[13, 1]) - 4, int(face[13, 0]), 0]
    red = smooth(50, 85, raw[:, 0] - raw[:, 1]) * (1 - seen) * (flat[:, 7] > 0.8)
    atlas[covered] = atlas[covered] * (1 - red[:, None]) + raw * 0.44 * red[:, None]
    throat = ((1 - smooth(60, 90, raw.max(1))) * (1 - seen) * (flat[:, 7] > 0.8))[:, None]
    # Behind the lips it gets dark within a centimetre. A bright wall would end in a hard line before the throat.
    inward = (lip_z - flat[:, 2])[:, None]
    throat = np.maximum(throat, red[:, None] * smooth(0.003, 0.013, inward))
    deep = smooth(0.012, 0.05, inward)
    atlas[covered] = atlas[covered] * (1 - throat) + (THROAT[0] * (1 - deep) + THROAT[1] * deep) * throat
    # The seam of the lips lies further back at the corners, so the depth counts from there.
    seam = spread(np.where(np.isfinite(near), near, 0).astype(np.float32), np.isfinite(near).astype(np.float32))
    u, _ = lips.place(at)
    start = sample(seam, np.column_stack([at[:, 0], np.interp(at[:, 0], *lips.line.T)]))
    tone, much = lips.paint(t.photo, at, flat[:, 9], start - flat[:, 2], ahead)
    gone = smooth(0.006, 0.016, start - flat[:, 2])[:, None]
    atlas[covered] = atlas[covered] * (1 - much[:, None]) + (tone * (1 - gone) + THROAT[0] * gone) * much[:, None]
    atlas = spread(atlas, covered.astype(np.float32))
    Image.fromarray(atlas.clip(0, 255).astype(np.uint8)).save(f"{folder}/atlas.png")
    j, w = strongest(dense)
    skin = glb.material("Human.body", glb.texture("Skin", atlas.clip(0, 255).round().astype(np.uint8), 92), double=False)
    glb.mesh("Human", p3, tri_uv, skin, uv, j[home], w[home], {k: d[home] for k, d in morphs.items()}, normal=facing(n3, 0.7))
    t.p, t.q, t.tri, t.on_neck, t.near = p, q, tri, on_neck, near

def eyes(t):
    """The portrait where it shows the eyeballs, continued under the lids."""
    glb, tutor, part, face, photo, folder, arrays, moved = t.glb, t.tutor, t.part, t.face, t.photo, t.folder, t.arrays, t.moved
    ep, etri, euv, ej, ew, em = arrays(part["Human.high-poly"])
    iris = np.array(Image.open(f"{t.here}/work/base-{tutor['base']}/Iris.webp").convert("RGBA"))
    clear = iris[(euv[:, 1] * iris.shape[0]).astype(int).clip(0, iris.shape[0] - 1), (euv[:, 0] * iris.shape[1]).astype(int).clip(0, iris.shape[1] - 1), 3] < 128
    etri = etri[~clear[etri].any(1)]
    ep, em = moved(ep, em)
    N = 1024
    values, _ = draw(euv * N, etri, np.column_stack([ep, np.ones(len(ep))]), (N, N))
    on = values[..., 3] > 0.5
    at = pixel(values[on][:, :3])
    picture = np.full((N, N, 3), 200, np.float32)
    shade = np.zeros((len(at), 3), np.float32)
    rng = np.random.default_rng(5)
    lashes = cv2.erode(photo, disc(4))
    rims = {468: [33, 7, 163, 144, 145, 153, 154, 155, 133, 173, 157, 158, 159, 160, 161, 246], 473: [263, 249, 390, 373, 374, 380, 381, 382, 362, 398, 384, 385, 386, 387, 388, 466]}
    for centre, ring in rims.items():
        mine = np.abs(at[:, 0] - face[centre, 0]) < 70
        middle = face[centre]
        radius = np.hypot(*(face[centre + 1:centre + 5] - middle).T).mean()
        outline = (face[ring] - middle) * 4 + (400, 400)
        lid = np.zeros((800, 800), np.uint8)
        cv2.fillPoly(lid, [outline.round().astype(np.int32)], 1)
        outside = cv2.distanceTransform(1 - lid, cv2.DIST_L2, 5) / 4
        d = at[mine] - middle
        r, angle = np.hypot(*d.T), np.arctan2(d[:, 1], d[:, 0])
        # Rings of the iris, read where the lids leave it free.
        profile = []
        for step in np.linspace(0, 1.25, 26):
            a = np.concatenate([np.linspace(-0.25, 0.9, 24), np.linspace(np.pi - 0.9, np.pi + 0.25, 24)])
            profile.append(np.median(sample(photo, middle + step * radius * np.column_stack([np.cos(a), np.sin(a)])), 0))
        profile = ndimage.gaussian_filter1d(np.array(profile), 0.7, axis=0)
        ground = np.column_stack([np.interp(r / radius, np.linspace(0, 1.25, 26), profile[:, c]) for c in range(3)])
        turns = rng.normal(size=720)
        fibre = ndimage.gaussian_filter1d(turns, 1.2, mode="wrap") + 0.8 * ndimage.gaussian_filter1d(rng.normal(size=720), 5, mode="wrap") * 3
        ray = np.interp((angle + np.pi) / (2 * np.pi) * 720, np.arange(720), fibre)
        pupil = 0.36 * radius
        ground *= (1 + 0.16 * ray * smooth(pupil, pupil * 1.4, r) * (1 - smooth(radius * 0.8, radius * 0.98, r)))[:, None]
        ground *= (1 - 0.85 * (1 - smooth(pupil * 0.9, pupil * 1.12, r)))[:, None]
        white = sample(photo, middle + np.array([[s * radius * k, 1.0] for s in (-1, 1) for k in (1.35, 1.5, 1.65)]))
        white = np.percentile(white, 60, axis=0)
        ball = white * (1 - 0.35 * smooth(radius * 1.6, radius * 3.2, r))[:, None]
        mix = smooth(radius * 0.96, radius * 1.1, r)[:, None]
        ground = ground * (1 - mix) + ball * mix
        into = (d * 4 + 400).astype(np.float32)
        ground *= (1 - 0.5 * smooth(0, 5, sample(outside.astype(np.float32), into)) * (d[:, 1] < 0))[:, None]
        # Around the opening the eyeball goes on as the picture does, with the dark line of the lashes above it.
        free = np.ones((len(d), 1))
        lash = smooth(0, 1.5, sample(outside.astype(np.float32), into)) * smooth(3, -3, d[:, 1])
        shown = sample(photo, at[mine]) * (1 - lash[:, None]) + sample(lashes, at[mine]) * lash[:, None]
        fine = (1 + 0.10 * ray * smooth(pupil * 1.05, pupil * 1.5, r) * (1 - smooth(radius * 0.75, radius * 0.95, r)))[:, None]
        shade[mine] = ground * (1 - free) + shown * fine * free
    picture[on] = shade
    picture = spread(picture, on.astype(np.float32))
    Image.fromarray(picture.clip(0, 255).astype(np.uint8)).save(f"{folder}/eyes.png")
    # The portrait holds the reflections already. A shiny eyeball would add the lamps as a white rim under the lid.
    eye = glb.material("Human.high-poly", glb.texture("Eyes", picture.clip(0, 255).round().astype(np.uint8), 92), own=0.12, glow=0.86, rough=1)
    keep = np.unique(etri)
    number = np.full(len(ep), -1); number[keep] = np.arange(len(keep))
    glb.mesh("Human.high-poly", ep[keep], number[etri], eye, euv[keep], ej[keep], ew[keep], {k: d[keep] for k, d in em.items()})

def mouth(t):
    """Teeth and tongue follow the mouth."""
    face, before = t.face, t.before
    lips = np.array([13, 14, 61, 291])
    shift = metre(face[lips].mean(0)[None])[0] - metre(before[lips].mean(0)[None])[0]
    line = metre(face[[13, 14]].mean(0)[None])[0, 1]
    teeth(t, shift, line)
    tongue(t, shift, line)

def lower_jaw(morphs):
    """Lets teeth and tongue go down less than the lower lip, so that the lower teeth show."""
    jaw = morphs["jawOpen"]
    for key, (*_, down) in SHAPES.items():
        move = morphs.get(key, jaw)
        morphs[key] = move * down / 1000 / max(-move[:, 1].min(), 1e-6)

def teeth(t, shift, line):
    p, tri, uv, joints, weights, morphs = t.arrays(t.part["Human.teeth_base"])
    drop = -morphs["jawOpen"][:, 1]
    low = np.clip(2 * drop / drop.max(), 0, 1)
    # The gums of the base join both jaws. An open mouth pulls these joints into red bars at both sides.
    tri = tri[np.ptp(low[tri], axis=1) < 0.12]
    # One step of refinement rounds the teeth, which are angular in the base.
    _, first, place = np.unique(np.column_stack([np.round(p * 1e6), np.round(low * 10)]).astype(int), axis=0, return_index=True, return_inverse=True)
    tri, corner_uv, carried = refine(place.ravel()[tri], uv[tri], np.hstack([p, low[:, None], *morphs.values()])[first])
    p, low = carried[:, :3], carried[:, 3]
    morphs = {k: carried[:, 4 + 3 * i:7 + 3 * i] for i, k in enumerate(morphs)}
    p = (p - p.mean(0)) * [0.97, 1, 1] + p.mean(0) + [*shift, -0.0015]
    front = np.abs(p[:, 0] - p[:, 0].mean()) < 0.007
    upper, under = p[front & (low < 0.1), 1].min(), p[front & (low > 0.9), 1].max()
    p[:, 1] += (line - 0.0029 - upper) * (1 - low) + (line - 0.001 - under) * low
    lower_jaw(morphs)
    inward = p[front & (low > 0.9), 2].max() - p[:, 2]
    # The corners of the mouth hide the back of both rows.
    p[:, 1] += np.clip(0.8 * (inward - 0.006), 0, 0.007) * (1 - low) - np.clip(1.1 * (inward - 0.005), 0, 0.014) * low
    # Refinement made the teeth thinner and left a gap in the middle of the lower row.
    side = p[:, 0] - p[:, 0].mean()
    p[:, 0] -= np.sign(side) * 0.0003 * np.exp(-(side / 0.005) ** 2) * low
    p += normals(p, tri) * 0.00025
    bitmap = np.array(Image.open(f"{t.here}/work/base-{t.tutor['base']}/teeth.webp").convert("RGB").resize((512, 512), Image.LANCZOS))
    look = t.glb.material("Human.teeth_base", t.glb.texture("teeth", bitmap, 84), own=1, glow=0, rough=0.77, color=(0.68, 0.64, 0.65))
    shade = (1 - 0.75 * smooth(0.004, 0.02, inward)) * (1 - 0.14 * low) * (1 - 0.65 * smooth(0.014, 0.021, np.abs(side)))  # The cheeks and the upper lip keep light away.
    which, tri, uv = tidy(p, tri, corner_uv)
    head = np.zeros((len(p), 4), int), np.tile([1.0, 0, 0, 0], (len(p), 1))
    head[0][:, 0] = np.bincount(joints[weights > 0.5]).argmax()
    t.glb.mesh("Human.teeth_base", p[which], tri, look, uv, head[0][which], head[1][which], {k: d[which] for k, d in morphs.items()}, normal=facing(normals(p, which[tri])[which], 0.5), shade=shade[which])

def tongue(t, shift, line):
    """The tongue of the base fills the mouth. This one is lower, falls off to the sides and gets dark towards the throat."""
    p, tri, uv, joints, weights, morphs = t.arrays(t.part["Human.tongue01"])
    dense = np.zeros((len(p), len(t.base["joints"])))
    for k in range(4): np.add.at(dense, (np.arange(len(p)), joints[:, k]), weights[:, k])
    _, first, place = np.unique(np.round(p * 1e5).astype(int), axis=0, return_index=True, return_inverse=True)
    tri, corner_uv, carried = refine(place.ravel()[tri], uv[tri], np.hstack([p, *morphs.values(), dense])[first])
    p, dense = carried[:, :3] + [*shift, -0.0015], carried[:, 3 + 3 * len(morphs):]
    morphs = {k: carried[:, 3 + 3 * i:6 + 3 * i] for i, k in enumerate(morphs)}
    lower_jaw(morphs)
    side = (p[:, 0] - p[:, 0].mean()) / np.ptp(p[:, 0]) * 2
    tip, height = p[:, 2].max() - p[:, 2], (p[:, 1] - p[:, 1].min()) / np.ptp(p[:, 1])
    p[:, 1] = line - 0.0118 + 0.0135 * height - 0.0055 * side ** 2 - 0.0007 * np.exp(-(side / 0.16) ** 2) * smooth(0.004, 0.015, tip) * smooth(0.045, 0.025, tip)
    which, tri, uv = tidy(p, tri, corner_uv)
    N = 512
    n = normals(p[which], tri)
    values, _ = draw(uv * N, tri, np.column_stack([tip[which], side[which], n, np.ones(len(which))]), (N, N))
    on = values[..., 5] > 0.5
    back, across, _, up, ahead = values[on][:, :5].T
    light = (0.62 + 0.3 * np.clip(0.75 * up + 0.65 * ahead, 0, 1)) * (1 - 0.3 * across ** 2)
    grain = ndimage.gaussian_filter(np.random.default_rng(7).normal(size=(N, N)), 1.1)[on] * 0.1
    dark = smooth(0.012, 0.056, back)[:, None]
    picture = np.zeros((N, N, 3), np.float32)
    picture[on] = np.array([196, 104, 104]) * (light * (1 + grain))[:, None] * (1 - dark) + THROAT[1] * dark
    picture = spread(picture, on.astype(np.float32)).clip(0, 255).round().astype(np.uint8)
    # The lamps reach through the head, so the light of the tongue is painted.
    look = t.glb.material("Human.tongue01", t.glb.texture("Tongue", picture, 88), own=0.04, glow=0.9, rough=1)
    j, w = strongest(dense)
    t.glb.mesh("Human.tongue01", p[which], tri, look, uv, j[which], w[which], {k: d[which] for k, d in morphs.items()}, normal=facing(n, 1.5))
