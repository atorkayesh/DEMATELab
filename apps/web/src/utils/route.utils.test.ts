import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { describe, expect, it } from "vitest";
import { flowSearchSchema } from "@/interfaces/analysis.interface";
import { redirectLegacyFlowSearch } from "@/utils/route.utils";

/** `/` and `/lab` as in the app, on a memory history, loaded without rendering. */
async function load(url: string) {
  const rootRoute = createRootRoute();
  const indexRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/",
    validateSearch: flowSearchSchema,
    beforeLoad: ({ search }) => redirectLegacyFlowSearch(search),
  });
  const labRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/lab",
    validateSearch: flowSearchSchema,
  });
  const history = createMemoryHistory({ initialEntries: [url] });
  const router = createRouter({
    routeTree: rootRoute.addChildren([indexRoute, labRoute]),
    history,
  });
  await router.load();
  return { location: router.state.location, history };
}

describe("redirectLegacyFlowSearch", () => {
  it("sends an old /?step= link to /lab with its step, replacing the entry", async () => {
    const { location, history } = await load("/?step=threshold");

    expect(location.pathname).toBe("/lab");
    expect(location.search).toEqual({ step: "threshold" });
    expect(history.length).toBe(1);
  });

  it("keeps / as the landing page without a step", async () => {
    const { location } = await load("/");

    expect(location.pathname).toBe("/");
  });

  it("leaves /lab alone", async () => {
    const { location } = await load("/lab?step=solver");

    expect(location.pathname).toBe("/lab");
    expect(location.search).toEqual({ step: "solver" });
  });
});
