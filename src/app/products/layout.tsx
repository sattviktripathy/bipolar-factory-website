import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Products",
  description:
    "Discover OLY Store Sync, OLY Control Center, and Metawood — three groundbreaking products from Bipolar Factory crafted for the industries of tomorrow.",
  openGraph: {
    title: "Our Products | Bipolar Factory",
    description:
      "Explore OLY Store Sync (retail AI analytics), OLY Control Center (VMS), and Metawood (AR/VR streaming platform) — innovations built to redefine industries.",
  },
  twitter: {
    title: "Our Products | Bipolar Factory",
    description: "OLY Store Sync · OLY Control Center · Metawood",
  },
};

export default function ProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
