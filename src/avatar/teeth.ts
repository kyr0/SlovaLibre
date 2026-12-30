import { Mesh, type MeshStandardMaterial, type Object3D } from "three"

/** Bright, even teeth. The texture is grey with dark lines between the teeth. The gums stay red.
 * `lift` raises the upper row in metres. */
export function whiten(model: Object3D, lift: number) {
  let mesh!: Mesh
  model.traverse((object) => {
    if (object instanceof Mesh && object.material.name === "Human.teeth_base") mesh = object
  })
  if (lift) raise(mesh, lift)
  const teeth = mesh.material as MeshStandardMaterial
  teeth.roughness = 0.5
  teeth.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader
      .replace(
        "#include <map_fragment>",
        `#include <map_fragment>
        float gum = smoothstep(0.45, 0.65, 1.0 - diffuseColor.g / max(diffuseColor.r, 0.001)) * smoothstep(0.03, 0.1, diffuseColor.r);
        diffuseColor.rgb = mix(vec3(0.62, 0.6, 0.565), diffuseColor.rgb * vec3(1.25, 0.85, 0.8), gum);`,
      )
      .replace(
        "#include <emissivemap_fragment>",
        `#include <emissivemap_fragment>
        totalEmissiveRadiance += vec3(0.06) * (1.0 - gum);`,
      )
  }
}

/** The lower row moves with the jaw and stays. */
function raise(mesh: Mesh, lift: number) {
  const position = mesh.geometry.attributes.position
  const jaw = mesh.geometry.morphAttributes.position![mesh.morphTargetDictionary!.jawOpen]
  let most = 0
  for (let i = 0; i < jaw.count; i++) most = Math.max(most, -jaw.getY(i))
  for (let i = 0; i < position.count; i++) {
    const upper = 1 - Math.min(1, Math.max(0, (-2 * jaw.getY(i)) / most))
    position.setY(i, position.getY(i) + lift * upper)
  }
  position.needsUpdate = true
}
