"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

type FAQItem = {
  question: string;
  answer: string;
};

type FAQProps = {
  items: FAQItem[];
};

export function FAQ({ items }: FAQProps) {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  return (
    <div className="faq-list">
      {items.map((item, index) => {
        const isOpen = activeIndex === index;

        return (
          <div key={item.question} className="faq-item">
            <button
              type="button"
              className="faq-trigger"
              aria-expanded={isOpen}
              onClick={() => setActiveIndex(isOpen ? -1 : index)}
            >
              <span className="faq-question">{item.question}</span>
              <span className="faq-icon">{isOpen ? "-" : "+"}</span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  className="faq-answer-wrap"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.22, ease: "easeOut" }}
                >
                  <div className="faq-answer">{item.answer}</div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
