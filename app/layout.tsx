import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { event } from "@/app/event-content";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const title = "Capital Governance Forum UAE | IFS Copperleaf";
const description =
  "An invitation-only executive roundtable in Abu Dhabi on 27 January 2027, exploring how asset-intensive organisations connect strategy, risk and value to their capital plans.";

export const metadata: Metadata = {
  title,
  description,
  applicationName: "Capital Governance Forum UAE",
  authors: [{ name: "IFS Copperleaf" }],
  keywords: [
    "Capital Governance Forum UAE",
    "IFS Copperleaf",
    "capital planning",
    "asset investment planning",
    "executive roundtable Abu Dhabi",
  ],
  openGraph: {
    title,
    description,
    siteName: "IFS Copperleaf",
    locale: "en_GB",
    type: "website",
    images: [
      {
        // Share card artwork: midnight field, violet sunburst, event title.
        // Declared size is omitted so platforms use the file's intrinsic ratio.
        url: "/image.png",
        alt: "Capital Governance Forum UAE — invitation-only executive roundtable, Abu Dhabi, 27 January 2027",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/image.png"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#170430",
  colorScheme: "light",
};

const eventJsonLd = {
  "@context": "https://schema.org",
  "@type": "Event",
  name: event.name,
  description: event.tagline,
  startDate: `${event.dateISO}T09:00:00+04:00`,
  endDate: `${event.dateISO}T12:30:00+04:00`,
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  eventStatus: "https://schema.org/EventScheduled",
  isAccessibleForFree: false,
  location: {
    "@type": "Place",
    name: event.location,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Abu Dhabi",
      addressCountry: "AE",
    },
  },
  organizer: {
    "@type": "Organization",
    name: event.host,
    url: event.contact.websiteHref,
  },
  audience: {
    "@type": "BusinessAudience",
    audienceType: "C-suite and VP-level executives in asset-intensive industries",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className={`${inter.variable} h-full`}>
      <body className="flex min-h-full flex-col bg-paper text-graphite antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-accent focus:px-5 focus:py-3 focus:text-sm focus:font-medium focus:text-paper"
        >
          Skip to content
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(eventJsonLd) }}
        />
      </body>
    </html>
  );
}
