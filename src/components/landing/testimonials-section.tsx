"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, X, Loader2, AlertCircle } from "lucide-react";

const TestimonialsColumn = (props: {
  className?: string;
  testimonials: typeof designerTestimonials;
  duration?: number;
}) => (
  <div className={props.className}>
    <motion.div animate={{ translateY: "-50%" }} transition={{ duration: props.duration || 10, repeat: Infinity, ease: "linear", repeatType: "loop" }} className="flex flex-col gap-5 pb-5">
      {[...new Array(2).fill(0).map((_, index) => (
        <React.Fragment key={index}>
          {props.testimonials.map(({ text, name, role, location, result }, i) => (
            <div key={i} className="p-6 rounded-3xl border border-zinc-100 bg-white shadow-sm hover:shadow-lg transition-shadow duration-300 max-w-xs w-full">
              <div className="flex gap-0.5 mb-3">
                {[...Array(5)].map((_, s) => <Star key={s} className="w-3 h-3 fill-amber-400 text-amber-400" />)}
              </div>
              <p className="text-zinc-600 text-sm leading-relaxed mb-1">&ldquo;{text}&rdquo;</p>
              {result && <p className="text-amber-600 text-xs font-bold mb-4">→ {result}</p>}
              <div className="pt-3 border-t border-zinc-50">
                <div className="font-semibold text-sm text-zinc-900 leading-tight">{name}</div>
                <div className="text-xs text-zinc-400">{role} · {location}</div>
              </div>
            </div>
          ))}
        </React.Fragment>
      ))]}
    </motion.div>
  </div>
);

const designerTestimonials = [
  { text: "I got my first US client within 10 days. A homeowner in Houston signed a $12,000 contract. Bros, I almost shouted! That's over ₦19M from one project.", name: "Chidi Okafor", role: "Interior Designer", location: "Lagos", result: "$12,000 (₦19M) first project" },
  { text: "Landed 2 projects from the UK worth £18K combined in 3 weeks. I used to make that in 8 months doing Lekki apartments. This system no be beans!", name: "Emeka Nwosu", role: "Architect", location: "Abuja", result: "£18K (₦36M) in 3 weeks" },
  { text: "From 2 inquiries per month to 8-10 quality leads per week. My revenue tripled in 2 months. My husband thought I was doing 419 😂", name: "Amara Eze", role: "Interior Designer", location: "Port Harcourt", result: "Revenue tripled in 60 days" },
  { text: "A living room redesign for a Miami client paid more than a full duplex interior I did in Ikoyi. Same Revit file, same effort — 10x the money.", name: "Tunde Adeyemi", role: "Interior Architect", location: "Lagos", result: "10x price increase" },
  { text: "Set everything up on Saturday. By Wednesday, 3 DMs from Dubai clients. Signed one for $22K. This system is REAL. Forget all those YouTube gurus.", name: "Ngozi Obi", role: "Residential Designer", location: "Enugu", result: "$22K (₦35M) from Dubai" },
  { text: "I took 3 courses before. None worked. This isn't a course — it's a machine. First $8K project in week 2. I don tell all my architect friends.", name: "David Okonkwo", role: "Architect", location: "Lagos", result: "$8K (₦12.8M) in week 2" },
  { text: "I was charging ₦400K per room. Now my starting rate is $3,500. Same SketchUp file, different client. Na the client wey matter, not the skill.", name: "Aisha Mohammed", role: "Interior Designer", location: "Kano", result: "$3,500 (₦5.6M) minimum rate" },
  { text: "3 clients from Germany, 2 from Australia, 5 local premium leads in VI — all in one month. My former colleagues at my old firm dey ask how I take do am.", name: "Blessing Uche", role: "Architect", location: "Abuja", result: "10 clients in 1 month" },
  { text: "Quit my 9-5 at an architecture firm after month 2. I now make more freelancing globally than my old ₦350K salary. E no easy, but the system works.", name: "Funke Adebayo", role: "Interior Designer", location: "Ibadan", result: "Quit 9-5 in 60 days" },
];

const col1 = designerTestimonials.slice(0, 3);
const col2 = designerTestimonials.slice(3, 6);
const col3 = designerTestimonials.slice(6, 9);

export function TestimonialsSection() {
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [reviewEmail, setReviewEmail] = useState("");
  const [reviewStatus, setReviewStatus] = useState<"idle" | "loading" | "error">("idle");

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewEmail.trim()) return;
    setReviewStatus("loading");
    setTimeout(() => {
      setReviewStatus("error");
    }, 1200);
  };

  return (
    <section className="relative py-20 sm:py-28 px-4 sm:px-6 bg-zinc-50 overflow-hidden">
      <div className="max-w-5xl mx-auto relative">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-amber-700 bg-amber-50 border border-amber-200 mb-5">
            What designers say
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-zinc-900 tracking-tight">
            <span className="text-green-500">₦380M+</span> Earned by Nigerian Members.
            <br className="hidden sm:block" />
            <span className="text-zinc-400">Read Their Stories.</span>
          </h2>
        </motion.div>

        <div className="flex justify-center gap-5 [mask-image:linear-gradient(to_bottom,transparent,black_15%,black_85%,transparent)] max-h-[700px] overflow-hidden relative z-0">
          <TestimonialsColumn testimonials={col1} duration={16} />
          <TestimonialsColumn testimonials={col2} className="hidden md:block" duration={20} />
          <TestimonialsColumn testimonials={col3} className="hidden lg:block" duration={18} />
        </div>

        <div className="mt-8 flex justify-center relative z-10">
          <button 
            onClick={() => { setShowReviewModal(true); setReviewStatus("idle"); setReviewEmail(""); }}
            className="px-6 py-3 rounded-xl bg-white border border-zinc-200 shadow-sm font-semibold text-sm text-zinc-700 hover:bg-zinc-50 hover:text-zinc-900 transition-all duration-300"
          >
            Write a Review
          </button>
        </div>
      </div>

      <AnimatePresence>
        {showReviewModal && (
          <div className="fixed inset-0 z-[999] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="w-full max-w-sm bg-white rounded-2xl shadow-2xl overflow-hidden relative"
            >
              <button 
                onClick={() => setShowReviewModal(false)} 
                className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-zinc-100 text-zinc-500 hover:text-zinc-900 hover:bg-zinc-200 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
              
              <div className="p-6">
                <h3 className="text-xl font-extrabold text-zinc-900 mb-1 tracking-tight">Write a Review</h3>
                <p className="text-sm text-zinc-500 mb-6 leading-relaxed">Enter the email associated with your purchase to verify your order.</p>

                <form onSubmit={handleReviewSubmit} className="space-y-4">
                  <input
                    type="email"
                    required
                    placeholder="Your Email Address"
                    value={reviewEmail}
                    onChange={(e) => setReviewEmail(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-zinc-200 text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-amber-400 transition-all"
                  />
                  
                  <AnimatePresence>
                    {reviewStatus === "error" && (
                      <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="flex gap-2 items-center text-red-600 bg-red-50 p-3 rounded-xl border border-red-100 text-xs font-semibold">
                          <AlertCircle className="w-4 h-4 shrink-0" />
                          <span>Order Not Found, please Join to write review.</span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <button
                    type="submit"
                    disabled={reviewStatus === "loading"}
                    className="w-full py-3 rounded-xl bg-zinc-900 text-white font-bold text-sm hover:bg-zinc-800 transition-colors flex justify-center items-center h-[48px]"
                  >
                    {reviewStatus === "loading" ? <Loader2 className="w-5 h-5 animate-spin text-zinc-400" /> : "Verify Order"}
                  </button>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
