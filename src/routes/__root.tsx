import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, useRef, type ReactNode } from "react";
import { useRouterState } from "@tanstack/react-router";
import { usePageMotion } from "../lib/motion";

import { OrderProvider } from "../components/order-experience";
import { Header, Footer } from "../components/site-layout";
import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import {
  jsonLd,
  legalCompanyName,
  companyName,
  businessDescription,
  publicUrl,
} from "../lib/site";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">
          Page not found
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();

  useEffect(() => {
    reportLovableError(error, {
      boundary: "tanstack_root_error_component",
    });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{
  queryClient: QueryClient;
}>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },

      // Google Search Console — Vercel verification
      {
        name: "google-site-verification",
        content: "2A8vGl-3kJF7HyYuA979B9VpWTmOJ_AgopQVeBCOlIQ",
      },

      { name: "author", content: "Attestar" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: legalCompanyName },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [
      jsonLd({
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Organization",
            "@id": `${publicUrl("/")}#organization`,
            name: legalCompanyName,
            alternateName: companyName,
            description: businessDescription,
            url: publicUrl("/"),
            logo: {
              "@type": "ImageObject",
              url: publicUrl("/attestar-icon.png"),
            },
            areaServed: {
              "@type": "Country",
              name: "Rwanda",
            },
          },
          {
            "@type": "WebSite",
            "@id": `${publicUrl("/")}#website`,
            name: legalCompanyName,
            alternateName: companyName,
            description: businessDescription,
            url: publicUrl("/"),
            inLanguage: "en",
            publisher: {
              "@id": `${publicUrl("/")}#organization`,
            },
          },
        ],
      }),
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      {
        rel: "icon",
        href: "/attestar-icon.png",
        type: "image/png",
        sizes: "48x48",
      },
      {
        rel: "icon",
        href: "/favicon.svg",
        type: "image/svg+xml",
      },
      {
        rel: "preconnect",
        href: "https://fonts.googleapis.com",
      },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700&family=Outfit:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600;700&family=Manrope:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400;1,500;1,600&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.remove("dark");`,
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var d=document.documentElement;if(!window.matchMedia||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;d.classList.add("att-motion-pending");setTimeout(function(){d.classList.remove("att-motion-pending")},1400)}catch(e){}})();`,
          }}
        />
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });
  const mainRef = useRef<HTMLElement>(null);
  usePageMotion(pathname, mainRef);

  return (
    <QueryClientProvider client={queryClient}>
      <OrderProvider>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <div id="top">
          <div className="att-scroll-progress" aria-hidden="true" />
          <Header />
          <main id="main-content" ref={mainRef} className="att-route-enter">
            <Outlet />
          </main>
          <Footer />
        </div>
      </OrderProvider>
    </QueryClientProvider>
  );
}
