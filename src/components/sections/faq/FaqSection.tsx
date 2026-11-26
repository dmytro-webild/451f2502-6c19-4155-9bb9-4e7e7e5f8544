import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown } from "lucide-react";

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "How long does a website project take?",
      answer: "Most new website builds and complete rebuilds take between 2 to 4 weeks from our initial kickoff conversation to launch day. We set a clear timeline upfront so you always know what to expect."
    },
    {
      question: "How does pricing work?",
      answer: "We provide clear, flat-fee pricing for every project. After our initial call, we send a proposal with a fixed price—no hidden fees, surprise hourly rates, or unexpected extra charges."
    },
    {
      question: "Will our website look and work great on mobile phones?",
      answer: "Yes, 100%. Over 60% of small business website traffic in Austin comes from smartphones. We design every page phone-first so your site loads fast and makes calling or booking effortless."
    },
    {
      question: "Do I need to write the text or provide photos?",
      answer: "No. We help shape your messaging, write clear service descriptions, and select high-quality imagery. If you have photos of your team, work, or local storefront, we will seamlessly integrate them."
    },
    {
      question: "Can we add AI features or automations later?",
      answer: "Absolutely. We build modern, scalable websites. When your business is ready to add AI chat assistants, automated lead follow-ups, or online booking workflows, we can add them right in."
    }
  ];

  return (
    <section id="faq" className="py-20 md:py-28 relative isolate overflow-hidden bg-background">
      <div className="max-w-4xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col items-center text-center gap-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#13251c] border border-[#c49c6c]/30 text-[#c49c6c] text-xs font-medium tracking-wide">
            <span>FAQ</span>
          </div>
          <h2 className="text-2xl md:text-3xl 2xl:text-4xl font-medium tracking-tight text-foreground text-balance">
            Frequently asked questions.
          </h2>
          <p className="text-base md:text-lg text-foreground/80 leading-relaxed text-balance max-w-xl">
            Everything you need to know about working with Longhorn Business Services.
          </p>
        </div>

        {/* Accordion list */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="card rounded-xl overflow-hidden border border-border/60 transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between p-6 text-left cursor-pointer focus:outline-none"
                >
                  <span className="text-lg md:text-xl font-medium text-foreground pr-4">
                    {faq.question}
                  </span>
                  <div className={`size-8 rounded-full bg-[#13251c] flex items-center justify-center shrink-0 text-[#c49c6c] transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}>
                    <ChevronDown className="size-5" />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-6 pt-0 text-base text-foreground/80 leading-relaxed border-t border-border/30">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
