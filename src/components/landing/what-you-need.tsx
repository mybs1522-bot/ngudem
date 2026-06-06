"use client";

import { CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

// Brand SVGs
const FacebookLogo = () => (
  <svg viewBox="0 0 24 24" className="w-9 h-9">
    <path d="M24 12C24 5.37258 18.6274 0 12 0C5.37258 0 0 5.37258 0 12C0 17.9895 4.3882 22.954 10.125 23.8542V15.4688H7.07812V12H10.125V9.35625C10.125 6.34875 11.9166 4.6875 14.6576 4.6875C15.9701 4.6875 17.3438 4.92188 17.3438 4.92188V7.875H15.8306C14.34 7.875 13.875 8.80008 13.875 9.75V12H17.2031L16.6711 15.4688H13.875V23.8542C19.6118 22.954 24 17.9895 24 12Z" fill="#1877F2"/>
  </svg>
);
const InstagramLogo = () => (
  <svg viewBox="0 0 24 24" className="w-9 h-9" fill="none">
    <defs><radialGradient id="ig3" cx="30%" cy="107%" r="150%"><stop offset="0%" stopColor="#fdf497"/><stop offset="5%" stopColor="#fdf497"/><stop offset="45%" stopColor="#fd5949"/><stop offset="60%" stopColor="#d6249f"/><stop offset="90%" stopColor="#285AEB"/></radialGradient></defs>
    <rect width="24" height="24" rx="6" fill="url(#ig3)"/><circle cx="12" cy="12" r="5" stroke="white" strokeWidth="2" fill="none"/><circle cx="18" cy="6" r="1.5" fill="white"/><rect x="2" y="2" width="20" height="20" rx="5" stroke="white" strokeWidth="2" fill="none"/>
  </svg>
);
const GoogleLogo = () => (
  <svg viewBox="0 0 24 24" className="w-9 h-9">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
  </svg>
);

const items = [
  { logo: <FacebookLogo />, name: "Facebook Account", desc: "Reach 3 billion people. Target homeowners in Beverly Hills or business owners in Berlin — with surgical precision.", tag: "Free" },
  { logo: <InstagramLogo />, name: "Instagram Account", desc: "Your portfolio becomes a client magnet. The right hashtags, reels, and DM strategy turn followers into $10K contracts.", tag: "Free" },
  { logo: <GoogleLogo />, name: "Google Account", desc: "Get discovered when someone googles \"interior designer for modern home\" in New York, London, or your own city.", tag: "Free" },
  { logo: <div className="text-3xl">💻</div>, name: "Any Laptop", desc: "MacBook, Windows, Chromebook — doesn't matter. If you can open a browser, you can run this system.", tag: "You own one" },
];

export function WhatYouNeed() {
  return (
    <section className="relative py-20 sm:py-28 px-4 sm:px-6 bg-zinc-50">
      <div className="max-w-3xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-14">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-blue-700 bg-blue-50 border border-blue-100 mb-5">
            Zero Barrier to Entry
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-zinc-900 tracking-tight">
            You Already Have{" "}
            <span className="bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent">Everything</span>
            <br className="hidden sm:block" /> You Need to Start
          </h2>
          <p className="mt-4 text-zinc-500 text-base sm:text-lg max-w-lg mx-auto">
            No $500/month software. No expensive camera. No team. Just these 4 things you already own.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {items.map((item, index) => (
            <motion.div key={item.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: index * 0.1 }}
              className="p-6 rounded-3xl border border-zinc-100 bg-white hover:shadow-lg transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="shrink-0 w-16 h-16 rounded-2xl bg-zinc-50 border border-zinc-100 flex items-center justify-center shadow-sm">
                  {item.logo}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-zinc-900 font-bold text-base">{item.name}</h3>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold text-green-700 bg-green-50 border border-green-100">{item.tag}</span>
                  </div>
                  <p className="text-zinc-500 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
