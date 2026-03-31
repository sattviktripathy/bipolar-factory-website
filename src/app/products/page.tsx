"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle } from "lucide-react";
import FadeIn from "@/components/animations/FadeIn";
import Button from "@/components/ui/Button";

const products = [
  {
    eyebrow: "PRODUCT 01",
    name: "OLY Store Sync",
    tagline:
      "Unlock the full potential of your video security network with this revolutionary new SaaS product.",
    description:
      "Oly is an advanced retail analytics solution designed to unlock the full potential of your existing security cameras, going beyond basic image capture to deliver unparalleled insights. Store Sync is exclusively crafted for retail establishments, empowering them to harness the full spectrum of Brick and Mortar Analytics capabilities. With cutting-edge artificial intelligence and machine learning technologies, Store Sync offers comprehensive insights into customer interactions such as foot traffic, dwell time, demographics, path analysis and conversion rates.",
    features: [
      "A.I. Automation",
      "Heat Mapping",
      "Camera Health",
      "Theft/Fire Detection",
      "Alarm Triggers",
    ],
    videoSrc: "/videos/oly-store-sync.mp4",
    websiteUrl: "https://www.oly.live/",
    showLogos: true,
  },
  {
    eyebrow: "PRODUCT 02",
    name: "OLY Control Center",
    tagline:
      "A Video Management System, unlike anything that has ever worked for you.",
    description:
      "Enterprises can leverage Oly\u2019s advanced Video Management System (VMS) for centralised oversight and monitoring of security cameras. Control Center, characterised by a data-driven design and a customisable dashboard featuring useful widgets, can seamlessly integrate with Oly Store Sync or operate independently as a standalone software, seamlessly working with your existing retail analytics suite.",
    features: [
      "Camera Control",
      "Live Widgets",
      "Recording and Storage",
      "Map View",
    ],
    videoSrc: "/videos/oly-control-center.mp4",
    websiteUrl: "https://www.oly.live/",
    showLogos: false,
  },
  {
    eyebrow: "PRODUCT 03",
    name: "Metawood",
    tagline:
      "A gamified streaming platform and a decentralised creator economy all rolled in to one.",
    description:
      "Metawood presents a pioneering fusion of a gamified streaming platform and a decentralized creator economy, harnessing the power of the metaverse and virtual reality to redefine the landscape of entertainment. Offering an unparalleled virtual experience, this platform enables users to seamlessly connect with friends, create avatars, engage in real-time conversations, and make plans in a vibrant virtual world. Production houses can gain complete command over their content by orchestrating live events, screenings, and concerts within its immersive environment.",
    features: [
      "Single-player Story Mode",
      "Watch Party",
      "Free Roam",
      "Virtual Theater",
    ],
    videoSrc: "/videos/metawood.mp4",
    websiteUrl: "https://www.themetawood.com/",
    showLogos: false,
  },
];

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-surface-dark">
      {/* Hero Section */}
      <section className="pt-32 pb-16 px-6 sm:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-brand-orange mb-4 font-body">
              OUR PRODUCTS
            </span>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h1 className="font-display text-5xl lg:text-7xl font-extrabold text-text-primary leading-[1.05] mb-6">
              Our Tech, Your Odyssey
            </h1>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-text-secondary text-lg lg:text-xl leading-relaxed max-w-3xl">
              Discover how our groundbreaking solutions can transform your
              operational landscape and open up a world of opportunities. Each
              product is crafted to not only meet the current market demands but
              to propel users into the forefront of their industries.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Product Sections */}
      {products.map((product, index) => {
        const isEven = index % 2 === 1;

        const videoBlock = (
          <FadeIn
            direction={isEven ? "right" : "left"}
            delay={0.1}
            className="relative"
          >
            <div className="rounded-2xl overflow-hidden border border-border-subtle">
              <video
                src={product.videoSrc}
                autoPlay
                muted
                loop
                playsInline
                className="w-full aspect-square object-cover"
              />
            </div>
          </FadeIn>
        );

        const contentBlock = (
          <FadeIn
            direction={isEven ? "left" : "right"}
            delay={0.2}
            className="flex flex-col justify-center"
          >
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-brand-orange mb-4 font-body">
              {product.eyebrow}
            </span>
            <h2 className="font-display font-extrabold text-4xl lg:text-5xl text-text-primary mb-4 leading-[1.1]">
              {product.name}
            </h2>
            <p className="text-xl text-text-secondary mb-6 leading-relaxed">
              {product.tagline}
            </p>
            <p className="text-text-secondary text-base leading-relaxed mb-8">
              {product.description}
            </p>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {product.features.map((feature) => (
                <div key={feature} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-brand-orange flex-shrink-0" />
                  <span className="text-text-primary text-sm font-body">
                    {feature}
                  </span>
                </div>
              ))}
            </div>

            {/* Deployed by logos */}
            {product.showLogos && (
              <div className="mb-8">
                <p className="text-text-muted text-xs uppercase tracking-wide mb-3 font-body">
                  Deployed by
                </p>
                <div className="flex items-center gap-4">
                  <div className="bg-white rounded-lg px-3 py-2 flex items-center justify-center h-12 w-28">
                    <Image
                      src="/images/clients/eci-logo.png"
                      alt="Election Commission of India"
                      width={80}
                      height={64}
                      className="object-contain max-h-8 w-auto"
                    />
                  </div>
                  <div className="bg-white rounded-lg px-3 py-2 flex items-center justify-center h-12 w-28">
                    <Image
                      src="/images/clients/govt-tn-logo.png"
                      alt="Government of Tamil Nadu"
                      width={80}
                      height={64}
                      className="object-contain max-h-8 w-auto"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* CTAs */}
            <div className="flex flex-wrap gap-4">
              <Button
                variant="ghost"
                href={product.websiteUrl}
                external
              >
                Visit Website
              </Button>
              <Button variant="secondary" href="/contact">
                Contact Us
              </Button>
            </div>
          </FadeIn>
        );

        return (
          <div key={product.name}>
            {index > 0 && (
              <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-16">
                <div className="border-t border-border-subtle" />
              </div>
            )}
            <section className="py-24 px-6 sm:px-8 lg:px-16">
              <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                  {isEven ? (
                    <>
                      {contentBlock}
                      {videoBlock}
                    </>
                  ) : (
                    <>
                      {videoBlock}
                      {contentBlock}
                    </>
                  )}
                </div>
              </div>
            </section>
          </div>
        );
      })}
    </div>
  );
}
