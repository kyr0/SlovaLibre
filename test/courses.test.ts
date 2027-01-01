import { expect, test } from "bun:test"
import { courses } from "../src/courses/chosen"

// The app holds one course at a time, so each one is checked in a process of its own.
test.concurrent.each(Object.keys(courses))("the course %s is complete", async (language) => {
  const run = Bun.spawn(["bun", "scripts/check-course.ts", language], { stdout: "pipe", stderr: "pipe" })
  const [found, failed] = await Promise.all([new Response(run.stdout).text(), new Response(run.stderr).text()])
  expect(found + failed).toEndWith("is complete.\n")
  expect(await run.exited).toBe(0)
}, 60_000)
