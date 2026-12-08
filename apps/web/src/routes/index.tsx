import { createFileRoute } from "@tanstack/react-router";
import { LandingPage } from "@/components/page-specific/landing/LandingPage";
import { LANDING_META } from "@/constants/landing.constants";
import { PAGE_TITLES } from "@/constants/layout.constants";
import { flowSearchSchema } from "@/interfaces/analysis.interface";
import { redirectLegacyFlowSearch } from "@/utils/route.utils";

/** The landing page. Old `/?step=…` links (the flow lived here before) redirect to `/lab`. */
export const Route = createFileRoute("/")({
  validateSearch: flowSearchSchema,
  beforeLoad: ({ search }) => redirectLegacyFlowSearch(search),
  head: () => ({
    meta: [
      { title: PAGE_TITLES.HOME },
      { name: "description", content: LANDING_META.DESCRIPTION },
    ],
  }),
  component: LandingPage,
});
