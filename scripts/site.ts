import { resolve, sep } from "node:path"

/** Answers a request itself, or leaves it to the files. */
type Extra = (path: string) => Response | undefined | Promise<Response | undefined>
type Options = { root: string; port: number; /** Path of the site on its host, with a slash at both ends. */ base?: string; extra?: Extra }

/**
 * Serve a folder the way GitHub Pages does: files and nothing else. Only this computer can reach it.
 * VERIFIED: Pages answers a missing file with 404 and adds the slash to the address of a folder. It keeps files for ten
 * minutes. Here the browser asks every time, so that a new build shows at once.
 */
export function serveSite({ root, port, base = "/", extra }: Options) {
  const folder = resolve(root)
  const missing = () => new Response("Not found\n", { status: 404 })
  return Bun.serve({
    hostname: "127.0.0.1",
    port,
    // The reload channel of the development server stays open.
    idleTimeout: 0,
    async fetch(req) {
      if (req.method !== "GET" && req.method !== "HEAD") return new Response(null, { status: 405 })
      const { pathname } = new URL(req.url)
      if (pathname + "/" === base) return Response.redirect(base, 301)
      if (!pathname.startsWith(base)) return missing()
      const own = await extra?.(pathname)
      if (own) return own
      let path: string
      try {
        path = resolve(folder, decodeURIComponent(pathname.slice(base.length)))
      } catch {
        return missing()
      }
      // An encoded slash could otherwise lead out of the folder.
      if (path !== folder && !path.startsWith(folder + sep)) return missing()
      const headers = { "cache-control": "no-cache" }
      if (pathname.endsWith("/")) {
        const index = Bun.file(path + "/index.html")
        return (await index.exists()) ? new Response(index, { headers }) : missing()
      }
      const file = Bun.file(path)
      if (await file.exists()) return new Response(file, { headers })
      return (await Bun.file(path + "/index.html").exists()) ? Response.redirect(pathname + "/", 301) : missing()
    },
  })
}
