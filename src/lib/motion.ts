import { useEffect, useLayoutEffect, useRef, type RefObject } from "react";

/**
 * Shared motion language for the Attestar site.
 * Values mirror the CSS custom properties declared in styles.css so JS-driven
 * choreography and CSS micro-interactions stay in step.
 */
export const MOTION = {
  ease: "cubic-bezier(0.22, 1, 0.36, 1)",
  duration: {
    micro: 180,
    hover: 260,
    reveal: 640,
    revealCompact: 500,
    fade: 520,
    line: 820,
    image: 900,
    hero: 820,
    page: 260,
  },
  distance: { compact: 12, default: 24 },
  stagger: { default: 65, max: 7 },
} as const;

export type RevealVariant =
  "up" | "fade" | "left" | "right" | "scale" | "clip" | "image" | "visual" | "line";

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function isCompactViewport(): boolean {
  return typeof window !== "undefined" && window.innerWidth < 768;
}

/**
 * True when the element sits inside the viewport on the current layout pass.
 * Uses the same 8% bottom inset as the observer's rootMargin so an element
 * plays immediately on arrival instead of waiting one observer tick while
 * hidden.
 */
function isInViewport(element: Element): boolean {
  if (typeof window === "undefined") return false;
  const rect = element.getBoundingClientRect();
  if (rect.width === 0 && rect.height === 0) return false;
  return rect.top < window.innerHeight * 0.92 && rect.bottom > 0;
}

/** Removes the pre-hydration guard that keeps hero elements hidden until their first frame. */
export function clearMotionGuard() {
  if (typeof document !== "undefined") {
    document.documentElement.classList.remove("att-motion-pending");
  }
}

function play(
  element: Element,
  keyframes: Keyframe[],
  options: KeyframeAnimationOptions,
): Animation | null {
  if (typeof element.animate !== "function") return null;
  try {
    return element.animate(keyframes, { easing: MOTION.ease, fill: "backwards", ...options });
  } catch {
    return null;
  }
}

function revealFrames(variant: RevealVariant, compact: boolean): Keyframe[] {
  const distance = compact ? MOTION.distance.compact : MOTION.distance.default;
  switch (variant) {
    case "fade":
      return [{ opacity: 0 }, { opacity: 1 }];
    case "left":
      return [
        { opacity: 0, transform: `translate3d(-${distance}px, 0, 0)` },
        { opacity: 1, transform: "translate3d(0, 0, 0)" },
      ];
    case "right":
      return [
        { opacity: 0, transform: `translate3d(${distance}px, 0, 0)` },
        { opacity: 1, transform: "translate3d(0, 0, 0)" },
      ];
    case "scale":
      return [
        { opacity: 0, transform: "scale(0.95)" },
        { opacity: 1, transform: "scale(1)" },
      ];
    case "clip":
      return [
        { opacity: 0.35, clipPath: "inset(0 0 100% 0)" },
        { opacity: 1, clipPath: "inset(0 0 0 0)" },
      ];
    case "image":
      return [
        { opacity: 0.4, clipPath: "inset(0 0 14% 0)", transform: "scale(1.03)" },
        { opacity: 1, clipPath: "inset(0 0 0 0)", transform: "scale(1)" },
      ];
    case "visual":
      return compact
        ? [{ opacity: 0 }, { opacity: 1 }]
        : [
            { opacity: 0, transform: "translate3d(20px, 12px, 0) scale(0.97)" },
            { opacity: 1, transform: "translate3d(0, 0, 0) scale(1)" },
          ];
    case "line":
      return [
        { opacity: 0, transform: "scaleX(0)", transformOrigin: "left center" },
        { opacity: 1, transform: "scaleX(1)", transformOrigin: "left center" },
      ];
    case "up":
    default:
      return [
        { opacity: 0, transform: `translate3d(0, ${distance}px, 0)` },
        { opacity: 1, transform: "translate3d(0, 0, 0)" },
      ];
  }
}

function revealDuration(variant: RevealVariant, compact: boolean): number {
  if (variant === "image" || variant === "visual") {
    return compact ? 700 : MOTION.duration.image;
  }
  if (variant === "line") return compact ? 620 : MOTION.duration.line;
  if (variant === "fade") return compact ? 420 : MOTION.duration.fade;
  return compact ? MOTION.duration.revealCompact : MOTION.duration.reveal;
}

