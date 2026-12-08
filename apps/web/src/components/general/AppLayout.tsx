import type { ReactNode } from "react";
import { AppFooter } from "@/components/general/AppFooter";
import { AppHeader } from "@/components/general/AppHeader";

/**
 * Frame of every page: the full-width top bar, the page, and the footer. Page and footer are
 * centred and at most `max-w-layout` (1200px) wide; the page fills the height between header and
 * footer (`dvh`, so mobile browser bars are accounted for) and sets its own narrower column inside.
 */
export function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh w-full flex-col">
      <AppHeader />
      <div className="mx-auto flex w-full max-w-layout flex-1 flex-col">
        <main className="flex w-full flex-1 flex-col items-center px-4 sm:px-6">
          {children}
        </main>
        <AppFooter />
      </div>
    </div>
  );
}
