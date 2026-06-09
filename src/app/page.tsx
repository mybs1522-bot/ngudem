"use client";

import STUDENT_REVIEWS from "../data/reviews.json";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  Play,
  PlayCircle,
  Star,
  CheckCircle,
  ArrowRight,
  MonitorPlay,
  Clock,
  Award,
  Download,
  FileText,
  Eye,
  Calendar,
  BookOpen,
  Globe,
  Cpu,
  Calculator,
  TrendingUp,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Full course content — 11 sections, 43 lectures, exact Udemy data  */
/* ------------------------------------------------------------------ */
const COURSE_SECTIONS = [
  {
    title: "Introduction",
    lectureCount: 2,
    duration: "3min",
    lectures: [
      { name: "Welcome to the Course", duration: "1:24", preview: true },
      { name: "What is Interior Design?", duration: "1:48", preview: true },
    ],
  },
  {
    title: "Design Elements",
    lectureCount: 6,
    duration: "12min",
    lectures: [
      { name: "Space", duration: "1:52", preview: false },
      { name: "Line", duration: "1:45", preview: false },
      { name: "Form & Shape", duration: "2:10", preview: false },
      { name: "Light", duration: "2:20", preview: false },
      { name: "Texture & Pattern", duration: "1:58", preview: false },
      { name: "Color — An Introduction", duration: "2:05", preview: false },
    ],
  },
  {
    title: "Design Principles",
    lectureCount: 5,
    duration: "10min",
    lectures: [
      { name: "Balance", duration: "2:05", preview: false },
      { name: "Rhythm & Repetition", duration: "1:55", preview: false },
      { name: "Emphasis & Focal Point", duration: "2:12", preview: false },
      { name: "Proportion & Scale", duration: "1:48", preview: false },
      { name: "Harmony & Unity", duration: "2:00", preview: false },
    ],
  },
  {
    title: "Color Alchemy",
    lectureCount: 4,
    duration: "9min",
    lectures: [
      { name: "Color Psychology", duration: "2:30", preview: true },
      { name: "The Color Wheel & Schemes", duration: "2:15", preview: false },
      { name: "Warm vs Cool Tones", duration: "2:05", preview: false },
      { name: "Applying Color in Interiors", duration: "2:18", preview: false },
    ],
  },
  {
    title: "Floor Planning",
    lectureCount: 6,
    duration: "14min",
    lectures: [
      { name: "Standard Room Dimensions", duration: "1:34", preview: false },
      { name: "Architectural Symbols", duration: "3:41", preview: true },
      { name: "Dimensions of Architectural Components", duration: "2:02", preview: false },
      { name: "Standard Furniture Dimensions", duration: "2:27", preview: false },
      { name: "Standard Clearance Spaces", duration: "2:24", preview: false },
      { name: "Things Required to Make Floor Plans", duration: "1:15", preview: false },
    ],
  },
  {
    title: "Interior Treatments",
    lectureCount: 5,
    duration: "11min",
    lectures: [
      { name: "Wall Treatments", duration: "3:26", preview: false },
      { name: "Floor Treatments", duration: "1:56", preview: false },
      { name: "Ceiling Treatments", duration: "1:55", preview: false },
      { name: "Door Treatments", duration: "1:56", preview: false },
      { name: "Window Treatments", duration: "2:03", preview: false },
    ],
  },
  {
    title: "Overcoming Architectural Defects",
    lectureCount: 3,
    duration: "7min",
    lectures: [
      { name: "Too Small / Large Room", duration: "2:30", preview: false },
      { name: "Too Many Windows and Doors", duration: "2:15", preview: false },
      { name: "Too Low / High Ceiling", duration: "2:10", preview: false },
    ],
  },
  {
    title: "3D Visualization with Coohom",
    lectureCount: 5,
    duration: "27min",
    lectures: [
      { name: "Coohom's Introduction", duration: "4:32", preview: true },
      { name: "Understanding the User Interface", duration: "6:14", preview: false },
      { name: "Floor Planning in Coohom", duration: "4:49", preview: false },
      { name: "Bringing the Room to Life", duration: "7:48", preview: false },
      { name: "How to Render", duration: "3:39", preview: false },
    ],
  },
  {
    title: "Pricing Your Services",
    lectureCount: 3,
    duration: "6min",
    lectures: [
      { name: "Setting Consultation Fees", duration: "2:10", preview: false },
      { name: "Rendering Costs & Timelines", duration: "1:55", preview: false },
      { name: "Communicating Value to Clients", duration: "2:05", preview: false },
    ],
  },
  {
    title: "Building Your Design Business",
    lectureCount: 2,
    duration: "4min",
    lectures: [
      { name: "Creating Your Portfolio", duration: "2:15", preview: false },
      { name: "Finding & Retaining Clients", duration: "2:10", preview: false },
    ],
  },
  {
    title: "Bonus & Next Steps",
    lectureCount: 2,
    duration: "3min",
    lectures: [
      { name: "Downloadable Resources Overview", duration: "1:30", preview: false },
      { name: "Congratulations & What's Next", duration: "1:15", preview: false },
    ],
  },
];

