"""Smooth moves of the plane that carry given points to new places (thin plate splines)."""
import numpy as np

def _kernel(a, b):
    d = ((a[:, None] - b[None]) ** 2).sum(-1)
    return d * np.log(np.maximum(d, 1e-12)) / 2

def spline(source, target, soft=0.0):
    """Returns f(points) -> points. `soft` allows small errors at the given points, for all or for each,
    and so keeps the move smooth."""
    middle, size = source.mean(0), source.std()
    s, t = (source - middle) / size, (target - middle) / size
    n = len(s)
    left = np.zeros((n + 3, n + 3))
    left[:n, :n] = _kernel(s, s) + np.diag(np.broadcast_to(soft, n))
    left[:n, n:] = np.column_stack([np.ones(n), s])
    left[n:, :n] = left[:n, n:].T
    weights = np.linalg.solve(left, np.vstack([t - s, np.zeros((3, 2))]))
    def move(points):
        points = np.asarray(points, float)
        out = np.empty_like(points)
        for i in range(0, len(points), 4000):
            q = (points[i:i + 4000] - middle) / size
            with np.errstate(all="ignore"):  # Apple's library for matrices reports errors that are none.
                out[i:i + 4000] = (q + np.column_stack([_kernel(q, s), np.ones(len(q)), q]) @ weights) * size + middle
        if not np.isfinite(out).all(): raise ValueError("The move of the face is not finite")
        return out
    return move

# Numbers of the points in the face mesh of MediaPipe.
NOSE = [1, 2, 4, 5, 19, 44, 45, 48, 49, 59, 60, 64, 75, 79, 94, 97, 98, 99, 102, 115, 125, 129, 131, 141, 166, 218, 219, 220, 235, 237, 238, 239, 240, 241, 242, 250,
        274, 275, 278, 279, 289, 290, 294, 305, 309, 326, 327, 328, 331, 344, 354, 358, 360, 370, 392, 438, 439, 440, 455, 457, 458, 459, 460, 461, 462]
BRIDGE = [6, 122, 168, 174, 188, 193, 195, 196, 197, 236, 351, 399, 412, 417, 419, 456, 3, 51, 281, 248]
LIPS = [0, 11, 12, 13, 14, 15, 16, 17, 37, 38, 39, 40, 41, 42, 61, 62, 72, 73, 74, 76, 77, 78, 80, 81, 82, 84, 85, 86, 87, 88, 89, 90, 91, 95, 96, 146, 178, 179, 180, 181, 183, 184, 185, 191,
        267, 268, 269, 270, 271, 272, 291, 292, 302, 303, 304, 306, 307, 308, 310, 311, 312, 314, 315, 316, 317, 318, 319, 320, 321, 324, 325, 375, 402, 403, 404, 405, 407, 408, 409, 415]
RIGHT_EYE = [7, 22, 23, 24, 25, 26, 27, 28, 29, 30, 33, 56, 110, 112, 130, 133, 144, 145, 153, 154, 155, 157, 158, 159, 160, 161, 163, 173, 190, 226, 243, 246, 247, 468, 469, 470, 471, 472,
             46, 52, 53, 55, 63, 65, 66, 70, 105, 107, 221, 222, 223, 224, 225]
LEFT_EYE = [249, 252, 253, 254, 255, 256, 257, 258, 259, 260, 263, 286, 339, 341, 359, 362, 373, 374, 380, 381, 382, 384, 385, 386, 387, 388, 390, 398, 414, 446, 463, 466, 467, 473, 474, 475, 476, 477,
            276, 282, 283, 285, 293, 295, 296, 300, 334, 336, 441, 442, 443, 444, 445]
JAW = [58, 172, 136, 150, 149, 176, 148, 152, 377, 400, 378, 379, 365, 397, 288, 132, 361]
OVAL = [10, 338, 297, 332, 284, 251, 389, 356, 454, 323, 361, 288, 397, 365, 379, 378, 400, 377, 152, 148, 176, 149, 150, 136, 172, 58, 132, 93, 234, 127, 162, 21, 54, 103, 67, 109]

def proportioned(points, want):
    """Moves the points of a face so that its parts have the wanted size, relative to the size they have now."""
    p = points[:, :2].copy()
    middle = p[[10, 152, 1, 168], 0].mean()
    top, chin = p[168, 1], p[152, 1]
    rest = np.setdiff1d(np.arange(len(p)), NOSE + BRIDGE + LIPS + RIGHT_EYE + LEFT_EYE + OVAL)
    apart = (want.get("eyes", 1) - 1) * (p[473, 0] - p[468, 0]) / 2
    p[LEFT_EYE, 0] += apart
    p[RIGHT_EYE, 0] -= apart
    p[NOSE, 0] = middle + (p[NOSE, 0] - middle) * want.get("nose", 1)
    p[BRIDGE, 0] = middle + (p[BRIDGE, 0] - middle) * want.get("bridge", 1)
    p[LIPS, 0] = middle + (p[LIPS, 0] - middle) * want.get("mouth", 1)
    line = p[[13, 14], 1].mean()
    p[LIPS, 1] = line + (p[LIPS, 1] - line) * want.get("lips", 1)
    p[JAW, 0] = middle + (p[JAW, 0] - middle) * (1 + (want.get("jaw", 1) - 1) * np.clip((p[JAW, 1] - top) / (chin - top) * 1.6 - 0.3, 0, 1))
    low = p[:, 1] > top
    p[low, 1] = top + (p[low, 1] - top) * want.get("length", 1)
    keep = np.setdiff1d(np.arange(len(p)), rest)  # The points between the parts follow.
    return keep, p
