"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  { question: "Is this a course I need to watch for 40 hours?", answer: "No. This is a plug-and-play system. You follow a step-by-step guide, set things up in 7 days, and start receiving leads. No long videos, no homework, no wahala. Just implementation and results." },
  { question: "I'm based in Lagos/Abuja/PH — will this work for me?", answer: "That's exactly who this is built for. Our most successful members are designers in Lagos, Abuja, Port Harcourt, Enugu, and Kano — all landing clients from the US, UK, EU, and UAE while also getting more premium local clients." },
  { question: "How fast will I see results?", answer: "Most members receive their first qualified inquiry within 7–14 days of completing the setup. Some get leads within 48 hours. It depends on your portfolio quality and how quickly you implement the steps." },
  { question: "Do I need to spend money on Facebook/Google Ads?", answer: "No. The system includes powerful organic strategies that work with zero ad spend. If you choose to amplify later, even ₦3,000–₦5,000/day can massively accelerate results. But it's 100% optional." },
  { question: "What if I already get some local clients?", answer: "Even better. The system doesn't replace your local work — it adds global revenue on top. Many members keep their Lekki and Abuja clients AND add ₦5M–₦20M/month from international projects. Pure upside." },
  { question: "I don't have a website. Is that a problem?", answer: "Not at all. 60% of our top earners don't have a website. The system uses your Facebook, Instagram, and Google profiles as your storefront. Some members generate all leads through Instagram DMs alone." },
  { question: "₦30,000 — what if it doesn't work for me?", answer: "Consider this: one single international client could pay you ₦5M–₦20M. That's a 160x–660x return on ₦30,000. Even one local premium lead covers the investment many times over. The risk of NOT joining is much bigger." },
];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="relative py-20 sm:py-28 px-4 sm:px-6 bg-white">
      <div className="max-w-2xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-zinc-500 bg-zinc-50 border border-zinc-100 mb-5">
            Got Questions?
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-zinc-900 tracking-tight">
            Everything You Need to Know
          </h2>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <motion.div key={index} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.3, delay: index * 0.05 }}>
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full text-left p-5 rounded-2xl border border-zinc-100 bg-zinc-50/50 hover:bg-white hover:shadow-md transition-all duration-200"
              >
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-zinc-900 font-semibold text-sm sm:text-base">{faq.question}</h3>
                  <ChevronDown className={`w-5 h-5 text-zinc-400 shrink-0 transition-transform duration-200 ${openIndex === index ? "rotate-180" : ""}`} />
                </div>
                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }} className="overflow-hidden">
                      <p className="mt-3 text-zinc-500 text-sm leading-relaxed">{faq.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