/** Explicit delays win; otherwise elements inherit a capped stagger from their reveal group. */
function resolveDelay(element: HTMLElement): number {
  const explicit = element.dataset["revealDelay"];
  if (explicit !== undefined && explicit !== "") return Math.max(0, Number(explicit) || 0);

  const group = element.closest<HTMLElement>("[data-reveal-group]");
  if (!group) return 0;

  const members = Array.from(group.querySelectorAll<HTMLElement>("[data-reveal]")).filter(
    (item) => item.closest("[data-reveal-group]") === group,
  );
  const index = Math.min(Math.max(members.indexOf(element), 0), MOTION.stagger.max);
  const stagger = Number(group.dataset["revealStagger"]) || MOTION.stagger.default;
  const base = Number(group.dataset["revealBase"]) || 0;
  return base + index * stagger;
}

/* One shared IntersectionObserver for the whole application. */
let watched = new WeakSet<Element>();
let revealCallbacks = new WeakMap<Element, () => void>();
let revealObserver: IntersectionObserver | null = null;

function getRevealObserver(): IntersectionObserver | null {
  if (revealObserver || typeof IntersectionObserver === "undefined") return revealObserver;
  revealObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const run = revealCallbacks.get(entry.target);
        revealObserver?.unobserve(entry.target);
        revealCallbacks.delete(entry.target);
        run?.();
      }
    },
    { threshold: 0, rootMargin: "0px 0px -8% 0px" },
  );
  return revealObserver;
}

function observeOnce(element: Element, run: () => void): () => void {
  const observer = getRevealObserver();
  if (!observer) {
    run();
    return () => {};
  }
  revealCallbacks.set(element, run);
  observer.observe(element);
  return () => {
    observer.unobserve(element);
    revealCallbacks.delete(element);
  };
}

export { observeOnce as whenVisible };

/**
 * Drops observations from the previous route so detached nodes are released.
 * Elements that already played their reveal are remembered via a data flag
 * and are never animated a second time.
 */
function resetRevealWatchers() {
  revealObserver?.disconnect();
  revealObserver = null;
  revealCallbacks = new WeakMap();
  watched = new WeakSet();
}

function playReveal(element: HTMLElement) {
  const variant = (element.dataset["reveal"] || "up") as RevealVariant;
  const compact = isCompactViewport();
  const delay = resolveDelay(element);
  delete element.dataset["revealPending"];
  element.dataset["attRevealed"] = "true";

  play(element, revealFrames(variant, compact), {
    duration: revealDuration(variant, compact),
    delay,
    fill: "backwards",
  });

  if (element.hasAttribute("data-reveal-icon")) {
    const icon = element.querySelector<HTMLElement>(".ax-topic-icon, .att-tab-icon, svg");
    if (icon && icon !== element) {
      play(
        icon,
        [
          { opacity: 0, transform: "scale(0.7) rotate(-10deg)" },
          { opacity: 1, transform: "scale(1) rotate(0deg)" },
        ],
        { duration: 460, delay: delay + 140, fill: "backwards" },
      );
    }
  }
}

/**
 * Registers every `[data-reveal]` element inside `root` with the shared observer.
 * Elements already inside the viewport (heroes, intros, above-the-fold content)
 * play right away in the same layout pass, so their entrance starts before the
 * first paint. Everything else is hidden with `data-reveal-pending` until the
 * observer starts its animation, so text never flashes before its reveal.
 */
export function scanReveals(root: ParentNode) {
  if (prefersReducedMotion()) {
    clearMotionGuard();
    return;
  }
  const observer = getRevealObserver();
  const targets = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]"));
  for (const element of targets) {
    if (watched.has(element) || element.dataset["attRevealed"] === "true") continue;
    if (element.closest("[hidden]")) continue;
    watched.add(element);
    if (!observer || isInViewport(element)) {
      playReveal(element);
    } else {
      element.dataset["revealPending"] = "true";
      observeOnce(element, () => playReveal(element));
    }
  }
  const guardSelector = ".ax-hero, .att-page-hero, .page-intro";
  const containsGuarded =
    root instanceof Element
      ? root.matches(guardSelector) || Boolean(root.querySelector(guardSelector))
      : Boolean(document.querySelector(guardSelector));
  if (containsGuarded) clearMotionGuard();
}

