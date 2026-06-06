"use client";

import React from "react";
import { motion } from "framer-motion";
import { useLeadModal } from "./lead-modal";
import { 
  Armchair, Users, Calendar, Target, 
  Filter, TrendingUp, GraduationCap, 
  Rocket, Trophy, ChevronRight 
} from "lucide-react";

export function PosterSection() {
  const { open } = useLeadModal();

  return (
    <section className="w-full py-12 px-4 sm:px-6 flex justify-center bg-white">
      <div className="w-full max-w-[1200px] bg-[#F7F5F0] overflow-hidden shadow-2xl border border-zinc-200">
        
        {/* Top Section: Text + Main Image */}
        <div className="grid grid-cols-1 lg:grid-cols-2">
          
          {/* Top Left: Typography Area */}
          <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-full border border-[#967C55] flex items-center justify-center text-[#967C55]">
                <Armchair className="w-5 h-5" />
              </div>
              <span className="text-xs sm:text-sm font-bold tracking-[0.15em] sm:tracking-[0.2em] text-[#2A2A2A] uppercase">
                Before you design spaces, <span className="text-[#967C55]">You need quality clients.</span>
              </span>
            </div>

            <h2 className="text-[#2A2A2A] font-black leading-[0.9] tracking-tighter uppercase mb-6 flex flex-col gap-1">
              <span className="text-[5rem] sm:text-[6.5rem] md:text-[7.5rem]">GET</span>
              <span className="text-[4.5rem] sm:text-[6rem] md:text-[7rem] text-[#967C55]">CLIENTS</span>
              <div className="flex items-center gap-4 my-2">
                <div className="h-[2px] bg-[#2A2A2A] flex-1" />
                <span className="text-xl sm:text-2xl tracking-widest font-bold">FOR</span>
                <div className="h-[2px] bg-[#2A2A2A] flex-1" />
              </div>
              <span className="text-[2.5rem] sm:text-[3.5rem] md:text-[4rem] leading-[1]">INTERIOR DESIGNERS</span>
              <span className="text-[2.5rem] sm:text-[3.5rem] md:text-[4rem] leading-[1]">& ARCHITECTS</span>
            </h2>

            <p className="text-lg sm:text-xl font-bold tracking-wide text-[#2A2A2A] max-w-md uppercase leading-snug">
              A 7-DAY SYSTEM TO GET YOU<br/>
              <span className="text-[#967C55]">CONSISTENT, HIGH-QUALITY</span> LEADS ONLINE.
            </p>
          </div>

          {/* Top Right: Large Image with Overlay */}
          <div className="relative h-[400px] lg:h-auto min-h-[500px]">
            <img 
              src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=1000&h=1000" 
              alt="Luxury Interior" 
              className="absolute inset-0 w-full h-full object-cover"
            />
            {/* Dark curved overlay box */}
            <div className="absolute top-0 right-0 w-64 h-72 bg-[#1C1C1C] rounded-bl-[40px] p-8 flex flex-col justify-center">
              <Users className="w-10 h-10 text-[#967C55] mb-6" />
              <p className="text-white text-sm font-bold tracking-widest leading-loose uppercase">
                More Projects.<br/>
                Better Clients.<br/>
                Sustainable<br/>
                Growth.
              </p>
            </div>
          </div>
        </div>

        {/* Middle Section: Features + Slanted Images */}
        <div className="grid grid-cols-1 lg:grid-cols-2 bg-white">
          
          {/* Middle Left: Features List */}
          <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center gap-8 bg-[#F7F5F0]">
            
            {/* Black Box */}
            <div className="bg-[#1C1C1C] rounded-2xl p-6 flex items-center gap-5">
              <div className="w-12 h-12 flex items-center justify-center border border-[#967C55] border-dashed rounded-lg">
                <Calendar className="w-6 h-6 text-[#967C55]" />
              </div>
              <div>
                <h4 className="text-white font-bold text-xl tracking-wider">7-DAY SYSTEM</h4>
                <p className="text-[#967C55] text-[10px] font-bold tracking-widest mt-1 uppercase">Step-By-Step. Actionable. Result Driven.</p>
              </div>
            </div>

            {/* Feature 1 */}
            <div className="flex gap-5 items-start">
              <div className="w-14 h-14 rounded-full bg-[#0668E1] flex items-center justify-center shrink-0">
                <svg className="w-8 h-8 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.123 6.945c-1.895 0-3.692.748-5.111 2.106l-.512.493-.512-.493C11.57 7.693 9.773 6.945 7.877 6.945 4.084 6.945 1 10.029 1 13.822c0 3.793 3.084 6.877 6.877 6.877 1.895 0 3.692-.748 5.111-2.106l.512-.493.512.493c1.419 1.358 3.216 2.106 5.111 2.106 3.793 0 6.877-3.084 6.877-6.877 0-3.793-3.084-6.877-6.877-6.877Zm0 10.755c-1.293 0-2.52-.511-3.488-1.44l-1.623-1.564 1.623-1.564c.968-.929 2.195-1.44 3.488-1.44 2.69 0 4.877 2.187 4.877 4.877s-2.187 4.877-4.877 4.877Zm-11.246 0c-2.69 0-4.877-2.187-4.877-4.877s2.187-4.877 4.877-4.877c1.293 0 2.52.511 3.488 1.44l-1.623 1.564 1.623 1.564c-.968.929-2.195 1.44-3.488 1.44Z"/>
                </svg>
              </div>
              <div>
                <h4 className="text-[#2A2A2A] font-black text-lg tracking-wider">META ADS</h4>
                <p className="text-zinc-600 text-sm mt-1 leading-relaxed">Facebook & Instagram ad strategies<br/>that <span className="text-[#967C55] font-bold">attract</span> and <span className="text-[#967C55] font-bold">convert</span> ideal clients.</p>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="flex gap-5 items-start">
              <div className="w-14 h-14 rounded-full bg-zinc-900 flex items-center justify-center shrink-0 bg-white shadow-md border border-zinc-100">
                <svg className="w-7 h-7" viewBox="0 0 24 24">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
              </div>
              <div>
                <h4 className="text-[#2A2A2A] font-black text-lg tracking-wider">GOOGLE ADS SETUP</h4>
                <p className="text-zinc-600 text-sm mt-1 leading-relaxed">Capture high-intent leads with smart<br/>Google Ads campaigns that <span className="text-[#967C55] font-bold">deliver ROI.</span></p>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="flex gap-5 items-start">
              <div className="w-14 h-14 rounded-full bg-[#1C1C1C] flex items-center justify-center shrink-0">
                <svg className="w-7 h-7 text-[#967C55]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 22C12 22 20 18 20 12V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                  <path d="M12 12a3 3 0 100-6 3 3 0 000 6z"/>
                </svg>
              </div>
              <div>
                <h4 className="text-[#2A2A2A] font-black text-lg tracking-wider">ORGANIC METHODS</h4>
                <p className="text-zinc-600 text-sm mt-1 leading-relaxed">Build <span className="text-[#967C55] font-bold">authority</span>, <span className="text-[#967C55] font-bold">visibility</span> & <span className="text-[#967C55] font-bold">trust</span> with<br/>proven organic strategies that work.</p>
              </div>
            </div>
          </div>

          {/* Middle Right: Angled Images Gallery */}
          <div className="relative h-[400px] lg:h-auto overflow-hidden bg-zinc-100 grid grid-cols-3 gap-1 p-2">
            <div className="relative h-full w-full transform -skew-x-12 scale-110 overflow-hidden group">
              <img src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=600&h=800" className="absolute inset-0 w-full h-full object-cover transform skew-x-12 scale-125 group-hover:scale-110 transition-transform duration-700" alt="Sketch" />
            </div>
            <div className="relative h-full w-full transform -skew-x-12 scale-110 overflow-hidden group">
              <img src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=600&h=800" className="absolute inset-0 w-full h-full object-cover transform skew-x-12 scale-125 group-hover:scale-110 transition-transform duration-700" alt="Dining" />
            </div>
            <div className="relative h-full w-full transform -skew-x-12 scale-110 overflow-hidden group">
              <img src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=600&h=800" className="absolute inset-0 w-full h-full object-cover transform skew-x-12 scale-125 group-hover:scale-110 transition-transform duration-700" alt="Kitchen" />
            </div>
          </div>

        </div>

        {/* Bottom Section 1: Dark Stats Bar */}
        <div className="bg-[#1C1C1C] p-8 lg:p-12 border-t-[8px] border-white">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            
            <div className="flex gap-4 items-center">
              <Target className="w-10 h-10 text-[#967C55] shrink-0" strokeWidth={1.5} />
              <div>
                <h5 className="text-[#967C55] font-bold text-sm tracking-widest uppercase">Target Right</h5>
                <p className="text-zinc-400 text-xs mt-1 leading-relaxed">Reach people actively looking for design & architecture services.</p>
              </div>
            </div>

            <div className="flex gap-4 items-center">
              <Filter className="w-10 h-10 text-[#967C55] shrink-0" strokeWidth={1.5} />
              <div>
                <h5 className="text-[#967C55] font-bold text-sm tracking-widest uppercase">Convert Better</h5>
                <p className="text-zinc-400 text-xs mt-1 leading-relaxed">Proven funnels, ad strategies & content that convert.</p>
              </div>
            </div>

            <div className="flex gap-4 items-center">
              <TrendingUp className="w-10 h-10 text-[#967C55] shrink-0" strokeWidth={1.5} />
              <div>
                <h5 className="text-[#967C55] font-bold text-sm tracking-widest uppercase">Grow Consistently</h5>
                <p className="text-zinc-400 text-xs mt-1 leading-relaxed">A repeatable system that brings leads every single week.</p>
              </div>
            </div>

            <div className="flex gap-4 items-center border-l border-zinc-800 pl-8">
              <Calendar className="w-10 h-10 text-white shrink-0" strokeWidth={1.5} />
              <div>
                <h5 className="text-white font-bold text-sm tracking-widest uppercase">7 Days To Transform</h5>
                <p className="text-[#967C55] font-bold tracking-widest uppercase mt-1">Your Lead Flow</p>
                <p className="text-white italic text-xs mt-1">Let&apos;s Build Your Pipeline.</p>
              </div>
            </div>

          </div>
        </div>

        {/* Bottom Section 2: Light Footer Bar */}
        <div className="bg-[#F7F5F0] p-6 lg:p-8 flex flex-col lg:flex-row items-center justify-between gap-6 border-t border-zinc-300">
          
          <div className="flex flex-wrap items-center gap-8 justify-center lg:justify-start">
            <div className="flex items-center gap-3">
              <GraduationCap className="w-8 h-8 text-[#2A2A2A]" strokeWidth={1.5} />
              <div>
                <h6 className="text-[#2A2A2A] font-black text-xs uppercase tracking-wider">Practical Training</h6>
                <p className="text-zinc-500 text-[10px] mt-0.5">Easy to learn. Easy to implement.</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3 border-l border-zinc-300 pl-8">
              <Rocket className="w-8 h-8 text-[#2A2A2A]" strokeWidth={1.5} />
              <div>
                <h6 className="text-[#2A2A2A] font-black text-xs uppercase tracking-wider">Real Strategies</h6>
                <p className="text-zinc-500 text-[10px] mt-0.5">Tried, tested & proven methods.</p>
              </div>
            </div>

            <div className="flex items-center gap-3 border-l border-zinc-300 pl-8">
              <Trophy className="w-8 h-8 text-[#2A2A2A]" strokeWidth={1.5} />
              <div>
                <h6 className="text-[#2A2A2A] font-black text-xs uppercase tracking-wider">Real Results</h6>
                <p className="text-zinc-500 text-[10px] mt-0.5">More quality leads. More projects.</p>
              </div>
            </div>
          </div>

          <button 
            onClick={open}
            className="group flex items-center gap-3 bg-[#D4B991] hover:bg-[#c2a781] text-[#2A2A2A] px-6 py-4 transition-colors font-black text-xs uppercase tracking-widest"
          >
            Built For Designers. Made To Scale.
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          
        </div>

      </div>
    </section>
  );
}
