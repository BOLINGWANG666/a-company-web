import { readFile, unlink, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import React from "react";
import { renderToString } from "react-dom/server";

globalThis.React = React;
const { default: App } = await import("../src/App.jsx");

const outputRoot = resolve(import.meta.dirname, "..", "dist");
const pages = [
  ["index.html", "/", "High-Purity Quartz Sand Supplier | Hainan Wula", "Low-iron, high-purity quartz sand for specialty glass, photovoltaic, quartz tube, slab and electronics applications.", "1.webp"],
  ["about.html", "/about", "Company & Supply Capability | Hainan Wula", "Learn how Hainan Wula integrates quartz research, processing, quality control, sales and logistics for reliable B2B supply.", "5.webp"],
  ["products.html", "/products", "Low-Iron & High-Purity Quartz Sand Products | Hainan Wula", "Explore low-iron and high-purity quartz sand in multiple grades for glass, photovoltaic, quartz tube and semiconductor-related uses.", "11.webp"],
  ["technology.html", "/technology", "Quartz Processing & Quality Control | Hainan Wula", "Review the controlled processing stages, quality checks and example technical properties behind Hainan Wula quartz materials.", "flow.webp"],
  ["applications.html", "/applications", "Quartz Sand Applications | Glass, PV & Electronics", "See how high-purity quartz materials support specialty glass, quartz tubes, engineered slabs, photovoltaic glass and optical applications.", "111.webp"],
  ["contact.html", "/contact", "Contact Quartz Sand Sales | Hainan Wula", "Contact Hainan Wula to discuss quartz grade, impurity targets, particle size, sampling, supply and logistics requirements.", "2.webp"]
];

const templatePath = resolve(outputRoot, "shell-release.html");
const template = await readFile(templatePath, "utf8");

for (const [file, route, title, description, image] of pages) {
  const canonical = `https://gradequartzsand.com${route === "/" ? "/" : route}`;
  const markup = renderToString(React.createElement(App, { route }));
  const html = template
    .replaceAll("{{TITLE}}", title)
    .replaceAll("{{DESCRIPTION}}", description)
    .replaceAll("{{CANONICAL}}", canonical)
    .replaceAll("{{IMAGE}}", `https://gradequartzsand.com/assets/img/${image}`)
    .replace('<div id="root"></div>', `<div id="root">${markup}</div>`);
  await writeFile(resolve(outputRoot, file), html, "utf8");
}

await unlink(templatePath);
