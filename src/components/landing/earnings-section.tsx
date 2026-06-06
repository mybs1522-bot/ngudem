"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useLeadModal } from "./lead-modal";

const markets = [
  { flag: "🇺🇸", country: "United States", avgProject: "$15K – $50K+", naira: "₦24M – ₦80M+", designers: "Chidi — $47K first month" },
  { flag: "🇬🇧", country: "United Kingdom", avgProject: "£10K – £40K", naira: "₦20M – ₦80M", designers: "Amara — £18K in 3 weeks" },
  { flag: "🇦🇪", country: "UAE / Dubai", avgProject: "$20K – $100K+", naira: "₦32M – ₦160M+", designers: "Yusuf — 3 Dubai clients" },
  { flag: "🇩🇪", country: "Germany", avgProject: "€8K – €35K", naira: "₦13M – ₦58M", designers: "Ngozi — €12K first project" },
  { flag: "🇦🇺", country: "Australia", avgProject: "A$12K – A$45K", naira: "₦12M – ₦46M", designers: "Emeka — A$22K retainer" },
  { flag: "🇳🇬", country: "Lagos / Abuja", avgProject: "₦2M – ₦15M+", naira: "Premium local rates", designers: "You — starting in 7 days" },
];

export function EarningsSection() {
  const { open } = useLeadModal();

  return (
    <section className="relative py-20 sm:py-28 px-4 sm:px-6 bg-white overflow-hidden">
      <div className="absolute bottom-0 left-0 w-[500px] h-[400px] bg-gradient-to-tr from-green-50/80 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-green-700 bg-green-50 border border-green-100 mb-5">
            The Numbers Don&apos;t Lie
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-zinc-900 tracking-tight">
            Same AutoCAD File.{" "}
            <span className="text-green-500">₦24M</span> Instead of ₦800K.
            <br className="hidden sm:block" />
            <span className="text-zinc-400">Different Client. That&apos;s It.</span>
          </h2>
          <p className="mt-4 text-zinc-500 text-base sm:text-lg max-w-2xl mx-auto">
            A bedroom redesign pays ₦300K in Lagos. The same work from a US client pays <span className="text-zinc-800 font-semibold">$5,000 (₦8M+)</span>.
            Here's where the system places you:
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
          {markets.map((m, index) => (
            <motion.div
              key={m.country}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.07 }}
              className="group p-4 sm:p-5 rounded-3xl border border-zinc-100 bg-zinc-50/50 hover:bg-white hover:shadow-lg hover:border-green-200/50 transition-all duration-300 text-center"
            >
              <div className="text-3xl sm:text-4xl mb-2">{m.flag}</div>
              <h3 className="text-zinc-900 font-bold text-sm sm:text-base">{m.country}</h3>
              <p className="text-green-600 font-extrabold text-sm sm:text-base mt-1">{m.avgProject}</p>
              <p className="text-amber-600 font-bold text-xs mt-0.5">{m.naira}</p>
              <p className="text-[10px] sm:text-[11px] text-zinc-400 font-medium mt-2 italic">&ldquo;{m.designers}&rdquo;</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-10 p-6 sm:p-8 rounded-3xl border-2 border-zinc-900 bg-zinc-900 text-center"
        >
          <p className="text-white text-xl sm:text-2xl font-extrabold mb-2">
            One foreign client = <span className="text-amber-400">₦8M–₦24M</span>. That&apos;s more than most designers earn in a year.
          </p>
          <p className="text-zinc-400 text-sm mb-6">
            Imagine closing just 2 global projects per quarter. That&apos;s ₦16M–₦48M extra — from your home office in Lagos, Abuja, or anywhere in Nigeria.
          </p>
          <button
            onClick={open}
            className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl text-base font-bold text-zinc-900 bg-gradient-to-r from-amber-300 to-orange-400 hover:from-amber-400 hover:to-orange-500 transition-all duration-300 hover:-translate-y-0.5"
          >
            Secure Your Spot Now
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
