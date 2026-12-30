/** Run the built server on a supported Bun. */
import "./bun-version"
import { resolve } from "node:path"

await import(resolve("dist/server.js"))
