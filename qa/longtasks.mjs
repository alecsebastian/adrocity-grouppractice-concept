// Sum of long-task time beyond 50ms (a TBT proxy) under 4x CPU throttle, median of 5 loads.
// Usage: BASE=http://localhost:3201 node qa/longtasks.mjs
import { chromium } from "playwright";
const base = process.env.BASE ?? "http://localhost:3201";
const b = await chromium.launch();
for (const r of (process.argv[2] ? process.argv[2].split(",") : ["/", "/team/", "/team/maya-okafor/", "/services/trauma-and-emdr/", "/get-started/"])) {
  const runs = [];
  for (let i = 0; i < 5; i++) {
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
    await ctx.addInitScript(() => {
      window.__lt = [];
      new PerformanceObserver((l) => l.getEntries().forEach((e) => window.__lt.push(e.duration))).observe({ type: "longtask", buffered: true });
    });
    const p = await ctx.newPage();
    const cdp = await ctx.newCDPSession(p);
    await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
    await p.goto(base + r, { waitUntil: "load" });
    await p.waitForTimeout(Number(process.env.WAIT ?? 4000));
    runs.push(await p.evaluate(() => Math.round(window.__lt.reduce((s, d) => s + Math.max(0, d - 50), 0))));
    await ctx.close();
  }
  runs.sort((x, y) => x - y);
  console.log(r.padEnd(30), "blocking ms median", runs[2], "runs", runs.join(","));
}
await b.close();
