"""Points, triangles and pictures: everything the other steps share.

Lengths are metres in the space of the scene, or pixels of the portrait. The camera of src/avatar/index.ts has no
perspective, so both belong together by one factor. Blender was not used for this: a picture is a plain array here,
and the same array is the measure, the texture and the edge of a surface."""
import cv2
import numpy as np
from scipy import ndimage, sparse

WIDTH, HEIGHT, SCALE, EYES, MIDDLE = 1334, 1179, 3000, 453, -0.006
smooth = lambda a, b, x: (lambda f: f * f * (3 - 2 * f))(np.clip((x - a) / (b - a), 0, 1))  # Falls if a > b.

def pixel(p): return np.column_stack([(p[:, 0] - MIDDLE) * SCALE + WIDTH / 2, (1.6515 - p[:, 1]) * SCALE + EYES])
def metre(q): return np.column_stack([(q[:, 0] - WIDTH / 2) / SCALE + MIDDLE, 1.6515 - (q[:, 1] - EYES) / SCALE])
def disc(r): return cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * r + 1, 2 * r + 1))
def grow(mask, r): return cv2.dilate(mask.astype(np.uint8), disc(r)).astype(bool)
def shrink(mask, r): return cv2.erode(mask.astype(np.uint8), disc(r), borderType=cv2.BORDER_REPLICATE).astype(bool)
def sample(image, q):
    """Reads an image at any points. OpenCV wants them as a picture of at most 32767 pixels a side."""
    wide = 8192
    full = np.pad(q.astype(np.float32), ((0, -len(q) % wide), (0, 0)), mode="edge").reshape(-1, wide, 2)
    read = cv2.remap(image.astype(np.float32), full[..., 0], full[..., 1], cv2.INTER_CUBIC if image.ndim == 3 else cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
    return read.reshape(-1, *image.shape[2:])[:len(q)]

def spread(values, weight):
    """Fills pixels without weight with the values around them, coarse to fine."""
    values = values.astype(np.float32).reshape(*weight.shape, -1)
    levels = [(values * weight[..., None], weight.astype(np.float32))]
    while min(levels[-1][1].shape) > 2:
        c, w = levels[-1]
        size = (max(1, (w.shape[1] + 1) // 2), max(1, (w.shape[0] + 1) // 2))
        levels.append((cv2.resize(c, size, interpolation=cv2.INTER_AREA).reshape(size[1], size[0], -1), cv2.resize(w, size, interpolation=cv2.INTER_AREA)))
    c, w = levels.pop()
    full = c / np.maximum(w, 1e-6)[..., None]
    while levels:
        c, w = levels.pop()
        up = cv2.resize(full, (w.shape[1], w.shape[0]), interpolation=cv2.INTER_LINEAR).reshape(c.shape)
        keep = np.clip(w, 0, 1)[..., None]
        full = c / np.maximum(w, 1e-6)[..., None] * keep + up * (1 - keep)
    return full if values.shape[-1] > 1 else full[..., 0]

def draw(points, triangles, values, shape, depth=None):
    """Draws triangles with interpolated values. With `depth` the nearest one wins, otherwise the last."""
    out = np.zeros((*shape, values.shape[1]), np.float32)
    near = np.full(shape, -np.inf, np.float32)
    for tri in triangles:
        a, b, c = points[tri]
        x0, y0 = np.maximum(np.floor(np.minimum(np.minimum(a, b), c)).astype(int) - 1, 0)
        x1, y1 = np.minimum(np.ceil(np.maximum(np.maximum(a, b), c)).astype(int) + 2, (shape[1], shape[0]))
        if x0 >= x1 or y0 >= y1: continue
        area = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
        if abs(area) < 1e-9: continue
        y, x = np.mgrid[y0:y1, x0:x1]
        v = ((x - a[0]) * (c[1] - a[1]) - (y - a[1]) * (c[0] - a[0])) / area
        w = ((b[0] - a[0]) * (y - a[1]) - (b[1] - a[1]) * (x - a[0])) / area
        u = 1 - v - w
        slack = -0.02 if depth is not None else -0.6 / max(1.0, np.sqrt(abs(area)))
        inside = (u >= slack) & (v >= slack) & (w >= slack)
        if not inside.any(): continue
        part = near[y0:y1, x0:x1]
        if depth is not None:
            z = u * depth[tri[0]] + v * depth[tri[1]] + w * depth[tri[2]]
            inside &= z > part
        else: z = np.zeros_like(u)
        part[inside] = z[inside]
        out[y0:y1, x0:x1][inside] = (u[..., None] * values[tri[0]] + v[..., None] * values[tri[1]] + w[..., None] * values[tri[2]])[inside]
    return out, near

def normals(p, tri):
    """Normals of a surface. Corners at the same place share one, so a seam of the texture does not show."""
    face = np.cross(p[tri[:, 1]] - p[tri[:, 0]], p[tri[:, 2]] - p[tri[:, 0]])
    _, same = np.unique(np.round(p * 2e5).astype(np.int64), axis=0, return_inverse=True)
    same = same.ravel()
    n = np.zeros((same.max() + 1, 3))
    for k in range(3): np.add.at(n, same[tri[:, k]], face)
    n = n[same]
    return n / np.maximum(np.linalg.norm(n, axis=1), 1e-12)[:, None]

def refine(tri, corner_uv, values):
    """One step of Loop subdivision for corners that share places. `values` holds everything a place carries."""
    n = len(values)
    edges = np.sort(np.vstack([tri[:, [0, 1]], tri[:, [1, 2]], tri[:, [2, 0]]]), axis=1)
    unique, which, count = np.unique(edges, axis=0, return_inverse=True, return_counts=True)
    which = which.ravel()
    opposite = np.concatenate([tri[:, 2], tri[:, 0], tri[:, 1]])
    rim = count == 1
    m = len(unique)
    row, col, val = [], [], []
    def put(r, c, v): row.append(r); col.append(c); val.append(np.broadcast_to(v, len(r)))
    for k in (0, 1): put(n + np.arange(m), unique[:, k], np.where(count == 2, 3 / 8, 1 / 2))
    inner = count[which] == 2
    put(n + which[inner], opposite[inner], 1 / 8)
    degree = np.bincount(unique.ravel(), minlength=n)
    border = np.zeros(n, bool)
    border[unique[rim].ravel()] = True
    beta = np.where(degree == 3, 3 / 16, 3 / (8 * np.maximum(degree, 1)))
    put(np.arange(n), np.arange(n), np.where(border, 3 / 4, 1 - degree * beta))
    for a, b in ((0, 1), (1, 0)):
        free = ~border[unique[:, a]]
        put(unique[free, a], unique[free, b], beta[unique[free, a]])
        put(unique[rim, a], unique[rim, b], 1 / 8)
    matrix = sparse.csr_matrix((np.concatenate(val), (np.concatenate(row), np.concatenate(col))), (n + m, n))
    total = np.asarray(matrix.sum(1)).ravel()
    values = sparse.diags(1 / total) @ matrix @ values
    t = len(tri)
    ab, bc, ca = n + which[:t], n + which[t:2 * t], n + which[2 * t:]
    a, b, c = tri.T
    ua, ub, uc = corner_uv[:, 0], corner_uv[:, 1], corner_uv[:, 2]
    uab, ubc, uca = (ua + ub) / 2, (ub + uc) / 2, (uc + ua) / 2
    tri = np.vstack([np.column_stack(x) for x in ((a, ab, ca), (ab, b, bc), (ca, bc, c), (ab, bc, ca))])
    uv = np.concatenate([np.stack(x, 1) for x in ((ua, uab, uca), (uab, ub, ubc), (uca, ubc, uc), (uab, ubc, uca))])
    return tri, uv, np.asarray(values)

def sheet(field, depth, step, origin=(0, 0)):
    """A grid of triangles wherever the field is positive, cut exactly along its edge."""
    h, w = field.shape
    ys, xs = np.arange(0, h - 1 + step, step).clip(0, h - 1), np.arange(0, w - 1 + step, step).clip(0, w - 1)
    f, z = field[np.ix_(ys, xs)], depth[np.ix_(ys, xs)]
    points, heights, lookup, triangles = [], [], {}, []
    def corner(i, j):
        if (i, j) not in lookup:
            lookup[i, j] = len(points); points.append((xs[j], ys[i])); heights.append(z[i, j])
        return lookup[i, j]
    def between(p, q):
        key = (min(p, q), max(p, q))
        if key not in lookup:
            fp, fq = f[p], f[q]
            t = fp / (fp - fq)
            lookup[key] = len(points)
            points.append((xs[p[1]] + (xs[q[1]] - xs[p[1]]) * t, ys[p[0]] + (ys[q[0]] - ys[p[0]]) * t))
            heights.append(z[p] + (z[q] - z[p]) * t)
        return lookup[key]
    for i in range(len(ys) - 1):
        for j in range(len(xs) - 1):
            cell = f[i:i + 2, j:j + 2]
            if cell.max() <= 0: continue
            for three in (((i, j), (i + 1, j), (i, j + 1)), ((i + 1, j), (i + 1, j + 1), (i, j + 1))):
                inside = [f[c] > 0 for c in three]
                ring = []
                for k in range(3):
                    p, q = three[k], three[(k + 1) % 3]
                    if inside[k]: ring.append(corner(*p))
                    if inside[k] != inside[(k + 1) % 3]: ring.append(between(p, q))
                for k in range(1, len(ring) - 1): triangles.append((ring[0], ring[k], ring[k + 1]))
    q = np.array(points, float) + origin
    return q, np.array(heights, float), np.array(triangles, int)

def facing(n, calm):
    """Turns normals towards the camera. The portrait already holds the light, the lamps of the app only add a little."""
    n = n * [1, 1, 1] + [0, 0, calm]
    return n / np.linalg.norm(n, axis=1, keepdims=True)

def distance(alpha):
    """How far each pixel lies inside the edge, in pixels. Negative outside."""
    inside = alpha > 0.5
    d = ndimage.distance_transform_edt(inside) - ndimage.distance_transform_edt(~inside)
    d = np.where(np.abs(d) <= 1.5, np.sign(d) * (np.abs(d) - 0.5) * 0.3 + (alpha - 0.5) * 0.7, d - np.sign(d) * 0.5)
    return cv2.GaussianBlur(d.astype(np.float32), (0, 0), 1.2)

def tidy(p, tri, corner_uv):
    """Splits places where the texture has a seam. Returns points, triangles, coordinates and the place of every point."""
    flat = np.column_stack([tri.ravel(), np.round(corner_uv.reshape(-1, 2) * 2 ** 14)]).astype(np.int64)
    unique, which = np.unique(flat, axis=0, return_inverse=True)
    return unique[:, 0], which.ravel().reshape(-1, 3), unique[:, 1:] / 2 ** 14

def strongest(weights):
    """The four strongest joints of every point."""
    order = np.argsort(-weights, axis=1)[:, :4]
    best = np.take_along_axis(weights, order, 1)
    best = np.round(best / best.sum(1, keepdims=True) * 255) / 255
    best[:, 0] += 1 - best.sum(1)
    return np.where(best > 0, order, 0), best
