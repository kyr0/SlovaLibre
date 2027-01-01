# /// script
# requires-python = ">=3.10,<3.14"
# dependencies = ["numpy<2.3", "opencv-python-headless", "pymatting", "scipy", "pillow"]
# ///
"""Separates a portrait into hair, skin and clothes: segment.py <name>...

Writes to work/<name>/: hair.png and cloth.png (how much of each pixel belongs to them), all.png (everything but the
background) and, per layer, its colours carried on beyond its edge, so that no grey of the background shows there."""
import json, os, sys
import cv2
import numpy as np
from pymatting import estimate_alpha_cf, estimate_foreground_ml
from scipy import ndimage
from fit import OVAL
from surface import disc, spread

here = os.path.dirname(os.path.abspath(__file__))

def cut(image, sure, never, maybe, rounds=5):
    mask = np.full(image.shape[:2], cv2.GC_PR_BGD, np.uint8)
    mask[maybe] = cv2.GC_PR_FGD
    mask[never] = cv2.GC_BGD
    mask[sure] = cv2.GC_FGD
    cv2.grabCut(image, mask, None, np.zeros((1, 65)), np.zeros((1, 65)), rounds, cv2.GC_INIT_WITH_MASK)
    return (mask == cv2.GC_FGD) | (mask == cv2.GC_PR_FGD)

def soft(image, inside, outside_band, inside_band):
    """An exact, soft edge for a rough mask. Only the band around the edge is open to question."""
    trimap = np.where(inside, 1.0, 0.0)
    band = cv2.dilate(inside.astype(np.uint8), disc(outside_band)).astype(bool) & ~cv2.erode(inside.astype(np.uint8), disc(inside_band)).astype(bool)
    trimap[band] = 0.5
    return np.clip(estimate_alpha_cf(image / 255.0, trimap), 0, 1)

tutors = json.load(open(f"{here}/tutors.json"))

