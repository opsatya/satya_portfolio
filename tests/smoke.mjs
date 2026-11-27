import { chromium } from "playwright";

const BASE_URL = "http://localhost:3009";

const VIEWPORTS = [
  { width: 320, height: 568, name: "iPhone SE 320px" },
  { width: 375, height: 667, name: "Mobile 375px" },
  { width: 390, height: 844, name: "iPhone 14 390px" },
  { width: 768, height: 1024, name: "Tablet 768px" },
  { width: 1024, height: 768, name: "Desktop 1024px" },
  { width: 1440, height: 900, name: "Desktop 1440px" },
];

const ROUTES = [
  "/",
  "/work",
  "/work/lektus",
  "/work/xumo",
  "/work/localkart",
  "/work/webvitels",
  "/work/cinemasync",
  "/work/cancerian-capital",
  "/work/legalbridge",
  "/about",
  "/now",
];

async function runSmokeTests() {
  const browser = await chromium.launch({
    executablePath: "/usr/bin/google-chrome",
    headless: true,
  });

  const page = await browser.newPage();
  let errors = [];

  page.on("pageerror", (err) => {
    errors.push(`Page Error: ${err.message}`);
  });

  console.log("=== 1. Testing Route Responses & Rendering ===");
  for (const route of ROUTES) {
    const res = await page.goto(`${BASE_URL}${route}`, { waitUntil: "networkidle" });
    const status = res.status();
    if (status !== 200) {
      console.error(`FAIL: ${route} returned status ${status}`);
      process.exit(1);
    }
    const title = await page.title();
    console.log(`PASS: ${route} (200) — Title: "${title}"`);
  }

  console.log("\n=== 2. Testing Responsive Viewports & Horizontal Overflow ===");
  for (const vp of VIEWPORTS) {
    await page.setViewportSize({ width: vp.width, height: vp.height });
    await page.goto(`${BASE_URL}/`, { waitUntil: "networkidle" });
    const isOverflowing = await page.evaluate(() => {
      return document.documentElement.scrollWidth > window.innerWidth;
    });

    if (isOverflowing) {
      const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
      console.error(`FAIL: Horizontal overflow at ${vp.name}! scrollWidth: ${scrollWidth} > innerWidth: ${vp.width}`);
      process.exit(1);
    } else {
      console.log(`PASS: No overflow at ${vp.name} (${vp.width}x${vp.height})`);
    }
  }

  console.log("\n=== 3. Testing Command Palette (Ctrl+K / ⌘K) ===");
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`${BASE_URL}/`, { waitUntil: "networkidle" });
  await page.keyboard.press("Control+k");
  await page.waitForTimeout(300);
  const cmdDialog = await page.$("[cmdk-input]");
  if (cmdDialog) {
    console.log("PASS: Command menu opened via shortcut!");
  } else {
    console.error("FAIL: Command menu did not open via keyboard shortcut.");
    process.exit(1);
  }
  await page.keyboard.press("Escape");
  await page.waitForTimeout(200);

  console.log("\n=== 4. Testing Mobile Sheet Navigation ===");
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(`${BASE_URL}/`, { waitUntil: "networkidle" });
  const menuButton = await page.$("button[aria-label='Open menu']");
  if (menuButton) {
    await menuButton.click();
    await page.waitForTimeout(300);
    const sheetContent = await page.$("[data-slot='sheet-content']");
    if (sheetContent) {
      console.log("PASS: Mobile navigation sheet opens cleanly!");
    } else {
      console.error("FAIL: Mobile sheet did not appear after button click.");
      process.exit(1);
    }
  } else {
    console.error("FAIL: Mobile menu button not found at 390px viewport.");
    process.exit(1);
  }

  console.log("\n=== 5. Console Error Verification ===");
  if (errors.length > 0) {
    console.error("FAIL: Console errors detected:", errors);
    process.exit(1);
  } else {
    console.log("PASS: Zero console errors across all journeys!");
  }

  await browser.close();
  console.log("\n✨ ALL PLAYWRIGHT SMOKE TESTS PASSED CLEANLY! ✨\n");
}

runSmokeTests().catch((err) => {
  console.error("Test failed with exception:", err);
  process.exit(1);
});
