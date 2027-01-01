import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

export const getRouter = () => {
  // One client per request: a module-level QueryClient leaks cached data between SSR requests.
  const queryClient = new QueryClient();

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
    // Lets Query own freshness; set caching defaults on the QueryClient, not the router.
    defaultPreloadStaleTime: 0,
  });

  return router;
};
