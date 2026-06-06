"use client";

import { motion } from "framer-motion";
import { ArrowRight, ArrowDown } from "lucide-react";
import { useLeadModal } from "./lead-modal";
import { HeroAnimation } from "./hero-animation";

// Brand SVG Logos
const FacebookLogo = () => (
  <svg viewBox="0 0 24 24" className="w-7 h-7">
    <path d="M24 12C24 5.37258 18.6274 0 12 0C5.37258 0 0 5.37258 0 12C0 17.9895 4.3882 22.954 10.125 23.8542V15.4688H7.07812V12H10.125V9.35625C10.125 6.34875 11.9166 4.6875 14.6576 4.6875C15.9701 4.6875 17.3438 4.92188 17.3438 4.92188V7.875H15.8306C14.34 7.875 13.875 8.80008 13.875 9.75V12H17.2031L16.6711 15.4688H13.875V23.8542C19.6118 22.954 24 17.9895 24 12Z" fill="#1877F2"/>
  </svg>
);
const InstagramLogo = () => (
  <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none">
    <defs><radialGradient id="ig1" cx="30%" cy="107%" r="150%"><stop offset="0%" stopColor="#fdf497"/><stop offset="5%" stopColor="#fdf497"/><stop offset="45%" stopColor="#fd5949"/><stop offset="60%" stopColor="#d6249f"/><stop offset="90%" stopColor="#285AEB"/></radialGradient></defs>
    <rect width="24" height="24" rx="6" fill="url(#ig1)"/><circle cx="12" cy="12" r="5" stroke="white" strokeWidth="2" fill="none"/><circle cx="18" cy="6" r="1.5" fill="white"/><rect x="2" y="2" width="20" height="20" rx="5" stroke="white" strokeWidth="2" fill="none"/>
  </svg>
);
const GoogleLogo = () => (
  <svg viewBox="0 0 24 24" className="w-7 h-7">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
  </svg>
);

export function HeroSection() {
  const { open } = useLeadModal();

  return (
    <section className="relative flex flex-col items-center overflow-hidden bg-white min-h-screen w-full">
      {/* Top Banner */}
      <div className="w-full bg-zinc-900 text-white text-center py-2.5 px-4">
        <p className="text-xs sm:text-sm font-semibold tracking-wide">
          🔥 New Batch Starting <span className="text-amber-400 font-bold">9th June</span> — Only <span className="text-red-400 font-bold">7 spots</span> remaining
        </p>
      </div>

      {/* Animated background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
      <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[900px] h-[600px] bg-gradient-to-b from-amber-100/60 via-orange-50/40 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center justify-center flex-1 text-center px-4 sm:px-6 py-12 sm:py-16 w-full max-w-4xl mx-auto">
        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.7 }}
          className="text-[1.7rem] sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-zinc-900 leading-[1.15]"
        >
          <span className="whitespace-nowrap">Architects & Interior Designers:</span>
          <br />
          <span className="bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 bg-clip-text text-transparent">
            Stop Waiting for Clients.
          </span>
          <br />
          Start Getting{" "}
          <span className="underline decoration-amber-400 decoration-4 underline-offset-4">Quality Leads</span>{" "}
          in 7 Days.
        </motion.h1>

        {/* Sub-headline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.6 }}
          className="mt-5 text-base sm:text-lg text-zinc-500 max-w-2xl mx-auto leading-relaxed"
        >
          The exact system Nigerian designers are using to land <span className="text-zinc-800 font-semibold">₦1.5M–₦15M projects</span> from 
          clients in <span className="text-amber-600 font-semibold">Lagos, Abuja, the US & Europe</span>.
        </motion.p>

        {/* The Pro Hero Animation */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.8, type: "spring", stiffness: 100 }}
          className="w-full"
        >
          <HeroAnimation />
        </motion.div>

        {/* Platform Logos */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.5 }}
          className="flex items-center justify-center gap-3 mt-2"
        >
          <span className="text-[11px] font-bold uppercase tracking-widest text-zinc-400">You Need</span>
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-zinc-50 border border-zinc-100 shadow-sm"><FacebookLogo /></div>
            <div className="p-2 rounded-xl bg-zinc-50 border border-zinc-100 shadow-sm"><InstagramLogo /></div>
            <div className="p-2 rounded-xl bg-zinc-50 border border-zinc-100 shadow-sm"><GoogleLogo /></div>
            <div className="flex items-center justify-center p-2 rounded-xl bg-zinc-50 border border-zinc-100 shadow-sm text-2xl w-[44px] h-[44px]">💻</div>
          </div>
        </motion.div>

        {/* CTA — opens modal */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.6 }}
          className="mt-8 flex flex-col items-center gap-3 w-full max-w-sm mx-auto"
        >
          <button
            onClick={open}
            className="relative w-full py-4 rounded-2xl text-base font-bold text-white bg-zinc-900 hover:bg-zinc-800 transition-all duration-300 shadow-[0_8px_30px_rgba(0,0,0,0.12)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.2)] hover:-translate-y-0.5 overflow-hidden group"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-[shimmer_2s_infinite] pointer-events-none" />
            <span className="flex items-center justify-center gap-2">
              Get Instant Access Now
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </span>
          </button>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.7 }}
          className="mt-14 grid grid-cols-3 gap-3 sm:gap-6 max-w-xl mx-auto w-full"
        >
          {[
            { value: "₦380M+", label: "Earned by Members" },
            { value: "500+", label: "Nigerian Designers" },
            { value: "7 Days", label: "To First Lead" },
          ].map((stat) => (
            <div key={stat.label} className="text-center p-3 sm:p-4 rounded-2xl bg-zinc-50/80 border border-zinc-100">
              <div className="text-lg sm:text-2xl font-extrabold text-zinc-900">{stat.value}</div>
              <div className="text-[10px] sm:text-[11px] text-zinc-400 mt-0.5 font-medium">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ opacity: { delay: 1.2, duration: 0.6 }, y: { delay: 1.5, duration: 1.5, repeat: Infinity } }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 transform"
      >
        <ArrowDown className="h-5 w-5 text-zinc-300" />
      </motion.div>
    </section>
  );
}
