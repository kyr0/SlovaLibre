"""Renders a base head from the camera of the app, without hair. The picture is the guide for a portrait.
blender -b --factory-startup -P guide.py -- <female|male|name of a tutor>

A tutor gets the proportions in tutors.json. They need the points of the base, which landmarks.py finds."""
import json, math, os, sys
import bpy
import numpy as np
from mathutils import Vector

here = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, here)
from fit import proportioned, spline
name = sys.argv[sys.argv.index("--") + 1]
tutor = json.load(open(f"{here}/tutors.json")).get(name)
kind = tutor["base"] if tutor else name
folder = f"{here}/work/base-{kind}"
base = json.load(open(f"{folder}/base.json"))
WIDTH, HEIGHT, SCALE = 1334, 1179, 3000  # pixels and pixels per metre of the portrait in src/avatar/index.ts
EYES, MIDDLE = 453, -0.006

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene

def material(label, image=None, color=(0.8, 0.8, 0.8), rough=0.5, skin=False):
    m = bpy.data.materials.new(label)
    m.use_nodes = True
    shader = m.node_tree.nodes["Principled BSDF"]
    shader.inputs["Roughness"].default_value = rough
    shader.inputs["Base Color"].default_value = (*color, 1)
    if image:
        node = m.node_tree.nodes.new("ShaderNodeTexImage")
        node.image = bpy.data.images.load(image)
        m.node_tree.links.new(node.outputs["Color"], shader.inputs["Base Color"])
        if label == "eyes": m.node_tree.links.new(node.outputs["Alpha"], shader.inputs["Alpha"])
    if skin:
        shader.inputs["Subsurface Weight"].default_value = 0.25
        shader.inputs["Subsurface Radius"].default_value = (0.006, 0.002, 0.001)
    return m

move, want = None, {}
if tutor:
    want = tutor["proportions"]
    found = np.array(json.load(open(f"{here}/work/guide-{kind}.png.points.json")))
    keep, goal = proportioned(found, want)
    frame = np.array([[0, 0], [WIDTH, 0], [0, HEIGHT], [WIDTH, HEIGHT], [667, 60], [420, 300], [920, 300], [667, 1000], [480, 900], [860, 900]], float)
    move = spline(np.vstack([found[keep, :2], frame]), np.vstack([goal[keep], frame]), 0.002)

def shaped(p):
    if not move: return p
    p = p.copy()
    flat = np.column_stack([(p[:, 0] - MIDDLE) * SCALE + WIDTH / 2, (1.6515 - p[:, 1]) * SCALE + EYES])
    near = (np.abs(flat[:, 0] - WIDTH / 2) < 500) & (flat[:, 1] > 0) & (flat[:, 1] < 1000)
    new = move(flat[near])
    p[near, 0] = (new[:, 0] - WIDTH / 2) / SCALE + MIDDLE
    p[near, 1] = 1.6515 - (new[:, 1] - EYES) / SCALE
    if "depth" in want:  # a nose that protrudes less
        tip = found[1, :2]
        far = np.hypot((flat[:, 0] - tip[0]) / 75, (flat[:, 1] - tip[1]) / 85)
        p[:, 2] -= np.where(p[:, 2] > 0.1, (1 - want["depth"]) * 0.022 * np.exp(-far ** 2), 0)
    return p

looks = {
    "Human": material("skin", f"{folder}/Skin.webp", rough=0.5, skin=True),
    "Human.high-poly": material("eyes", f"{folder}/Iris.webp", rough=0.1),
    "Human.knit": material("cloth", color=(0.45, 0.46, 0.48), rough=0.9),
    "Human.mindfront_eyebrows_02": material("brows", color=(0.05, 0.03, 0.02)),
    "Human.mindfront_eyelashes_02": material("lashes", color=(0.01, 0.01, 0.01)),
}
for mesh in base["meshes"]:
    if mesh["name"] not in looks: continue
    p = shaped(np.array(mesh["posed"]).reshape(-1, 3))
    tri = np.array(mesh["indices"]).reshape(-1, 3)
    uv = np.array(mesh["uv"]).reshape(-1, 2)
    data = bpy.data.meshes.new(mesh["name"])
    data.from_pydata(np.column_stack([p[:, 0], -p[:, 2], p[:, 1]]).tolist(), [], tri.tolist())
    if len(uv):
        layer = data.uv_layers.new()
        layer.data.foreach_set("uv", np.column_stack([uv[tri.ravel(), 0], 1 - uv[tri.ravel(), 1]]).ravel())
    data.shade_smooth()
    data.materials.append(looks[mesh["name"]])
    thing = bpy.data.objects.new(mesh["name"], data)
    scene.collection.objects.link(thing)
    if mesh["name"] == "Human":
        weld = thing.modifiers.new("weld", "WELD")
        weld.merge_threshold = 1e-5
        thing.modifiers.new("smooth", "SUBSURF").render_levels = 1

world = bpy.data.worlds.new("light")
scene.world = world
world.use_nodes = True
world.node_tree.nodes["Background"].inputs[0].default_value = (0.8, 0.82, 0.86, 1)
world.node_tree.nodes["Background"].inputs[1].default_value = 0.6
for power, size, at in ((9, 0.9, (-1.1, -1.4, 2.3)), (3, 1.2, (1.4, -1.3, 1.8)), (5, 0.5, (0.9, 1.1, 2.2))):
    lamp = bpy.data.lights.new("lamp", "AREA")
    lamp.energy, lamp.size = power * 2.2, size
    thing = bpy.data.objects.new("lamp", lamp)
    thing.location = at
    thing.rotation_euler = (Vector((0, 0, 1.6)) - thing.location).to_track_quat("-Z", "Y").to_euler()
    scene.collection.objects.link(thing)

camera = bpy.data.cameras.new("camera")
camera.type = "ORTHO"
camera.ortho_scale = WIDTH / SCALE
thing = bpy.data.objects.new("camera", camera)
thing.location = (MIDDLE, -1.2, 1.6515 - (HEIGHT / 2 - EYES) / SCALE)
thing.rotation_euler = (math.pi / 2, 0, 0)
scene.collection.objects.link(thing)
scene.camera = thing
scene.render.engine = "CYCLES"
scene.cycles.samples = 64
scene.cycles.use_denoising = True
prefs = bpy.context.preferences.addons["cycles"].preferences
prefs.compute_device_type = "METAL"
prefs.get_devices()
for device in prefs.devices: device.use = True
scene.cycles.device = "GPU"
scene.render.resolution_x, scene.render.resolution_y = WIDTH, HEIGHT
scene.view_settings.view_transform = "Standard"
scene.render.filepath = f"{here}/work/guide-{name}.png"
bpy.ops.render.render(write_still=True)