const TOTAL_LECTURES = COURSE_SECTIONS.reduce((s, sec) => s + sec.lectureCount, 0);

const UDEMY_URL =
  "https://www.udemy.com/course/easy-ten-step-interior-design-from-basics-to-massive-profits/?couponCode=UDEAFFMX0626";

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */
export default function CoursePage() {
  const [openSections, setOpenSections] = useState<Set<number>>(new Set([0]));
  const [allExpanded, setAllExpanded] = useState(false);
  
  const [showStickyButton, setShowStickyButton] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [checkoutName, setCheckoutName] = useState("");
  const [checkoutEmail, setCheckoutEmail] = useState("");
  const learnSectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (learnSectionRef.current) {
        const rect = learnSectionRef.current.getBoundingClientRect();
        if (rect.top <= 0) {
          setShowStickyButton(true);
        } else {
          setShowStickyButton(false);
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  
  // Testimonial Pagination
  const [reviewPage, setReviewPage] = useState(1);
  const reviewsPerPage = 4;
  const totalReviewPages = Math.ceil(STUDENT_REVIEWS.length / reviewsPerPage);
  const currentReviews = STUDENT_REVIEWS.slice((reviewPage - 1) * reviewsPerPage, reviewPage * reviewsPerPage);

  const toggleSection = (idx: number) => {
    setOpenSections((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  };

  const toggleAll = () => {
    if (allExpanded) {
      setOpenSections(new Set());
    } else {
      setOpenSections(new Set(COURSE_SECTIONS.map((_, i) => i)));
    }
    setAllExpanded(!allExpanded);
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-gray-900 font-sans selection:bg-amber-200">
      {/* ── Top Banner ─────────────────────────────────────────────── */}
      <div className="bg-[#1c1d1f] text-white text-center py-2.5 text-sm md:text-base font-bold tracking-wide border-b border-gray-800">
        🎉 Now Available in Nigeria
      </div>

      {/* ── Hero ───────────────────────────────────────────────────── */}
      <section className="pt-8 lg:pt-20 pb-4 lg:pb-24 lg:px-6 relative overflow-hidden bg-white">
        {/* Decorative blobs for desktop only */}
        <div className="hidden lg:block absolute -top-32 -right-48 w-[600px] h-[600px] bg-amber-200/40 rounded-full blur-[140px]" />
        <div className="hidden lg:block absolute bottom-0 -left-48 w-[500px] h-[500px] bg-blue-100/40 rounded-full blur-[120px]" />

        <div className="max-w-7xl mx-auto flex flex-col lg:grid lg:grid-cols-2 lg:gap-16 items-start relative z-10">
          
          {/* Hero Image (Mobile: Top, Desktop: Right) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full relative lg:order-last bg-[#1c1d1f] overflow-hidden lg:rounded-3xl lg:border lg:border-gray-200 lg:shadow-2xl"
          >
            <div style={{ position: "relative", paddingTop: "56.25%" }}>
              <iframe
                src="https://iframe.mediadelivery.net/embed/494628/753b569f-b2be-4e28-ac31-319340f7e0c0?autoplay=true&loop=true&muted=true&preload=true&responsive=true"
                loading="lazy"
                style={{ border: 0, position: "absolute", top: 0, height: "100%", width: "100%" }}
                allow="accelerometer;gyroscope;autoplay;encrypted-media;picture-in-picture;fullscreen;"
                allowFullScreen={true}
              ></iframe>
            </div>
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full px-6 lg:px-0 pt-6 lg:pt-0"
          >
            <h1 className="text-[1.75rem] md:text-5xl lg:text-[3.75rem] font-extrabold tracking-tight leading-[1.15] lg:leading-[1.1] mb-5 text-gray-900">
              Become a <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d97d19] to-[#ff6b00]">Complete Interior Designer.</span><br className="hidden lg:block"/> Get Ready to Take Projects.
            </h1>

            <div className="text-[15px] md:text-lg text-gray-800 mb-6 lg:mb-8 space-y-3 font-medium">
              <p><strong>Stop scrolling.</strong> Your 9-to-5 is draining your life. Interior Design is the <i className="font-semibold">absolute fastest escape route.</i></p>
              <p>Imagine designing a single room on your laptop and <strong className="bg-amber-200 text-gray-900 px-1 py-0.5 rounded">getting paid ₦500k+ instantly.</strong></p>
              <p><i className="font-semibold">No degree? No experience? No problem.</i> We hand you the <strong className="bg-amber-200 text-gray-900 px-1 py-0.5 rounded">exact copy-paste blueprint</strong> to secure clients today.</p>
            </div>

            {/* Ratings Mobile Style */}
            <div className="flex items-center flex-wrap gap-2 text-sm text-[#2d2f31] mb-2">
              <span className="font-bold text-[#b4690e]">4.9</span>
              <div className="flex items-center text-[#b4690e]">
                <Star className="w-3.5 h-3.5 fill-current" />
                <Star className="w-3.5 h-3.5 fill-current" />
                <Star className="w-3.5 h-3.5 fill-current" />
                <Star className="w-3.5 h-3.5 fill-current" />
                <Star className="w-3.5 h-3.5 fill-current" />
              </div>
              <a 
                href="#testimonials" 
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('testimonials')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="text-[#5624d0] underline decoration-[#5624d0]/30 hover:decoration-[#5624d0]"
              >
                (698 ratings)
              </a>
              <span>3,594 students</span>
            </div>

            <div className="flex flex-row items-center flex-wrap gap-4 text-sm text-[#2d2f31] mb-4 lg:mb-10">
              <span className="flex items-center gap-1.5 font-medium">
                <Globe className="w-4 h-4" />
                English
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4" />
                Last updated 6/2026
              </span>
            </div>

            {/* Desktop CTA (Mobile CTA usually floats at bottom, but we'll show it here for desktop) */}
            <div className="hidden lg:flex flex-wrap gap-4">
              <button
                onClick={(e) => { e.preventDefault(); setIsCheckoutOpen(true); }}
                className="px-8 py-4 bg-gray-900 text-white font-bold rounded-full flex items-center gap-2 hover:bg-gray-800 transition-all group shadow-lg hover:shadow-xl"
              >
                Start Learning Now
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Guarantee Banner ───────────────────────────────────────── */}
      <section className="bg-[#f8f9fa] border-y border-gray-200 relative z-20">
        <div className="max-w-4xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-center gap-4 text-center sm:text-left">
          <div className="bg-white p-2.5 rounded-full shrink-0 shadow-sm border border-gray-100">
            <Award className="w-6 h-6 text-emerald-600" />
          </div>
          <div>
            <p className="text-base sm:text-[17px] font-bold tracking-wide leading-tight mb-1.5 text-gray-900">
              Only course that can make you a Complete Interior Designer from zero in 30 days.
            </p>
            <p className="text-gray-600 uppercase text-[11px] sm:text-xs font-bold tracking-widest bg-white border border-gray-200 px-2.5 py-1 rounded inline-block shadow-sm">
              If not, take a refund. Screenshot this.
            </p>
          </div>
        </div>
      </section>

      {/* ── Features Bar ───────────────────────────────────────────── */}
      <section className="border-y border-gray-200 bg-white">
        <div className="max-w-4xl mx-auto px-6 py-6 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { icon: MonitorPlay, title: "26 hours", subtitle: "On-demand video" },
            { icon: Download, title: "26 Resources", subtitle: "Downloadable files" },
            { icon: Award, title: "Certificate", subtitle: "Of completion" },
            { icon: Clock, title: "Full Lifetime", subtitle: "Access anywhere" },
          ].map((f, idx) => (
            <div key={idx} className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#FFFBF0] border border-amber-100/50 flex items-center justify-center text-[#d97d19]">
                <f.icon className="w-5 h-5" />
              </div>
              <div className="leading-tight">
                <div className="font-bold text-gray-900 text-[15px]">{f.title}</div>
                <div className="text-[13px] text-slate-500 mt-0.5">{f.subtitle}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── We will Teach you ──────────────────────────────────────── */}
      <section className="pt-10 md:pt-20 pb-4 px-6 bg-[#fafafa] relative overflow-hidden" ref={learnSectionRef}>
        <div className="max-w-[1200px] mx-auto relative z-10 text-center">
          <h2 className="text-[2.1rem] sm:text-5xl lg:text-[3.5rem] font-bold mb-3 md:mb-5 text-gray-900 tracking-tight flex flex-row items-center justify-center gap-2 md:gap-3">
            <span className="font-serif">We will</span>
            <span className="text-[#d97d19] italic font-serif font-medium">Teach you</span>
          </h2>
          
          <div className="text-[10px] md:text-sm font-bold tracking-[0.2em] text-gray-700 uppercase mb-4">
            5 Skills. 1 Transformation.
          </div>
          <div className="w-10 h-0.5 bg-[#d97d19] mx-auto mb-10 md:mb-16"></div>
          
          <div className="relative w-full overflow-hidden mb-2 pb-4">
            <div className="flex w-max animate-marquee hover:[animation-play-state:paused] gap-4 lg:gap-6">
              {[0, 1].map((set) => (
                <div key={set} className="flex gap-4 lg:gap-6">
                  {/* Card 1 */}
                  <div className="bg-white shrink-0 w-[260px] snap-center px-4 py-8 rounded-[1.5rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] transition-all flex flex-col items-center text-center border border-gray-50">
                    <img src="/images/skills/1.png" alt="Design Theory" className="w-20 h-20 mb-4 object-contain" />
                    <h3 className="font-bold text-3xl text-orange-400 mb-2 font-serif">01</h3>
                    <h4 className="font-bold text-gray-900 mb-2 text-[16px]">Design Theory</h4>
                    <p className="text-[13px] text-gray-500 leading-[1.6] px-1">Master space planning, color psychology, lighting, materials and aesthetics to create stunning interiors.</p>
                  </div>
                  
                  {/* Card 2 */}
                  <div className="bg-white shrink-0 w-[260px] snap-center px-4 py-8 rounded-[1.5rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] transition-all flex flex-col items-center text-center border border-gray-50">
                    <img src="/images/skills/2.png" alt="Software" className="w-20 h-20 mb-4 object-contain" />
                    <h3 className="font-bold text-3xl text-blue-400 mb-2 font-serif">02</h3>
                    <h4 className="font-bold text-gray-900 mb-2 text-[16px]">Software</h4>
                    <p className="text-[13px] text-gray-500 leading-[1.6] px-1">Become proficient in industry-standard tools like Sketchup, Vray and D5 Render to bring your ideas to life.</p>
                  </div>
                  
                  {/* Card 3 */}
                  <div className="bg-white shrink-0 w-[260px] snap-center px-4 py-8 rounded-[1.5rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] transition-all flex flex-col items-center text-center border border-gray-50">
                    <img src="/images/skills/3.png" alt="AI" className="w-20 h-20 mb-4 object-contain" />
                    <h3 className="font-bold text-3xl text-purple-400 mb-2 font-serif">03</h3>
                    <h4 className="font-bold text-gray-900 mb-2 text-[16px]">AI</h4>
                    <p className="text-[13px] text-gray-500 leading-[1.6] px-1">Leverage AI to speed up your workflow, automate repetitive tasks and generate creative concepts instantly.</p>
                  </div>
                  
                  {/* Card 4 */}
                  <div className="bg-white shrink-0 w-[260px] snap-center px-4 py-8 rounded-[1.5rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] transition-all flex flex-col items-center text-center border border-gray-50">
                    <img src="/images/skills/4.png" alt="Estimation" className="w-20 h-20 mb-4 object-contain" />
                    <h3 className="font-bold text-3xl text-green-500 mb-2 font-serif">04</h3>
                    <h4 className="font-bold text-gray-900 mb-2 text-[16px]">Estimation</h4>
                    <p className="text-[13px] text-gray-500 leading-[1.6] px-1">Learn accurate estimation techniques to price your projects right and maximize profitability with confidence.</p>
                  </div>
                  
                  {/* Card 5 */}
                  <div className="bg-white shrink-0 w-[260px] snap-center px-4 py-8 rounded-[1.5rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] transition-all flex flex-col items-center text-center border border-gray-50">
                    <img src="/images/skills/5.png" alt="Lead Generation" className="w-20 h-20 mb-4 object-contain" />
                    <h3 className="font-bold text-3xl text-red-500 mb-2 font-serif">05</h3>
                    <h4 className="font-bold text-gray-900 mb-2 text-[16px]">Lead Generation</h4>
                    <p className="text-[13px] text-gray-500 leading-[1.6] px-1">Implement proven marketing strategies to attract high-paying clients and grow a successful design business.</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Course Content (Full Curriculum) ───────────────────────── */}
      <section className="pb-10 pt-2 px-6 bg-[#FAFAFA]" id="course-content">
        <div className="max-w-4xl mx-auto">
          <div className="mb-4">
            <h2 className="text-xl md:text-2xl font-bold mb-2">Course Content</h2>
            <p className="text-gray-500 text-sm">
              {COURSE_SECTIONS.length} sections · {TOTAL_LECTURES} lectures · 26 hours total length
            </p>
          </div>

          {/* Expand / Collapse All */}
          <div className="flex justify-end mb-3">
            <button
              onClick={toggleAll}
              className="text-[#5624d0] hover:text-purple-800 font-semibold text-sm transition-colors"
            >
              {allExpanded ? "Collapse all sections" : "Expand all sections"}
            </button>
          </div>

          {/* Sections accordion */}
          <div className="border border-gray-300 rounded-lg overflow-hidden shadow-sm bg-white divide-y divide-gray-200">
            {COURSE_SECTIONS.map((section, sIdx) => {
              const isOpen = openSections.has(sIdx);
              return (
                <div key={sIdx}>
                  {/* Section header */}
                  <button
                    onClick={() => toggleSection(sIdx)}
                    className="w-full px-4 py-3 flex items-center justify-between text-left bg-gray-50 hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      <ChevronDown
                        className={`w-4 h-4 text-gray-500 transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                      <span className="font-bold text-gray-900 text-sm">
                        {section.title}
                      </span>
                    </div>
                    <span className="text-xs text-gray-500 whitespace-nowrap ml-4">
                      {section.lectureCount} lectures · {section.duration}
                    </span>
                  </button>

                  {/* Lectures list */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <ul className="divide-y divide-gray-100">
                          {section.lectures.map((lec, lIdx) => (
                            <li
                              key={lIdx}
                              onClick={() => setIsCheckoutOpen(true)}
                              className="px-4 py-2.5 flex items-center justify-between hover:bg-gray-50 transition-colors cursor-pointer group"
                            >
                              <div className="flex items-center gap-2">
                                <PlayCircle className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                                <span className="text-gray-700 text-xs group-hover:text-red-600 transition-colors">
                                  {lec.name}
                                </span>
                                {lec.preview && (
                                  <span className="text-[10px] font-bold text-gray-500 bg-gray-200 px-1.5 py-0.5 rounded">
                                    Preview
                                  </span>
                                )}
                              </div>
                              <div className="ml-4 flex items-center justify-center shrink-0 opacity-90 group-hover:opacity-100 group-hover:scale-110 transition-all">
                                <Play className="w-4 h-4 fill-red-600 text-red-600" />
                              </div>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Authorization Certificate ──────────────────────────────── */}
      <section className="pb-12 px-6 bg-[#FAFAFA]">
        <div className="max-w-4xl mx-auto">
          <div className="px-6 py-10 md:px-12 md:py-12 rounded-[1.5rem] border border-amber-200 bg-[#fffdf0] shadow-sm flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-full bg-[#fcedc7] flex items-center justify-center mb-6 shrink-0">
              <Award className="w-7 h-7 text-[#d97d19]" />
            </div>
            <h3 className="font-bold text-[#111827] text-[22px] md:text-[26px] mb-4 tracking-tight">
              Official Authorization Certificate
            </h3>
            <p className="text-[#374151] text-[16px] md:text-[18px] leading-[1.65] text-center mx-auto w-full max-w-[700px]">
              <strong className="font-bold text-[#111827]">Very Important:</strong> This course provides you with an authorization certificate upon completion, allowing you to officially practice Interior Design in your country and establish instant credibility with your clients.
            </p>
          </div>
        </div>
      </section>

      {/* ── Requirements ───────────────────────────────────────────── */}
      <section className="py-10 px-6 bg-white border-t border-gray-100">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-lg font-bold mb-4">Requirements</h2>
          <ul className="space-y-2 text-sm text-gray-600">
            <li className="flex items-start gap-2">
              <FileText className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />
              No prior design experience needed — this course starts from the very basics
            </li>
            <li className="flex items-start gap-2">
              <FileText className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />
              A computer or tablet with internet access for Coohom (cloud-based — nothing to install)
            </li>
            <li className="flex items-start gap-2">
              <FileText className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />
              A passion for creating beautiful spaces!
            </li>
          </ul>
        </div>
      </section>

      {/* ── Description ────────────────────────────────────────────── */}
      <section className="py-10 px-6 bg-[#FAFAFA] border-t border-gray-100">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-lg font-bold mb-4">Description</h2>
          <div className="prose prose-sm prose-gray max-w-none text-gray-600 leading-relaxed space-y-3">
            <p>
              <strong className="text-gray-900">
                Transform your passion for design into a profitable career.
              </strong>{" "}
              This comprehensive course by Ohman Atwani guides you through every
              stage of becoming a professional interior designer — from mastering
              the fundamental elements and principles of design to launching your
              own business.
            </p>
            <p>
              You&apos;ll dive deep into <strong className="text-gray-900">color alchemy</strong> — learning how
              color psychology can evoke specific emotions and create stunning
              visual impact. Then, master <strong className="text-gray-900">floor planning</strong> with
              industry-standard room dimensions, architectural symbols, and
              clearance spaces.
            </p>
            <p>
              The course includes hands-on training with{" "}
              <strong className="text-gray-900">Coohom</strong>, a powerful cloud-based 3D
              visualization platform. You&apos;ll learn to create immersive 3D
              renderings and 360° panoramas that will wow your clients and set you
              apart from the competition.
            </p>
            <p>
              Finally, you&apos;ll learn to{" "}
              <strong className="text-gray-900">price your services with confidence</strong>,
              set consultation fees, manage rendering costs, and communicate your
              value effectively — so you can build a thriving, profitable interior
              design business.
            </p>
          </div>
        </div>
      </section>

      {/* ── Who Is This For? ───────────────────────────────────────── */}
      <section className="py-10 px-6 bg-white border-t border-gray-100">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-lg font-bold mb-4">Who This Course Is For</h2>
          <ul className="space-y-2 text-sm text-gray-600">
            {[
              "Aspiring interior designers who want a structured, step-by-step path",
              "Homeowners and DIY enthusiasts looking to redesign their own spaces",
              "Real-estate investors and property flippers wanting to increase property value",
              "Anyone who wants to turn their creative passion into a lucrative career",
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <Eye className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Testimonials ────────────────────────────────────────────── */}
      <section className="py-16 px-6 bg-white border-t border-gray-100" id="testimonials">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
            <div>
              <h2 className="text-2xl font-bold flex items-center gap-2 mb-2">
                <Star className="w-6 h-6 fill-[#b4690e] text-[#b4690e]" />
                4.9 course rating
              </h2>
              <p className="text-gray-500 text-sm">698 ratings • 3,594 students</p>
            </div>
            
            <div className="flex items-center gap-2">
              <button 
                onClick={() => setReviewPage(p => Math.max(1, p - 1))}
                disabled={reviewPage === 1}
                className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center disabled:opacity-30 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors text-xl font-bold pb-1"
              >
                &larr;
              </button>
              <div className="text-sm font-semibold text-gray-600">
                Page {reviewPage} of {totalReviewPages}
              </div>
              <button 
                onClick={() => setReviewPage(p => Math.min(totalReviewPages, p + 1))}
                disabled={reviewPage === totalReviewPages}
                className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center disabled:opacity-30 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors text-xl font-bold pb-1"
              >
                &rarr;
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <AnimatePresence mode="wait">
              {currentReviews.map((review, i) => (
                <motion.div 
                  key={reviewPage + "-" + i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2, delay: i * 0.05 }}
                  className="p-6 border border-gray-200 rounded-xl bg-white shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gray-900 text-white rounded-full flex items-center justify-center font-bold">
                        {review.name.charAt(0)}
                      </div>
                      <div>
                        <div className="font-bold text-gray-900 text-sm">{review.name}</div>
                        <div className="text-xs text-gray-500">{review.date}</div>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-1 mb-3">
                    {[...Array(5)].map((_, idx) => (
                      <Star key={idx} className={`w-3.5 h-3.5 ${idx < review.rating ? "fill-[#b4690e] text-[#b4690e]" : "fill-gray-200 text-gray-200"}`} />
                    ))}
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    "{review.text}"
                  </p>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* ── Instructor ─────────────────────────────────────────────── */}
      <section className="py-10 px-6 bg-[#FAFAFA] border-t border-gray-100">
        <div className="max-w-3xl mx-auto flex flex-col items-center text-center gap-5">
          <img 
            src="https://images.unsplash.com/photo-1678282342910-a135f7b900ae?q=80&w=1296&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
            alt="Ohman Atwani" 
            className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-md shrink-0"
          />
          <div>
            <h2 className="text-xl font-bold mb-1">Ohman Atwani</h2>
            <p className="text-sm text-[#d97d19] font-bold mb-4">
              Interior Designer & Instructor
            </p>
            <p className="text-sm text-gray-600 leading-relaxed mx-auto max-w-2xl">
              Ohman Atwani is a professional interior designer and educator with a
              passion for helping aspiring designers build successful careers. His
              teaching approach combines practical, hands-on skills with real-world
              business strategies, making complex design concepts accessible to
              students of all levels.
            </p>
          </div>
        </div>
      </section>

      {/* ── Bottom CTA ─────────────────────────────────────────────── */}
      <section className="py-16 px-6 relative overflow-hidden bg-white border-t border-gray-200">
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <h2 className="text-2xl md:text-3xl font-bold mb-3 text-gray-900">
            Ready to Build Your Interior Design Empire?
          </h2>
          <p className="text-sm text-gray-500 mb-6 max-w-xl mx-auto leading-relaxed">
            Join thousands of students who have transformed their passion into a
            profitable career. Start your journey today.
          </p>
          <button
            onClick={(e) => { e.preventDefault(); setIsCheckoutOpen(true); }}
            className="inline-flex items-center gap-2 px-6 py-3 bg-gray-900 hover:bg-gray-800 text-white font-bold rounded-lg text-sm transition-colors shadow-sm"
          >
            Get the Full Course Now
            <ArrowRight className="w-4 h-4" />
          </button>
          <p className="mt-3 text-xs text-gray-400">
            30-Day Money-Back Guarantee · Lifetime Access
          </p>
        </div>
      </section>

      {/* ── Footer ─────────────────────────────────────────────────── */}
      <footer className="border-t border-gray-200 py-6 px-6 bg-white pb-24">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
          <div className="font-extrabold text-sm tracking-tight text-gray-900">
            DESIGN<span className="text-amber-600">MASTERCLASS</span>
          </div>
          <p className="text-xs text-gray-400">
            © {new Date().getFullYear()} Interior Design Masterclass. All rights reserved.
          </p>
        </div>
      </footer>

      {/* ── Sticky Premium CTA ─────────────────────────────────────── */}
      <AnimatePresence>
        {showStickyButton && (
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", bounce: 0, duration: 0.4 }}
            className="fixed bottom-0 left-0 right-0 z-50 bg-gradient-to-r from-[#d2c5b6] to-[#bea792] shadow-[0_-10px_40px_rgba(0,0,0,0.15)] border-t border-[#a6927d]"
          >
            <div className="max-w-6xl mx-auto px-4 py-3 flex flex-col md:flex-row items-center justify-between gap-3 md:gap-4">
              {/* Left / Top (Timer & Price) */}
              <div className="flex flex-row items-center justify-center gap-2 md:gap-4 w-full md:w-auto">
                <div className="flex items-center gap-1.5 md:gap-2">
                  <span className="font-black text-lg md:text-xl text-[#111827] tracking-tight">₦20,000</span>
                  <span className="font-black text-[8px] md:text-[9px] text-[#111827] uppercase tracking-widest leading-[1.1]">
                    Offer<br/>Ends In
                  </span>
                </div>
                <div className="flex items-center gap-0.5 md:gap-1">
                  <div className="bg-[#111827] text-white font-black text-xs md:text-sm px-1.5 py-0.5 md:px-2 md:py-1 rounded md:rounded-md shadow-inner">04</div>
                  <span className="text-[#111827]/40 font-black text-xs md:text-sm">:</span>
                  <div className="bg-[#111827] text-white font-black text-xs md:text-sm px-1.5 py-0.5 md:px-2 md:py-1 rounded md:rounded-md shadow-inner">27</div>
                  <span className="text-[#111827]/40 font-black text-xs md:text-sm">:</span>
                  <div className="bg-[#111827] text-white font-black text-xs md:text-sm px-1.5 py-0.5 md:px-2 md:py-1 rounded md:rounded-md shadow-inner">28</div>
                </div>
              </div>

              {/* Right / Bottom (Button) */}
              <button
                onClick={(e) => { e.preventDefault(); setIsCheckoutOpen(true); }}
                className="w-full md:w-auto flex items-center justify-between gap-3 bg-[#111827] text-white font-bold text-[15px] md:text-base py-2.5 px-3 md:px-5 rounded-[1.25rem] border-[3px] border-[#ff6b00] hover:bg-black transition-all shadow-xl active:scale-[0.98]"
              >
                <div className="w-8 h-8 md:w-9 md:h-9 rounded-full border border-white/10 bg-black shadow-inner flex items-center justify-center shrink-0">
                  <span className="text-white font-medium text-sm md:text-base tracking-tighter">N</span>
                </div>
                <span className="flex-1 text-center pr-2">{isCheckoutOpen ? "Get All Courses" : "Learn Complete Interior Design"}</span>
                <ArrowRight className="w-5 h-5 shrink-0" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Checkout Slide-Up Form */}
      <AnimatePresence>
        {isCheckoutOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCheckoutOpen(false)}
              className="fixed inset-0 bg-black/60 z-[100] backdrop-blur-sm"
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed bottom-0 left-0 right-0 z-[101] bg-white rounded-t-[2rem] p-6 md:p-8 shadow-2xl max-w-lg mx-auto"
            >
              <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto mb-6"></div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2 text-center">Checkout</h2>
              <p className="text-gray-500 mb-6 text-center text-sm">Enter your details to secure your spot and start learning instantly.</p>
              
              <div className="bg-[#fffcf5] border border-[#fcedc7] rounded-xl p-4 mb-6">
                <h3 className="text-sm font-bold text-gray-900 mb-2 flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-[#d97d19]" />
                  You Will Get:
                </h3>
                <ul className="text-[13px] text-gray-700 space-y-1.5 ml-6 list-disc marker:text-[#d97d19]">
                  <li>Complete Interior Design Course</li>
                  <li>All Essential Software</li>
                  <li>Certificate of Completion</li>
                  <li>Official Authorization Certificate</li>
                </ul>
              </div>

              <form onSubmit={(e) => {
                e.preventDefault();
                const selarUrl = `https://selar.com/283n701171?quickcheckout=1&email=${encodeURIComponent(checkoutEmail)}&fullname=${encodeURIComponent(checkoutName)}&currency=NGN`;
                window.location.href = selarUrl;
              }} className="space-y-5">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1.5">Full Name</label>
                  <input 
                    type="text" 
                    required 
                    value={checkoutName}
                    onChange={(e) => setCheckoutName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#d97d19] focus:border-[#d97d19] outline-none transition-all bg-gray-50"
                    placeholder="Enter your full name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1.5">Email Address</label>
                  <input 
                    type="email" 
                    required 
                    value={checkoutEmail}
                    onChange={(e) => setCheckoutEmail(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#d97d19] focus:border-[#d97d19] outline-none transition-all bg-gray-50"
                    placeholder="Enter your email address"
                  />
                </div>
                <div className="pt-2">
                  <button 
                    type="submit" 
                    className="w-full py-4 bg-[#d97d19] text-white font-bold rounded-xl text-lg hover:bg-[#b86915] transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
                  >
                    Get All Courses
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
