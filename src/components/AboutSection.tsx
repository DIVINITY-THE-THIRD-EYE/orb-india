import React from "react";
import { motion } from "motion/react";
import { Award, Zap, Users, Play, Milestone, BarChart3, TrendingUp, Sparkles } from "lucide-react";
import TiltCard from "./TiltCard";

export default function AboutSection() {
  return (
    <section id="about" className="py-24 bg-slate-950 relative overflow-hidden border-t border-slate-900">
      
      {/* Decorative vector grid backing */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#080e1b_1px,transparent_1px),linear-gradient(to_bottom,#080e1b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-35" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-950/40 border border-cyan-800/40 text-cyan-400 font-mono text-xs uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5" /> Our Orbit Story
          </div>
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl text-white tracking-tight leading-tight">
            2 Years of Content. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-300 to-cyan-400">
              Infinite Brand Trajectories.
            </span>
          </h2>
          <p className="mt-4 text-slate-400 text-base max-w-2xl mx-auto">
            Founded in Civil Lines, Kanpur, Digital Orbit India started as a tight-knit premium media production outfit. Now, we are fusing high-fidelity content with data science.
          </p>
        </div>

        {/* 2-Column Story Timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left: Interactive Timeline Cards */}
          <div className="space-y-6">
            
            {/* Step 1: Media Generation Foundation */}
            <TiltCard glowColor="rgba(6,182,212,0.15)">
              <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800/60 relative overflow-hidden group hover:border-slate-700/80 transition-all duration-300">
                <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-500/5 rounded-full blur-xl pointer-events-none" />
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-cyan-950/50 border border-cyan-800/50 text-cyan-400 flex items-center justify-center shrink-0">
                    <Play className="w-5 h-5 fill-current" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-bold text-cyan-400 uppercase tracking-widest">
                      Years 1 & 2 • The Foundation
                    </span>
                    <h4 className="text-lg font-bold font-display text-white mt-1">
                      Cinema-Grade Media Generation
                    </h4>
                    <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                      We launched in Kanpur with a single purpose: cure the internet of low-quality, boring media. We crafted professional Reels, high-fidelity promotional photography, and graphic identities that instantly made Kanpur companies look like global operations.
                    </p>
                  </div>
                </div>
              </div>
            </TiltCard>

            {/* Step 2: Full Digital Marketing Expansion */}
            <TiltCard glowColor="rgba(168,85,247,0.15)">
              <div className="p-6 rounded-2xl bg-slate-900/40 border border-purple-900/50 relative overflow-hidden group hover:border-purple-800/80 transition-all duration-300">
                <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/5 rounded-full blur-xl pointer-events-none" />
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-purple-950/50 border border-purple-800/50 text-purple-400 flex items-center justify-center shrink-0">
                    <TrendingUp className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-bold text-purple-400 uppercase tracking-widest">
                      Year 3 • Moving Ahead
                    </span>
                    <h4 className="text-lg font-bold font-display text-white mt-1">
                      Full-Scale Digital Dominance
                    </h4>
                    <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                      Now, we are taking our premium media and wrapping it in high-performance marketing software. From conversion-optimized landing pages and customized mobile applications to advanced Meta, Google, and LinkedIn ad boosting—we build full inbound customer lead engines.
                    </p>
                  </div>
                </div>
              </div>
            </TiltCard>

          </div>

          {/* Right: Core Pillars & Features */}
          <div className="space-y-8 lg:pl-6">
            <h3 className="text-2xl font-bold font-display text-white">
              Why Kanpur Businesses Launch With Us
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              We understand the local economy. From Swaroop Nagar to Civil Lines, we help retailers, real estate builders, institutions, and startups expand beyond regional boundaries into national powerhouses.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              <div className="space-y-2">
                <div className="w-10 h-10 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-cyan-400">
                  <Award className="w-5 h-5" />
                </div>
                <h5 className="font-bold text-sm text-white">Direct Accountability</h5>
                <p className="text-xs text-slate-500 leading-normal">
                  No complex corporate delays. Speak directly to Kanpur&apos;s leading tech and marketing director.
                </p>
              </div>

              <div className="space-y-2">
                <div className="w-10 h-10 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-purple-400">
                  <Zap className="w-5 h-5" />
                </div>
                <h5 className="font-bold text-sm text-white">Hyper-Conversion Tech</h5>
                <p className="text-xs text-slate-500 leading-normal">
                  We write pristine, responsive, high-speed code that loads in under 1 second, increasing sign-ups.
                </p>
              </div>

              <div className="space-y-2">
                <div className="w-10 h-10 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-amber-400">
                  <Users className="w-5 h-5" />
                </div>
                <h5 className="font-bold text-sm text-white">Omnichannel Handling</h5>
                <p className="text-xs text-slate-500 leading-normal">
                  Your website, Reels, ads, and app work as one unified launching pad.
                </p>
              </div>

              <div className="space-y-2">
                <div className="w-10 h-10 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-emerald-400">
                  <BarChart3 className="w-5 h-5" />
                </div>
                <h5 className="font-bold text-sm text-white">Guaranteed Traffic Flow</h5>
                <p className="text-xs text-slate-500 leading-normal">
                  No empty promises. We track real leads, booked calendar calls, and closed transactions.
                </p>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