def parts_of(image, face, tutor):
    """Background, skin and clothes as rough masks."""
    h, w = image.shape[:2]
    ground = np.median(image[:60, :200].reshape(-1, 3), 0)
    far = np.abs(image.astype(float) - ground).max(-1)
    flat = ndimage.label(far < 14)[0]
    border = np.unique(np.concatenate([flat[0], flat[: h // 3, 0], flat[: h // 3, -1]]))
    empty = np.isin(flat, border[border > 0])
    solid = ndimage.binary_fill_holes(~cv2.erode(empty.astype(np.uint8), disc(1)).astype(bool))

    oval = np.zeros((h, w), np.uint8)
    cv2.fillPoly(oval, [face[OVAL].astype(np.int32)], 1)
    chin, brow = face[152], face[10]
    rows, cols = np.mgrid[:h, :w]
    lab = cv2.cvtColor(cv2.GaussianBlur(image, (0, 0), 2.5), cv2.COLOR_BGR2LAB).astype(np.float32)
    sample = np.zeros((h, w), np.uint8)
    for point in (50, 280, 205, 425, 151, 9, 69, 299, 108, 337, 118, 347, 123, 352, 147, 376): cv2.circle(sample, tuple(int(v) for v in face[point]), 13, 1, -1)
    if "beard" not in tutor["person"] or "clean-shaven" in tutor["person"]:
        for point in (152, 32, 262, 148, 377, 194, 418): cv2.circle(sample, tuple(int(v) for v in face[point] + (0, -12)), 10, 1, -1)
    tones = cv2.kmeans(lab[sample > 0], 4, None, (3, 30, 0.2), 3, cv2.KMEANS_PP_CENTERS)[2]
    away = np.min([np.sqrt(((lab[..., 0] - c[0]) * 0.28) ** 2 + (lab[..., 1] - c[1]) ** 2 + (lab[..., 2] - c[2]) ** 2) for c in tones], 0)
    bare = solid & (away < tutor.get("bare", 9))
    bare = ndimage.binary_opening(bare, disc(4))
    pieces, _ = ndimage.label(bare)
    bare = np.isin(pieces, np.setdiff1d(np.unique(pieces[sample > 0]), 0)) | bare & (rows > brow[1])  # Blond strands look like skin.
    cloth = cut(image, sure=solid & (rows > h - 90), never=~solid | bare & (rows < h - 90) | (rows < chin[1] + 5) & (oval > 0) | (rows < chin[1] - 120),
                maybe=solid & ~bare & (rows > chin[1] + 40))
    cloth = ndimage.binary_opening(cloth, disc(2))
    parts, count = ndimage.label(cloth)
    sizes = ndimage.sum(cloth, parts, range(1, count + 1))
    cloth = np.isin(parts, 1 + np.flatnonzero(sizes > 3000))
    return ground, far, empty, solid, bare, cloth, oval, lab

for name in sys.argv[1:]:
    out = f"{here}/work/{name}"
    os.makedirs(out, exist_ok=True)
    cv2.setRNGSeed(1)  # The same portrait gives the same model every time.
    image = cv2.imread(f"{here}/portraits/{name}.png")
    face = np.array(json.load(open(f"{here}/portraits/{name}.png.points.json")))[:, :2]
    h, w = image.shape[:2]
    rows, cols = np.mgrid[:h, :w]
    chin, brow = face[152], face[10]
    ground, far, empty, solid, bare, cloth, oval, lab = parts_of(image, face, tutors[name])
    # The second picture, with the hair tied up, shows the clothes that the hair covers.
    if os.path.exists(f"{here}/portraits/{name}-behind.png"):
        tied = cv2.imread(f"{here}/portraits/{name}-behind.png")
        below = parts_of(tied, face, tutors[name])[5]
        cv2.imwrite(f"{out}/cloth-behind.png", (soft(tied[..., ::-1], below, 4, 4) * 255).round().astype(np.uint8))
        change = np.abs(cv2.GaussianBlur(image, (0, 0), 3).astype(float) - cv2.GaussianBlur(tied, (0, 0), 3)).max(-1)
        same = below & (change < 26)  # What looks alike in both pictures is cloth, not hair.
    else: below, same = None, np.zeros((h, w), bool)
    inner = cv2.erode(oval, disc(14)).astype(bool)
    above = solid & ~bare & (rows < brow[1] - 20)
    low = tutors[name].get("sideburns", h)  # Ears and beard below this row belong to the head.
    if low < h: above |= solid & (oval == 0) & (rows < tutors[name]["ears"]) & (rows > brow[1]) & (np.abs(cols - chin[0]) > (face[454, 0] - face[234, 0]) / 2 - 12)
    bare &= ~above
    throat = solid & ~cloth & (np.abs(cols - chin[0]) < 60) & (rows > chin[1])
    hair = cut(image, sure=above, never=~solid | inner | throat | cloth | bare | (rows > low), maybe=solid & ~cloth & ~bare & (oval == 0) & (rows < chin[1] + 60) & (np.abs(cols - chin[0]) > 120))
    hair = ndimage.binary_opening(hair | above, disc(2))
    gaps, count = ndimage.label(~hair)
    hair |= np.isin(gaps, 1 + np.flatnonzero(ndimage.sum(~hair, gaps, range(1, count + 1)) < 1500))
    parts, count = ndimage.label(hair)
    sizes = ndimage.sum(hair, parts, range(1, count + 1))
    hair = np.isin(parts, 1 + np.flatnonzero(sizes > 2500))
    # Cloth in the shadow of the hair is as dark as hair. Its tint tells it apart.
    tint = [np.linalg.norm(lab[..., 1:] - np.median(lab[mask][:, 1:], 0), axis=-1) for mask in (cloth, hair)]
    slip = solid & (rows > chin[1] - 90) & (tint[0] < tint[1]) & cv2.dilate(cloth.astype(np.uint8), disc(45)).astype(bool) & ~bare
    slip = ndimage.binary_opening(slip | solid & same, disc(2))
    if below is not None: slip = ndimage.binary_closing(slip, disc(6)) & below
    hair &= ~slip
    slip = cv2.GaussianBlur(cv2.dilate((slip & ~cloth).astype(np.uint8), disc(1)).astype(np.float32), (0, 0), 1)
    rgb = image[..., ::-1]
    masks = {"all": soft(rgb, solid, 9, 7), "hair": soft(rgb, hair, 12, 9), "cloth": soft(rgb, cloth, 4, 4)}
    # Where hair meets nothing but background, every loose strand of the silhouette belongs to it.
    others = cv2.dilate((solid & ~hair & ~cv2.dilate(hair.astype(np.uint8), disc(5)).astype(bool) | cloth).astype(np.uint8), disc(12)).astype(bool)
    free = cv2.dilate(hair.astype(np.uint8), disc(30)).astype(bool) & ~others
    masks["hair"] = np.where(free, masks["all"], np.minimum(masks["hair"], masks["all"]))
    masks["hair"] *= 1 - slip
    masks["cloth"] = np.minimum(np.maximum(masks["cloth"], slip * (masks["all"] - masks["hair"])), masks["all"])
    masks["skin"] = np.clip(masks["all"] - masks["hair"] - masks["cloth"], 0, 1)
    # The background has one colour, so near the silhouette each pixel tells how much of it shines through.
    band = (cv2.dilate(empty.astype(np.uint8), disc(38)) > 0) & (masks["hair"] > 0)
    core = np.where((masks["hair"] > 0.97) & (far > 60), 1.0, 0.0).astype(np.float32)
    strand = spread(rgb.astype(np.float32), core)
    line = strand - ground[::-1]
    through = ((rgb - ground[::-1]) * line).sum(-1) / np.maximum((line ** 2).sum(-1), 1)
    through = np.clip((through - 0.07) / 0.8, 0, 1)
    masks["hair"] = np.where(band, np.minimum(masks["hair"], through), masks["hair"])
    masks["all"] = np.where(band & (masks["skin"] < 0.05) & (masks["cloth"] < 0.05), masks["hair"], masks["all"])
    for key, alpha in masks.items():
        cv2.imwrite(f"{out}/{key}.png", (alpha * 255).round().astype(np.uint8))
        own = estimate_foreground_ml(rgb / 255.0, alpha) * 255 if key in ("all", "hair") else rgb.astype(float)
        sure = np.clip((alpha - 0.6) / 0.35, 0, 1) if key != "hair" else np.clip((alpha - 0.8) / 0.18, 0, 1)
        if key == "skin": sure = np.minimum(cv2.erode(sure.astype(np.float32), disc(3)), cv2.erode((far > 18).astype(np.float32), disc(2)))  # No light from the background at the edge of the neck.
        colors = spread(own.astype(np.float32), sure.astype(np.float32))
        if key == "hair":  # At the hairline the picture stays as it is: hair and forehead move together.
            still = cv2.GaussianBlur((cv2.dilate((masks["skin"] > 0.5).astype(np.uint8), disc(34)).astype(bool) & (cv2.dilate(empty.astype(np.uint8), disc(38)) == 0) & (rows < chin[1] - 120)).astype(np.float32), (0, 0), 5)[..., None]
            colors = colors * (1 - still) + rgb * still
        cv2.imwrite(f"{out}/{key}-color.png", colors[..., ::-1].clip(0, 255).round().astype(np.uint8))
    view = np.dstack([masks["cloth"], masks["skin"], masks["hair"]]) * 255
    cv2.imwrite(f"{out}/segments.png", (view * 0.5 + image * 0.5).astype(np.uint8))
    print(name, {k: round(float(v.mean()), 3) for k, v in masks.items()})
