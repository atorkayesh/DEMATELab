import { render, screen, within } from "@testing-library/react";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { AppHeader } from "@/components/general/AppHeader";

const router = vi.hoisted(() => ({ pathname: "/" }));

vi.mock("@tanstack/react-router", () => ({
  Link: ({
    to,
    hash,
    children,
    className,
  }: {
    to: string;
    hash?: string;
    children: ReactNode;
    className?: string;
  }) => (
    <a href={hash ? `${to}#${hash}` : to} className={className}>
      {children}
    </a>
  ),
  useLocation: ({ select }: { select: (l: { pathname: string }) => string }) =>
    select({ pathname: router.pathname }),
}));

const hrefOf = (name: string) =>
  screen.getByRole("link", { name }).getAttribute("href");

describe("AppHeader", () => {
  beforeEach(() => {
    router.pathname = "/";
  });

  it("on the landing page, links the sections by anchor and opens the lab", () => {
    render(<AppHeader />);

    expect(hrefOf("DEMATELab")).toBe("/");
    const nav = screen.getByRole("navigation", { name: "Sections" });
    const sections = within(nav)
      .getAllByRole("link")
      .map((link) => [link.textContent, link.getAttribute("href")]);
    expect(sections).toEqual([
      ["Why it matters", "#why-it-matters"],
      ["How it works", "#how-it-works"],
      ["FAQ", "#faq"],
    ]);
    expect(hrefOf("Open DEMATELab")).toBe("/lab");
    expect(screen.queryByRole("link", { name: "Home" })).toBeNull();
  });

  it("on the lab, links the sections on the landing page and offers a way home", () => {
    router.pathname = "/lab";
    render(<AppHeader />);

    expect(hrefOf("Why it matters")).toBe("/#why-it-matters");
    expect(hrefOf("FAQ")).toBe("/#faq");
    expect(hrefOf("Home")).toBe("/");
    expect(hrefOf("DEMATELab")).toBe("/");
    expect(screen.queryByRole("link", { name: "Open DEMATELab" })).toBeNull();
  });
});
