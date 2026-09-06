import { chromium } from "playwright-core";

const browser = await chromium.launch({
  executablePath: "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  headless: true
});

const routes = [
  "/",
  "/about.html",
  "/products.html",
  "/technology.html",
  "/applications.html",
  "/contact.html"
];
const results = [];
let failed = false;

for (const route of routes) {
  const page = await browser.newPage({ viewport: { width: 375, height: 812 } });
  await page.emulateMedia({ reducedMotion: "reduce" });
  const errors = [];
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.on("pageerror", (error) => errors.push(error.message));

  const response = await page.goto(`http://127.0.0.1:4173${route}`, {
    waitUntil: "networkidle"
  });
  const metrics = await page.evaluate(() => ({
    heading: document.querySelector("h1")?.textContent?.trim() || "",
    viewportWidth: window.innerWidth,
    documentWidth: document.documentElement.scrollWidth
  }));

  if (route === "/") {
    const toggle = page.getByRole("button", { name: "Open navigation" });
    await toggle.click();
    const expanded = await toggle.getAttribute("aria-expanded");
    if (expanded !== "true") errors.push("Mobile navigation did not expand");
  }

  const valid = response?.status() === 200 &&
    metrics.heading.length > 0 &&
    metrics.viewportWidth === metrics.documentWidth &&
    errors.length === 0;
  if (!valid) failed = true;
  results.push({ route, status: response?.status(), ...metrics, errors, valid });
  await page.close();
}

await browser.close();
console.log(JSON.stringify(results, null, 2));
if (failed) process.exitCode = 1;
