import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Bipolar Factory is a collective of forward-thinking minds founded in 2020 in Coimbatore, India. We build technology solutions across retail, manufacturing, civil aviation, entertainment, and more.",
  openGraph: {
    title: "About Us | Bipolar Factory",
    description:
      "Founded in 2020, Bipolar Factory transforms seemingly insurmountable challenges into opportunities through technology innovation. Learn who we are and what drives us.",
  },
  twitter: {
    title: "About Us | Bipolar Factory",
    description:
      "A collective of dreamers, thinkers, and doers united by a singular purpose: to harness technology for the betterment of society.",
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
