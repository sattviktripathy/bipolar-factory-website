"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Clock,
  Mail,
  Phone,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import FadeIn from "@/components/animations/FadeIn";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { COMPANY_INFO } from "@/lib/constants";

// ---------------------------------------------------------------------------
//  Zod Schema
// ---------------------------------------------------------------------------

const contactSchema = z.object({
  firstName: z.string().min(2, "First name must be at least 2 characters"),
  lastName: z.string().min(2, "Last name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  company: z.string().optional(),
  subject: z.enum(
    ["general", "partnership", "product-demo", "careers", "other"] as const,
    { message: "Please select a subject" }
  ),
  message: z.string().min(20, "Message must be at least 20 characters"),
});

type ContactFormData = z.infer<typeof contactSchema>;

// ---------------------------------------------------------------------------
//  Subject options
// ---------------------------------------------------------------------------

const subjectOptions = [
  { value: "", label: "Click to select" },
  { value: "general", label: "General Inquiry" },
  { value: "partnership", label: "Technology Partnership" },
  { value: "product-demo", label: "Product Demo" },
  { value: "careers", label: "Careers" },
  { value: "other", label: "Other" },
] as const;

// ---------------------------------------------------------------------------
//  Social icons (reusable inline SVGs matching Footer)
// ---------------------------------------------------------------------------

function FacebookIcon() {
  return (
    <svg
      className="w-5 h-5"
      fill="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
    </svg>
  );
}

function TwitterIcon() {
  return (
    <svg
      className="w-5 h-5"
      fill="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg
      className="w-5 h-5"
      fill="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

// ---------------------------------------------------------------------------
//  Shared input class
// ---------------------------------------------------------------------------

const inputClasses =
  "w-full bg-surface-elevated border border-border-subtle rounded-xl px-4 py-3 text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-brand-orange/50 focus:border-brand-orange/50 transition-all duration-200 font-body text-sm";

// ---------------------------------------------------------------------------
//  Page Component
// ---------------------------------------------------------------------------

export default function ContactPage() {
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (_data: ContactFormData) => {
    setSubmitStatus("loading");
    try {
      // Simulate API call
      await new Promise<void>((resolve, reject) => {
        setTimeout(() => {
          // Simulate success (switch to reject() to test error state)
          resolve();
        }, 1500);
      });
      setSubmitStatus("success");
      reset();
    } catch {
      setSubmitStatus("error");
    }
  };

  return (
    <section className="pt-32 pb-24 bg-surface-dark">
      <div className="max-w-7xl mx-auto px-6">
        {/* ----------------------------------------------------------------
            Hero
        ---------------------------------------------------------------- */}
        <FadeIn className="mb-16">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-brand-orange mb-4 font-body">
            Contact Us
          </span>
          <h1 className="font-display text-6xl lg:text-7xl font-extrabold text-text-primary leading-[1.05] mb-6">
            Drop us a<br />
            Line.
          </h1>
          <p className="text-text-secondary text-lg max-w-xl leading-relaxed font-body">
            Feel free to ask us more about the company and its products. We&apos;d love to hear from you.
          </p>
        </FadeIn>

        {/* ----------------------------------------------------------------
            Two-column layout
        ---------------------------------------------------------------- */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* =============================================================
              LEFT — Contact Form
          ============================================================= */}
          <FadeIn delay={0.1}>
            <div className="bg-surface-card border border-border-subtle rounded-3xl p-8 lg:p-12">
              <AnimatePresence mode="wait">
                {submitStatus === "success" ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    className="flex flex-col items-center justify-center text-center py-16"
                  >
                    <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center mb-6">
                      <CheckCircle className="w-8 h-8 text-green-400" />
                    </div>
                    <h3 className="font-display text-2xl font-bold text-text-primary mb-2">
                      Message Sent!
                    </h3>
                    <p className="text-text-secondary text-sm max-w-sm font-body leading-relaxed">
                      Thank you for reaching out. Our team will get back to you
                      within 24 hours.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitStatus("idle")}
                      className="mt-8 text-brand-orange text-sm font-medium hover:underline font-body"
                    >
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-6"
                    noValidate
                  >
                    {/* First name + Last name */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="firstName"
                          className="block text-xs font-medium text-text-secondary mb-2 font-body"
                        >
                          First name <span className="text-brand-orange">*</span>
                        </label>
                        <input
                          id="firstName"
                          type="text"
                          placeholder="John"
                          className={inputClasses}
                          {...register("firstName")}
                        />
                        {errors.firstName && (
                          <p className="text-red-400 text-sm mt-1 font-body">
                            {errors.firstName.message}
                          </p>
                        )}
                      </div>
                      <div>
                        <label
                          htmlFor="lastName"
                          className="block text-xs font-medium text-text-secondary mb-2 font-body"
                        >
                          Last name <span className="text-brand-orange">*</span>
                        </label>
                        <input
                          id="lastName"
                          type="text"
                          placeholder="Doe"
                          className={inputClasses}
                          {...register("lastName")}
                        />
                        {errors.lastName && (
                          <p className="text-red-400 text-sm mt-1 font-body">
                            {errors.lastName.message}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Email */}
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-medium text-text-secondary mb-2 font-body"
                      >
                        Email <span className="text-brand-orange">*</span>
                      </label>
                      <input
                        id="email"
                        type="email"
                        placeholder="john@company.com"
                        className={inputClasses}
                        {...register("email")}
                      />
                      {errors.email && (
                        <p className="text-red-400 text-sm mt-1 font-body">
                          {errors.email.message}
                        </p>
                      )}
                    </div>

                    {/* Phone */}
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-xs font-medium text-text-secondary mb-2 font-body"
                      >
                        Phone <span className="text-brand-orange">*</span>
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        placeholder="+91 98765 43210"
                        className={inputClasses}
                        {...register("phone")}
                      />
                      {errors.phone && (
                        <p className="text-red-400 text-sm mt-1 font-body">
                          {errors.phone.message}
                        </p>
                      )}
                    </div>

                    {/* Company (optional) + Subject */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="company"
                          className="block text-xs font-medium text-text-secondary mb-2 font-body"
                        >
                          Company name
                        </label>
                        <input
                          id="company"
                          type="text"
                          placeholder="Acme Inc."
                          className={inputClasses}
                          {...register("company")}
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="subject"
                          className="block text-xs font-medium text-text-secondary mb-2 font-body"
                        >
                          Subject <span className="text-brand-orange">*</span>
                        </label>
                        <select
                          id="subject"
                          className={`${inputClasses} appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2212%22%20height%3D%2212%22%20viewBox%3D%220%200%2012%2012%22%3E%3Cpath%20fill%3D%22%238A8A8A%22%20d%3D%22M6%208L1%203h10z%22%2F%3E%3C%2Fsvg%3E')] bg-no-repeat bg-[right_16px_center]`}
                          defaultValue=""
                          {...register("subject")}
                        >
                          {subjectOptions.map((opt) => (
                            <option
                              key={opt.value}
                              value={opt.value}
                              disabled={opt.value === ""}
                              className="bg-surface-elevated text-text-primary"
                            >
                              {opt.label}
                            </option>
                          ))}
                        </select>
                        {errors.subject && (
                          <p className="text-red-400 text-sm mt-1 font-body">
                            {errors.subject.message}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Message */}
                    <div>
                      <label
                        htmlFor="message"
                        className="block text-xs font-medium text-text-secondary mb-2 font-body"
                      >
                        Message <span className="text-brand-orange">*</span>
                      </label>
                      <textarea
                        id="message"
                        rows={5}
                        placeholder="This is a mandatory field. Type your message here."
                        className={`${inputClasses} resize-none`}
                        {...register("message")}
                      />
                      {errors.message && (
                        <p className="text-red-400 text-sm mt-1 font-body">
                          {errors.message.message}
                        </p>
                      )}
                    </div>

                    {/* Error banner */}
                    {submitStatus === "error" && (
                      <motion.div
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex items-center gap-3 bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3"
                      >
                        <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
                        <p className="text-red-400 text-sm font-body">
                          Something went wrong. Please try again later.
                        </p>
                      </motion.div>
                    )}

                    {/* Submit button */}
                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      className="w-full"
                      disabled={submitStatus === "loading"}
                    >
                      {submitStatus === "loading" ? (
                        <span className="inline-flex items-center gap-2">
                          <svg
                            className="w-4 h-4 animate-spin"
                            viewBox="0 0 24 24"
                            fill="none"
                          >
                            <circle
                              className="opacity-25"
                              cx="12"
                              cy="12"
                              r="10"
                              stroke="currentColor"
                              strokeWidth="4"
                            />
                            <path
                              className="opacity-75"
                              fill="currentColor"
                              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                            />
                          </svg>
                          Sending...
                        </span>
                      ) : (
                        "Send Message"
                      )}
                    </Button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </FadeIn>

          {/* =============================================================
              RIGHT — Contact Information
          ============================================================= */}
          <FadeIn delay={0.25} className="space-y-6">
            {/* Address */}
            <div className="bg-surface-card border border-border-subtle rounded-2xl p-6 flex gap-4 items-start">
              <div className="w-10 h-10 rounded-lg bg-brand-orange/10 flex items-center justify-center flex-shrink-0">
                <MapPin className="w-5 h-5 text-brand-orange" />
              </div>
              <div>
                <p className="text-text-muted text-xs uppercase tracking-wider font-body mb-2">
                  Address
                </p>
                <div className="text-text-primary text-sm leading-relaxed font-body">
                  {COMPANY_INFO.address.map((line, i) => (
                    <span key={i} className="block">
                      {line}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Office Hours */}
            <div className="bg-surface-card border border-border-subtle rounded-2xl p-6 flex gap-4 items-start">
              <div className="w-10 h-10 rounded-lg bg-brand-orange/10 flex items-center justify-center flex-shrink-0">
                <Clock className="w-5 h-5 text-brand-orange" />
              </div>
              <div>
                <p className="text-text-muted text-xs uppercase tracking-wider font-body mb-2">
                  Office Hours
                </p>
                <p className="text-text-primary text-sm font-body">
                  {COMPANY_INFO.officeHours}
                </p>
              </div>
            </div>

            {/* Email */}
            <div className="bg-surface-card border border-border-subtle rounded-2xl p-6 flex gap-4 items-start">
              <div className="w-10 h-10 rounded-lg bg-brand-orange/10 flex items-center justify-center flex-shrink-0">
                <Mail className="w-5 h-5 text-brand-orange" />
              </div>
              <div>
                <p className="text-text-muted text-xs uppercase tracking-wider font-body mb-2">
                  Email
                </p>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="text-brand-orange text-sm font-medium hover:underline font-body"
                >
                  {COMPANY_INFO.email}
                </a>
              </div>
            </div>

            {/* Phone */}
            <div className="bg-surface-card border border-border-subtle rounded-2xl p-6 flex gap-4 items-start">
              <div className="w-10 h-10 rounded-lg bg-brand-orange/10 flex items-center justify-center flex-shrink-0">
                <Phone className="w-5 h-5 text-brand-orange" />
              </div>
              <div>
                <p className="text-text-muted text-xs uppercase tracking-wider font-body mb-2">
                  Phone
                </p>
                <a
                  href={`tel:${COMPANY_INFO.phone.replace(/\s/g, "")}`}
                  className="text-brand-orange text-sm font-medium hover:underline font-body"
                >
                  {COMPANY_INFO.phone}
                </a>
              </div>
            </div>

            {/* Social links */}
            <div className="pt-2">
              <p className="text-text-muted text-xs uppercase tracking-wider font-body mb-4">
                Follow Us
              </p>
              <div className="flex items-center gap-4">
                <a
                  href={COMPANY_INFO.socialLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-surface-card border border-border-subtle flex items-center justify-center text-text-secondary hover:text-brand-orange hover:border-brand-orange/30 transition-all duration-200"
                  aria-label="Facebook"
                >
                  <FacebookIcon />
                </a>
                <a
                  href={COMPANY_INFO.socialLinks.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-surface-card border border-border-subtle flex items-center justify-center text-text-secondary hover:text-brand-orange hover:border-brand-orange/30 transition-all duration-200"
                  aria-label="X / Twitter"
                >
                  <TwitterIcon />
                </a>
                <a
                  href={COMPANY_INFO.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-surface-card border border-border-subtle flex items-center justify-center text-text-secondary hover:text-brand-orange hover:border-brand-orange/30 transition-all duration-200"
                  aria-label="LinkedIn"
                >
                  <LinkedInIcon />
                </a>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
