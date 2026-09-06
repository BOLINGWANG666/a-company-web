import { chromium } from "playwright-core";

const browser = await chromium.launch({
  executablePath: "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  headless: true
});

const cases = [
  { name: "mobile", width: 375, height: 812 },
  { name: "tablet", width: 768, height: 900 },
  { name: "desktop", width: 1440, height: 1200 }
];

const results = [];

for (const current of cases) {
  const page = await browser.newPage({
    viewport: { width: current.width, height: current.height },
    deviceScaleFactor: 1
  });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("http://127.0.0.1:4173/", { waitUntil: "networkidle" });

  const metrics = await page.evaluate(() => {
    const heading = document.querySelector(".home-hero h1");
    const headingStyle = getComputedStyle(heading);
    const headingLines = Math.round(
      heading.getBoundingClientRect().height / Number.parseFloat(headingStyle.lineHeight)
    );
    const overflow = [...document.querySelectorAll("body *")]
      .filter((element) => {
        const rect = element.getBoundingClientRect();
        return rect.width > 0 && (rect.left < -1 || rect.right > window.innerWidth + 1);
      })
      .slice(0, 8)
      .map((element) => ({
        tag: element.tagName.toLowerCase(),
        className: typeof element.className === "string" ? element.className : "",
        left: Math.round(element.getBoundingClientRect().left),
        right: Math.round(element.getBoundingClientRect().right)
      }));

    return {
      viewportWidth: window.innerWidth,
      documentWidth: document.documentElement.scrollWidth,
      headingLines,
      headingFontSize: headingStyle.fontSize,
      menuToggleVisible: getComputedStyle(document.querySelector(".menu-toggle")).display !== "none",
      overflow
    };
  });

  await page.screenshot({
    path: `qa/home-${current.name}-playwright.png`,
    fullPage: false
  });
  results.push({ name: current.name, ...metrics });
  await page.close();
}

await browser.close();
console.log(JSON.stringify(results, null, 2));
