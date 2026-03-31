"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import FadeIn from "@/components/animations/FadeIn";
import CountUp from "@/components/animations/CountUp";
import Button from "@/components/ui/Button";
import { BIHAR_CASE_STUDY } from "@/lib/constants";

export default function CaseStudiesPage() {
  return (
    <div className="min-h-screen bg-surface-dark">
      {/* Hero Section */}
      <section className="pt-32 pb-16 px-6 sm:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-brand-orange mb-4 font-body">
              CASE STUDIES
            </span>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h1 className="font-display text-5xl lg:text-7xl font-extrabold text-text-primary leading-[1.05] mb-6">
              Real Problems.
              <br />
              Real Solutions.
              <br />
              Real Impact.
            </h1>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-text-secondary text-lg lg:text-xl leading-relaxed max-w-3xl">
              Explore how we have partnered with organizations across industries
              to solve complex challenges and deliver transformative results
              through innovative technology solutions.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Featured Case Study */}
      <section className="py-24 px-6 sm:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 rounded-3xl overflow-hidden border border-border-subtle">
              {/* Left — Image */}
              <div className="relative min-h-[400px]">
                <Image
                  src={BIHAR_CASE_STUDY.imageSrc}
                  alt={BIHAR_CASE_STUDY.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
                {/* Orange gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-brand-orange/20 via-brand-orange/10 to-transparent" />
              </div>

              {/* Right — Content */}
              <div className="bg-surface-card p-8 sm:p-12 flex flex-col justify-center">
                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {BIHAR_CASE_STUDY.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-surface-elevated border border-border-subtle px-3 py-1 rounded-full text-xs text-text-secondary font-body"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Client */}
                <p className="text-brand-orange text-sm font-semibold uppercase tracking-wide mb-2 font-body">
                  {BIHAR_CASE_STUDY.client}
                </p>

                {/* Title */}
                <h2 className="font-display text-3xl font-bold text-text-primary mb-4 leading-[1.15]">
                  {BIHAR_CASE_STUDY.title}
                </h2>

                {/* Summary */}
                <p className="text-text-secondary text-base leading-relaxed mb-8 font-body">
                  {BIHAR_CASE_STUDY.summary}
                </p>

                {/* Key Metrics 2x2 */}
                <div className="grid grid-cols-2 gap-4 mb-8">
                  {BIHAR_CASE_STUDY.metrics.slice(0, 4).map((metric) => (
                    <div
                      key={metric.label}
                      className="bg-surface-elevated/50 border border-border-subtle rounded-xl p-4"
                    >
                      <div className="text-2xl font-display font-extrabold text-brand-orange mb-1">
                        <CountUp
                          end={metric.value}
                          prefix={metric.prefix || ""}
                          suffix={metric.suffix || ""}
                        />
                      </div>
                      <p className="text-text-secondary text-xs font-body">
                        {metric.label}
                      </p>
                    </div>
                  ))}
                </div>

                {/* CTAs */}
                <div className="flex flex-wrap gap-4">
                  <Button variant="primary" href="/case-studies/bihar-election">
                    Read Full Case Study
                  </Button>
                  <Button variant="secondary" href="/contact">
                    Download Case Study
                  </Button>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* More Coming Soon */}
      <section className="py-16 px-6 sm:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto text-center">
          <FadeIn>
            <div className="bg-surface-card border border-border-subtle rounded-2xl p-12 max-w-2xl mx-auto">
              <div className="w-14 h-14 rounded-2xl bg-brand-orange/10 flex items-center justify-center mx-auto mb-6">
                <Clock className="w-7 h-7 text-brand-orange" />
              </div>
              <h3 className="font-display text-2xl font-bold text-text-primary mb-3">
                More case studies coming soon
              </h3>
              <p className="text-text-secondary text-base leading-relaxed mb-8 max-w-md mx-auto font-body">
                We are currently documenting additional success stories across
                retail, manufacturing, and entertainment sectors. Stay tuned for
                more in-depth explorations of our work.
              </p>
              <Button variant="secondary" href="/contact">
                Get Notified
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
