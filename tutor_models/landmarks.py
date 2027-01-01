# /// script
# requires-python = ">=3.10,<3.13"
# dependencies = ["mediapipe==0.10.21", "numpy<2", "pillow"]
# ///
"""Finds 478 points of the face in each picture and writes them beside it: <picture>.points.json, in pixels."""
import json, sys
import mediapipe as mp
import numpy as np
from PIL import Image

mesh = mp.solutions.face_mesh.FaceMesh(static_image_mode=True, refine_landmarks=True, max_num_faces=1, min_detection_confidence=0.3)
for path in sys.argv[1:]:
    picture = Image.open(path).convert("RGBA")
    flat = Image.new("RGBA", picture.size, (190, 192, 198, 255))
    flat.alpha_composite(picture)
    found = mesh.process(np.array(flat.convert("RGB")))
    if not found.multi_face_landmarks: raise SystemExit(f"{path}: no face found")
    w, h = picture.size
    p = np.array([[q.x * w, q.y * h, q.z * w] for q in found.multi_face_landmarks[0].landmark])
    json.dump(p.round(2).tolist(), open(path + ".points.json", "w"))
    d = lambda a, b: float(np.hypot(*(p[a] - p[b])[:2]))
    size = {"eyes": d(468, 473), "nose": d(129, 358), "mouth": d(61, 291), "inner": d(133, 362), "face": d(234, 454), "length": d(168, 152), "jaw": d(172, 397), "nose length": d(168, 2)}
    print(path.split("/")[-1], {k: round(v, 1) for k, v in size.items()}, {k: round(v / size["face"], 3) for k, v in size.items()})
