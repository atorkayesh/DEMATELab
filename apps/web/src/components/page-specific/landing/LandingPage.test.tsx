import { fireEvent, render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";
import { LandingPage } from "@/components/page-specific/landing/LandingPage";
import { DOCUMENTATION_URL } from "@/constants/landing.constants";

vi.mock("@tanstack/react-router", () => ({
  Link: ({ to, children }: { to: string; children: ReactNode }) => (
    <a href={to}>{children}</a>
  ),
}));

describe("LandingPage", () => {
  it("shows the headline and links into the lab and down to the method", () => {
    render(<LandingPage />);

    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(
      "See whatdrives change.",
    );
    expect(
      screen.getByRole("link", { name: "Open DEMATELab" }).getAttribute("href"),
    ).toBe("/lab");
    expect(
      screen
        .getByRole("link", { name: "Explore the method" })
        .getAttribute("href"),
    ).toBe("#how-it-works");
  });

  it("has a section for each top bar link", () => {
    const { container } = render(<LandingPage />);

    for (const [id, title] of [
      ["why-it-matters", "Complex problems have many moving parts."],
      ["how-it-works", "From judgments to influence in four steps."],
      ["faq", "Questions you may have."],
    ]) {
      const section = container.querySelector(`section#${id}`);
      expect(section?.getAttribute("aria-labelledby")).toBe(`${id}-title`);
      expect(section?.getAttribute("tabindex")).toBe("-1");
      expect(
        screen.getByRole("heading", { level: 2, name: title }),
      ).toBeDefined();
    }
  });

  it("labels the preview as illustrative and switches between diagram and matrix", () => {
    render(<LandingPage />);

    expect(
      screen.getByText("Illustrative example · not actual study data"),
    ).toBeDefined();
    const docs = screen.getByRole("link", {
      name: "Documentation (opens in a new tab)",
    });
    expect(docs.getAttribute("href")).toBe(DOCUMENTATION_URL);
    expect(docs.getAttribute("target")).toBe("_blank");
    expect(
      screen.getByRole("img", { name: /Illustrative causal diagram/ }),
    ).toBeDefined();
    expect(screen.queryByRole("table")).toBeNull();

    expect(screen.getByText("Cause factor")).toBeDefined();
    expect(screen.getByText("Effect factor")).toBeDefined();

    fireEvent.click(screen.getByRole("tab", { name: "Total relation matrix" }));

    const table = screen.getByRole("table");
    expect(table.querySelectorAll("tbody tr")).toHaveLength(4);
    // The cells drawn as arrows, row by row: F1→F2, F1→F3, F1→F4, F2→F4, F3→F2, F3→F4.
    expect(
      [...table.querySelectorAll("td[data-arrow]")].map(
        (cell) => cell.textContent,
      ),
    ).toEqual(["0.61", "0.42", "0.67", "0.48", "0.41", "0.60"]);
    expect(
      screen.queryByRole("img", { name: /Illustrative causal diagram/ }),
    ).toBeNull();
  });
});
