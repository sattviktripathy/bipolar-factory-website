import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Technology Partnership",
  description:
    "Partner with Bipolar Factory as your dedicated technology arm. We offer technical consulting, digital transformation, custom software development, AI/ML solutions, and cloud infrastructure.",
  openGraph: {
    title: "Technology Partnership | Bipolar Factory",
    description:
      "Embed our cross-functional teams within your organization. From ideation to deployment — strategy, design, engineering, and data science under one roof.",
  },
  twitter: {
    title: "Technology Partnership | Bipolar Factory",
    description: "Your dedicated technology partner for end-to-end innovation.",
  },
};

export default function TechnologyPartnershipLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
