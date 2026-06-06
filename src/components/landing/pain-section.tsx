"use client";

import { motion } from "framer-motion";
import { X, TrendingDown, MapPin, DollarSign } from "lucide-react";

const painPoints = [
  {
    icon: MapPin,
    title: "Fighting over the same Lagos & Abuja clients?",
    description: "You're competing with 300+ designers in your city. Clients compare 10 quotes, pick the cheapest. Your talent deserves better than a price war in Lekki.",
    stat: "87%",
    statLabel: "of Naija designers undercharge",
  },
  {
    icon: DollarSign,
    title: "Earning ₦500K when the same job pays $8,000 abroad?",
    description: "A 3-bedroom interior in Lagos pays ₦400K–₦800K. The exact same work pays $5,000–$8,000 from a US client. Same SketchUp file. Same effort. 10x the Naira.",
    stat: "10x",
    statLabel: "more in USD/GBP",
  },
  {
    icon: TrendingDown,
    title: "Boosted posts that got likes but zero clients?",
    description: "You spent ₦50K–₦200K on Instagram promotions. Got 2,000 likes from other designers. Zero paying clients. Sound familiar? The algorithm isn't your friend — a system is.",
    stat: "₦0",
    statLabel: "ROI from random boosts",
  },
  {
    icon: X,
    title: "Posting 3D renders and hoping someone calls?",
    description: "\"Post consistently and clients will come\" — that advice was given by people who never had to hustle for projects in Abuja traffic. Hope is not a strategy.",
    stat: "0",
    statLabel: "leads from hoping",
  },
];

export function PainSection() {
  return (
    <section className="relative py-20 sm:py-28 px-4 sm:px-6 bg-zinc-50">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-red-600 bg-red-50 border border-red-100 mb-5">
            The Ugly Truth
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-zinc-900 tracking-tight">
            You&apos;re Losing <span className="text-red-500">₦3M+/Year</span>
            <br className="hidden sm:block" />
            And You Don&apos;t Even Know It
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {painPoints.map((point, index) => (
            <motion.div
              key={point.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group p-6 rounded-3xl border border-red-100/80 bg-white hover:shadow-lg hover:shadow-red-50 transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="shrink-0 w-12 h-12 rounded-2xl bg-red-50 flex items-center justify-center">
                  <point.icon className="w-5 h-5 text-red-500" />
                </div>
                <div className="flex-1">
                  <h3 className="text-zinc-900 font-bold text-base mb-2">{point.title}</h3>
                  <p className="text-zinc-500 text-sm leading-relaxed">{point.description}</p>
                  <div className="mt-4 flex items-center gap-2">
                    <span className="text-2xl font-extrabold text-red-500">{point.stat}</span>
                    <span className="text-xs font-medium text-zinc-400 uppercase tracking-wider">{point.statLabel}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
