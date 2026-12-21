// Functional checks of the live features. Prints PASS/FAIL lines and saves state screenshots.
import { chromium } from "playwright";
const base = process.env.BASE ?? "http://localhost:3100";
const out = "qa/screens/flows";
import fs from "node:fs";
fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
const ok = (c, m) => console.log(c ? "PASS" : "FAIL", m);
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));

// 1. Matcher end to end
await page.goto(base + "/get-started/?poster", { waitUntil: "networkidle" });
await page.getByRole("button", { name: "Next" }).click();
ok(await page.getByText("Pick at least one").isVisible(), "matcher step 1 validation message");
await page.getByText("I worry a lot, or I get panicky").click();
await page.getByText("Something happened that I keep coming back to").click();
await page.getByRole("button", { name: "Next" }).click();
await page.getByText("Me", { exact: true }).click();
await page.getByRole("button", { name: "Next" }).click();
await page.getByText("Video", { exact: true }).click();
await page.getByRole("button", { name: "Next" }).click();
await page.getByLabel("Insurance").selectOption("cigna");
await page.getByText("Weekday afternoons").click();
await page.getByRole("button", { name: "See my matches" }).click();
await page.waitForTimeout(800);
const names1 = await page.locator("li p.t-h3").allTextContents();
ok(names1.length === 3, `matcher returns 3 results: ${names1.join(" | ")}`);
await page.screenshot({ path: `${out}/matcher-results.png` });
await page.getByText("Soonest openings").click();
await page.waitForTimeout(900);
const names2 = await page.locator("li p.t-h3").allTextContents();
console.log("     soonest order:", names2.join(" | "));
await page.getByRole("button", { name: /^Request / }).first().click();
await page.getByRole("button", { name: "Send request" }).click();
ok(await page.getByRole("alert").first().isVisible(), "consult form shows error summary");
await page.screenshot({ path: `${out}/consult-errors.png` });
await page.getByLabel("Your name").fill("Jordan Ellis");
await page.getByLabel("Email address").fill("jordan@example.com");
await page.getByText("Midday").click();
await page.getByRole("button", { name: "Send request" }).click();
await page.waitForSelector("text=Your request is in", { timeout: 5000 });
ok(true, "consult confirmation shown");
ok(await page.evaluate(() => document.activeElement?.textContent?.includes("Thanks")), "focus moved to confirmation heading");
await page.screenshot({ path: `${out}/consult-done.png` });

// 2. Insurance checker
await page.goto(base + "/?poster", { waitUntil: "networkidle" });
const combo = page.getByRole("combobox");
await combo.fill("blue");
await page.waitForTimeout(200);
ok(await page.getByRole("option", { name: /Blue Cross NC/ }).isVisible(), "insurance type-ahead shows Blue Cross");
await combo.press("ArrowDown");
await combo.press("Enter");
ok(await page.getByText("is typically in network").isVisible(), "in-network result");
await combo.fill("medicaid");
await combo.press("ArrowDown");
await combo.press("Enter");
ok(await page.getByText("typically out of network").isVisible(), "out-of-network result");
await combo.fill("zzzz");
await combo.press("Enter");
ok(await page.getByText("We did not find that plan").isVisible(), "no-match state");

// 3. Availability slot prefill on home
const slot = page.getByRole("button", { name: /^Request .* with Maya$/ }).first();
await slot.scrollIntoViewIfNeeded();
await slot.click();
await page.waitForTimeout(1200);
ok(await page.getByText(/Requested time:/).isVisible(), "slot click prefills consult form");
await page.screenshot({ path: `${out}/slot-prefill.png` });

// 4. Crisis panel
await page.evaluate(() => window.scrollTo(0, 0));
await page.getByRole("button", { name: "Need help now?" }).click();
ok(await page.locator("#help-panel").isVisible(), "crisis panel opens");
await page.keyboard.press("Escape");
ok(!(await page.locator("#help-panel").isVisible()), "crisis panel closes on Escape");

// 5. Directory filters and URL sync
await page.goto(base + "/team/?lang=Spanish&poster", { waitUntil: "networkidle" });
await page.waitForTimeout(600);
let status = await page.getByRole("status").filter({ hasText: "clinicians" }).textContent();
ok(/2 of 9/.test(status), `URL filter applied: ${status}`);
await page.getByRole("button", { name: /^Telehealth/ }).click();
await page.waitForTimeout(700);
ok(page.url().includes("setting=telehealth"), `URL updated: ${page.url()}`);
await page.getByRole("switch").check({ force: true });
await page.waitForTimeout(500);
await page.getByRole("button", { name: /^EMDR/ }).isDisabled().then((d) => ok(d, "zero-result options disabled"));
await page.goto(base + "/team/?lang=Korean&concern=relationships&poster", { waitUntil: "networkidle" });
await page.waitForTimeout(600);
ok(await page.getByText("Nobody matches all of that").isVisible(), "empty state");
await page.screenshot({ path: `${out}/directory-empty.png` });

// 6. Mobile menu
const m = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true });
await m.goto(base + "/?poster", { waitUntil: "networkidle" });
await m.getByRole("button", { name: "Open menu" }).click();
await m.waitForTimeout(500);
const box = await m.locator("#mobile-menu").boundingBox();
ok(box && box.height > 600, `mobile menu opens full height (${box?.height})`);
await m.screenshot({ path: `${out}/mobile-menu.png` });

// 7. Breathing
await page.goto(base + "/?poster", { waitUntil: "networkidle" });
const start = page.getByRole("button", { name: "Start one minute" });
await start.scrollIntoViewIfNeeded();
await start.click();
await page.waitForTimeout(1500);
ok(await page.getByText("Breathe in", { exact: true }).isVisible(), "breathing shows phase");
await page.waitForTimeout(3500);
ok(await page.getByText("Hold", { exact: true }).isVisible(), "breathing advances to hold");
await page.getByRole("button", { name: "Pause" }).click();

ok(errors.length === 0, `no page errors ${errors.join("; ")}`);
await browser.close();
