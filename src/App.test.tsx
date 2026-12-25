import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import App from "./App";
import { ThemeProvider } from "./hooks/useTheme";
import { navItems, profile } from "./data/portfolio";

const renderApp = () =>
  render(
    <ThemeProvider>
      <App />
    </ThemeProvider>,
  );

describe("Portfolio", () => {
  it("renders the hero and every nav section", () => {
    renderApp();
    expect(screen.getByRole("heading", { level: 1, name: profile.name })).toBeInTheDocument();
    for (const { id } of navItems) {
      expect(document.getElementById(id), `section #${id}`).not.toBeNull();
    }
  });

  it("links the resume relative to the deploy base path", () => {
    renderApp();
    const links = screen.getAllByRole("link", { name: /resume/i });
    expect(links.length).toBeGreaterThan(0);
    for (const l of links) expect(l.getAttribute("href")).toBe(`${import.meta.env.BASE_URL}${profile.resume}`);
  });

  it("toggles and persists the theme", () => {
    localStorage.clear();
    document.documentElement.classList.remove("dark");
    renderApp();
    const [toggle] = screen.getAllByRole("button", { name: /switch to dark theme/i });
    fireEvent.click(toggle);
    expect(document.documentElement).toHaveClass("dark");
    expect(localStorage.getItem("theme")).toBe("dark");
    // Both toggles (desktop + mobile) share state.
    expect(screen.getAllByRole("button", { name: /switch to light theme/i })).toHaveLength(2);
  });
});

describe("Recommendations", () => {
  it("navigates the carousel with buttons and arrow keys", async () => {
    const { recommendations } = await import("./data/portfolio");
    if (recommendations.length < 2) return;
    renderApp();
    const carousel = screen.getByRole("region", { name: /recommendations from colleagues/i });
    const current = () => carousel.querySelector('[aria-current="true"]')?.getAttribute("aria-label");
    expect(current()).toContain(recommendations[0].name);
    fireEvent.click(screen.getByRole("button", { name: /next recommendation/i }));
    expect(current()).toContain(recommendations[1].name);
    fireEvent.keyDown(carousel, { key: "ArrowLeft" });
    expect(current()).toContain(recommendations[0].name);
    fireEvent.click(screen.getByRole("button", { name: /previous recommendation/i }));
    expect(current()).toContain(recommendations[recommendations.length - 1].name);
  });

  it("never ships sample recommendations in a production build", async () => {
    vi.stubEnv("DEV", false);
    vi.resetModules();
    const { recommendations, navItems } = await import("./data/portfolio");
    expect(recommendations.every((r) => !r.sample)).toBe(true);
    if (recommendations.length === 0) expect(navItems.some((n) => n.id === "recommendations")).toBe(false);
    vi.unstubAllEnvs();
  });
});
