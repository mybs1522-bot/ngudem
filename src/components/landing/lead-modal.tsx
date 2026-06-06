"use client";

import { useState, useEffect, createContext, useContext } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowRight, Loader2, Clock, Zap } from "lucide-react";

// ---- Shared context so any button on the page can open the modal ----
const ModalContext = createContext<{ open: () => void }>({ open: () => {} });
export const useLeadModal = () => useContext(ModalContext);

// Evergreen timer
function useCountdown() {
  const TOTAL = 4 * 3600 + 13 * 60;
  const [left, setLeft] = useState(TOTAL);
  useEffect(() => {
    const k = "dl_t";
    const s = localStorage.getItem(k);
    const now = Date.now();
    if (s) { setLeft(TOTAL - (Math.floor((now - +s) / 1000) % TOTAL)); }
    else localStorage.setItem(k, now.toString());
    const i = setInterval(() => setLeft(p => { if (p <= 1) { localStorage.setItem(k, Date.now().toString()); return TOTAL; } return p - 1; }), 1000);
    return () => clearInterval(i);
  }, []);
  return { h: Math.floor(left / 3600), m: Math.floor((left % 3600) / 60), s: left % 60 };
}

export function LeadModalProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <ModalContext.Provider value={{ open: () => setIsOpen(true) }}>
      {children}
      <LeadModal isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </ModalContext.Provider>
  );
}

function LeadModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { h, m, s } = useCountdown();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [showRealPrice, setShowRealPrice] = useState(false);
  const [classTime, setClassTime] = useState("");
  const [needRecordings, setNeedRecordings] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !classTime) return;
    setLoading(true);
    
    const baseUrl = "https://selar.com/l71r84zw4y";
    const params = new URLSearchParams({
      quickcheckout: "1",
      email: email.trim(),
      fullname: fullName.trim(),
      currency: "NGN"
    });
    
    // Redirect to Selar checkout page with pre-filled data
    setTimeout(() => { 
      window.location.href = `${baseUrl}?${params.toString()}`;
    }, 800);
  };

  // Lock scroll when open and trigger price drop animation
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      // Start with false, drop price after a small delay for impact
      setShowRealPrice(false);
      const timer = setTimeout(() => setShowRealPrice(true), 1200);
      return () => clearTimeout(timer);
    } else {
      document.body.style.overflow = "";
      setShowRealPrice(false); // reset for next open
    }
  }, [isOpen]);

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
          onClick={onClose}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/60 backdrop-blur-md" />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 350 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[420px] rounded-[28px] overflow-hidden"
          >
            {/* Outer glow border */}
            <div className="absolute inset-0 rounded-[28px] bg-gradient-to-br from-amber-400/30 via-orange-500/20 to-red-500/10 blur-sm pointer-events-none" />

            <div className="relative bg-white rounded-[28px] border border-zinc-100 shadow-2xl">
              {/* Close button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-zinc-100 hover:bg-zinc-200 flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4 text-zinc-500" />
              </button>

              {/* Top accent bar */}
              <div className="h-1 w-full bg-gradient-to-r from-amber-400 via-orange-500 to-red-500" />

              <div className="px-6 pt-6 pb-7">
                {/* Header */}
                <div className="text-center mb-5">
                  <h3 className="text-xl font-extrabold text-zinc-900 tracking-tight">
                    Secure Your Spot
                  </h3>
                  <p className="text-sm text-zinc-500 mt-1">
                    New batch starts <span className="font-bold text-zinc-700">June 9th</span>
                  </p>
                </div>

                {/* Futuristic counter + timer row */}
                <div className="flex items-center justify-between gap-3 mb-6">
                  {/* Seats counter */}
                  <div className="flex-1 relative p-3 rounded-2xl bg-gradient-to-br from-zinc-900 to-zinc-800 overflow-hidden">
                    {/* Scan line effect */}
                    <div className="absolute inset-0 bg-[linear-gradient(transparent_49%,rgba(255,255,255,0.03)_50%,transparent_51%)] bg-[size:100%_4px] pointer-events-none" />
                    <div className="relative flex items-center justify-between">
                      <div>
                        <div className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Seats Left</div>
                        <div className="flex items-baseline gap-1 mt-0.5">
                          <span className="text-2xl font-black text-red-400 font-mono tabular-nums">7</span>
                          <span className="text-sm text-zinc-500 font-mono">/30</span>
                        </div>
                      </div>
                      <div className="relative w-10 h-10">
                        <svg className="w-10 h-10 -rotate-90" viewBox="0 0 36 36">
                          <circle cx="18" cy="18" r="14" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="3" />
                          <circle cx="18" cy="18" r="14" fill="none" stroke="#f87171" strokeWidth="3"
                            strokeDasharray={`${(7 / 30) * 88} 88`} strokeLinecap="round" />
                        </svg>
                        <Zap className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3.5 h-3.5 text-red-400" />
                      </div>
                    </div>
                  </div>

                  {/* Timer */}
                  <div className="flex-1 p-3 rounded-2xl bg-gradient-to-br from-zinc-900 to-zinc-800 relative overflow-hidden">
                    <div className="absolute inset-0 bg-[linear-gradient(transparent_49%,rgba(255,255,255,0.03)_50%,transparent_51%)] bg-[size:100%_4px] pointer-events-none" />
                    <div className="relative">
                      <div className="text-[9px] font-bold uppercase tracking-widest text-zinc-500 flex items-center gap-1">
                        <Clock className="w-3 h-3 shrink-0" /> Applications closing in
                      </div>
                      <div className="flex items-center gap-1 mt-1 font-mono">
                        <span className="bg-red-500/20 text-red-400 px-1.5 py-0.5 rounded-md text-lg font-black tabular-nums">{pad(h)}</span>
                        <span className="text-red-400/50 font-black text-sm animate-pulse">:</span>
                        <span className="bg-red-500/20 text-red-400 px-1.5 py-0.5 rounded-md text-lg font-black tabular-nums">{pad(m)}</span>
                        <span className="text-red-400/50 font-black text-sm animate-pulse">:</span>
                        <span className="bg-red-500/20 text-red-400 px-1.5 py-0.5 rounded-md text-lg font-black tabular-nums">{pad(s)}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Pro Price Drop Animation */}
                <div className="relative h-[60px] flex items-center justify-center mb-1">
                  <AnimatePresence mode="popLayout">
                    {!showRealPrice ? (
                      <motion.div
                        key="original-price"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9, filter: "blur(4px)" }}
                        transition={{ duration: 0.4 }}
                        className="text-[32px] font-black text-zinc-900 tracking-tight"
                      >
                        ₦75,000
                      </motion.div>
                    ) : (
                      <motion.div
                        key="discounted-price"
                        className="flex items-center gap-3"
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ type: "spring", stiffness: 200, damping: 15 }}
                      >
                        <motion.span
                          initial={{ opacity: 0, x: 10 }}
                          animate={{ opacity: 1, x: 0 }}
                          className="text-base font-bold text-zinc-400 line-through decoration-2"
                        >
                          ₦75,000
                        </motion.span>
                        <motion.span
                          initial={{ scale: 0.8 }}
                          animate={{ scale: 1 }}
                          transition={{ type: "spring", stiffness: 300, damping: 12, delay: 0.1 }}
                          className="text-[36px] font-black text-green-600 tracking-tight leading-none"
                        >
                          ₦30,000
                        </motion.span>
                        <motion.span
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ type: "spring", stiffness: 300, damping: 12, delay: 0.3 }}
                          className="px-2 py-1 rounded-md text-[10px] font-extrabold text-white bg-red-500 shadow-sm"
                        >
                          60% OFF
                        </motion.span>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* The slash animation that cuts 75k before revealing 30k */}
                  <AnimatePresence>
                    {showRealPrice && (
                      <motion.div
                        initial={{ width: 0, opacity: 0 }}
                        animate={{ width: "100%", opacity: [0, 1, 0] }}
                        transition={{ duration: 0.5, ease: "easeInOut" }}
                        className="absolute top-1/2 left-0 h-1 bg-red-500 rounded-full -rotate-12 transform -translate-y-1/2 pointer-events-none z-10"
                        style={{ originX: 0 }}
                      />
                    )}
                  </AnimatePresence>
                </div>

                <div className="text-center text-[10px] font-semibold text-zinc-400 mb-5 uppercase tracking-wider">
                  One-Time, No extra charges
                </div>

                {/* Form or success */}
                {!done ? (
                  <form onSubmit={submit} className="space-y-3">
                    <input
                      type="text"
                      placeholder="Your Full Name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      required
                      className="w-full px-4 py-3.5 rounded-2xl border border-zinc-200 bg-zinc-50 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-amber-400 transition-all"
                    />
                    <input
                      type="email"
                      placeholder="Your Email Address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="w-full px-4 py-3.5 rounded-2xl border border-zinc-200 bg-zinc-50 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-amber-400 transition-all"
                    />

                    {/* Class Time Selection */}
                    <div className="space-y-1.5 pt-1 relative">
                      <label className="text-xs font-bold text-zinc-700 ml-1">Select Time You Can Attend Class</label>
                      <select 
                        value={classTime}
                        onChange={(e) => setClassTime(e.target.value)}
                        required
                        className="w-full px-4 py-3.5 rounded-2xl border border-zinc-200 bg-zinc-50 text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-amber-400 transition-all appearance-none cursor-pointer"
                      >
                        <option value="" disabled>Choose a time slot...</option>
                        <option value="08:00 AM - 09:00 AM">08:00 AM - 09:00 AM</option>
                        <option value="09:00 AM - 10:00 AM">09:00 AM - 10:00 AM</option>
                        <option value="10:00 AM - 11:00 AM">10:00 AM - 11:00 AM</option>
                        <option value="11:00 AM - 12:00 PM">11:00 AM - 12:00 PM</option>
                        <option value="12:00 PM - 01:00 PM">12:00 PM - 01:00 PM</option>
                        <option value="01:00 PM - 02:00 PM">01:00 PM - 02:00 PM</option>
                        <option value="02:00 PM - 03:00 PM">02:00 PM - 03:00 PM</option>
                        <option value="03:00 PM - 04:00 PM">03:00 PM - 04:00 PM</option>
                        <option value="04:00 PM - 05:00 PM">04:00 PM - 05:00 PM</option>
                        <option value="05:00 PM - 06:00 PM">05:00 PM - 06:00 PM</option>
                        <option value="06:00 PM - 07:00 PM">06:00 PM - 07:00 PM</option>
                        <option value="07:00 PM - 08:00 PM">07:00 PM - 08:00 PM</option>
                        <option value="08:00 PM - 09:00 PM">08:00 PM - 09:00 PM</option>
                        <option value="09:00 PM - 10:00 PM">09:00 PM - 10:00 PM</option>
                      </select>
                      {/* Custom dropdown arrow */}
                      <div className="absolute right-4 top-[38px] pointer-events-none">
                        <svg className="w-4 h-4 text-zinc-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                      </div>
                    </div>

                    {/* Recordings Checkbox */}
                    <div className="flex items-center gap-2 px-1 pb-1">
                      <input 
                        type="checkbox" 
                        id="recordings" 
                        checked={needRecordings} 
                        onChange={(e) => setNeedRecordings(e.target.checked)}
                        className="w-4 h-4 rounded border-zinc-300 text-amber-500 focus:ring-amber-400 accent-amber-500"
                      />
                      <label htmlFor="recordings" className="text-xs font-medium text-zinc-600 cursor-pointer">
                        Yes, I need class recordings
                      </label>
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="relative w-full py-4 rounded-2xl text-base font-bold text-white bg-gradient-to-r from-zinc-900 to-zinc-800 hover:from-zinc-800 hover:to-zinc-700 transition-all duration-300 shadow-[0_8px_30px_rgba(0,0,0,0.15)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.25)] disabled:opacity-70 overflow-hidden group"
                    >
                      <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.07] to-transparent animate-[shimmer_2s_infinite] pointer-events-none" />
                      {loading ? (
                        <span className="flex items-center justify-center gap-2">
                          <Loader2 className="w-5 h-5 animate-spin" />
                          Securing...
                        </span>
                      ) : (
                        <span className="flex items-center justify-center gap-2">
                          {showRealPrice ? "Get Access — ₦30,000" : "Get Access Now"}
                          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </span>
                      )}
                    </button>
                  </form>
                ) : (
                  <div className="py-8 text-center">
                    <div className="text-4xl mb-3">✅</div>
                    <h4 className="text-lg font-bold text-zinc-900">You&apos;re In!</h4>
                    <p className="text-sm text-zinc-500 mt-1">Check your email. See you June 9th 🚀</p>
                  </div>
                )}

                {/* Micro trust */}
                {!done && (
                  <p className="text-center text-[11px] text-zinc-400 mt-4">
                    🔒 Secure payment · Instant access · WhatsApp support
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
