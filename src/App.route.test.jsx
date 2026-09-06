import React from "react";
import { render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import App from "./App.jsx";

vi.mock("./MotionDirector.jsx", () => ({ default: () => null }));

afterEach(() => {
  document.body.innerHTML = "";
});

describe("public routes", () => {
  const routes = [
    ["/", "Purity engineered for demanding production."],
    ["/about", "Built around material consistency."],
    ["/products", "Quartz grades shaped by the application."],
    ["/technology", "Quality is built through the whole process."],
    ["/applications", "Material performance in the finished product."],
    ["/contact", "A direct conversation about your specification."]
  ];

  it.each(routes)("renders %s with one clear page heading", (route, heading) => {
    render(<App route={route} />);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByRole("heading", { level: 1, name: heading })).toBeVisible();
    expect(screen.getByRole("navigation", { name: "Primary navigation" })).toBeVisible();
    expect(screen.getByRole("link", { name: "Skip to main content" })).toHaveAttribute("href", "#main-content");
  });

  it("normalizes legacy HTML paths to the current navigation state", () => {
    render(<App route="/products.html" />);
    const navigation = screen.getByRole("navigation", { name: "Primary navigation" });
    expect(within(navigation).getByRole("link", { name: "Products" })).toHaveAttribute("aria-current", "page");
  });

  it("marks every new-window contact link as isolated from the opener", () => {
    render(<App route="/contact" />);
    const externalLinks = document.querySelectorAll('a[target="_blank"]');
    expect(externalLinks.length).toBeGreaterThan(0);
    externalLinks.forEach((link) => {
      expect(link).toHaveAttribute("rel", expect.stringContaining("noopener"));
      expect(link).toHaveAttribute("rel", expect.stringContaining("noreferrer"));
    });
  });

  it("does not render a data-collecting contact form", () => {
    render(<App route="/contact" />);
    expect(document.querySelector("form")).toBeNull();
    expect(screen.getAllByRole("link", { name: /1061703357@qq.com/i })[0]).toHaveAttribute("href", "mailto:1061703357@qq.com");
  });
});
