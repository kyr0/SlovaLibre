import { expect, test } from "bun:test"
import { licenses } from "../src/licenses"

const plain = (name: string) => name.toLowerCase().replace(/[^a-z0-9]/g, "")

test("the settings name every package that the build contains", async () => {
  const names = licenses.flatMap(({ entries }) => entries.map(({ name }) => plain(name)))
  const listed = (name: string) => names.some((other) => plain(name).startsWith(other) || other.startsWith(plain(name)))
  const packages = new Set<string>()
  const { metafile } = await Bun.build({
    entrypoints: ["src/app.ts", "src/local-data.ts", "src/local/kartoffel/worker.ts"],
    target: "browser",
    external: ["node:*"],
    metafile: true,
  })
  for (const { inputs } of Object.values(metafile!.outputs))
    for (const [path, { bytesInOutput }] of Object.entries(inputs)) {
      // package.json installs the runtime of the voices under a name of its own.
      const name = path.split("node_modules/").at(-1)!.match(/^(@[^/]+\/)?[^/]+/)![0].replace("ort-speech", "onnxruntime-web")
      if (path.includes("node_modules/") && bytesInOutput) packages.add(name)
    }
  expect(packages.size).toBeGreaterThan(18)
  expect([...packages].filter((name) => !listed(name))).toEqual([])
})
