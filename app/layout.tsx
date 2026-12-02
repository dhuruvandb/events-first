import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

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
  },
  twitter: {
    card: "summary",
    title,
    description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#170430",
  colorScheme: "light",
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
      </body>
    </html>
  );
}
