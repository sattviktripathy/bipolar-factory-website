import type { Metadata } from "next";
import { Syne, DM_Sans } from "next/font/google";
import { ThemeProvider } from "next-themes";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "600", "700", "800"],
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    template: "%s | Bipolar Factory",
    default: "Bipolar Factory | Dedicated Technology Partner",
  },
  description:
    "Bipolar Factory is a collective of forward-thinking minds driven by a singular purpose: to harness the power of technology for the betterment of society.",
  metadataBase: new URL("https://www.bipolarfactory.com"),
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Bipolar Factory",
    title: "Bipolar Factory | Dedicated Technology Partner",
    description: "Innovations of tomorrow, delivered today.",
    url: "https://www.bipolarfactory.com",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bipolar Factory | Dedicated Technology Partner",
    description: "Innovations of tomorrow, delivered today.",
    site: "@bipolarfactory",
  },
  robots: { index: true, follow: true },
  alternates: {
    canonical: "https://www.bipolarfactory.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${syne.variable} ${dmSans.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-surface-dark text-text-primary antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Bipolar Factory",
              legalName: "Bipolar Factory Private Limited",
              url: "https://www.bipolarfactory.com",
              logo: "https://www.bipolarfactory.com/images/logo-white.png",
              description:
                "A collective of forward-thinking minds driven by a singular purpose: to harness the power of technology for the betterment of society.",
              foundingDate: "2020",
              address: {
                "@type": "PostalAddress",
                streetAddress:
                  "2/118, First Floor, Nehru Nagar, Koundampalayam Road, Edayarpalayam",
                addressLocality: "Coimbatore",
                addressRegion: "Tamil Nadu",
                postalCode: "641025",
                addressCountry: "IN",
              },
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+91-422-256-8369",
                contactType: "customer service",
                email: "hello@bipolarfactory.com",
                availableLanguage: "English",
              },
              sameAs: [
                "https://www.facebook.com/bipolarfactory",
                "https://twitter.com/bipaboratory",
                "https://www.linkedin.com/company/bipolar-factory/",
              ],
            }),
          }}
        />
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
