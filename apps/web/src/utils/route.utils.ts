import { redirect } from "@tanstack/react-router";
import type { FlowSearch } from "@/interfaces/analysis.interface";

/**
 * The analysis flow moved from `/` to `/lab`: a `/?step=…` link (bookmark, shared link, history)
 * redirects there with its step, replacing the history entry. Without a step, `/` is the landing page.
 */
export function redirectLegacyFlowSearch(search: FlowSearch) {
  if (search.step === undefined) return;
  throw redirect({ to: "/lab", search: { step: search.step }, replace: true });
}
