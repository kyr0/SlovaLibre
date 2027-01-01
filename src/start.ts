/**
 * Starts the app or the workbook once the course and the language of the learner are there.
 * VERIFIED: Both load with a top-level await. If several modules import such a module at once, Safari may run them before it is
 * done (WebKit bug 242740). Here only this file waits for it, and everything else finds it complete.
 */
await import("./i18n")
await (document.body.classList.contains("book") ? import("./workbook") : import("./app"))
export {}
