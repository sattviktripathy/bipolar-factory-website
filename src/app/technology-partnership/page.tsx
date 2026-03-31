"use client";

import { motion } from "framer-motion";
import {
  Users,
  Zap,
  Microscope,
  GraduationCap,
  Award,
  Lock,
} from "lucide-react";
import FadeIn from "@/components/animations/FadeIn";
import StaggerContainer, {
  staggerItemVariants,
} from "@/components/animations/StaggerContainer";
import SectionHeading from "@/components/ui/SectionHeading";
import Accordion from "@/components/ui/Accordion";
import Button from "@/components/ui/Button";
import {
  PARTNERSHIP_PILLARS,
  SERVICES,
  FAQ_ITEMS,
  TECH_STACK,
} from "@/lib/constants";
import type { LucideIcon } from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Users,
  Zap,
  Microscope,
  GraduationCap,
  Award,
  Lock,
};

const pillarBadges = [
  "Dedicated Dev Team",
  "Agile",
  "Research",
  "Scalable Training",
  "Quality Software",
  "IP Security",
];

export default function TechnologyPartnershipPage() {
  return (
    <div className="min-h-screen bg-surface-dark">
      {/* Hero Section */}
      <section className="pt-32 pb-16 px-6 sm:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <h1 className="font-display text-5xl lg:text-7xl font-extrabold text-text-primary leading-[1.05] mb-6">
              Tech Solutions,
              <br />
              Human Understanding.
            </h1>
          </FadeIn>
          <FadeIn delay={0.1}>
            <p className="text-text-secondary text-lg lg:text-xl leading-relaxed max-w-3xl mb-10">
              We combine deep technical expertise with a genuine understanding of
              your business challenges. Our technology partnership program is
              designed to embed seamlessly within your organization, delivering
              innovation that drives measurable impact.
            </p>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div className="flex flex-wrap gap-3">
              {pillarBadges.map((badge) => (
                <span
                  key={badge}
                  className="border border-border-subtle rounded-full px-4 py-2 text-sm text-text-secondary font-body"
                >
                  {badge}
                </span>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Partnership Pillars */}
      <section className="py-24 px-6 sm:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            eyebrow="WHY CHOOSE US"
            title="Built on Six Pillars of Excellence"
            className="mb-16"
          />
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {PARTNERSHIP_PILLARS.map((pillar) => {
              const IconComponent = iconMap[pillar.icon];
              return (
                <motion.div
                  key={pillar.id}
                  variants={staggerItemVariants}
                  className="bg-surface-card border border-border-subtle p-8 rounded-2xl group hover:border-brand-orange/30 transition-colors duration-300"
                >
                  <div className="w-12 h-12 rounded-xl bg-brand-orange/10 flex items-center justify-center mb-6">
                    {IconComponent && (
                      <IconComponent className="w-6 h-6 text-brand-orange" />
                    )}
                  </div>
                  <h3 className="font-display font-bold text-lg text-text-primary mb-3">
                    {pillar.title}
                  </h3>
                  <p className="text-text-secondary text-sm leading-relaxed font-body">
                    {pillar.description}
                  </p>
                </motion.div>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* Service Offerings */}
      <section className="py-24 px-6 sm:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            eyebrow="OUR OFFERINGS"
            title="Comprehensive Technology Services"
            className="mb-16"
          />
          <Accordion
            items={SERVICES.map((s) => ({
              question: s.title,
              answer: s.description,
            }))}
          />
        </div>
      </section>

      {/* Expertise / Tech Stack */}
      <section className="py-24 px-6 sm:px-8 lg:px-16 bg-surface-card/20">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            eyebrow="EXPERTISE"
            title="Technologies We Master"
            className="mb-16"
          />
          <StaggerContainer className="space-y-10" staggerDelay={0.12}>
            {Object.entries(TECH_STACK).map(([category, techs]) => (
              <motion.div key={category} variants={staggerItemVariants}>
                <h4 className="text-text-muted text-xs uppercase tracking-[0.15em] font-body mb-4">
                  {category}
                </h4>
                <div className="flex flex-wrap gap-3">
                  {techs.map((tech) => (
                    <span
                      key={tech}
                      className="bg-surface-elevated border border-border-subtle px-3 py-1.5 rounded-full text-sm text-text-secondary font-body hover:text-text-primary hover:border-brand-orange/30 transition-colors duration-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 px-6 sm:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            eyebrow="FAQ"
            title="Frequently Asked Questions"
            className="mb-16"
          />
          <Accordion items={FAQ_ITEMS} />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 sm:px-8 lg:px-16 relative overflow-hidden">
        {/* Gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-brand-orange/10 via-surface-dark to-surface-dark" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-orange/5 rounded-full blur-[120px]" />

        <div className="relative max-w-7xl mx-auto text-center">
          <FadeIn>
            <h2 className="font-display text-4xl lg:text-5xl font-extrabold text-text-primary mb-6">
              Ready to Build Together?
            </h2>
          </FadeIn>
          <FadeIn delay={0.1}>
            <p className="text-text-secondary text-lg max-w-2xl mx-auto mb-10 font-body">
              Let us turn your vision into reality. Whether you need a dedicated
              team, strategic consulting, or end-to-end product development,
              we are here to help.
            </p>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div className="flex flex-wrap justify-center gap-4">
              <Button variant="primary" size="lg" href="/contact">
                Start the Conversation
              </Button>
              <Button variant="secondary" size="lg" href="/case-studies">
                View Case Studies
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
