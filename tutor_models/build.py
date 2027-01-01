# /// script
# requires-python = ">=3.10,<3.14"
# dependencies = ["numpy<2.3", "opencv-python-headless", "scipy", "pillow", "pymatting"]
# ///
"""Turns a base head and a portrait into a talking 3D tutor: build.py <name>...

The head of the base is refined and moved until its face lies on the face of the portrait. All expressions move along.
The portrait then colours the surfaces that the camera sees, and hidden surfaces continue these colours. Hair and clothes
are surfaces of their own with the depth of the body below them. Writes work/<name>/raw.glb, which pack.ts compresses."""
import json, os, sys
from types import SimpleNamespace
import cv2
import numpy as np
from fit import spline
from glb import Glb
from head import eyes, mouth, skin
from surface import HEIGHT, WIDTH, metre, pixel, smooth
from worn import clothes, hair

here = os.path.dirname(os.path.abspath(__file__))

def build(name):
    print(name)
    tutor = json.load(open(f"{here}/tutors.json"))[name]
    base = json.load(open(f"{here}/work/base-{tutor['base']}/base.json"))
    part = {m["name"]: m for m in base["meshes"]}
    folder = f"{here}/work/{name}"
    read = lambda file, flag=cv2.IMREAD_COLOR: cv2.imread(f"{folder}/{file}.png", flag)
    photo = cv2.imread(f"{here}/portraits/{name}.png")[..., ::-1].astype(np.float32)
    layer = {k: read(k, cv2.IMREAD_GRAYSCALE).astype(np.float32) / 255 for k in ("all", "hair", "cloth", "skin")}
    color = {k: read(k + "-color")[..., ::-1].astype(np.float32) for k in ("all", "hair", "cloth", "skin")}
    before = np.array(json.load(open(f"{here}/work/guide-{tutor['base']}.png.points.json")))[:, :2]
    face = np.array(json.load(open(f"{here}/portraits/{name}.png.points.json")))[:, :2]

    # The move that lays the face of the base on the face of the portrait.
    pairs = np.array(tutor.get("pairs", []), float).reshape(-1, 2, 2)
    still = np.array([[0, 0], [WIDTH, 0], [0, HEIGHT], [WIDTH, HEIGHT], [667, 20], [330, 250], [1004, 250], [667, 1120], [380, 1000], [950, 1000]], float)
    # Closed lips touch. The points of the face mesh leave a gap of a pixel or two.
    face_goal = face.copy()
    for up, down in zip([78, 191, 80, 81, 82, 13, 312, 311, 310, 415, 308], [78, 95, 88, 178, 87, 14, 317, 402, 318, 324, 308]):
        line = (face[up, 1] + face[down, 1]) / 2
        if up != down: face_goal[up, 1], face_goal[down, 1] = line + 1.1, line - 1.1
    firm = np.full(len(before) + len(still) + len(pairs), 0.003)
    firm[[78, 191, 80, 81, 82, 13, 312, 311, 310, 415, 308, 95, 88, 178, 87, 14, 317, 402, 318, 324]] = 1e-5
    bend = spline(np.vstack([before, still, pairs[:, 0]]), np.vstack([face_goal, still, pairs[:, 1]]), firm)
    nose = before[1]
    def move(p):
        q = pixel(p)
        near = (np.abs(q[:, 0] - WIDTH / 2) < 420) & (q[:, 1] > -50) & (q[:, 1] < 1150)
        p = p.copy()
        p[near, :2] = metre(bend(q[near]))
        if "depth" in tutor["proportions"]:
            far = np.hypot((q[:, 0] - nose[0]) / 75, (q[:, 1] - nose[1]) / 85)
            p[:, 2] -= (1 - tutor["proportions"]["depth"]) * 0.022 * np.exp(-far ** 2) * smooth(0.06, 0.11, p[:, 2])
        return p
    def moved(p, morphs):
        new = move(p)
        return new, {k: move(p + d) - new for k, d in morphs.items()}
    arrays = lambda m: (np.array(m["position"]).reshape(-1, 3), np.array(m["indices"]).reshape(-1, 3), np.array(m["uv"]).reshape(-1, 2), np.array(m["joints"]).reshape(-1, 4).astype(int),
                        np.array(m["weights"]).reshape(-1, 4), {k: np.array(v).reshape(-1, 3) for k, v in m["morphs"].items()})
    glb = Glb(base)
    t = SimpleNamespace(**{key: value for key, value in locals().items()}, here=here)
    for step in (skin, eyes, mouth, clothes, hair): step(t)
    glb.write(f"{folder}/raw.glb")
    print(f"  raw.glb: {os.path.getsize(f'{folder}/raw.glb') // 1024} KB")

for name in sys.argv[1:]: build(name)
