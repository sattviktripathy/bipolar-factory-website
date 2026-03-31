import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Explore how Bipolar Factory has partnered with organizations across industries to solve complex challenges through innovative technology. Real problems, real solutions, real impact.",
  openGraph: {
    title: "Case Studies | Bipolar Factory",
    description:
      "From automating vote counting for the Bihar State Election Commission to transforming retail analytics — see how we deliver measurable technology impact.",
  },
  twitter: {
    title: "Case Studies | Bipolar Factory",
    description: "Real problems. Real solutions. Real impact.",
  },
};

export default function CaseStudiesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
