"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Lightbulb, Layers, FlaskConical, Code } from "lucide-react";
import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";
import FadeIn from "@/components/animations/FadeIn";
import CountUp from "@/components/animations/CountUp";
import StaggerContainer from "@/components/animations/StaggerContainer";
import { staggerItemVariants } from "@/components/animations/StaggerContainer";
import { PRODUCTS, TESTIMONIALS, BIHAR_CASE_STUDY } from "@/lib/constants";

/* ------------------------------------------------------------------ */
/*  Variants                                                          */
/* ------------------------------------------------------------------ */

const wordContainerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.2 },
  },
};

const wordVariants = {
  hidden: { opacity: 0, y: 20, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.5, ease: [0.21, 0.47, 0.32, 0.98] as const },
  },
};

/* ------------------------------------------------------------------ */
/*  Service card data (Section 3)                                     */
/* ------------------------------------------------------------------ */

const serviceCards = [
  {
    icon: Lightbulb,
    title: "Technical Consulting",
    desc: "Strategic advisory to navigate complex technical decisions and architect future-proof solutions.",
  },
  {
    icon: Layers,
    title: "Digital Transformation",
    desc: "Modernize legacy systems with cloud-native architectures, automation, and data-driven insights.",
  },
  {
    icon: FlaskConical,
    title: "Research & Development",
    desc: "Cutting-edge R&D in AI/ML, computer vision, and IoT from concept to production.",
  },
  {
    icon: Code,
    title: "Custom App Development",
    desc: "Bespoke software tailored to your unique requirements, built with modern stacks.",
  },
];

/* ------------------------------------------------------------------ */
/*  Client names (Section 6)                                          */
/* ------------------------------------------------------------------ */

const clientNames = [
  "Election Commission of India",
  "Government of Tamil Nadu",
  "Zigma",
  "WoTA",
  "iNET Secure Labs",
];

/* ------------------------------------------------------------------ */
/*  Page                                                              */
/* ------------------------------------------------------------------ */

