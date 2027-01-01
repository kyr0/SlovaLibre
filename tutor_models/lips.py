"""How the lips move in speech, and the sides of them that a portrait with a closed mouth does not show.

The shapes of a base head were kept at first. They pull down the corners alone, so on another face the upper lip looks cut
short and the mouth opens like a box. Here both lips bend in one curve from corner to corner."""
import cv2
import numpy as np
from surface import HEIGHT, SCALE, WIDTH, grow, pixel, sample, smooth

UPPER = [78, 191, 80, 81, 82, 13, 312, 311, 310, 415, 308]  # Where the lips meet, from left to right.
LOWER = [78, 95, 88, 178, 87, 14, 317, 402, 318, 324, 308]
OUTLINE = [61, 185, 40, 39, 37, 0, 267, 269, 270, 409, 291, 375, 321, 405, 314, 17, 84, 181, 91, 146]
# Millimetres at full strength, as height and depth: middle of the upper lip, middle of the lower lip, corners.
# Then how far the corners move inwards, and how far the lower teeth go down. Speech uses up to 0.6 of it.
SHAPES = {
    "viseme_aa": ((1.5, 0), (-21, -6), (-7, -3), 5, 12.5),
    "viseme_E": ((3.5, 1), (-12, 0), (-2, 0), -1, 4.5),
    "viseme_O": ((2.5, 5), (-15, 5), (-5, 7), 10, 9.5),
    "viseme_SS": ((2, 0), (-9, -1), (-1, 0), -1, 2),
    "jawOpen": ((1, 0), (-36, -20), (-13, -8), 6, 16),
}

class Lips:
    def __init__(self, face):
        self.line = (face[UPPER] + face[LOWER]) / 2
        self.middle, self.half = (face[78, 0] + face[308, 0]) / 2, (face[308, 0] - face[78, 0]) / 2
        area = np.zeros((HEIGHT, WIDTH), np.uint8)
        cv2.fillPoly(area, [face[OUTLINE].round().astype(np.int32)], 1)
        self.area = area > 0
        self.away = cv2.distanceTransform(1 - area, cv2.DIST_L2, 5)
        self.top, self.bottom = face[[61, 40, 37, 0, 267, 270, 291]], face[[61, 91, 84, 17, 314, 321, 291]]

    def place(self, q):
        """Position between the corners, from -1 to 1, and height above the line where the lips meet, in pixels."""
        return (q[:, 0] - self.middle) / self.half, np.interp(q[:, 0], *self.line.T) - q[:, 1]

    def below(self, q, jaw):
        """1 for the lower lip, 0 for the upper one. Where they touch, only the jaw tells them apart."""
        u, height = self.place(q)
        low = (height < 0).astype(float)
        near = (np.abs(height) < 5) & (np.abs(u) < 1.05)
        for left in np.arange(-1.05, 1.05, 0.1):
            here = near & (u >= left - 0.05) & (u < left + 0.15)
            if here.sum() < 4: continue
            high, deep = np.percentile(jaw[here], (85, 15))
            mine = near & (u >= left) & (u < left + 0.1)
            low[mine] = jaw[mine] < (high + deep) / 2
        # At the corners both lips are one piece. A sharp border would fray there.
        corner = smooth(0.82, 0.94, np.abs(u))
        return low * (1 - corner) + smooth(4, -4, height) * corner

    def close(self, p, low):
        """Lets the lower lip reach 1.6 pixels behind the upper one. Teeth would shine through the seam otherwise."""
        u, height = self.place(pixel(p))
        edge = smooth(12, 3, np.abs(height)) * smooth(1, 0.85, np.abs(u)) * (p[:, 2] > 0.1)
        p[:, 1] += 1.6 / SCALE * low * edge
        p[:, 2] -= 0.0004 * low * edge

    def reshape(self, p, morphs):
        """Replaces the movement of the lips and lets the face around them follow. Returns which points are below."""
        q = pixel(p)
        u, _ = self.place(q)
        low = self.below(q, morphs["jawOpen"][:, 1])
        inner = np.clip(np.abs(u), 0, 1)
        on_face = smooth(75, 0, sample(self.away, q)) * (p[:, 2] > 0.03)
        for key, (top, bottom, corner, inwards, _) in SHAPES.items():
            base = morphs[key]
            centre = (np.abs(u) < 0.15) & (low > 0.9) & (sample(self.away, q) < 1) & (p[:, 2] > 0.1)
            base = base * np.clip(bottom[0] / 1000 / np.percentile(base[centre, 1], 20), 0.6, 1.5)
            arch, bowl = (1 - inner ** 2.4)[:, None], (1 - inner ** 2.1)[:, None]
            upper = np.array(corner) + (np.array(top) - corner) * arch
            lower = np.array(corner) + (np.array(bottom) - corner) * bowl
            goal = (lower * low[:, None] + upper * (1 - low[:, None])) / 1000
            goal = np.column_stack([-inwards / 1000 * np.clip(u, -1, 1), goal])
            morphs[key] = base + (goal - base) * on_face[:, None]
        return low

    def paint(self, photo, at, low, depth, facing):
        """Colours for what lies between the lips: the lip goes on inwards and gets dark. Returns colours and how much counts."""
        u, height = self.place(at)
        x = np.linspace(-0.86, 0.86, 41) * self.half + self.middle
        seam = np.interp(x, *self.line.T)
        tones = []
        for edge in (self.top, self.bottom):
            reach = np.interp(x, *edge.T) - seam
            rows = np.median([sample(photo, np.column_stack([x, seam + reach * k])) for k in (0.3, 0.4, 0.5, 0.6)], axis=0)
            rows = cv2.GaussianBlur(rows.astype(np.float32)[None], (0, 0), 3)[0]
            tones.append(np.column_stack([np.interp(at[:, 0], x, rows[:, c]) for c in range(3)]))
        tone = tones[1] * low[:, None] + tones[0] * 0.8 * (1 - low[:, None])
        tone = tone * np.array([0.98, 0.86, 0.86])  # Wet and redder than outside.
        inside = sample(grow(self.area, 1).astype(np.float32), at) * (depth < 0.03)
        hidden = smooth(0.45, 0.2, facing)
        # The dark line between closed lips belongs to the upper lip. On the lower one it would show as a stain.
        stain = (low > 0.5) * smooth(5, 1.5, -height) * smooth(0.95, 0.8, np.abs(u))
        shade = (1 - 0.55 * smooth(0.0015, 0.008, depth)) * (1 - 0.45 * smooth(0.8, 1, np.abs(u)))
        return tone * shade[:, None], inside * np.maximum(hidden, stain)
