// Mega menu behaviour check. Usage: node qa/menu-check.mjs <outdir>
import { chromium } from "playwright";
const out = process.argv[2];
const base = "http://localhost:3200";
const b = await chromium.launch();
const res = {};
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
const p = await ctx.newPage();
const errs = [];
p.on("pageerror", (e) => errs.push(e.message));
p.on("console", (m) => m.type() === "error" && errs.push(m.text()));
await p.goto(base + "/", { waitUntil: "networkidle" });
await p.waitForTimeout(1500);
const panelOpen = () => p.evaluate(() => !document.getElementById("mega-panel").inert);
const trig = (n) => p.getByRole("button", { name: n, exact: true });
// hover
await trig("Find care").hover();
await p.waitForTimeout(400);
res.hoverOpens = await panelOpen();
res.ariaExpanded = await trig("Find care").getAttribute("aria-expanded");
await p.screenshot({ path: `${out}/mega-care.png` });
await trig("Approaches").hover();
await p.waitForTimeout(400);
await p.screenshot({ path: `${out}/mega-approaches.png` });
await trig("Team").hover();
await p.waitForTimeout(400);
await p.screenshot({ path: `${out}/mega-team.png` });
// move into panel and stay open
await p.mouse.move(720, 400, { steps: 8 });
await p.waitForTimeout(400);
res.staysOpenInPanel = await panelOpen();
// leave
await p.mouse.move(720, 880, { steps: 4 });
await p.waitForTimeout(500);
res.leaveCloses = !(await panelOpen());
// keyboard: click toggles, Escape returns focus
await trig("Approaches").focus();
await p.keyboard.press("Enter");
await p.waitForTimeout(300);
res.enterOpens = await panelOpen();
await p.keyboard.press("Tab");
res.tabIntoPanel = await p.evaluate(() => document.getElementById("mega-panel").contains(document.activeElement));
await p.keyboard.press("Shift+Tab");
res.shiftTabBack = await p.evaluate(() => document.activeElement?.textContent?.trim());
await p.keyboard.press("Tab");
await p.keyboard.press("Escape");
await p.waitForTimeout(300);
res.escCloses = !(await panelOpen());
res.focusBack = await p.evaluate(() => document.activeElement?.textContent?.trim());
// closed panel not in tab order
await trig("Team").focus();
await p.keyboard.press("Tab");
res.closedSkipped = await p.evaluate(() => !document.getElementById("mega-panel").contains(document.activeElement));
// click outside
await trig("Find care").click();
await p.waitForTimeout(200);
await p.mouse.click(100, 850);
await p.waitForTimeout(300);
res.outsideCloses = !(await panelOpen());
// navigate via menu
await p.mouse.move(0, 0);
await trig("Approaches").click();
await p.waitForTimeout(300);
await p.locator("#mega-panel").getByRole("link", { name: /Trauma and EMDR/ }).first().click();
await p.waitForURL("**/services/trauma-and-emdr/");
await p.waitForTimeout(500);
res.routeCloses = !(await panelOpen());
// team filter in place
await p.goto(base + "/team/", { waitUntil: "networkidle" });
await p.waitForTimeout(800);
const count = () => p.evaluate(() => document.querySelectorAll("main a[href^='/team/'][href$='/']").length);
const before = await count();
await trig("Team").click();
await p.waitForTimeout(300);
await p.locator("#mega-panel").getByRole("link", { name: "Who is taking new clients" }).click();
await p.waitForTimeout(600);
res.teamFilter = { url: p.url(), before, after: await count(), closed: !(await panelOpen()) };
// hide on scroll
await p.goto(base + "/", { waitUntil: "networkidle" });
await p.mouse.wheel(0, 1200); await p.waitForTimeout(700);
res.hiddenOnDown = await p.evaluate(() => document.querySelector("header > div > div").getBoundingClientRect().bottom < 0);
await p.mouse.wheel(0, -300); await p.waitForTimeout(700);
res.shownOnUp = await p.evaluate(() => document.querySelector("header > div > div").getBoundingClientRect().top >= 0);
await p.screenshot({ path: `${out}/header-light.png` });
await trig("Find care").click(); await p.waitForTimeout(400);
await p.screenshot({ path: `${out}/mega-care-light.png` });
// mobile
const m = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
const mp = await m.newPage();
await mp.goto(base + "/", { waitUntil: "networkidle" });
await mp.getByRole("button", { name: "Open menu" }).click();
await mp.waitForTimeout(300);
await mp.locator("#mobile-menu summary", { hasText: "Find care" }).click();
await mp.waitForTimeout(300);
await mp.screenshot({ path: `${out}/mobile-menu.png` });
res.mobileGroupOpen = await mp.locator("#mobile-menu details").first().evaluate((d) => d.open);
res.mobileMegaHidden = await mp.evaluate(() => getComputedStyle(document.getElementById("mega-panel")).display === "none");
res.errors = errs;
console.log(JSON.stringify(res, null, 1));
await b.close();
