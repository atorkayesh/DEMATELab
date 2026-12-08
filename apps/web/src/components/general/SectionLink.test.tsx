import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { SectionLink } from "@/components/general/SectionLink";

const scrollIntoView = vi.fn();

function renderLinkAndSection() {
  render(
    <>
      <SectionLink sectionId="faq">FAQ</SectionLink>
      <section id="faq" tabIndex={-1}>
        Questions
      </section>
    </>,
  );
  return screen.getByRole("link", { name: "FAQ" });
}

describe("SectionLink", () => {
  beforeEach(() => {
    scrollIntoView.mockReset();
    Element.prototype.scrollIntoView = scrollIntoView;
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("keeps the #id href and scrolls smoothly to the section", () => {
    const link = renderLinkAndSection();
    expect(link.getAttribute("href")).toBe("#faq");

    const notPrevented = fireEvent.click(link);

    expect(notPrevented).toBe(false);
    expect(scrollIntoView).toHaveBeenCalledWith({
      behavior: "smooth",
      block: "start",
    });
  });

  it("moves focus to the section without scrolling again or changing the URL", () => {
    const link = renderLinkAndSection();
    const focus = vi.spyOn(HTMLElement.prototype, "focus");
    link.focus();
    const url = window.location.href;

    fireEvent.click(link);

    expect(document.activeElement?.id).toBe("faq");
    expect(focus).toHaveBeenLastCalledWith({ preventScroll: true });
    expect(window.location.href).toBe(url);
    focus.mockRestore();
  });

  it("jumps without animation when reduced motion is preferred", () => {
    vi.stubGlobal("matchMedia", () => ({ matches: true }));
    fireEvent.click(renderLinkAndSection());

    expect(scrollIntoView).toHaveBeenCalledWith({
      behavior: "auto",
      block: "start",
    });
  });

  it("keeps the default jump when the section is missing", () => {
    render(<SectionLink sectionId="missing">Missing</SectionLink>);
    const notPrevented = fireEvent.click(
      screen.getByRole("link", { name: "Missing" }),
    );

    expect(notPrevented).toBe(true);
    expect(scrollIntoView).not.toHaveBeenCalled();
  });

  it("leaves modified clicks (new tab) to the browser", () => {
    const notPrevented = fireEvent.click(renderLinkAndSection(), {
      metaKey: true,
    });

    expect(notPrevented).toBe(true);
    expect(scrollIntoView).not.toHaveBeenCalled();
  });
});
