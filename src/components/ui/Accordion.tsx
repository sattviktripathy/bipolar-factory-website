"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import type { FAQ } from "@/types";

interface AccordionProps {
  items: FAQ[];
  className?: string;
}

export default function Accordion({ items, className }: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className={cn("space-y-3", className)}>
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div
            key={index}
            className="border border-border-subtle rounded-xl overflow-hidden bg-surface-card"
          >
            <button
              onClick={() => toggle(index)}
              className="w-full flex items-center gap-4 p-5 sm:p-6 text-left cursor-pointer hover:bg-surface-elevated/50 transition-colors duration-200"
            >
              <span className="flex-shrink-0 w-8 h-8 rounded-lg bg-brand-orange/10 text-brand-orange text-sm font-semibold flex items-center justify-center font-display">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="flex-1 font-display font-semibold text-base sm:text-lg text-text-primary">
                {item.question}
              </span>
              <motion.div
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                <ChevronDown className="w-5 h-5 text-text-secondary flex-shrink-0" />
              </motion.div>
            </button>
            <AnimatePresence>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
                  className="overflow-hidden"
                >
                  <div className="px-5 sm:px-6 pb-5 sm:pb-6 pl-[4.25rem]">
                    <p className="text-text-secondary text-sm sm:text-base leading-relaxed">
                      {item.answer}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
