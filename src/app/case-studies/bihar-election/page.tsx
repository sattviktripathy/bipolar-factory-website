"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { X } from "lucide-react";
import FadeIn from "@/components/animations/FadeIn";
import CountUp from "@/components/animations/CountUp";
import StaggerContainer, {
  staggerItemVariants,
} from "@/components/animations/StaggerContainer";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { BIHAR_CASE_STUDY } from "@/lib/constants";

const painPoints = [
  "Manual counting is prone to human errors such as miscounting or misinterpreting ballots",
  "The process is extremely time-consuming, especially with high voter turnout",
  "Lack of a transparent, real-time digital audit trail for public verification",
];

export default function BiharElectionCaseStudyPage() {
  return (
    <div className="min-h-screen bg-surface-dark">
      {/* Hero Section */}
      <section className="pt-32 pb-16 relative min-h-[60vh] flex items-end">
        {/* Background Image */}
        <Image
          src={BIHAR_CASE_STUDY.imageSrc}
          alt={BIHAR_CASE_STUDY.title}
          fill
          sizes="100vw"
          className="object-cover opacity-20"
          priority
        />
        {/* Dark overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#08080A] via-[#08080A]/80 to-transparent" />

        {/* Content */}
        <div className="relative z-10 w-full px-6 sm:px-8 lg:px-16 pb-16">
          <div className="max-w-7xl mx-auto">
            <FadeIn>
              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {BIHAR_CASE_STUDY.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-surface-elevated/80 border border-border-subtle px-3 py-1 rounded-full text-xs text-text-secondary font-body backdrop-blur-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </FadeIn>
            <FadeIn delay={0.1}>
              <h1 className="font-display text-4xl lg:text-6xl font-extrabold text-text-primary leading-[1.05] mb-6 max-w-4xl">
                {BIHAR_CASE_STUDY.title}
              </h1>
            </FadeIn>
            <FadeIn delay={0.2}>
              <p className="text-brand-orange text-sm font-semibold uppercase tracking-wide font-body">
                {BIHAR_CASE_STUDY.client}
              </p>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Challenge Section */}
      <section className="py-24 px-6 sm:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Left — Challenge text */}
            <FadeIn direction="left">
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-brand-orange mb-4 font-body">
                THE CHALLENGE
              </span>
              <h2 className="font-display text-3xl lg:text-4xl font-bold text-text-primary mb-6 leading-[1.15]">
                The Challenge
              </h2>
              <p className="text-text-secondary text-base leading-relaxed font-body">
                {BIHAR_CASE_STUDY.challenge}
              </p>
            </FadeIn>

            {/* Right — Pain points card */}
            <FadeIn direction="right" delay={0.15}>
              <div className="bg-surface-card border border-border-subtle rounded-2xl p-8">
                <h3 className="font-display font-bold text-lg text-text-primary mb-6">
                  Key Pain Points
                </h3>
                <ul className="space-y-5">
                  {painPoints.map((point, i) => (
                    <li key={i} className="flex gap-4">
                      <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-red-500/10 flex items-center justify-center mt-0.5">
                        <X className="w-4 h-4 text-red-500" />
                      </div>
                      <p className="text-text-secondary text-sm leading-relaxed font-body">
                        {point}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-24 px-6 sm:px-8 lg:px-16 bg-surface-card/20">
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-brand-orange mb-4 font-body">
              THE SOLUTION
            </span>
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-text-primary mb-6 leading-[1.15] max-w-3xl">
              The Solution
            </h2>
            <p className="text-text-secondary text-base lg:text-lg leading-relaxed max-w-3xl mb-16 font-body">
              {BIHAR_CASE_STUDY.solution}
            </p>
          </FadeIn>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BIHAR_CASE_STUDY.solutionPillars.map((pillar, index) => (
              <motion.div
                key={pillar.title}
                variants={staggerItemVariants}
                className="bg-surface-elevated border border-border-subtle p-8 rounded-2xl group hover:border-brand-orange/30 transition-colors duration-300"
              >
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-brand-orange/10 text-brand-orange font-display font-bold text-sm mb-6">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display font-bold text-lg text-text-primary mb-3">
                  {pillar.title}
                </h3>
                <p className="text-text-secondary text-sm leading-relaxed font-body">
                  {pillar.description}
                </p>
              </motion.div>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Key Metrics Section */}
      <section className="py-24 px-6 sm:px-8 lg:px-16 bg-surface-dark relative overflow-hidden">
        {/* Orange glow effect */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-orange/8 rounded-full blur-[150px] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto">
          <SectionHeading
            eyebrow="KEY METRICS"
            title="The Numbers That Define Success"
            align="center"
            className="mb-16"
          />

          <StaggerContainer className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {BIHAR_CASE_STUDY.metrics.map((metric) => (
              <motion.div
                key={metric.label}
                variants={staggerItemVariants}
                className="bg-surface-card border border-border-subtle rounded-2xl p-8 text-center group hover:border-brand-orange/30 transition-colors duration-300"
              >
                <div className="text-5xl font-display font-extrabold text-brand-orange mb-3">
                  <CountUp
                    end={metric.value}
                    prefix={metric.prefix || ""}
                    suffix={metric.suffix || ""}
                  />
                </div>
                <p className="text-text-secondary text-sm font-body">
                  {metric.label}
                </p>
              </motion.div>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Download CTA */}
      <section className="py-24 px-6 sm:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto text-center">
          <FadeIn>
            <h2 className="font-display text-3xl lg:text-4xl font-extrabold text-text-primary mb-4">
              Impressed by the results?
            </h2>
          </FadeIn>
          <FadeIn delay={0.1}>
            <p className="text-text-secondary text-lg max-w-2xl mx-auto mb-10 font-body">
              Get the full case study with detailed technical breakdowns,
              architecture diagrams, and implementation timelines.
            </p>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div className="flex flex-wrap justify-center gap-4">
              <Button variant="primary" size="lg" href="/contact">
                Download Case Study PDF
              </Button>
              <Button variant="secondary" size="lg" href="/contact">
                Start a Similar Project
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
