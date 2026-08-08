/**
 * End-to-end checks against a running dev server.
 *
 *   npm run dev            # in one terminal
 *   npm run test:e2e       # in another
 *
 * The script writes to the database (it adds an income record and saves the
 * profile), so point it at a throwaway `dev.db`, not at real records.
 *
 * Unit tests cover the tax arithmetic; this covers the parts only a browser
 * exercises — server actions, form state after a rejected submit, and whether
 * a saved profile actually reaches the dashboard.
 */
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const base = process.env.E2E_BASE_URL ?? "http://localhost:3000";
const shots = "./.screenshots";
mkdirSync(shots, { recursive: true });

// Playwright's own download is skipped in some environments in favour of a
// preinstalled binary; PLAYWRIGHT_CHROMIUM_PATH lets that case work too.
const launchOptions = process.env.PLAYWRIGHT_CHROMIUM_PATH
  ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_PATH }
  : {};

const browser = await chromium.launch(launchOptions);
const page = await browser.newPage({ viewport: { width: 1200, height: 1000 } });

let failures = 0;
const check = (label, ok) => {
  if (!ok) failures++;
  console.log(`${ok ? "PASS" : "FAIL"} ${label}`);
};

// uk-UA groups digits with a non-breaking space, so compare on normalised text.
const normalise = (text) => text.replace(/[  ]/g, " ");

// Rows added by earlier runs stay in the database, so the payer has to be
// unique — otherwise the script waits on a row that was already there and
// reads the form before the current submit has resolved.
const payer = `Тест Платник ${Date.now()}`;

// 1. Rejecting a bad amount must keep the typed values on screen. React 19
//    resets an uncontrolled form after an action, so this is a real regression
//    risk rather than a formality.
await page.goto(`${base}/incomes`, { waitUntil: "networkidle" });
await page.fill('input[name="amount"]', "abc");
await page.fill('input[name="payer"]', payer);
await page.click('button[type="submit"]');
await page.waitForSelector("text=Вкажіть суму більше нуля");
check("invalid amount rejected", true);
check(
  "typed values preserved after rejection",
  (await page.inputValue('input[name="payer"]')) === payer,
);

// 2. A valid amount typed with a comma and spaces must be stored and shown.
await page.fill('input[name="amount"]', "12 345,67");
await page.click('button[type="submit"]');
await page.waitForSelector(`text=${payer}`);
check(
  "comma-separated amount saved",
  normalise(await page.textContent("body")).includes("12 345,67"),
);
check("form cleared after success", (await page.inputValue('input[name="payer"]')) === "");

// 3. Switching group must change which fields the settings form offers, and the
//    local council rate must feed straight into the calculation.
await page.goto(`${base}/settings`, { waitUntil: "networkidle" });
await page.fill('input[name="name"]', "Сидоренко А. В.");
await page.check('input[name="group"][value="2"]');
await page.waitForSelector('input[name="localRate"]:not([type="hidden"])');
check("local council rate offered for group 2", true);
await page.fill('input[name="localRate"]', "15");
await page.click('button[type="submit"]');
await page.waitForSelector("text=1 297,05");
check("group 2 tax recomputed at the 15% local rate", true);

// 4. The saved profile must survive a reload and drive the dashboard.
await page.reload({ waitUntil: "networkidle" });
check("name persisted", (await page.inputValue('input[name="name"]')) === "Сидоренко А. В.");
await page.goto(`${base}/`, { waitUntil: "networkidle" });
const heading = await page.textContent("h1");
check(
  "dashboard reflects saved profile",
  heading.includes("Сидоренко А. В.") && heading.includes("2 група"),
);
await page.screenshot({ path: `${shots}/dashboard.png`, fullPage: true });

await browser.close();
process.exitCode = failures === 0 ? 0 : 1;
