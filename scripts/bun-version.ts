/** Import first: on an older Bun, whose Bun.Archive cannot read the vendored archives, rerun the script with mise's pinned Bun. */
import { homedir } from "node:os"
import { delimiter, dirname, join } from "node:path"

if (!Bun.semver.satisfies(Bun.version, ">=1.5.0")) {
  const mise = Bun.which("mise") ?? Bun.which(join(homedir(), ".local/bin/mise"))
  const found = mise && Bun.spawnSync([mise, "where", "bun"], { stderr: "ignore" })
  const home = found && found.success ? found.stdout.toString().trim() : ""
  const pinned = home && Bun.which(join(home, "bin/bun"))
  // The marker stops a loop when mise resolves to another old version.
  if (!pinned || process.env.VOLNA_BUN_RERUN) {
    console.error(`SlovaLibre needs Bun 1.5.0 or newer; this is ${Bun.version} (${process.execPath}).`)
    console.error("With mise, run `mise install` here and try again. Otherwise update Bun.")
    process.exit(1)
  }
  const child = Bun.spawn([pinned, ...process.argv.slice(1)], {
    env: { ...process.env, VOLNA_BUN_RERUN: "1", PATH: dirname(pinned) + delimiter + process.env.PATH },
    stdio: ["inherit", "inherit", "inherit"],
  })
  // Ctrl+C reaches the child through the terminal; wait for its clean exit. SIGTERM must be passed on.
  process.on("SIGINT", () => {})
  process.on("SIGTERM", () => child.kill("SIGTERM"))
  process.exit(await child.exited)
}
