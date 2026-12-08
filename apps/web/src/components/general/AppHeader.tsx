import { Link, useLocation } from "@tanstack/react-router";
import { ArrowLeftIcon } from "lucide-react";
import { HeaderNav } from "@/components/general/HeaderNav";
import { OpenLabButton } from "@/components/general/OpenLabButton";
import { buttonVariants } from "@/components/ui/button";
import {
  APP_LOGO_PATH,
  APP_NAME,
  HEADER_TEXT,
} from "@/constants/layout.constants";
import { cn } from "@/lib/utils";

/** Header button size; below 360px it narrows so it fits beside the name at 305px. */
const HEADER_ACTION_CLASS =
  "h-9 px-3.5 max-[359px]:px-2 max-[359px]:text-xs sm:h-10 sm:px-4";

/**
 * Top bar on every page: the logo and "DEMATELab" (a link home), the landing page's section links,
 * and "Open DEMATELab" on the landing page or "Home" on the other pages.
 */
export function AppHeader() {
  const onLanding =
    useLocation({ select: (location) => location.pathname }) === "/";

  return (
    <header className="w-full border-b border-border">
      <div className="mx-auto flex h-16 w-full max-w-layout items-center justify-between gap-4 px-4 max-[359px]:gap-3 sm:h-[4.5rem] sm:px-6">
        <Link to="/" className="flex shrink-0 items-center gap-2.5">
          <img
            src={APP_LOGO_PATH}
            alt=""
            width={32}
            height={32}
            className="size-8 shrink-0 rounded-md"
          />
          <span className="text-[0.95rem] font-bold tracking-[-0.03em] whitespace-nowrap">
            {APP_NAME}
          </span>
        </Link>
        <div className="flex min-w-0 items-center gap-8">
          <HeaderNav onLanding={onLanding} />
          {onLanding ? (
            <OpenLabButton className={HEADER_ACTION_CLASS} compact />
          ) : (
            <Link
              to="/"
              className={cn(
                buttonVariants({ variant: "outline" }),
                HEADER_ACTION_CLASS,
                "bg-card",
              )}
            >
              <ArrowLeftIcon data-icon="inline-start" aria-hidden="true" />
              {HEADER_TEXT.HOME}
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