/**
 * Defers DOM writes to the frame after the current task. Hydration compares server
 * HTML with client props across Suspense chunks; mutating reveal attributes during a
 * layout effect would make the next chunk hydrate against changed attributes.
 */
function scheduleScan(run: () => void): () => void {
  if (typeof requestAnimationFrame !== "function") {
    run();
    return () => {};
  }
  const frame = requestAnimationFrame(run);
  return () => cancelAnimationFrame(frame);
}

export function useRevealOnScroll(
  ref: RefObject<HTMLElement | null>,
  key: string | number = "static",
) {
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    return scheduleScan(() => scanReveals(root));
  }, [ref, key]);
}

/**
 * Runs the tab-panel choreography when the active panel changes.
 * The initial panel relies on normal scroll reveal; later selections replay
 * an entrance for the new heading, description, rows and action.
 */
export function usePanelEntrance(
  panelRef: RefObject<HTMLElement | null>,
  activeKey: string | number,
) {
  const previousKey = useRef<string | number | null>(null);
  useIsoLayoutEffect(() => {
    const panel = panelRef.current;
    if (previousKey.current === null) {
      previousKey.current = activeKey;
      return;
    }
    if (previousKey.current === activeKey) return;
    previousKey.current = activeKey;
    if (!panel || prefersReducedMotion()) return;

    const items = Array.from(panel.querySelectorAll<HTMLElement>("[data-panel-item]")).filter(
      (item) => item.closest("[hidden]") === null,
    );
    const targets = items.length ? items : [panel];
    const compact = isCompactViewport();
    targets.forEach((element, index) => {
      play(element, revealFrames("up", compact), {
        duration: compact ? 400 : 480,
        delay: 30 + Math.min(index, 8) * 55,
        fill: "backwards",
      });
    });
  }, [panelRef, activeKey]);
}

type DisclosureState = { anim: Animation; targetOpen: boolean };
const disclosureStates = new WeakMap<HTMLDetailsElement, DisclosureState>();

/**
 * Smooth open/close for native <details> disclosures while keeping their
 * keyboard support and exclusive `name` grouping. Mark each disclosure with
 * `data-disclosure` and wrap its body in a single `[data-disclosure-panel]`.
 */
export function useDisclosureMotion(
  ref: RefObject<HTMLElement | null>,
  key: string | number = "static",
) {
  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const setOpen = (details: HTMLDetailsElement, open: boolean) => {
      const panel = details.querySelector<HTMLElement>(":scope > [data-disclosure-panel]");
      const running = disclosureStates.get(details);
      let startHeight = 0;

      if (running) {
        startHeight = panel ? panel.getBoundingClientRect().height : 0;
        running.anim.cancel();
        disclosureStates.delete(details);
        details.open = running.targetOpen;
        if (panel) {
          panel.style.height = "";
          panel.style.opacity = "";
          panel.style.overflow = "";
        }
        if (details.open === open) return;
      } else if (details.open && panel) {
        startHeight = panel.getBoundingClientRect().height;
      }

      if (!panel || prefersReducedMotion() || typeof panel.animate !== "function") {
        details.open = open;
        return;
      }

      // Keep the content rendered while its height animates in either direction.
      details.open = true;
      panel.style.overflow = "hidden";
      const endHeight = open ? panel.scrollHeight : 0;
      const anim = panel.animate(
        [
          { height: `${startHeight}px`, opacity: open ? 0 : 1 },
          { height: `${endHeight}px`, opacity: open ? 1 : 0 },
        ],
        { duration: open ? 340 : 240, easing: MOTION.ease, fill: "both" },
      );
      disclosureStates.set(details, { anim, targetOpen: open });
      anim.onfinish = () => {
        if (disclosureStates.get(details)?.anim !== anim) return;
        disclosureStates.delete(details);
        anim.cancel();
        panel.style.overflow = "";
        details.open = open;
      };
    };

    const onClick = (event: MouseEvent) => {
      const target = event.target as Element | null;
      const summary = target?.closest("summary");
      if (!summary || !root.contains(summary)) return;
      const details = summary.closest("details");
      if (!details || !details.hasAttribute("data-disclosure")) return;
      if (summary.querySelector("a, button")) return;
      event.preventDefault();

      const state = disclosureStates.get(details);
      const nextOpen = !(state ? state.targetOpen : details.open);

      if (nextOpen && details.name) {
        root.querySelectorAll<HTMLDetailsElement>("details[data-disclosure]").forEach((other) => {
          if (other === details || other.name !== details.name) return;
          if (disclosureStates.get(other)?.targetOpen ?? other.open) setOpen(other, false);
        });
      }
      setOpen(details, nextOpen);
    };

    root.addEventListener("click", onClick);
    return () => root.removeEventListener("click", onClick);
  }, [ref, key]);
}

