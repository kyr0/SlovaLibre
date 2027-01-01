"""Clothes and hair: surfaces with the outline of the portrait and the depth of the body below them.

Strands and folds as real geometry were rejected. Seen from the front they look the same, and they cost megabytes."""
import os
import cv2
import numpy as np
from scipy import ndimage
from surface import HEIGHT, WIDTH, disc, distance, draw, facing, grow, metre, normals, pixel, sheet, shrink, smooth, spread

PAD, BELOW = 260, 1000  # How far clothes go on beyond the picture, in pixels. Narrow stages show more of them.

def clothes(t):
    """Clothes, with what hair covers of them, and continued beyond the picture."""
    glb, part, face, layer, color, photo, folder, read, name, here = t.glb, t.part, t.face, t.layer, t.color, t.photo, t.folder, t.read, t.name, t.here
    p, q, tri, on_neck, shape = t.p, t.q, t.tri, t.on_neck, (HEIGHT, WIDTH)
    rows = np.mgrid[:HEIGHT, :WIDTH][0]
    # Depth of the body in front of the camera, for everything that is worn on it.
    bp, btri = np.array(part["Human.knit"]["posed"]).reshape(-1, 3), np.array(part["Human.knit"]["indices"]).reshape(-1, 3)
    _, chest = draw(pixel(bp), btri, bp[:, :1], shape, bp[:, 2])
    chest = np.where(np.isfinite(chest), chest, np.nan)
    _, throat = draw(q, tri[on_neck[tri].mean(1) > 0.5], p[:, :1], shape, p[:, 2])  # A collar lies on the neck. The chin stays in front of it.
    body = np.fmax(np.where(np.isfinite(throat), throat, np.nan), chest)
    known = np.isfinite(body)
    full = spread(np.nan_to_num(body), known.astype(np.float32))
    cloth, hair = layer["cloth"], layer["hair"]
    second = os.path.exists(f"{folder}/cloth-behind.png")
    if second:
        tied_cloth = read("cloth-behind", cv2.IMREAD_GRAYSCALE).astype(np.float32) / 255
        wear = np.where(grow(hair > 0.02, 24), tied_cloth, cloth)
    else:
        under = grow(cloth > 0.5, 46) & shrink(hair > 0.5, 10)
        under = ndimage.binary_opening(under | (cloth > 0.5), disc(8)) & (cloth <= 0.5)
        wear = np.where(under, 1.0, cloth)
        wear = np.where(shrink(layer["all"] > 0.5, 1) | (wear < 0.5), wear, layer["all"])
    pad, below = PAD, BELOW
    def slope(x):
        rows = [np.argmax(wear[:, abs(x - o)] > 0.5) for o in (3, 70)]
        return max(0.0, (rows[0] - rows[1]) / 67)
    wide = np.zeros((HEIGHT + below, WIDTH + 2 * pad), np.float32)
    wide[:HEIGHT, pad:-pad] = wear
    for c in range(pad):
        for x, source, tilt in ((pad - 1 - c, 3, slope(0)), (pad + WIDTH + c, WIDTH - 4, slope(WIDTH - 1))):
            drop = int(tilt * (c + 1))
            wide[drop:HEIGHT, x] = wear[:HEIGHT - drop, source]
    wide[HEIGHT - 2:] = np.maximum(wide[HEIGHT - 3], (np.arange(wide.shape[1]) > 0))
    deep = cv2.copyMakeBorder(full, 0, below, pad, pad, cv2.BORDER_REPLICATE)
    deep = cv2.GaussianBlur(deep, (0, 0), 9)
    guard = cv2.copyMakeBorder(full.astype(np.float32), 0, below, pad, pad, cv2.BORDER_REPLICATE)
    deep = np.maximum(deep, cv2.GaussianBlur(cv2.dilate(guard, disc(14)), (0, 0), 4)) + 0.012
    gq, gz, gtri = sheet(distance(wide), deep, 14, (-pad, 0))
    # A strip of the collar goes on behind the neck.
    if second: cloth = wear
    strip = np.where(grow(cloth > 0.5, 45) & (layer["skin"] > 0.3) & (rows > face[152, 1] - 40) | (cloth > 0.5) & grow(layer["skin"] > 0.5, 6), 1.0, 0.0)
    strip *= shrink(layer["all"] > 0.5, 9)
    sq, sz, stri = sheet(distance(strip), np.full(shape, -0.03), 16)
    gtri = np.vstack([gtri, stri + len(gq)])
    gq, gz = np.vstack([gq, sq]), np.concatenate([gz, sz])
    def fold(v, low, high):  # Coordinates beyond the picture run back into it.
        t = np.abs((v - low) % (2 * (high - low)))
        return low + np.minimum(t, 2 * (high - low) - t)
    top = max(0, int(np.argmax((wear > 0.3).any(1))) - 8)
    gu = np.where(gq[:, 0] < 0, fold(gq[:, 0], 1, 200), np.where(gq[:, 0] > WIDTH - 1, WIDTH - 1 - fold(WIDTH - 1 - gq[:, 0], 1, 200), gq[:, 0]))
    gv = np.where(gq[:, 1] > HEIGHT - 3, HEIGHT - 3 - fold(HEIGHT - 3 - gq[:, 1], 0, 78), gq[:, 1])
    fabric = spread(color["cloth"], np.where((cloth > 0.9) & ~grow(hair > 0.1, 3), 1.0, 0.0))
    fabric = np.where(((cloth > 0.9) & ~grow(hair > 0.1, 3))[..., None], photo, fabric)
    if second:
        tied = cv2.imread(f"{here}/portraits/{name}-behind.png")[..., ::-1].astype(np.float32)
        tied = spread(tied, shrink(tied_cloth > 0.95, 2).astype(np.float32))
        own = cv2.GaussianBlur((shrink(layer["cloth"] > 0.9, 3) & ~grow(hair > 0.02, 8)).astype(np.float32), (0, 0), 2.5)[..., None]
        fabric = photo * own + tied * (1 - own)
    look = glb.material("Clothes", glb.texture("Clothes", fabric[top:].clip(0, 255).round().astype(np.uint8), 84), own=0.35, glow=0.68, rough=0.96)
    place = metre(gq)
    gp = np.column_stack([place, gz])
    flat_normals = normals(gp, gtri)
    if flat_normals[:, 2].mean() < 0: gtri = gtri[:, ::-1]; flat_normals = -flat_normals
    glb.mesh("Clothes", gp, gtri, look, np.column_stack([(gu + 0.5) / WIDTH, (gv - top + 0.5) / (HEIGHT - top)]), normal=facing(flat_normals * [0.4, 0.4, 1], 1))
    t.worn = np.where(wide[:HEIGHT, pad:-pad] > 0.5, deep[:HEIGHT, pad:-pad], -1)

