"use client";

import { motion } from "framer-motion";
import { User, Rocket, Inbox, CheckCircle, Sparkles } from "lucide-react";

const steps = [
  {
    day: "Day 1–2",
    icon: User,
    title: "We Transform Your Online Presence",
    description: "Your Facebook, Instagram, and Google profiles get rebuilt from scratch to attract premium international clients. You stop looking like a local freelancer and start looking like a $50K/project studio.",
    result: "→ Profile optimized for US, UK & EU buyers",
    color: "text-blue-600 bg-blue-50 border-blue-100",
  },
  {
    day: "Day 3–5",
    icon: Rocket,
    title: "The Lead Engine Goes Live",
    description: "Deploy the exact targeting, content, and outreach strategy that puts your work in front of homeowners, developers, and businesses who are actively looking for a designer RIGHT NOW.",
    result: "→ Your work visible to 10,000+ potential clients",
    color: "text-violet-600 bg-violet-50 border-violet-100",
  },
  {
    day: "Day 6–7",
    icon: Inbox,
    title: "Qualified Leads Start Filling Your Inbox",
    description: "Real people, with real budgets, sending you real messages. Not bots, not tire-kickers — homeowners in California, business owners in London, developers in Dubai.",
    result: "→ First qualified inquiry within 7–14 days",
    color: "text-emerald-600 bg-emerald-50 border-emerald-100",
  },
];

export function HowItWorks() {
  return (
    <section className="relative py-20 sm:py-28 px-4 sm:px-6 bg-zinc-50">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-violet-700 bg-violet-50 border border-violet-100 mb-5">
            3 Simple Steps
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-zinc-900 tracking-tight">
            From <span className="text-zinc-400">Zero Leads</span> to{" "}
            <span className="bg-gradient-to-r from-violet-500 to-purple-500 bg-clip-text text-transparent">Fully Booked</span>
            <br className="hidden sm:block" /> in One Week
          </h2>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-blue-200 via-violet-200 to-emerald-200" />

          <div className="space-y-6">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="relative pl-16"
              >
                <div className={`absolute left-0 top-0 w-12 h-12 rounded-2xl ${step.color} border flex items-center justify-center z-10`}>
                  <step.icon className="w-5 h-5" />
                </div>

                <div className="p-6 rounded-3xl border border-zinc-100 bg-white hover:shadow-lg transition-shadow duration-300">
                  <span className={`inline-block px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider ${step.color} border mb-3`}>
                    {step.day}
                  </span>
                  <h3 className="text-zinc-900 font-bold text-lg mb-2">{step.title}</h3>
                  <p className="text-zinc-500 text-sm leading-relaxed mb-3">{step.description}</p>
                  <span className="text-sm font-semibold text-zinc-700">{step.result}</span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Final result — floating badge style from original EarbudShowcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="relative pl-16 mt-6"
          >
            <div className="absolute left-0 top-0 w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center z-10 shadow-lg shadow-amber-200">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div className="p-6 rounded-3xl border-2 border-amber-200 bg-gradient-to-r from-amber-50 to-orange-50 shadow-sm">
              <h3 className="text-amber-900 font-extrabold text-xl mb-1.5">
                Result: $10K+ Projects In Your Pipeline 🎯
              </h3>
              <p className="text-amber-700/80 text-sm leading-relaxed">
                International clients discover you. Local clients find you. Your calendar fills up with consultations.
                You stop chasing — clients start chasing <em>you</em>.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