export default function HomePage() {
  const headlineParts = [
    { words: "Innovations of tomorrow,", break: true },
    { words: "delivered today.", break: false },
  ];

  const allWords = headlineParts.flatMap((part) => {
    const mapped = part.words.split(" ").map((w) => ({ text: w, break: false }));
    if (part.break && mapped.length > 0) {
      mapped[mapped.length - 1] = { ...mapped[mapped.length - 1], break: true };
    }
    return mapped;
  });

  return (
    <>
      {/* =============================================================
          SECTION 1 — HERO
      ============================================================= */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-surface-dark">
        {/* dot-grid overlay */}
        <div className="absolute inset-0 dot-grid pointer-events-none" />

        {/* animated orange glow blob */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full animate-float pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(255,107,0,0.08) 0%, rgba(255,107,0,0.03) 40%, transparent 70%)",
            filter: "blur(80px)",
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center flex flex-col items-center">
          {/* Headline */}
          <motion.h1
            className="font-display text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-extrabold leading-tight tracking-tight text-text-primary"
            variants={wordContainerVariants}
            initial="hidden"
            animate="visible"
          >
            {allWords.map((word, i) => (
              <span key={i}>
                <motion.span className="inline-block" variants={wordVariants}>
                  {word.text}
                </motion.span>
                {word.break ? <br /> : " "}
              </span>
            ))}
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            className="mt-8 text-lg text-text-secondary max-w-2xl leading-relaxed font-body"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
          >
            We are a collective of forward-thinking minds driven by a singular purpose:
            to harness the power of technology for the betterment of society.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="mt-10 flex flex-col sm:flex-row items-center gap-4"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
          >
            <Button variant="primary" size="lg" href="/products">
              Explore Products
            </Button>
            <Button variant="secondary" size="lg" href="/technology-partnership">
              Partner With Us
            </Button>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10">
          <span
            className="text-[10px] tracking-[0.3em] uppercase text-text-muted font-body"
            style={{ writingMode: "vertical-rl" }}
          >
            Scroll
          </span>
          <div className="w-px h-8 bg-border-subtle relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-brand-orange animate-scroll-line" />
          </div>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          >
            <ChevronDown className="w-4 h-4 text-text-muted" />
          </motion.div>
        </div>
      </section>

      {/* =============================================================
          SECTION 2 — PRODUCTS PREVIEW
      ============================================================= */}
      <section className="py-24 bg-surface-dark">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            eyebrow="OUR PRODUCTS"
            title="Explore the Frontier of Innovation"
            subtitle="Three groundbreaking products crafted for the industries of tomorrow."
            align="center"
            className="mb-16"
          />

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PRODUCTS.map((product) => (
              <motion.div
                key={product.id}
                variants={staggerItemVariants}
                className="group bg-surface-card border border-border-subtle rounded-2xl overflow-hidden transition-all duration-300 hover:border-brand-orange/30 hover:shadow-[0_0_40px_rgba(255,107,0,0.08)]"
              >
                <div className="relative aspect-video overflow-hidden">
                  <Image
                    src={product.cardImageSrc}
                    alt={product.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-card/80 to-transparent" />
                </div>
                <div className="p-6">
                  <h3 className="font-display font-bold text-xl text-text-primary">
                    {product.name}
                  </h3>
                  <p className="text-text-secondary text-sm mt-1 leading-relaxed">
                    {product.tagline}
                  </p>
                  <Link
                    href={`/products#${product.id}`}
                    className="inline-flex items-center gap-1 text-brand-orange text-sm font-medium mt-4 hover:gap-2 transition-all duration-300"
                  >
                    Discover
                    <span className="transition-transform duration-300 group-hover:translate-x-1">
                      &rarr;
                    </span>
                  </Link>
                </div>
              </motion.div>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* =============================================================
          SECTION 3 — TECHNOLOGY PARTNERSHIP
      ============================================================= */}
      <section className="py-24 bg-surface-dark">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left column */}
          <div>
            <SectionHeading
              eyebrow="TECHNOLOGY PARTNERSHIP"
              title="Your Vision,<br/>Our Expertise"
              subtitle="We embed ourselves in your organization as a dedicated technology arm, bringing deep expertise across the full development lifecycle."
              className="mb-8"
            />
            <p className="text-text-secondary text-sm leading-relaxed mb-8 max-w-lg font-body">
              From ideation to deployment, our cross-functional teams collaborate
              closely with yours to deliver solutions that move the needle. We
              bring strategy, design, engineering, and data science under one
              roof.
            </p>
            <Button variant="ghost" href="/technology-partnership">
              Explore Partnership
            </Button>
          </div>

          {/* Right column — 2x2 grid */}
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {serviceCards.map((card) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.title}
                  variants={staggerItemVariants}
                  className="border border-border-subtle p-6 rounded-xl transition-all duration-300 hover:border-brand-orange/30 hover:bg-surface-card/50"
                >
                  <div className="w-10 h-10 rounded-lg bg-brand-orange/10 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-brand-orange" />
                  </div>
                  <h4 className="font-display font-semibold text-text-primary text-sm">
                    {card.title}
                  </h4>
                  <p className="text-text-secondary text-xs mt-1 leading-relaxed line-clamp-2">
                    {card.desc}
                  </p>
                </motion.div>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* =============================================================
          SECTION 4 — CASE STUDY HIGHLIGHT
      ============================================================= */}
      <section
        className="py-24 relative overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, #0A0A0A 0%, #0D0D0F 50%, #0A0A0A 100%)",
        }}
      >
        {/* Diagonal lines pattern */}
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, transparent, transparent 40px, rgba(255,255,255,0.5) 40px, rgba(255,255,255,0.5) 41px)",
          }}
        />

        <div className="max-w-7xl mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left — Image */}
          <FadeIn direction="left">
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
              <Image
                src={BIHAR_CASE_STUDY.imageSrc}
                alt={BIHAR_CASE_STUDY.client}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
              {/* Orange gradient overlay at bottom */}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-orange/20 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="font-display font-bold text-text-primary text-lg">
                  {BIHAR_CASE_STUDY.client}
                </p>
                <div className="flex flex-wrap gap-2 mt-2">
                  {BIHAR_CASE_STUDY.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-3 py-1 bg-surface-dark/60 backdrop-blur-sm border border-border-subtle rounded-full text-text-secondary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Right — Content */}
          <FadeIn direction="right">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-brand-orange mb-4 font-body">
              Spotlight on Success
            </span>
            <h3 className="font-display text-3xl sm:text-4xl font-bold text-text-primary leading-[1.1] mb-4">
              {BIHAR_CASE_STUDY.title}
            </h3>
            <p className="text-text-secondary text-sm leading-relaxed mb-8 font-body">
              {BIHAR_CASE_STUDY.summary}
            </p>

            {/* 3 metrics */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              {BIHAR_CASE_STUDY.metrics.slice(0, 3).map((metric) => (
                <div key={metric.label} className="text-center">
                  <div className="font-display text-2xl sm:text-3xl font-bold text-text-primary">
                    <CountUp
                      end={metric.value}
                      suffix={metric.suffix}
                      prefix={metric.prefix}
                    />
                  </div>
                  <p className="text-text-muted text-xs mt-1 font-body">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>

            <Button variant="ghost" href={`/case-studies/${BIHAR_CASE_STUDY.slug}`}>
              Read Full Case Study
            </Button>
          </FadeIn>
        </div>
      </section>

      {/* =============================================================
          SECTION 5 — TESTIMONIALS
      ============================================================= */}
      <section className="py-24 bg-surface-card/30">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            eyebrow="TESTIMONIALS"
            title="What Our Clients Say"
            align="center"
            className="mb-16"
          />

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => {
              const initial = t.author.charAt(0);
              return (
                <motion.div
                  key={t.id}
                  variants={staggerItemVariants}
                  className="bg-surface-elevated border border-border-subtle rounded-2xl p-8 flex flex-col transition-all duration-300 hover:border-brand-orange/20"
                >
                  {/* Large quote mark */}
                  <span className="font-display text-6xl leading-none text-brand-orange select-none">
                    &ldquo;
                  </span>

                  {/* Quote */}
                  <p className="italic text-text-secondary text-sm leading-relaxed mt-2 flex-1 font-body">
                    {t.quote}
                  </p>

                  {/* Separator */}
                  <div className="w-full h-px bg-border-subtle mt-6 mb-4" />

                  {/* Author */}
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-brand-orange/20 flex items-center justify-center flex-shrink-0">
                      <span className="font-display font-bold text-brand-orange text-sm">
                        {initial}
                      </span>
                    </div>
                    <div>
                      <p className="font-semibold text-text-primary text-sm font-body">
                        {t.author}
                      </p>
                      <p className="text-text-muted text-xs font-body">
                        {t.role}, {t.company}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* =============================================================
          SECTION 6 — CLIENT LOGOS MARQUEE
      ============================================================= */}
      <section className="py-16 bg-surface-dark overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            eyebrow="TRUSTED BY"
            title="Every Client Is a Valuable Long-Term Partner"
            align="center"
            className="mb-12"
          />
        </div>

        <div className="relative overflow-hidden">
          {/* Fade edges */}
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-surface-dark to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-surface-dark to-transparent z-10 pointer-events-none" />

          <div className="marquee-track">
            {[...clientNames, ...clientNames].map((name, i) => (
              <span
                key={i}
                className="px-8 py-3 border border-border-subtle rounded-full text-text-secondary text-sm whitespace-nowrap mx-2 flex-shrink-0 font-body"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* =============================================================
          SECTION 7 — CTA BANNER
      ============================================================= */}
      <section
        className="py-24 relative overflow-hidden"
        style={{
          background:
            "linear-gradient(180deg, #0A0A0A 0%, rgba(255,107,0,0.08) 50%, #0A0A0A 100%)",
        }}
      >
        {/* Decorative glow */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse, rgba(255,107,0,0.12) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <FadeIn>
            <h2 className="font-display text-4xl lg:text-5xl font-bold text-text-primary leading-[1.1] mb-6">
              Ready to build something
              <br />
              extraordinary?
            </h2>
            <p className="text-text-secondary text-lg max-w-xl mx-auto mb-10 font-body leading-relaxed">
              Whether you have a bold idea or a complex challenge, our team is
              ready to turn it into reality. Let&apos;s create something remarkable
              together.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button variant="primary" size="lg" href="/contact">
                Start a Conversation
              </Button>
              <Button variant="secondary" size="lg" href="/case-studies">
                View Our Work
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
