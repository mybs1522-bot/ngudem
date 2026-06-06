"use client";

import { motion } from "framer-motion";
import { ArrowRight, Shield, Clock, Headphones, CheckCircle } from "lucide-react";
import { useLeadModal } from "./lead-modal";

const checkpoints = [
  "Full step-by-step lead generation system",
  "Facebook, Instagram & Google optimization guides",
  "Global client targeting templates",
  "DM scripts that convert inquiries into ₦5M+ projects",
  "Lagos/Abuja local lead generation bonus",
  "Private WhatsApp community access",
];

export function FinalCTA() {
  const { open } = useLeadModal();

  return (
    <section className="relative py-20 sm:py-28 px-4 sm:px-6 bg-zinc-50 overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-gradient-to-b from-amber-100/40 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-3xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-zinc-900 tracking-tight leading-tight">
            Still Scrolling?
            <br />
            <span className="text-zinc-400">Your Competitors Are Already Inside.</span>
          </h2>
          <p className="mt-6 text-zinc-500 text-lg sm:text-xl max-w-xl mx-auto leading-relaxed">
            Every day you wait, another designer in Lagos or Abuja is setting up this system and grabbing the clients you should be landing.
          </p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-12 p-6 sm:p-8 rounded-3xl border border-zinc-200 bg-white shadow-xl"
        >
          <h3 className="text-lg font-bold text-zinc-900 mb-5">What&apos;s inside the system:</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
            {checkpoints.map((item) => (
              <div key={item} className="flex items-start gap-2.5">
                <CheckCircle className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                <span className="text-sm text-zinc-600">{item}</span>
              </div>
            ))}
          </div>

          <div className="text-center">
            <button
              onClick={open}
              className="relative w-full sm:w-auto inline-flex items-center justify-center gap-2 px-10 py-5 rounded-2xl text-lg font-bold text-white bg-zinc-900 hover:bg-zinc-800 transition-all duration-300 shadow-[0_8px_30px_rgba(0,0,0,0.12)] hover:shadow-[0_16px_50px_rgba(0,0,0,0.2)] hover:-translate-y-1 overflow-hidden group"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-[shimmer_2s_infinite] pointer-events-none" />
              Get Instant Access Now
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>

            <p className="mt-3 text-xs text-red-600 font-bold animate-pulse">
              ⚠️ Only 7 of 30 seats left — Closing soon
            </p>
          </div>
        </motion.div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-6 sm:gap-8">
          <div className="flex items-center gap-2 text-zinc-400 text-sm"><Shield className="w-4 h-4 text-green-500" /><span>Secure Payment</span></div>
          <div className="flex items-center gap-2 text-zinc-400 text-sm"><Clock className="w-4 h-4 text-amber-500" /><span>Instant Access</span></div>
          <div className="flex items-center gap-2 text-zinc-400 text-sm"><Headphones className="w-4 h-4 text-blue-500" /><span>WhatsApp Support</span></div>
        </div>

        <div className="mt-16 pt-8 border-t border-zinc-200">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-400">
            <p>© {new Date().getFullYear()} Design Leads System. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-zinc-600 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-zinc-600 transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-zinc-600 transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
