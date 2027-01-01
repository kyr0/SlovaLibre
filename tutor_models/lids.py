"""Fits the lids to the portrait and lets a blink close exactly. Both fit only the face that a base head came with.

Scaling that blink was tried first. It tore the lids of wide eyes, because the base moves each point differently."""
import cv2
import numpy as np
from scipy import ndimage
from scipy.interpolate import PchipInterpolator
from surface import HEIGHT, SCALE, WIDTH, disc, draw, pixel, sample, smooth, spread

SIDES = {"Left": ((362, 398, 384, 385, 386, 387, 388, 466, 263), (362, 382, 381, 380, 374, 373, 390, 249, 263)),
         "Right": ((33, 246, 161, 160, 159, 158, 157, 173, 133), (33, 7, 163, 144, 145, 153, 154, 155, 133))}

BROWS = {"Left": (276, 283, 282, 295, 285), "Right": (46, 53, 52, 65, 55)}  # The lower edges.

def lid_lines(face, side):
    """The edges of both lids in pixels, as functions of x."""
    top, low = (face[list(points)] for points in SIDES[side])
    upper, lower = PchipInterpolator(*top.T), PchipInterpolator(*low.T)
    a, b = top[0, 0], top[-1, 0]
    rim = face[list(BROWS[side])]
    rim = rim[np.argsort(rim[:, 0])]
    return a, b, lambda x: upper(np.clip(x, a, b)), lambda x: lower(np.clip(x, a, b)), lambda x: np.interp(x, *rim.T)

def fit_opening(p, tri, ball, ball_tri, line):
    """Moves the lids until the opening between them is the one in the portrait. Points of a face mesh alone leave it up to
    ten pixels too tall at the outer corner, and the bare white of the eyeball shows there."""
    a, b, upper, lower, _ = line
    zoom, turns = 4, np.linspace(-np.pi, np.pi, 145)
    xs = np.linspace(a, b, 60)
    goal = np.vstack([np.column_stack([xs, upper(xs)]), np.column_stack([xs, lower(xs)])[::-1]])
    centre = np.array([(a + b) / 2, (upper(xs) + lower(xs)).mean() / 2])
    corner, size = np.round(centre - (70, 45)), (90 * zoom, 140 * zoom)
    way = np.column_stack([np.cos(turns), np.sin(turns)])
    far = np.arange(0, 66, 0.25)
    def reach(mask):  # How far the opening goes in every direction.
        at = ((centre + far[:, None, None] * way - corner) * zoom).round().astype(int)
        inside = mask[at[..., 1].clip(0, size[0] - 1), at[..., 0].clip(0, size[1] - 1)]
        return far[np.argmin(inside, axis=0)]
    wanted = np.zeros(size, np.uint8)
    cv2.fillPoly(wanted, [((goal - corner) * zoom).round().astype(np.int32)], 1)
    wanted = reach(wanted > 0) - 0.4
    def depth(points, triangles):
        q = (pixel(points) - corner) * zoom
        seen = triangles[((q[triangles] > -40) & (q[triangles] < (size[1] + 40, size[0] + 40))).all((1, 2))]
        return draw(q, seen, points[:, :1], size, points[:, 2])[1]
    behind = depth(ball, ball_tri)
    for _ in range(4):
        bare = behind > depth(p, tri)
        pieces, _ = ndimage.label(bare)
        middle = ((centre - corner) * zoom).astype(int)
        open_to = reach(pieces == pieces[middle[1], middle[0]])
        gap = np.minimum(wanted - open_to, 4)  # The painted corner at the nose reaches beyond the eyeball.
        gap = ndimage.gaussian_filter1d(gap[:-1], 1, mode="wrap")
        d = pixel(p) - centre
        r, angle = np.hypot(*d.T), np.arctan2(d[:, 1], d[:, 0])
        rim = np.interp(angle, turns[:-1], open_to[:-1], period=2 * np.pi)
        pull = np.interp(angle, turns[:-1], gap, period=2 * np.pi)
        pull *= np.where(r < rim, r / np.maximum(rim, 1), 1 - smooth(0, 24, r - rim)) * (p[:, 2] > 0.03)
        p[:, :2] += (d / np.maximum(r, 1)[:, None] * pull[:, None]) * [1, -1] / SCALE
    off = np.abs(gap).max()
    print(f"  lids: off by up to {off:.1f} pixels")
    if off > 2: raise SystemExit("The lids do not fit the portrait, so white would show beside the eye. Look at the points of the face.")

def without_eyes(picture, face):
    """The picture with lids in place of the eyes. The edge of a lid would take the white of the eye along otherwise."""
    eyes = np.zeros(picture.shape[:2], np.uint8)
    for top, low in SIDES.values(): cv2.fillPoly(eyes, [face[[*top, *low[::-1]]].round().astype(np.int32)], 1)
    eyes = cv2.dilate(eyes, disc(1)) > 0
    return np.where(eyes[..., None], spread(picture, (~eyes).astype(np.float32)), picture)

def eye_front(part, move):
    """How far the eyeballs reach forward at each pixel."""
    p, tri = np.array(part["position"]).reshape(-1, 3), np.array(part["indices"]).reshape(-1, 3)
    p = move(p)
    _, near = draw(pixel(p), tri, p[:, :1], (HEIGHT, WIDTH), p[:, 2])
    solid = np.isfinite(near)
    return spread(np.where(solid, near, 0).astype(np.float32), solid.astype(np.float32))

def shut(p, morphs, side, line, front):
    """Lets a blink end exactly on the lower lid. The blink of the base fits only its own face. The lid comes down in one
    piece with its lashes, and the skin between lid and brow stretches."""
    a, b, upper, lower, brow = line
    q, delta = pixel(p), morphs["eyeBlink" + side]
    x, above = q[:, 0], upper(q[:, 0]) - q[:, 1]
    part = (x > a - 40) & (x < b + 40) & (above < 60) & (q[:, 1] < lower(x) + 30)
    lid = part & ((above > -2) | (delta[:, 1] * SCALE < -3) & (q[:, 1] < (upper(x) + lower(x)) / 2 + 3))
    open_by = np.maximum(lower(x) - upper(x), 0) + 1.5 * np.sin(np.pi * np.clip((x - a) / (b - a), 0, 1))
    # Further up the move spreads to the sides. Otherwise the lashes beside the corner stay behind and leave a crease.
    xs = np.arange(a - 45, b + 45)
    wide = ndimage.gaussian_filter1d(np.maximum(lower(xs) - upper(xs), 0), 13)
    open_by = open_by + (np.interp(x, xs, wide) - open_by) * smooth(1, 15, above)
    high = 0.8 * (upper(x) - brow(x))
    fall = open_by * (1 - smooth(7, high, above))
    delta = np.where(lid[:, None], np.column_stack([0 * fall, -fall / SCALE, 0 * fall]), np.where(part[:, None], delta * 0.3, delta))
    # The closed lid lies on the eyeball, not in it.
    lift = sample(front, pixel(p + delta)) + 0.0012 - (p + delta)[:, 2]
    delta[:, 2] += np.where(lid & (lift < 0.012), np.maximum(lift, 0) * smooth(0, 5, fall), 0)
    morphs["eyeBlink" + side] = delta
