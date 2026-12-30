"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { type FAQItem } from "@/data/products";
import { EASE_EDITORIAL } from "@/components/MotionPrimitives";

export function FaqAccordion({ items }: { items: FAQItem[] }) {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <div className="border-t border-pale-gold/18 divide-y divide-pale-gold/16">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question}>
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? -1 : idx)}
              aria-expanded={isOpen}
              className="w-full py-6 flex items-start justify-between gap-6 text-left group"
            >
              <div>
                <p className="eyebrow text-[9.5px] text-pale-gold-dim mb-1.5">
                  {item.category}
                </p>
                <span className="font-display text-2xl sm:text-[1.7rem] font-light text-champagne group-hover:text-gold transition-colors">
                  {item.question}
                </span>
              </div>
              <span className="mt-4 text-pale-gold-muted group-hover:text-gold shrink-0">
                {isOpen ? (
                  <Minus className="w-4 h-4 stroke-[1.4]" />
                ) : (
                  <Plus className="w-4 h-4 stroke-[1.4]" />
                )}
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
                  className="overflow-hidden"
                >
                  <p className="pb-6 text-sm sm:text-[0.95rem] font-light text-pale-gold-muted leading-relaxed max-w-2xl">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
