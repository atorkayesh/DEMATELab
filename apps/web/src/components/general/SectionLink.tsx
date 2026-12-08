import type { ComponentProps, MouseEvent } from "react";
import { scrollToSection } from "@/utils/scroll.utils";

/**
 * A link to a section on the same page (`#id`) that scrolls there smoothly and moves focus to it,
 * without adding the hash to the URL. The `href` stays, so the link still works without JavaScript,
 * opens in a new tab and shows its target. Modified clicks (Cmd/Ctrl/Shift/Alt, other buttons) and a
 * missing target are left to the browser.
 */
export function SectionLink({
  sectionId,
  onClick,
  ...props
}: Omit<ComponentProps<"a">, "href"> & { sectionId: string }) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
      return;
    if (scrollToSection(sectionId)) event.preventDefault();
  };
  return <a href={`#${sectionId}`} onClick={handleClick} {...props} />;
}
