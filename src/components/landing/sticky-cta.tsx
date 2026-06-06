"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Zap } from "lucide-react";
import { useLeadModal } from "./lead-modal";

export function StickyCTA() {
  const [isVisible, setIsVisible] = useState(false);
  const { open } = useLeadModal();

  useEffect(() => {
    const handleScroll = () => {
      // Show sticky CTA after scrolling past the first 600px (roughly the hero section)
      if (window.scrollY > 600) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    // Initial check in case they refresh while scrolled down
    handleScroll();
    
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 120, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 120, opacity: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="fixed bottom-0 left-0 right-0 z-[60] p-4 pointer-events-none flex justify-center pb-6"
        >
          <div className="pointer-events-auto w-full max-w-sm bg-white/90 backdrop-blur-xl border border-zinc-200 shadow-[0_10px_40px_rgba(0,0,0,0.15)] p-2.5 rounded-[1.25rem] flex items-center justify-between gap-3">
            <div className="pl-3 hidden sm:block">
              <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest leading-none mb-1">New Batch</p>
              <p className="text-sm font-black text-zinc-900 leading-none">June 9th</p>
            </div>
            
            <button
              onClick={open}
              className="flex-1 sm:flex-none relative w-full sm:w-auto py-3.5 px-6 rounded-xl text-sm font-bold text-white bg-zinc-900 hover:bg-zinc-800 transition-all duration-300 overflow-hidden group shadow-md"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-[shimmer_2s_infinite] pointer-events-none" />
              <span className="flex items-center justify-center gap-2">
                <Zap className="w-4 h-4 text-amber-400" />
                Get Instant Access
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
