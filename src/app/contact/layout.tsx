import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Bipolar Factory. Whether you have a bold idea, a complex challenge, or want to explore a technology partnership — we'd love to hear from you.",
  openGraph: {
    title: "Contact Us | Bipolar Factory",
    description:
      "Reach out to our team in Coimbatore, India. Mon–Fri 9 AM–6 PM IST · hello@bipolarfactory.com · +91 422 256 8369",
  },
  twitter: {
    title: "Contact Us | Bipolar Factory",
    description:
      "Let's build something extraordinary together. Drop us a line.",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
