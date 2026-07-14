import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { ArrowRight, Sparkles, MapPin, Video, Award, Star, Clock, Phone, Sliders, Activity, Target, Zap, ShieldAlert } from "lucide-react";
import OrbitLogo from "./OrbitLogo";
import SpaceCanvas from "./SpaceCanvas";

interface HeroProps {
  onScrollToPricing: () => void;
  onScrollToContact: () => void;
}

export default function Hero({ onScrollToPricing, onScrollToContact }: HeroProps) {
  const [kanpurTime, setKanpurTime] = useState("");
  
  // Interactive Simulation Controls for the 3D Brand Simulator
  const [trafficVelocity, setTrafficVelocity] = useState(65);
  const [targetingDepth, setTargetingDepth] = useState(80);
  const [reelFps, setReelFps] = useState(60);

  // Live Calculating Mathematical Projections based on inputs
  const calculatedReach = Math.round((trafficVelocity * 2.5) * (targetingDepth * 1.8) * (reelFps / 30) * 12);
  const estimatedLeads = Math.round(calculatedReach * 0.042);
  const directRoiMultiplier = ((targetingDepth / 100) * 3.4 + (trafficVelocity / 100) * 1.5).toFixed(1);

  useEffect(() => {
    const updateTime = () => {
      const options = {
        timeZone: "Asia/Kolkata",
        hour: "2-digit" as const,
        minute: "2-digit" as const,
        second: "2-digit" as const,
        hour12: true,
      };
      const formatter = new Intl.DateTimeFormat("en-US", options);
      setKanpurTime(formatter.format(new Date()));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-28 pb-20 px-4 sm:px-6 lg:px-8 bg-slate-950 overflow-hidden">
      
      {/* Immersive 3D Starfield Canvas and Neon Depth Dust */}
      <SpaceCanvas />
      
      <div className="absolute top-0 left-0 right-0 h-[600px] bg-gradient-to-b from-cyan-950/20 via-slate-950/0 to-transparent pointer-events-none" />
      <div className="absolute top-1/3 left-10 w-[400px] h-[400px] bg-cyan-900/10 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-[500px] h-[500px] bg-purple-900/10 blur-[160px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Hero Content block */}
          <div className="lg:col-span-7 text-left space-y-8">
            
            {/* Status indicators */}
            <div className="flex flex-wrap items-center gap-3">
              {/* Kanpur Badge */}
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-slate-800 text-slate-300 font-mono text-xs">
                <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                <span>Civil Lines, Kanpur</span>
              </div>

              {/* Dynamic Kanpur Clock */}
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-cyan-950/40 border border-cyan-800/40 text-cyan-300 font-mono text-xs">
                <Clock className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                <span>Kanpur Live: {kanpurTime || "Calculating..."}</span>
              </div>
            </div>

            {/* Breathtaking Main Heading */}
            <div className="space-y-4">
              <div className="inline-flex items-center gap-1.5 text-cyan-400 font-mono text-xs uppercase tracking-[0.25em] font-semibold">
                <Sparkles className="w-3.5 h-3.5" /> Next-Gen Marketing Cosmos
              </div>
              
              <h1 className="font-display font-black text-5xl sm:text-6xl xl:text-7xl text-white tracking-tight leading-[1.08]">
                Expand Your <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-purple-400">
                  Business Orbit
                </span>
              </h1>
              
              <p className="max-w-2xl text-slate-400 text-base sm:text-lg leading-relaxed font-sans font-medium">
                We spent 2 solid years perfecting cinema-grade media generation in Kanpur. Now, we wrap premium high-retention vertical reels in high-performance digital marketing funnels, custom apps, and Edge-optimized web systems.
              </p>
            </div>

            {/* Micro Rating Badge */}
            <div className="flex items-center gap-3.5 bg-slate-900/30 border border-slate-800/60 p-3 rounded-xl max-w-sm">
              <div className="flex -space-x-1.5">
                {[1, 2, 3, 4, 5].map((s) => (
                  <div key={s} className="w-6 h-6 rounded-full bg-slate-850 border border-slate-900 flex items-center justify-center text-amber-400">
                    <Star className="w-3 h-3 fill-current" />
                  </div>
                ))}
              </div>
              <div className="text-xs">
                <span className="font-bold text-white block">2 Years of Verified Growth</span>
                <span className="text-slate-400 text-[10px] font-mono uppercase tracking-wider">Trusted by local Kanpur brands</span>
              </div>
            </div>

            {/* Action CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                id="btn-hero-pricing"
                onClick={onScrollToPricing}
                className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-sky-500 text-slate-950 font-bold text-xs tracking-widest uppercase rounded-xl shadow-[0_4px_25px_rgba(6,182,212,0.35)] hover:opacity-95 transition-all duration-350 flex items-center justify-center gap-2"
              >
                Explore Growth Plans <ArrowRight className="w-4 h-4" />
              </button>
              
              <button
                id="btn-hero-contact"
                onClick={onScrollToContact}
                className="px-8 py-4 bg-slate-900 hover:bg-slate-850 border border-slate-800 rounded-xl text-white font-bold text-xs tracking-widest uppercase transition-all duration-350 flex items-center justify-center gap-2"
              >
                Get Free Audit Consultation
              </button>
            </div>

            {/* Quick trust notes */}
            <div className="pt-4 flex flex-wrap gap-x-8 gap-y-3 border-t border-slate-900 text-slate-500 text-xs font-mono">
              <div className="flex items-center gap-1.5">
                <Video className="w-4 h-4 text-cyan-500/60" /> Cinema-Grade Reels
              </div>
              <div className="flex items-center gap-1.5">
                <Award className="w-4 h-4 text-purple-500/60" /> App & Website Architectures
              </div>
              <div className="flex items-center gap-1.5">
                <Phone className="w-4 h-4 text-yellow-500/60" /> Live Support: 8004651041
              </div>
            </div>

          </div>

          {/* Right Hero Content: 3D Celestial Core logo and Live Holographic Brand Command Center */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Interactive 3D Spinning Logo with Hover Parallax */}
            <div className="flex items-center justify-center relative">
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none scale-125 opacity-30">
                <div className="w-[500px] h-[500px] rounded-full border border-cyan-500/10 animate-orbit-spin-slow" />
                <div className="absolute w-[400px] h-[400px] rounded-full border border-dashed border-purple-500/10 animate-orbit-spin-reverse" />
              </div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative"
              >
                <OrbitLogo interactive={true} size="lg" />
              </motion.div>
            </div>

            {/* Holographic Interactive Telemetry Slider Interface */}
            <div className="bg-slate-900/60 border border-slate-800/80 rounded-3xl p-6 relative overflow-hidden backdrop-blur-md shadow-2xl">
              
              {/* Dynamic top grid scanner ray */}
              <div className="absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-cyan-500 via-sky-400 to-purple-500 animate-pulse" />
              
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-cyan-400" />
                  <span className="text-[10px] font-mono tracking-wider uppercase text-cyan-400 font-bold">
                    3D Spatial Brand Simulator
                  </span>
                </div>
                <div className="flex items-center gap-1 bg-cyan-950/40 border border-cyan-800/40 px-2 py-0.5 rounded text-[9px] font-mono text-cyan-300">
                  <Activity className="w-3 h-3 animate-pulse" /> Telemetry Active
                </div>
              </div>

              <div className="space-y-4">
                
                {/* Traffic Velocity Control */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-mono text-slate-400">
                    <span>Traffic Velocity</span>
                    <span className="text-cyan-400 font-bold">{trafficVelocity}k users/mo</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="150"
                    value={trafficVelocity}
                    onChange={(e) => setTrafficVelocity(Number(e.target.value))}
                    className="w-full h-1 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-cyan-500"
                  />
                </div>

                {/* Ad Targeting Depth Control */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-mono text-slate-400">
                    <span>Targeting Depth</span>
                    <span className="text-sky-400 font-bold">{targetingDepth}% Focus</span>
                  </div>
                  <input
                    type="range"
                    min="20"
                    max="100"
                    value={targetingDepth}
                    onChange={(e) => setTargetingDepth(Number(e.target.value))}
                    className="w-full h-1 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-sky-400"
                  />
                </div>

                {/* Media Fidelity (Reel Frame rate) Control */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-mono text-slate-400">
                    <span>Media Frame Rate</span>
                    <span className="text-purple-400 font-bold">{reelFps} FPS Cinematic</span>
                  </div>
                  <input
                    type="range"
                    min="24"
                    max="120"
                    value={reelFps}
                    onChange={(e) => setReelFps(Number(e.target.value))}
                    className="w-full h-1 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-purple-500"
                  />
                </div>

              </div>

              {/* Dynamic Simulated Outflux Grid */}
              <div className="grid grid-cols-3 gap-3 mt-6 pt-5 border-t border-slate-800/60 text-center">
                
                <div className="bg-slate-950/50 p-2.5 rounded-xl border border-slate-850">
                  <span className="text-[8px] font-mono text-slate-500 uppercase block">Est. Reach</span>
                  <span className="text-sm font-black text-cyan-400 mt-1 block">
                    {calculatedReach.toLocaleString()}
                  </span>
                </div>

                <div className="bg-slate-950/50 p-2.5 rounded-xl border border-slate-850">
                  <span className="text-[8px] font-mono text-slate-500 uppercase block">Lead Capture</span>
                  <span className="text-sm font-black text-sky-400 mt-1 block">
                    +{estimatedLeads.toLocaleString()}
                  </span>
                </div>

                <div className="bg-slate-950/50 p-2.5 rounded-xl border border-slate-850">
                  <span className="text-[8px] font-mono text-slate-500 uppercase block">ROI Multiplier</span>
                  <span className="text-sm font-black text-purple-400 mt-1 block">
                    {directRoiMultiplier}x
                  </span>
                </div>

              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

