"""Writes a model as one glTF file with the bones of a base head.

Blender's exporter was rejected: it renames and reorders shapes and joints, and the app needs the same ones in every model."""
import io, json, struct
import numpy as np
from PIL import Image
from surface import normals

class Glb:
    """Collects the parts of a model in one file. Positions are rounded, so that they compress well."""
    def __init__(self, base):
        self.base, self.bin = base, io.BytesIO()
        keep = base["joints"] + [i for i, n in enumerate(base["nodes"]) if n["name"] == "Armature"]
        number = {old: new for new, old in enumerate(keep)}
        nodes = []
        for old in keep:
            node = dict(base["nodes"][old])
            node["children"] = [number[c] for c in node.get("children", []) if c in number]
            if not node["children"]: del node["children"]
            nodes.append(node)
        self.worlds = np.array(base["worlds"]).reshape(-1, 4, 4).transpose(0, 2, 1)
        self.number, self.old = number, {base["nodes"][i]["name"]: i for i in keep}
        self.json = {"asset": {"version": "2.0", "generator": "SlovaLibre tutor_models"}, "scene": 0, "scenes": [{"name": "Scene", "nodes": [number[i] for i in base["roots"]]}],
                     "nodes": nodes, "accessors": [], "bufferViews": [], "meshes": [], "materials": [], "images": [], "textures": [],
                     "samplers": [{"magFilter": 9729, "minFilter": 9987, "wrapS": 33071, "wrapT": 33071}]}
        inverse = np.linalg.inv(self.worlds[base["joints"]]).transpose(0, 2, 1).reshape(-1, 16)
        self.json["skins"] = [{"name": "Armature", "joints": [number[i] for i in base["joints"]], "inverseBindMatrices": self.accessor(inverse, "MAT4")}]
    def view(self, data):
        self.bin.write(b"\0" * (-self.bin.tell() % 4))
        self.json["bufferViews"].append({"buffer": 0, "byteOffset": self.bin.tell(), "byteLength": len(data)})
        self.bin.write(data)
        return len(self.json["bufferViews"]) - 1
    def accessor(self, values, kind, code=5126, bounds=False):
        values = np.ascontiguousarray(values, {5126: np.float32, 5125: np.uint32, 5123: np.uint16, 5121: np.uint8}[code])
        entry = {"bufferView": self.view(values.tobytes()), "componentType": code, "count": len(values), "type": kind}
        if bounds: entry |= {"min": values.min(0).tolist(), "max": values.max(0).tolist()}
        self.json["accessors"].append(entry)
        return len(self.json["accessors"]) - 1
    def texture(self, name, picture, quality):
        data = io.BytesIO()
        Image.fromarray(picture).save(data, "WEBP", quality=quality, method=6, exact=True, alpha_quality=95)
        self.json["images"].append({"name": name, "mimeType": "image/webp", "bufferView": self.view(data.getvalue())})
        self.json["textures"].append({"sampler": 0, "extensions": {"EXT_texture_webp": {"source": len(self.json["images"]) - 1}}})
        print(f"  {name}: {picture.shape[1]}x{picture.shape[0]}, {len(data.getvalue()) // 1024} KB")
        return len(self.json["textures"]) - 1
    def material(self, name, texture=None, own=0.39, glow=0.63, rough=0.91, color=(1, 1, 1), double=True, **more):
        """`glow` shows the light of the portrait as it is, `own` lets the lamps of the app add their share."""
        entry = {"name": name, "doubleSided": double, "pbrMetallicRoughness": {"metallicFactor": 0, "roughnessFactor": rough, "baseColorFactor": [*(own * np.array(color)).tolist(), 1]}, "emissiveFactor": (glow * np.array(color)).tolist(), **more}
        if texture is not None:
            entry["pbrMetallicRoughness"]["baseColorTexture"] = {"index": texture}
            if glow: entry["emissiveTexture"] = {"index": texture}
        self.json["materials"].append(entry)
        return len(self.json["materials"]) - 1
    def mesh(self, name, p, tri, material, uv=None, joints=None, weights=None, morphs=None, parent=None, normal=None, shade=None):
        grid = lambda x, k=2 ** 16: np.round(np.asarray(x, float) * k) / k
        n = normals(p, tri) if normal is None else normal
        node = {"name": name}
        if parent:
            inverse = np.linalg.inv(self.worlds[self.old[parent]])
            node["matrix"] = inverse.T.ravel().tolist()
        attributes = {"POSITION": self.accessor(grid(p), "VEC3", bounds=True), "NORMAL": self.accessor(grid(n, 256), "VEC3")}
        if uv is not None: attributes["TEXCOORD_0"] = self.accessor(grid(uv, 2 ** 14), "VEC2")
        if shade is not None: attributes["COLOR_0"] = self.accessor(grid(np.column_stack([shade] * 3), 256), "VEC3")
        if joints is not None:
            attributes["JOINTS_0"] = self.accessor(joints, "VEC4", 5121)
            attributes["WEIGHTS_0"] = self.accessor(weights, "VEC4")
            node["skin"] = 0
        part = {"attributes": attributes, "material": material, "indices": self.accessor(tri.reshape(-1, 1), "SCALAR", 5125 if len(p) > 65535 else 5123)}
        entry = {"name": name, "primitives": [part]}
        if morphs:
            part["targets"] = [{"POSITION": self.accessor(grid(d, 2 ** 17), "VEC3", bounds=True)} for d in morphs.values()]
            entry |= {"weights": [0] * len(morphs), "extras": {"targetNames": list(morphs)}}
        self.json["meshes"].append(entry)
        node["mesh"] = len(self.json["meshes"]) - 1
        self.json["nodes"].append(node)
        home = self.json["nodes"][self.number[self.old[parent]]].setdefault("children", []) if parent else self.json["scenes"][0]["nodes"]
        home.append(len(self.json["nodes"]) - 1)
        print(f"  {name}: {len(p)} points, {len(tri)} triangles")
    def write(self, path):
        self.json["buffers"] = [{"byteLength": self.bin.tell()}]
        self.json["extensionsUsed"] = self.json["extensionsRequired"] = ["EXT_texture_webp"]
        text = json.dumps(self.json, separators=(",", ":"), ensure_ascii=False).encode()
        text += b" " * (-len(text) % 4)
        data = self.bin.getvalue() + b"\0" * (-self.bin.tell() % 4)
        with open(path, "wb") as file:
            file.write(struct.pack("<4sII", b"glTF", 2, 28 + len(text) + len(data)) + struct.pack("<I4s", len(text), b"JSON") + text + struct.pack("<I4s", len(data), b"BIN\0") + data)
