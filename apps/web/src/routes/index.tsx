import { createFileRoute, redirect } from "@tanstack/react-router";
import { flowSearchSchema } from "@/interfaces/analysis.interface";
import { redirectLegacyFlowSearch } from "@/utils/route.utils";

/**
 * The analysis flow moved to `/lab`. Old `/?step=…` links keep their step; `/` itself sends
 * visitors on to `/lab` until the landing page takes its place.
 */
export const Route = createFileRoute("/")({
  validateSearch: flowSearchSchema,
  beforeLoad: ({ search }) => {
    redirectLegacyFlowSearch(search);
    throw redirect({ to: "/lab", replace: true });
  },
});
