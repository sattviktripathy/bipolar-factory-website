"use client";

import { motion } from "framer-motion";
import { Rocket, Heart, Eye, Diamond, Sprout, Compass } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import FadeIn from "@/components/animations/FadeIn";
import StaggerContainer from "@/components/animations/StaggerContainer";
import { staggerItemVariants } from "@/components/animations/StaggerContainer";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import {
  COMPANY_INFO,
  VALUES,
  INDUSTRIES,
  MISSION_STATEMENT,
  ABOUT_TEXT,
} from "@/lib/constants";

/* ------------------------------------------------------------------ */
/*  Icon map for Values                                               */
/* ------------------------------------------------------------------ */

const iconMap: Record<string, LucideIcon> = {
  Rocket,
  Heart,
  Eye,
  Diamond,
  Sprout,
  Compass,
};

/* ------------------------------------------------------------------ */
/*  Industry emoji map                                                */
/* ------------------------------------------------------------------ */

const industryEmoji: Record<string, string> = {
  Retail: "🛍",
  Manufacturing: "🏭",
  "Civil Aviation": "✈",
  "Road Safety": "🛣",
  Entertainment: "🎬",
  "Waste Management": "♻",
};

/* ------------------------------------------------------------------ */
/*  Quick stats for hero                                              */
/* ------------------------------------------------------------------ */

const quickStats = [
  "Est. 2020",
  "Coimbatore, India",
  "5+ Industries",
];

/* ------------------------------------------------------------------ */
/*  Page                                                              */
/* ------------------------------------------------------------------ */

