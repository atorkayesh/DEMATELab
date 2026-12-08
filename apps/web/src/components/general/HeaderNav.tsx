import { Link } from "@tanstack/react-router";
import { SectionLink } from "@/components/general/SectionLink";
import { HEADER_NAV, HEADER_TEXT } from "@/constants/layout.constants";

const LINK_CLASS =
  "rounded-md px-1 py-0.5 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring";

/**
 * Links to the landing page's sections: smooth-scrolling `SectionLink`s on `/` (the sections are on
 * the page), and `/` with the hash elsewhere. Hidden below `md`, where the top bar keeps only the
 * logo and action.
 */
export function HeaderNav({ onLanding }: { onLanding: boolean }) {
  return (
    <nav aria-label={HEADER_TEXT.NAV_LABEL} className="hidden md:block">
      <ul className="flex items-center gap-7">
        {HEADER_NAV.map((item) => (
          <li key={item.id}>
            {onLanding ? (
              <SectionLink sectionId={item.id} className={LINK_CLASS}>
                {item.label}
              </SectionLink>
            ) : (
              <Link to="/" hash={item.id} className={LINK_CLASS}>
                {item.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