/** Counts a genuine statistic up once when it scrolls into view. */
export function useCountUp(ref: RefObject<HTMLElement | null>, value: number, duration = 900) {
  const valueRef = useRef(value);
  valueRef.current = value;
  const played = useRef(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || played.current) return;
    if (prefersReducedMotion() || typeof requestAnimationFrame !== "function") {
      played.current = true;
      element.textContent = valueRef.current.toLocaleString("en-US");
      return;
    }

    let frame = 0;
    let started = false;
    const run = () => {
      if (started) return;
      started = true;
      played.current = true;
      const begin = performance.now();
      const tick = (now: number) => {
        const target = valueRef.current;
        const progress = Math.min(1, (now - begin) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        element.textContent = Math.round(target * eased).toLocaleString("en-US");
        if (progress < 1) {
          frame = requestAnimationFrame(tick);
        } else {
          element.textContent = valueRef.current.toLocaleString("en-US");
        }
      };
      frame = requestAnimationFrame(tick);
    };

    const cancelWatch = observeOnce(element, run);
    return () => {
      cancelWatch();
      cancelAnimationFrame(frame);
    };
  }, [ref, duration]);
}

/**
 * Route-level behaviour: scroll-progress indicator, reveal registration for the
 * new route's DOM and a light page entrance. It never touches scroll position.
 */
export function usePageMotion(pathname: string, mainRef: RefObject<HTMLElement | null>) {
  const firstPath = useRef<string | null>(null);

  useEffect(() => {
    // Write the progress variable on the bar itself so scrolling never invalidates
    // styles for the whole document (the root element carries :has() header rules).
    const bar = document.querySelector<HTMLElement>(".att-scroll-progress");
    if (!bar) return;
    // One measurement per frame: scroll fires far more often than the bar can visibly change.
    let frame = 0;
    const updateProgress = () => {
      frame = 0;
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? Math.min(100, (window.scrollY / scrollable) * 100) : 0;
      bar.style.setProperty("--att-scroll-progress", `${progress}%`);
    };
    const scheduleProgress = () => {
      if (frame) return;
      frame = requestAnimationFrame(updateProgress);
    };
    scheduleProgress();
    window.addEventListener("scroll", scheduleProgress, { passive: true });
    window.addEventListener("resize", scheduleProgress);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleProgress);
      window.removeEventListener("resize", scheduleProgress);
    };
  }, [pathname]);

  useEffect(() => {
    resetRevealWatchers();
    return scheduleScan(() => {
      scanReveals(document);
      clearMotionGuard();
    });
  }, [pathname]);

  useIsoLayoutEffect(() => {
    if (firstPath.current === null) {
      firstPath.current = pathname;
      return;
    }
    if (firstPath.current === pathname) return;
    firstPath.current = pathname;
    const main = mainRef.current;
    if (!main || prefersReducedMotion()) return;
    play(
      main,
      [
        { opacity: 0, transform: "translate3d(0, 8px, 0)" },
        { opacity: 1, transform: "translate3d(0, 0, 0)" },
      ],
      { duration: MOTION.duration.page, fill: "none" },
    );
  }, [pathname, mainRef]);
}
