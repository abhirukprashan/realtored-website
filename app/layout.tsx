import type { Metadata } from "next";
import { Host_Grotesk } from "next/font/google";
import "./globals.css";
import { TransitionProvider } from "@/components/Transition";
import { LeadProvider } from "@/components/Lead";
import PageMotion from "@/components/PageMotion";
import { SITE } from "@/lib/data";

const host = Host_Grotesk({ variable: "--font-host", subsets: ["latin"], weight: ["400", "500"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "Ed Edirisooriya, REALTOR® in Walnut Creek, CA", template: "%s | Ed Edirisooriya, REALTOR®" },
  description: "Buy or sell a home in the East Bay with Ed Edirisooriya of KW Realty East Bay. Straight answers on price, financing and risk before you sign anything.",
  openGraph: { images: ["/images/hero.jpg"], type: "website" },
};

const agent = {
  "@context": "https://schema.org", "@type": "RealEstateAgent", name: SITE.name, url: SITE.url, telephone: SITE.phone, email: SITE.email,
  address: { "@type": "PostalAddress", streetAddress: SITE.street, addressLocality: "Walnut Creek", addressRegion: "CA", postalCode: "94596", addressCountry: "US" },
  parentOrganization: { "@type": "Organization", name: SITE.office },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={host.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `matchMedia("(prefers-reduced-motion: reduce)").matches||(document.documentElement.dataset.motion="")` }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(agent) }} />
      </head>
      <body>
        <a href="#main" className="btn btn-ink fixed top-3 left-3 z-[99] -translate-y-24 focus:translate-y-0">Skip to content</a>
        <TransitionProvider>
          <LeadProvider>
            <div id="page">{children}</div>
            <PageMotion />
          </LeadProvider>
        </TransitionProvider>
      </body>
    </html>
  );
}