export default function AboutPage() {
  return (
    <>
      {/* =============================================================
          SECTION 1 — HERO
      ============================================================= */}
      <section className="pt-32 pb-20 bg-surface-dark relative overflow-hidden">
        <div className="min-h-[70vh] flex items-center">
          <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left — Content */}
            <div className="relative z-10">
              <FadeIn>
                <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-brand-orange mb-6 font-body">
                  About Us
                </span>
              </FadeIn>

              <FadeIn delay={0.1}>
                <h1 className="font-display text-6xl lg:text-8xl font-extrabold tracking-tight text-text-primary leading-[0.95]">
                  We Build
                  <br />
                  <span className="gradient-text">For People.</span>
                </h1>
              </FadeIn>

              <FadeIn delay={0.3}>
                <p className="mt-8 max-w-lg text-text-secondary text-base leading-relaxed font-body">
                  {ABOUT_TEXT}
                </p>
              </FadeIn>

              <FadeIn delay={0.5}>
                <div className="mt-8 flex flex-wrap gap-3">
                  {quickStats.map((stat) => (
                    <span
                      key={stat}
                      className="inline-flex items-center gap-2 px-4 py-2 border border-border-subtle rounded-full text-sm text-text-secondary font-body"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-orange flex-shrink-0" />
                      {stat}
                    </span>
                  ))}
                </div>
              </FadeIn>
            </div>

            {/* Right — Decorative (lg only) */}
            <div className="hidden lg:flex items-center justify-center relative">
              <span className="font-display text-[200px] font-extrabold text-white/[0.03] leading-none select-none pointer-events-none">
                bpf
              </span>
              {/* Subtle glow behind text */}
              <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] pointer-events-none"
                style={{
                  background:
                    "radial-gradient(circle, rgba(255,107,0,0.05) 0%, transparent 60%)",
                  filter: "blur(60px)",
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* =============================================================
          SECTION 2 — COMPANY STORY
      ============================================================= */}
      <section className="py-24 bg-surface-dark">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left — Narrative */}
          <FadeIn>
            <h2 className="font-display text-3xl font-bold text-text-primary mb-8">
              Our Story
            </h2>

            <div className="space-y-6 text-text-secondary text-sm leading-relaxed font-body">
              <p>
                Founded in 2020, Bipolar Factory emerged from a simple but powerful
                belief: that seemingly insurmountable challenges are, in fact,
                opportunities waiting for the right ideas. We are not just a company;
                we are a collective of dreamers, thinkers, and doers united by our
                relentless pursuit of innovation.
              </p>

              <p>
                Over the years, we have expanded our impact across a remarkable
                breadth of industries &mdash; from retail and manufacturing to civil
                aviation, road safety, entertainment, and waste management. Each
                sector has presented unique challenges, and each has pushed us to
                develop solutions that redefine what technology can achieve for
                businesses and communities alike.
              </p>

              <p>
                {MISSION_STATEMENT.substring(0, MISSION_STATEMENT.indexOf(". We are the catalyst"))}
                . We transform ideas into products that not only solve problems, but
                rewrite the very essence of everyday living.
              </p>
            </div>
          </FadeIn>

          {/* Right — Industries */}
          <FadeIn direction="right">
            <h3 className="font-display text-xl font-bold text-text-primary mb-6">
              Industries We Serve
            </h3>

            <div className="flex flex-wrap gap-3">
              {INDUSTRIES.map((industry) => (
                <span
                  key={industry}
                  className="inline-flex items-center gap-2 bg-surface-card border border-border-subtle py-2 px-4 rounded-full text-text-secondary text-sm font-body transition-colors duration-300 hover:border-brand-orange/30"
                >
                  <span className="text-base">{industryEmoji[industry] || "🔧"}</span>
                  {industry}
                </span>
              ))}
            </div>

            {/* Additional context card */}
            <div className="mt-8 bg-surface-card border border-border-subtle rounded-2xl p-6">
              <p className="text-text-muted text-xs uppercase tracking-[0.15em] font-body mb-2">
                Headquarters
              </p>
              <p className="text-text-primary text-sm font-body font-medium">
                {COMPANY_INFO.legalName}
              </p>
              <p className="text-text-secondary text-sm font-body mt-1">
                Coimbatore, Tamil Nadu, India
              </p>
              <div className="w-full h-px bg-border-subtle my-4" />
              <p className="text-text-muted text-xs uppercase tracking-[0.15em] font-body mb-2">
                Get in Touch
              </p>
              <p className="text-text-secondary text-sm font-body">
                {COMPANY_INFO.email}
              </p>
              <p className="text-text-secondary text-sm font-body">
                {COMPANY_INFO.phone}
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* =============================================================
          SECTION 3 — OUR VALUES
      ============================================================= */}
      <section className="py-24 bg-surface-card/20">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            eyebrow="OUR VALUES"
            title="The Principles That Drive Us"
            align="center"
            className="mb-16"
          />

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {VALUES.map((value) => {
              const Icon = iconMap[value.icon];
              return (
                <motion.div
                  key={value.title}
                  variants={staggerItemVariants}
                  className="group bg-surface-card border border-border-subtle rounded-2xl p-8 transition-all duration-300 hover:border-brand-orange/30 hover:-translate-y-0.5"
                >
                  {/* Icon */}
                  <div className="w-12 h-12 rounded-lg bg-brand-orange/10 flex items-center justify-center">
                    {Icon && <Icon className="w-6 h-6 text-brand-orange" />}
                  </div>

                  {/* Title */}
                  <h3 className="font-display font-bold text-xl text-text-primary mt-4">
                    {value.title}
                  </h3>

                  {/* Description */}
                  <p className="text-text-secondary text-sm leading-relaxed mt-2 font-body">
                    {value.description}
                  </p>
                </motion.div>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* =============================================================
          SECTION 4 — MISSION
      ============================================================= */}
      <section className="py-24 relative overflow-hidden bg-surface-dark">
        {/* Decorative orange gradient blob */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse, rgba(255,107,0,0.06) 0%, transparent 70%)",
            filter: "blur(80px)",
          }}
        />

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <FadeIn>
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-brand-orange mb-6 font-body">
              Our Mission
            </span>

            {/* Decorative large quote marks */}
            <div className="relative">
              <span className="absolute -top-8 -left-4 font-display text-[120px] leading-none text-brand-orange/[0.07] select-none pointer-events-none">
                &ldquo;
              </span>
              <span className="absolute -bottom-16 -right-4 font-display text-[120px] leading-none text-brand-orange/[0.07] select-none pointer-events-none rotate-180">
                &ldquo;
              </span>

              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary italic leading-[1.15] mb-8">
                Change as a Call to Action
              </h2>

              <p className="text-text-secondary text-lg leading-relaxed font-body max-w-3xl mx-auto">
                {MISSION_STATEMENT}
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* =============================================================
          SECTION 5 — CTA
      ============================================================= */}
      <section className="py-20 bg-surface-dark">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <FadeIn>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-text-primary leading-[1.1] mb-6">
              Ready to transform your vision
              <br />
              into reality?
            </h2>
            <p className="text-text-secondary text-base max-w-xl mx-auto mb-10 font-body leading-relaxed">
              We&apos;re always looking for new partners and ambitious projects.
              Let&apos;s explore what we can build together.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button variant="primary" size="lg" href="/contact">
                Get in Touch
              </Button>
              <Button variant="ghost" size="lg" href="/products">
                Explore Our Products
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
