import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bihar Election Case Study",
  description:
    "How Bipolar Factory built an AI-powered automated vote counting system for the Bihar State Election Commission — achieving 100% accuracy with less than 7 seconds latency across 4,620 EVMs.",
  openGraph: {
    title: "Automating Vote Counting for Bihar State Election Commission | Bipolar Factory",
    description:
      "An end-to-end computer vision pipeline trained on 650,000+ data points to automate EVM vote counting with 100% accuracy and <7s latency.",
  },
  twitter: {
    title: "Bihar Election Case Study | Bipolar Factory",
    description:
      "AI-powered vote counting: 4,620 EVMs · 100% accuracy · <7s latency · 70,000+ datapoints.",
  },
};

export default function BiharElectionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
