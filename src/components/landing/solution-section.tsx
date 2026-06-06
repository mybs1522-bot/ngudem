"use client";

import { motion } from "framer-motion";
import { ArrowRight, Zap, Target, Repeat, Globe, Shield, Clock } from "lucide-react";
import { useLeadModal } from "./lead-modal";

const benefits = [
  { icon: Globe, title: "Clients From 30+ Countries", description: "US homeowners, UK property developers, Dubai luxury builders — all finding YOU, not the other way around.", result: "Avg. $12K per project" },
  { icon: Zap, title: "Not a Course. A Plug-In System.", description: "No 40-hour video curriculum. Set it up in 7 days, then sit back while qualified leads flow into your inbox.", result: "Setup once, leads forever" },
  { icon: Target, title: "Pre-Qualified, Ready-to-Pay Leads", description: "These aren't tire-kickers. They've already decided they need a designer — they're just choosing between you and someone else.", result: "8-10 leads per week" },
  { icon: Repeat, title: "Predictable Revenue Every Month", description: "Stop the feast-or-famine cycle. Know exactly how many inquiries you'll get next week, next month, next quarter.", result: "Consistent pipeline" },
  { icon: Shield, title: "Zero Expensive Software", description: "Facebook is free. Instagram is free. Google is free. Your laptop is already paid for. Total tool cost: $0.", result: "$0 extra tools needed" },
  { icon: Clock, title: "Live in 7 Days — Not 7 Months", description: "Most \"courses\" take months. This system is designed to get your first lead within 7-14 days of setup.", result: "First lead in ~10 days" },
];

export function SolutionSection() {
  const { open } = useLeadModal();

  return (
    <section className="relative py-20 sm:py-28 px-4 sm:px-6 bg-white overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-amber-50/80 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-amber-700 bg-amber-50 border border-amber-200 mb-5">
            The System
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-zinc-900 tracking-tight">
            What If You Could Wake Up to{" "}
            <span className="bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">
              3 New Client Inquiries
            </span>
            <br className="hidden sm:block" /> Every Single Morning?
          </h2>
          <p className="mt-4 text-zinc-500 text-base sm:text-lg max-w-2xl mx-auto">
            This isn&apos;t a fantasy. It&apos;s what happens when you stop guessing and start using a system built for designers.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {benefits.map((b, index) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="group p-6 rounded-3xl border border-zinc-100 bg-zinc-50/50 hover:bg-white hover:shadow-lg hover:shadow-amber-50 hover:border-amber-200/50 transition-all duration-300"
            >
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-amber-100 to-orange-50 flex items-center justify-center mb-4 border border-amber-200/50">
                <b.icon className="w-5 h-5 text-amber-600" />
              </div>
              <h3 className="text-zinc-900 font-bold text-base mb-2">{b.title}</h3>
              <p className="text-zinc-500 text-sm leading-relaxed mb-4">{b.description}</p>
              <span className="inline-block px-3 py-1 rounded-full text-[11px] font-bold text-amber-700 bg-amber-50 border border-amber-100">
                → {b.result}
              </span>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-14 text-center"
        >
          <button
            onClick={open}
            className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl text-base font-bold text-white bg-zinc-900 hover:bg-zinc-800 transition-all duration-300 shadow-[0_8px_30px_rgba(0,0,0,0.12)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.2)] hover:-translate-y-0.5"
          >
            Get Instant Access Now
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
