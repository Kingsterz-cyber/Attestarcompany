// ======================================================
// ATTESTAR COMPANY LIMITED
// Central SEO Configuration
// ======================================================

export const companyName = "Attestar";

export const companyDescriptor = "ENGINEERING";

export const legalCompanyName = "Attestar Company Limited";

export const businessDescription =
  "Attestar Company Limited is a generator spare parts shop in Rwanda offering generator filters, engine oils, starter batteries, fuel hoses, engine components, technical support and generator repair training enquiries.";

export const productionOrigin =
  "https://attestarcompany.vercel.app";

// ======================================================
// BUSINESS SEO INFORMATION
// ======================================================

export const businessSEO = {
  name: legalCompanyName,

  alternateName: companyName,

  description: businessDescription,

  url: productionOrigin,

  country: "Rwanda",

  countryCode: "RW",

  language: "en",

  locale: "en_RW",

  defaultImage: "/images/seo-home.jpg",

  keywords: [
    "Attestar Company Limited",
    "Attestar Engineering",
    "Generator spare parts in Rwanda",
    "Generator spare parts Kigali",
    "Generator filters in Rwanda",
    "Generator engine oil Rwanda",
    "Generator batteries Rwanda",
    "Generator maintenance Rwanda",
    "Generator repair services Rwanda",
    "Generator technical support Rwanda",
    "Generator repair training Rwanda",
  ],
} as const;

// ======================================================
// CANONICAL URL UTILITIES
// ======================================================

export function canonicalPath(path: string): string {
  const clean = path.split(/[?#]/)[0] || "/";

  const normalized = clean
    .replace(/^\/+/, "")
    .replace(/\/+$/, "");

  return normalized ? `/${normalized}` : "/";
}

export function publicUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) {
    return path;
  }

  return `${productionOrigin}${canonicalPath(path)}`;
}

// ======================================================
// STRUCTURED DATA — JSON-LD
// ======================================================

export function jsonLd(
  data: Record<string, unknown>
) {
  return {
    type: "application/ld+json",

    children: JSON.stringify(data).replace(
      /</g,
      "\\u003c"
    ),
  };
}

// ======================================================
// BREADCRUMB STRUCTURED DATA
// ======================================================

export function breadcrumbData(
  path: string,
  name: string,
  product = false
) {
  return {
    "@context": "https://schema.org",

    "@type": "BreadcrumbList",

    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: publicUrl("/"),
      },

      ...(product
        ? [
            {
              "@type": "ListItem",
              position: 2,
              name: "Products",
              item: publicUrl("/products"),
            },
          ]
        : []),

      {
        "@type": "ListItem",
        position: product ? 3 : 2,
        name,
        item: publicUrl(path),
      },
    ],
  };
}

// ======================================================
// PAGE SEO OPTIONS
// ======================================================

export type PageSEOOptions = {
  fullTitle?: boolean;
  noindex?: boolean;
  type?: string;
  breadcrumb?: string;
  image?: string;
};

// ======================================================
// MAIN PAGE SEO FUNCTION
// ======================================================

export function pageHead(
  title: string,
  description: string,
  path: string,
  options: PageSEOOptions = {}
) {
  const url = publicUrl(path);

  const seoTitle = options.fullTitle
    ? title
    : `${title} | Attestar`;

  const imageUrl = publicUrl(
    options.image ?? businessSEO.defaultImage
  );

  return {
    meta: [
      // ----------------------------------------------
      // PRIMARY SEARCH ENGINE METADATA
      // ----------------------------------------------

      {
        title: seoTitle,
      },

      {
        name: "description",
        content: description,
      },

      // ----------------------------------------------
      // OPEN GRAPH — SOCIAL MEDIA
      // ----------------------------------------------

      {
        property: "og:title",
        content: seoTitle,
      },

      {
        property: "og:site_name",
        content: legalCompanyName,
      },

      {
        property: "og:description",
        content: description,
      },

      {
        property: "og:type",
        content: options.type ?? "website",
      },

      {
        property: "og:url",
        content: url,
      },

      {
        property: "og:locale",
        content: businessSEO.locale,
      },

      {
        property: "og:image",
        content: imageUrl,
      },

      {
        property: "og:image:width",
        content: "1200",
      },

      {
        property: "og:image:height",
        content: "630",
      },

      {
        property: "og:image:alt",
        content:
          "Attestar Company Limited — Generator Spare Parts and Technical Services in Rwanda",
      },

      // ----------------------------------------------
      // TWITTER / X SOCIAL SHARING
      // ----------------------------------------------

      {
        name: "twitter:card",
        content: "summary_large_image",
      },

      {
        name: "twitter:title",
        content: seoTitle,
      },

      {
        name: "twitter:description",
        content: description,
      },

      {
        name: "twitter:image",
        content: imageUrl,
      },

      {
        name: "twitter:image:alt",
        content:
          "Attestar Company Limited in Rwanda",
      },

      // ----------------------------------------------
      // SEARCH ENGINE INDEXING
      // ----------------------------------------------

      ...(options.noindex
        ? [
            {
              name: "robots",
              content: "noindex, follow",
            },
          ]
        : []),
    ],

    // ----------------------------------------------
    // CANONICAL URL
    // ----------------------------------------------

    links: [
      {
        rel: "canonical",
        href: url,
      },
    ],

    // ----------------------------------------------
    // BREADCRUMB STRUCTURED DATA
    // ----------------------------------------------

    scripts: options.breadcrumb
      ? [
          jsonLd(
            breadcrumbData(
              path,
              options.breadcrumb
            )
          ),
        ]
      : [],
  };
}

