"use client";

import React from "react";
import { motion } from "motion/react";
import { Star } from "lucide-react";

const TestimonialsColumn = (props: {
  className?: string;
  testimonials: typeof designerTestimonials;
  duration?: number;
}) => (
  <div className={props.className}>
    <motion.div animate={{ translateY: "-50%" }} transition={{ duration: props.duration || 10, repeat: Infinity, ease: "linear", repeatType: "loop" }} className="flex flex-col gap-5 pb-5">
      {[...new Array(2).fill(0).map((_, index) => (
        <React.Fragment key={index}>
          {props.testimonials.map(({ text, image, name, role, location, result }, i) => (
            <div key={i} className="p-6 rounded-3xl border border-zinc-100 bg-white shadow-sm hover:shadow-lg transition-shadow duration-300 max-w-xs w-full">
              <div className="flex gap-0.5 mb-3">
                {[...Array(5)].map((_, s) => <Star key={s} className="w-3 h-3 fill-amber-400 text-amber-400" />)}
              </div>
              <p className="text-zinc-600 text-sm leading-relaxed mb-1">&ldquo;{text}&rdquo;</p>
              {result && <p className="text-amber-600 text-xs font-bold mb-4">→ {result}</p>}
              <div className="flex items-center gap-3 pt-3 border-t border-zinc-50">
                <img width={36} height={36} src={image} alt={name} className="h-9 w-9 rounded-full object-cover border border-zinc-100" />
                <div>
                  <div className="font-semibold text-sm text-zinc-900 leading-tight">{name}</div>
                  <div className="text-xs text-zinc-400">{role} · {location}</div>
                </div>
              </div>
            </div>
          ))}
        </React.Fragment>
      ))]}
    </motion.div>
  </div>
);

const designerTestimonials = [
  { text: "I got my first US client within 10 days. A homeowner in Houston signed a $12,000 contract. Bros, I almost shouted! That's over ₦19M from one project.", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=150&h=150", name: "Chidi Okafor", role: "Interior Designer", location: "Lagos", result: "$12,000 (₦19M) first project" },
  { text: "Landed 2 projects from the UK worth £18K combined in 3 weeks. I used to make that in 8 months doing Lekki apartments. This system no be beans!", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150", name: "Emeka Nwosu", role: "Architect", location: "Abuja", result: "£18K (₦36M) in 3 weeks" },
  { text: "From 2 inquiries per month to 8-10 quality leads per week. My revenue tripled in 2 months. My husband thought I was doing 419 😂", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150&h=150", name: "Amara Eze", role: "Interior Designer", location: "Port Harcourt", result: "Revenue tripled in 60 days" },
  { text: "A living room redesign for a Miami client paid more than a full duplex interior I did in Ikoyi. Same Revit file, same effort — 10x the money.", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150&h=150", name: "Tunde Adeyemi", role: "Interior Architect", location: "Lagos", result: "10x price increase" },
  { text: "Set everything up on Saturday. By Wednesday, 3 DMs from Dubai clients. Signed one for $22K. This system is REAL. Forget all those YouTube gurus.", image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150&h=150", name: "Ngozi Obi", role: "Residential Designer", location: "Enugu", result: "$22K (₦35M) from Dubai" },
  { text: "I took 3 courses before. None worked. This isn't a course — it's a machine. First $8K project in week 2. I don tell all my architect friends.", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150&h=150", name: "David Okonkwo", role: "Architect", location: "Lagos", result: "$8K (₦12.8M) in week 2" },
  { text: "I was charging ₦400K per room. Now my starting rate is $3,500. Same SketchUp file, different client. Na the client wey matter, not the skill.", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150&h=150", name: "Aisha Mohammed", role: "Interior Designer", location: "Kano", result: "$3,500 (₦5.6M) minimum rate" },
  { text: "3 clients from Germany, 2 from Australia, 5 local premium leads in VI — all in one month. My former colleagues at my old firm dey ask how I take do am.", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150", name: "Blessing Uche", role: "Architect", location: "Abuja", result: "10 clients in 1 month" },
  { text: "Quit my 9-5 at an architecture firm after month 2. I now make more freelancing globally than my old ₦350K salary. E no easy, but the system works.", image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&q=80&w=150&h=150", name: "Funke Adebayo", role: "Interior Designer", location: "Ibadan", result: "Quit 9-5 in 60 days" },
];

const col1 = designerTestimonials.slice(0, 3);
const col2 = designerTestimonials.slice(3, 6);
const col3 = designerTestimonials.slice(6, 9);

export function TestimonialsSection() {
  return (
    <section className="relative py-20 sm:py-28 px-4 sm:px-6 bg-zinc-50 overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-amber-700 bg-amber-50 border border-amber-200 mb-5">
            Proof From Naija Designers
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-zinc-900 tracking-tight">
            <span className="text-green-500">₦380M+</span> Earned by Nigerian Members.
            <br className="hidden sm:block" />
            <span className="text-zinc-400">Read Their Stories.</span>
          </h2>
        </motion.div>

        <div className="flex justify-center gap-5 [mask-image:linear-gradient(to_bottom,transparent,black_25%,black_75%,transparent)] max-h-[700px] overflow-hidden">
          <TestimonialsColumn testimonials={col1} duration={16} />
          <TestimonialsColumn testimonials={col2} className="hidden md:block" duration={20} />
          <TestimonialsColumn testimonials={col3} className="hidden lg:block" duration={18} />
        </div>
      </div>
    </section>
  );
}
