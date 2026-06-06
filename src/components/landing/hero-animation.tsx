"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Globe, Sparkles, MapPin, Search, CheckCircle2 } from "lucide-react";

export function HeroAnimation() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setStep((p) => (p + 1) % 4);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full max-w-md sm:max-w-lg lg:max-w-xl mx-auto h-[420px] rounded-[32px] border border-zinc-200/60 bg-white/50 backdrop-blur-xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] overflow-hidden flex flex-col mt-12 mb-8">
      {/* Glassmorphic glow behind */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/60 to-white/10 pointer-events-none" />

      {/* Header */}
      <div className="relative h-14 border-b border-zinc-200/50 bg-white/60 flex items-center px-5 gap-2 z-10">
        <div className="flex gap-2">
          <div className="w-3.5 h-3.5 rounded-full bg-red-400" />
          <div className="w-3.5 h-3.5 rounded-full bg-amber-400" />
          <div className="w-3.5 h-3.5 rounded-full bg-green-400" />
        </div>
        <div className="mx-auto text-[10px] sm:text-xs font-bold text-zinc-500 uppercase tracking-widest bg-zinc-100/80 px-4 py-1.5 rounded-full border border-zinc-200/50 shadow-sm flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          Lead Engine V2.0
        </div>
        <div className="w-10" />
      </div>

      {/* Content */}
      <div className="flex-1 relative p-6 sm:p-8 z-10 overflow-hidden">
        <AnimatePresence mode="wait">
          {/* STEP 0: Analysis */}
          {step === 0 && (
            <motion.div key="step0" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20, filter: "blur(4px)" }} transition={{ duration: 0.4 }} className="h-full flex flex-col justify-center gap-8">
              <div className="flex items-center justify-center">
                <div className="relative w-28 h-28">
                  <motion.div animate={{ rotate: 360 }} transition={{ duration: 3, repeat: Infinity, ease: "linear" }} className="absolute inset-0 border-[3px] border-dashed border-blue-400/50 rounded-full" />
                  <motion.div animate={{ rotate: -360 }} transition={{ duration: 4, repeat: Infinity, ease: "linear" }} className="absolute inset-3 border-2 border-blue-200 rounded-full" />
                  <div className="absolute inset-0 flex items-center justify-center bg-blue-50/50 rounded-full">
                    <Search className="w-10 h-10 text-blue-500 animate-pulse" />
                  </div>
                </div>
              </div>
              <div className="text-center">
                <h4 className="text-2xl font-black text-zinc-900 tracking-tight">Analyzing Portfolio</h4>
                <p className="text-sm text-zinc-500 font-medium mt-1">Extracting best designs for ad creatives...</p>
              </div>
              <div className="mt-2 w-4/5 mx-auto">
                <div className="h-2 bg-zinc-100 rounded-full overflow-hidden">
                  <motion.div initial={{ width: "0%" }} animate={{ width: "100%" }} transition={{ duration: 3.5, ease: "easeInOut" }} className="h-full bg-gradient-to-r from-blue-400 to-indigo-500 rounded-full" />
                </div>
              </div>
            </motion.div>
          )}

          {/* STEP 1: Targeting */}
          {step === 1 && (
            <motion.div key="step1" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20, filter: "blur(4px)" }} transition={{ duration: 0.4 }} className="h-full flex flex-col justify-center gap-6">
              <div className="flex items-center gap-5 mb-2">
                <div className="w-16 h-16 rounded-[20px] bg-gradient-to-br from-amber-100 to-orange-50 flex items-center justify-center border border-amber-200/50 shadow-inner">
                  <Globe className="w-8 h-8 text-amber-600" />
                </div>
                <div>
                  <h4 className="text-xl font-black text-zinc-900 tracking-tight">Audience Locked</h4>
                  <p className="text-sm text-zinc-500 font-medium mt-1">Finding high-ticket clients globally...</p>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-3 mt-4">
                {[
                  { icon: MapPin, text: "Lagos, NG", delay: 0.2 },
                  { icon: MapPin, text: "Texas, US", delay: 0.7 },
                  { icon: MapPin, text: "Abuja, NG", delay: 1.2 },
                  { icon: MapPin, text: "London, UK", delay: 1.7 },
                  { icon: MapPin, text: "Dubai, UAE", delay: 2.2 }
                ].map((tag, i) => (
                  <motion.div key={i} initial={{ opacity: 0, scale: 0.8, y: 15 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ delay: tag.delay, type: "spring", stiffness: 200 }} className="flex items-center gap-2 px-4 py-2.5 bg-white border border-zinc-200 shadow-sm rounded-xl">
                    <tag.icon className="w-4 h-4 text-amber-500" />
                    <span className="text-sm font-bold text-zinc-700">{tag.text}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* STEP 2: Live / Aura */}
          {step === 2 && (
            <motion.div key="step2" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.1, filter: "blur(4px)" }} transition={{ duration: 0.4 }} className="h-full flex flex-col items-center justify-center text-center">
              <div className="relative mb-8">
                <motion.div animate={{ rotate: 360, scale: [1, 1.15, 1] }} transition={{ duration: 4, repeat: Infinity, ease: "linear" }} className="absolute inset-0 rounded-full bg-gradient-to-tr from-amber-300 via-orange-400 to-red-400 blur-2xl opacity-40" />
                <motion.div animate={{ rotate: -360 }} transition={{ duration: 5, repeat: Infinity, ease: "linear" }} className="relative w-32 h-32 rounded-full bg-gradient-to-tr from-amber-300 via-orange-400 to-red-400 p-[3px] shadow-xl">
                  <div className="w-full h-full bg-white rounded-full flex items-center justify-center shadow-inner relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-b from-white to-orange-50/50" />
                    <Sparkles className="w-14 h-14 text-orange-500 relative z-10 animate-pulse" />
                  </div>
                </motion.div>
              </div>
              <h4 className="text-3xl font-black text-zinc-900 tracking-tight">System Deployed</h4>
              <p className="text-base text-zinc-500 max-w-[280px] mx-auto mt-3 leading-relaxed">Ad is live. Intercepting quality inquiries...</p>
            </motion.div>
          )}

          {/* STEP 3: Leads (Now with Client Avatars) */}
          {step === 3 && (
            <motion.div key="step3" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20, filter: "blur(4px)" }} transition={{ duration: 0.4 }} className="h-full flex flex-col gap-4 justify-center">
              <div className="flex items-center justify-between px-2 mb-1">
                <span className="text-sm font-extrabold text-zinc-900 tracking-wide uppercase">Pipeline (3 New)</span>
                <span className="text-xs font-bold text-zinc-400">Saving to CRM...</span>
              </div>
              {[
                { name: "Adebola K.", loc: "Lagos, NG", proj: "Corporate Office Setup", img: "https://images.unsplash.com/photo-1531384441138-2736e62e0919?auto=format&fit=crop&q=80&w=100&h=100" },
                { name: "Michael R.", loc: "Texas, US", proj: "Luxury Villa Design", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=100&h=100" },
                { name: "Sarah W.", loc: "London, UK", proj: "Modern Smart Home", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=100&h=100" }
              ].map((lead, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: 30, scale: 0.95 }} animate={{ opacity: 1, x: 0, scale: 1 }} transition={{ delay: i * 0.4, type: "spring", stiffness: 200, damping: 20 }} className="bg-white p-4 rounded-2xl border border-zinc-200/80 shadow-md flex items-center justify-between relative overflow-hidden group">
                  {/* Sweep highlight effect */}
                  <motion.div initial={{ x: "-100%" }} animate={{ x: "200%" }} transition={{ delay: i * 0.4 + 0.5, duration: 1.5, ease: "easeInOut" }} className="absolute inset-0 bg-gradient-to-r from-transparent via-white/60 to-transparent z-10 pointer-events-none skew-x-12" />
                  
                  <div className="flex items-center gap-4 z-0">
                    <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-zinc-100 shadow-sm">
                      <img src={lead.img} alt={lead.name} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h5 className="text-sm font-bold text-zinc-900">{lead.name} <span className="font-normal text-zinc-400 mx-1">•</span> <span className="font-medium text-zinc-500">{lead.loc}</span></h5>
                      <p className="text-xs font-extrabold text-amber-600 mt-1">{lead.proj}</p>
                    </div>
                  </div>
                  
                  {/* Saved to CRM Checkmark pop */}
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: i * 0.4 + 0.8, type: "spring" }} className="w-8 h-8 rounded-full bg-green-50 border border-green-100 flex items-center justify-center z-0">
                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