// ======================================================
// GENERATOR TECHNICAL SERVICES
// ======================================================

export const services = [
  {
    title: "Emergency Generator Repair",

    description:
      "Fast troubleshooting when a generator will not start, shuts down unexpectedly or loses power.",

    points: [
      "Starting problems",
      "Unexpected shutdowns",
      "Power loss",
    ],
  },

  {
    title: "Scheduled Servicing & Filter Changes",

    description:
      "Routine oil and filter changes, fluid checks and safety inspections help prevent sudden breakdowns.",

    points: [
      "Oil and filter changes",
      "Fluid checks",
      "Safety inspections",
    ],
  },

  {
    title: "Automatic Power Switching (ATS Panels)",

    description:
      "Automatic transfer switches start the generator and move the load when grid power fails.",

    points: [
      "ATS panel checks",
      "Power transfer",
      "Control support",
    ],
  },

  {
    title: "Alternator Rewinding & Voltage Tuning",

    description:
      "Help with flickering lights, unstable voltage, alternator winding faults and AVR (automatic voltage regulator) settings.",

    points: [
      "Alternator rewinding",
      "Voltage stability",
      "AVR calibration",
    ],
  },

  {
    title: "Full Load & Power Capacity Testing",

    description:
      "Test generator performance under load and check that it can carry the required equipment.",

    points: [
      "Load testing",
      "Capacity checks",
      "Insulation testing",
    ],
  },

  {
    title: "On-Site Field Troubleshooting & Wiring",

    description:
      "Discuss on-site support for panel wiring, safety switches and sensor faults. Location and scheduling are confirmed with our team.",

    points: [
      "Electrical wiring",
      "Safety interlocks",
      "Sensor faults",
    ],
  },
];

// ======================================================
// GENERATOR TRAINING PROGRAMS
// ======================================================

export const trainingTracks = [
  {
    level: "Foundation",

    duration: "3 days",

    title: "Generator Operation & Daily Care",

    audience:
      "Facility caretakers, security supervisors and hotel maintenance staff.",

    topics: [
      "Pre-start inspection, emergency stops and daily logbook checks",
      "Fuel cleanliness, air filters and battery electrolyte care",
      "Safe start-up, routine operation and shutdown procedures",
    ],
  },

  {
    level: "Advanced",

    duration: "5 days",

    title: "Electrical Controls & Fault Diagnosis",

    audience:
      "Electricians, mechanical technicians and site engineers.",

    topics: [
      "Read wiring diagrams and set up Deep Sea or ComAp controllers",
      "Interpret error codes, test oil-pressure and coolant-temperature sensors, and practice replacements",
      "Troubleshoot starter motor and electrical control faults",
    ],
  },

  {
    level: "Specialist",

    duration: "5 days",

    title: "ATS Panels, Alternators & Multi-Unit Sync",

    audience:
      "Senior industrial engineers, plant managers and electrical contractors.",

    topics: [
      "Automatic transfer switch logic and motor operators",
      "Alternator winding insulation testing with a Megger and AVR stability tuning",
      "Phase synchronization for multi-generator installations",
    ],
  },
] as const;

// ======================================================
// TRAINING DELIVERABLES
// ======================================================

export const trainingDeliverables = [
  "Hands-on workshop time with running diesel generator sets.",

  "Attestar preventative-maintenance checklists and diagnostic flowcharts.",

  "Certificate of Practical Training Completion issued by Attestar.",
] as const;