def hair(t):
    """Hair over the scalp and in front of neck and shoulders with soft edges, and a dark surface behind the head."""
    glb, tutor, face, layer, color, worn, hair = t.glb, t.tutor, t.face, t.layer, t.color, t.worn, t.layer["hair"]
    rows = np.mgrid[:HEIGHT, :WIDTH][0]
    near = np.where(np.isfinite(t.near), t.near, np.nan)
    reach = hair > 0.02
    ys, xs = np.where(reach)
    y0, y1, x0, x1 = max(0, ys.min() - 6), min(HEIGHT, ys.max() + 7), max(0, xs.min() - 6), min(WIDTH, xs.max() + 7)
    skin_z = np.where(np.isfinite(near), near, np.nan)
    solid = np.isfinite(skin_z)
    drop = ndimage.distance_transform_edt(~solid)
    base_z = spread(np.nan_to_num(skin_z), solid.astype(np.float32)) 
    base_z = np.where(solid, skin_z, np.maximum(base_z - 0.0006 * drop, -0.03))
    veil = cv2.GaussianBlur(base_z.astype(np.float32), (0, 0), 16)
    floor = np.maximum(np.where(solid, skin_z, -1), worn).astype(np.float32)
    close = grow(floor > -1, 12)
    floor = np.where(close, spread(floor, (floor > -1).astype(np.float32)), -1).astype(np.float32)
    # The head tilts and its hair slides over the collar, so the collar counts some way around it.
    loose = smooth(face[152, 1] - 150, face[152, 1] - 90, rows)
    wide_floor = cv2.GaussianBlur(cv2.dilate(worn.astype(np.float32), disc(34)), (0, 0), 8) + 0.014
    # At the hairline the surface lies close to the forehead. Otherwise a second hairline shows when the head turns.
    space = 0.0015 + 0.0045 * smooth(4, 45, ndimage.distance_transform_edt(layer["skin"] < 0.5))
    veil = np.maximum(veil + space, cv2.GaussianBlur(cv2.dilate(floor, disc(14)), (0, 0), 4) + space)
    veil = np.maximum(veil, np.where(wide_floor > -0.5, veil * (1 - loose) + wide_floor * loose, veil))
    light = cv2.cvtColor(color["hair"].astype(np.uint8), cv2.COLOR_RGB2GRAY).astype(np.float32)
    relief = (cv2.GaussianBlur(light, (0, 0), 3) - cv2.GaussianBlur(light, (0, 0), 22)) / 60
    inner_hair = cv2.GaussianBlur(shrink(hair > 0.6, 6).astype(np.float32), (0, 0), 6)
    veil += np.clip(relief, -1, 1) * 0.004 * inner_hair
    field = np.where(grow(reach, 4), 1.0, -1.0)[y0:y1, x0:x1]
    hq, hz, htri = sheet(field, veil[y0:y1, x0:x1], 8, (x0, y0))
    strands = np.dstack([color["hair"], hair * 255])[y0:y1, x0:x1].clip(0, 255).round().astype(np.uint8)
    hair_texture = glb.texture("Hair", strands, 88)
    hp = np.column_stack([metre(hq), hz])
    hn = normals(hp, htri)
    if hn[:, 2].mean() < 0: htri = htri[:, ::-1]; hn = -hn
    huv = np.column_stack([(hq[:, 0] - x0 + 0.5) / (x1 - x0), (hq[:, 1] - y0 + 0.5) / (y1 - y0)])
    # Between two curtains of hair, the hair behind the neck shows.
    core = shrink(hair > 0.85, 14)
    full_hair = core.copy()
    for row in np.flatnonzero(core.any(1)):
        columns = np.flatnonzero(core[row])
        full_hair[row, columns[0]:columns[-1] + 1] = True
    full_hair = ndimage.binary_opening(full_hair, disc(10))
    back = distance(full_hair.astype(np.float32))[y0:y1, x0:x1]
    thick = np.sqrt(np.maximum(ndimage.distance_transform_edt(full_hair), 0) / 230).clip(0, 1)
    behind = -0.012 - 0.04 * thick
    collar = cv2.erode(np.where(worn > -1, worn, 1).astype(np.float32), disc(40))  # It stays behind the collar when the head tilts.
    behind = np.minimum(behind, cv2.GaussianBlur(np.minimum(collar - 0.02, 0), (0, 0), 6))[y0:y1, x0:x1]
    bq, bz, btri = sheet(back, behind, 24, (x0, y0))
    dark = np.median(color["hair"][hair > 0.9], 0) * 0.42 / 255
    dark = np.where(dark <= 0.04045, dark / 12.92, ((dark + 0.055) / 1.055) ** 2.4)
    back_look = glb.material("Hair behind", None, own=0.35, glow=0.68, rough=0.96, color=dark)
    bp = np.column_stack([metre(bq), bz])
    bn = normals(bp, btri)
    if bn[:, 2].mean() < 0: btri = btri[:, ::-1]; bn = -bn
    if "ears" not in tutor: glb.mesh("Hair behind", bp, btri, back_look, parent="Head", normal=facing(bn, 1))
    hair_look = glb.material("Hair", hair_texture, own=0.35, glow=0.68, rough=0.91, alphaMode="BLEND")
    glb.mesh("Hair", hp, htri, hair_look, huv, parent="Head", normal=facing(hn * [0.4, 0.4, 1], 1))
