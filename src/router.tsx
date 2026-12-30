import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

export const getRouter = () => {
  // One client per request: a module-level QueryClient leaks cached data between SSR requests.
  // Catalogue lookups are reference data that rarely changes, so a short stale window keeps
  // repeat searches and back/forward navigation instant without serving stale results for long.
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 60_000,
        gcTime: 5 * 60_000,
        retry: 1,
      },
    },
  });

  // On a full page load the router runs its scroll-restoration pass once right after
  // hydration. With no cached offset yet for this history entry, that pass calls
  // scrollTo(0, 0), which yanks back to the top any visitor who already started
  // scrolling while the page was loading. The SSR document restores saved offsets
  // before hydration, so the first client-side pass is skipped; every later pass
  // (client-side navigations, back/forward) still resets or restores as usual.
  let skipInitialScrollPass = typeof window !== "undefined";

  const router = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: () => {
      if (!skipInitialScrollPass) return true;
      skipInitialScrollPass = false;
      return false;
    },
    // Route changes should jump to the top immediately; CSS smooth scrolling stays for anchors.
    scrollRestorationBehavior: "instant",
    // Start fetching a route's code and loader data as soon as a link is hovered or touched.
    defaultPreload: "intent",
    defaultPreloadDelay: 60,
    // Lets Query own freshness; set caching defaults on the QueryClient, not the router.
    defaultPreloadStaleTime: 0,
  });

  return router;
};
