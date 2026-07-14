import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Eye, Flame, Share2, Heart, MessageCircle, Play, Sparkles, Image as ImageIcon, Send, ArrowUpRight } from "lucide-react";
import { PortfolioItem } from "../types";

const REELS_TEMPLATES = [
  {
    id: "r1",
    title: "Kanpur Food Tour - Cyber Cafe Campaign",
    likes: "18.4K",
    comments: "340",
    bgGradient: "from-amber-600 to-red-800",
    audio: "Original Audio - Digital Orbit",
  },
  {
    id: "r2",
    title: "Local Kanpur Footwear - Product Cinematic",
    likes: "24.1K",
    comments: "582",
    bgGradient: "from-blue-600 to-indigo-900",
    audio: "Trending - Neon Beats",
  },
  {
    id: "r3",
    title: "Real Estate Luxury - Swaroop Nagar Launch",
    likes: "12.8K",
    comments: "194",
    bgGradient: "from-teal-600 to-emerald-950",
    audio: "Ambient Luxury - Chillwave",
  },
];

const ADS_TEMPLATES = [
  {
    id: "a1",
    title: "Launch Special: 3x ROI Campaigns",
    body: "Transform your local Kanpur business into a household brand. Stop wasting money on unoptimized boosting and build a permanent sales funnel with Digital Orbit India.",
    cta: "Book Free Strategy Audit",
    bgGradient: "from-purple-900 via-slate-900 to-slate-950",
  },
  {
    id: "a2",
    title: "Done-for-you Lead Engines",
    body: "Tired of cold calling? We generate qualified leads directly to your CRM. We create the graphics, target the right audience, and handover the system.",
    cta: "Claim Lead Flow",
    bgGradient: "from-[#082f49] via-slate-900 to-slate-950",
  },
];

export default function MediaShowcase() {
  const [activeTab, setActiveTab] = useState<"reels" | "ads" | "grid">("reels");
  const [reelIndex, setReelIndex] = useState(0);
  const [adIndex, setAdIndex] = useState(0);

  // 3D holographic display controls
  const [isHologram, setIsHologram] = useState(false);
  const [rotX, setRotX] = useState(12);
  const [rotY, setRotY] = useState(-15);
  const [isAutoSpin, setIsAutoSpin] = useState(true);

  // Custom text for interactive simulator
  const [customBrandName, setCustomBrandName] = useState("My Kanpur Business");
  const [customTagline, setCustomTagline] = useState("The absolute best service in town!");

  // Automatic spin animation loop
  React.useEffect(() => {
    if (!isAutoSpin) return;
    let animFrame: number;
    let angle = rotY;
    const update = () => {
      angle = (angle + 0.35) % 360;
      setRotY(angle);
      animFrame = requestAnimationFrame(update);
    };
    animFrame = requestAnimationFrame(update);
    return () => cancelAnimationFrame(animFrame);
  }, [isAutoSpin, rotY]);

  return (
    <section id="showcase" className="py-24 bg-slate-900/40 relative border-y border-slate-800/50 overflow-hidden">
      {/* Background vector rings */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-cyan-500/10 rounded-full pointer-events-none animate-orbit-spin-slow" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-dashed border-purple-500/5 rounded-full pointer-events-none animate-orbit-spin-reverse" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-950/40 border border-purple-800/40 text-purple-400 font-mono text-xs uppercase tracking-widest mb-4">
              <Sparkles className="w-3.5 h-3.5" /> Media Generation Engine
            </div>
            <h2 className="font-display font-extrabold text-4xl sm:text-5xl text-white tracking-tight">
              Crafted in Kanpur. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-300 to-cyan-400">
                Engineered for Global Impact.
              </span>
            </h2>
            <p className="mt-4 text-slate-400 text-lg max-w-xl">
              We started 2 years ago creating cinematic video content. Now, we fuse Hollywood-grade media with advanced direct-response marketing.
            </p>
          </div>

          {/* Tab buttons */}
          <div className="flex bg-slate-950/60 p-1.5 rounded-xl border border-slate-800/80 self-start">
            <button
              onClick={() => setActiveTab("reels")}
              className={`px-5 py-2.5 rounded-lg text-xs font-bold tracking-wider uppercase transition-all duration-300 flex items-center gap-2 ${
                activeTab === "reels" ? "bg-cyan-500 text-slate-950 shadow-md" : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <Play className="w-3.5 h-3.5 fill-current" /> Cinematic Reels
            </button>
            <button
              onClick={() => setActiveTab("ads")}
              className={`px-5 py-2.5 rounded-lg text-xs font-bold tracking-wider uppercase transition-all duration-300 flex items-center gap-2 ${
                activeTab === "ads" ? "bg-cyan-500 text-slate-950 shadow-md" : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <Flame className="w-3.5 h-3.5" /> High-ROI Ads
            </button>
            <button
              onClick={() => setActiveTab("grid")}
              className={`px-5 py-2.5 rounded-lg text-xs font-bold tracking-wider uppercase transition-all duration-300 flex items-center gap-2 ${
                activeTab === "grid" ? "bg-cyan-500 text-slate-950 shadow-md" : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <ImageIcon className="w-3.5 h-3.5" /> Creative Sandbox
            </button>
          </div>
        </div>

        {/* Content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left panel: Information and controls */}
          <div className="lg:col-span-5 space-y-6">
            <AnimatePresence mode="wait">
              {activeTab === "reels" && (
                <motion.div
                  key="reels-info"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-6"
                >
                  <h3 className="text-2xl font-display font-extrabold text-white">
                    Our Famous Cinematic Vertical Reels
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    Over 80% of consumer attention is locked in vertical feeds. We produce stunning reels using cinematic cameras, professional lighting, and precise pacing. Perfect for Kanpur&apos;s retail, hospitality, and education brands.
                  </p>
                  
                  <div className="space-y-3">
                    <span className="text-xs font-mono tracking-widest text-slate-500 uppercase">Select Reel Showcase Campaign</span>
                    <div className="grid grid-cols-1 gap-2">
                      {REELS_TEMPLATES.map((t, idx) => (
                        <button
                          key={t.id}
                          onClick={() => setReelIndex(idx)}
                          className={`p-3 rounded-xl text-left border transition-all duration-200 flex items-center justify-between ${
                            reelIndex === idx
                              ? "bg-cyan-950/30 border-cyan-500/80 text-cyan-300"
                              : "bg-slate-900/30 border-slate-800/60 text-slate-400 hover:bg-slate-900/50 hover:text-slate-200"
                          }`}
                        >
                          <span className="text-xs font-bold truncate pr-4">{t.title}</span>
                          <span className="text-[10px] font-mono shrink-0 px-2.5 py-0.5 rounded bg-slate-800 border border-slate-700">
                            {t.likes} Likes
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === "ads" && (
                <motion.div
                  key="ads-info"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-6"
                >
                  <h3 className="text-2xl font-display font-extrabold text-white">
                    Scientific Direct-Response Meta Ads
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    Social posts drive engagement, but optimized ads drive revenue. Our customized Meta (Instagram/Facebook) and Google Ads campaigns target high-intent buyers around Kanpur and across India, capturing leads at record efficiency.
                  </p>

                  <div className="space-y-3">
                    <span className="text-xs font-mono tracking-widest text-slate-500 uppercase">Select Active Ad Layout</span>
                    <div className="grid grid-cols-1 gap-2">
                      {ADS_TEMPLATES.map((t, idx) => (
                        <button
                          key={t.id}
                          onClick={() => setAdIndex(idx)}
                          className={`p-3 rounded-xl text-left border transition-all duration-200 flex items-center justify-between ${
                            adIndex === idx
                              ? "bg-cyan-950/30 border-cyan-500/80 text-cyan-300"
                              : "bg-slate-900/30 border-slate-800/60 text-slate-400 hover:bg-slate-900/50 hover:text-slate-200"
                          }`}
                        >
                          <span className="text-xs font-bold truncate pr-4">{t.title}</span>
                          <span className="text-[10px] font-mono shrink-0 px-2 py-0.5 rounded bg-slate-800 border border-slate-700">
                            CTA Active
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === "grid" && (
                <motion.div
                  key="grid-info"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-4"
                >
                  <h3 className="text-2xl font-display font-extrabold text-white">
                    Creative Launch Simulator
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    Test your brand’s content within our premium orbit engine! Change the company name and tagline below to instantly preview a tailored lead-gen card in the 3D phone screen.
                  </p>

                  <div className="space-y-3.5 pt-2">
                    <div>
                      <label className="block text-[10px] font-mono tracking-wider text-slate-400 uppercase mb-1.5">Brand/Company Name</label>
                      <input
                        type="text"
                        value={customBrandName}
                        onChange={(e) => setCustomBrandName(e.target.value)}
                        placeholder="e.g. Swaroop Sweets, Kanpur Cars"
                        className="w-full bg-slate-950/80 border border-slate-800 hover:border-slate-700 focus:border-cyan-500 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-600 outline-none transition-all duration-250"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono tracking-wider text-slate-400 uppercase mb-1.5">Unique Value Offer</label>
                      <input
                        type="text"
                        value={customTagline}
                        onChange={(e) => setCustomTagline(e.target.value)}
                        placeholder="e.g. Best Kanpur Sweets Delivered in 20 min"
                        className="w-full bg-slate-950/80 border border-slate-800 hover:border-slate-700 focus:border-cyan-500 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-600 outline-none transition-all duration-250"
                      />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Metrics Footer */}
            <div className="pt-6 border-t border-slate-800/80 grid grid-cols-2 gap-4">
              <div>
                <span className="text-2xl font-display font-extrabold text-cyan-400">24+ Months</span>
                <p className="text-[10px] font-mono tracking-widest text-slate-400 uppercase mt-0.5">Media Generation Experience</p>
              </div>
              <div>
                <span className="text-2xl font-display font-extrabold text-cyan-400">1.2M+ Views</span>
                <p className="text-[10px] font-mono tracking-widest text-slate-400 uppercase mt-0.5">Organic Reach Generated</p>
              </div>
            </div>
          </div>

          {/* Right panel: 3D-styled Smartphone Mockup frame & Dynamic Controls */}
          <div className="lg:col-span-7 flex flex-col items-center justify-center gap-8">
            
            {/* Hologram Controls HUD */}
            <div className="w-full max-w-md bg-slate-950/70 border border-slate-800/80 rounded-2xl p-5 space-y-4 shadow-xl backdrop-blur-md relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 blur-2xl pointer-events-none" />
              
              <div className="flex items-center justify-between border-b border-slate-900 pb-3">
                <div className="flex items-center gap-2">
                  <div className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
                  </div>
                  <span className="font-mono tracking-wider text-cyan-400 font-bold uppercase text-xs">
                    3D Hologram Interface
                  </span>
                </div>
                <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest bg-slate-900 px-2 py-0.5 rounded border border-slate-800">CSS 3D Engine v2.0</span>
              </div>
              
              {/* Toggle Hologram */}
              <div className="flex items-center justify-between bg-slate-900/40 p-3 rounded-xl border border-slate-900">
                <div>
                  <span className="font-bold text-white text-xs block">Explode 3D Holographic Depth</span>
                  <span className="text-[10px] text-slate-500">Separates user interface elements along the physical Z-axis.</span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsHologram(!isHologram)}
                  className={`px-4 py-2 rounded-xl text-xs font-mono font-bold uppercase transition-all tracking-wider border shrink-0 ${
                    isHologram
                      ? "bg-purple-500/20 border-purple-400 text-purple-300 shadow-[0_0_15px_rgba(168,85,247,0.3)] font-extrabold"
                      : "bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {isHologram ? "Z-Exploded" : "Flat Screen"}
                </button>
              </div>

              {/* Angle Controls */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                {/* Rotate Y */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-[10px] font-mono text-slate-400">
                    <span>Yaw Rotation (Y-axis)</span>
                    <span className="text-cyan-400 font-bold">{Math.round(rotY)}°</span>
                  </div>
                  <div className="flex gap-2 items-center">
                    <input
                      type="range"
                      min={-180}
                      max={180}
                      value={Math.round(rotY)}
                      onChange={(e) => {
                        setIsAutoSpin(false);
                        setRotY(Number(e.target.value));
                      }}
                      className="flex-grow h-1.5 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-cyan-500"
                    />
                    <button
                      type="button"
                      onClick={() => setIsAutoSpin(!isAutoSpin)}
                      className={`px-2 py-1 rounded text-[8px] font-mono font-bold tracking-wider uppercase border shrink-0 transition-all ${
                        isAutoSpin
                          ? "bg-cyan-500/10 border-cyan-500/50 text-cyan-400"
                          : "bg-slate-900 border-slate-800 text-slate-500"
                      }`}
                    >
                      {isAutoSpin ? "Auto" : "Pause"}
                    </button>
                  </div>
                </div>

                {/* Rotate X */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-[10px] font-mono text-slate-400">
                    <span>Pitch Rotation (X-axis)</span>
                    <span className="text-cyan-400 font-bold">{Math.round(rotX)}°</span>
                  </div>
                  <input
                    type="range"
                    min={-45}
                    max={45}
                    value={Math.round(rotX)}
                    onChange={(e) => {
                      setIsAutoSpin(false);
                      setRotX(Number(e.target.value));
                    }}
                    className="w-full h-1.5 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-cyan-500"
                  />
                </div>
              </div>
            </div>

            {/* Smartphone Container wrapper (to handle perspective correctly) */}
            <div className="relative flex items-center justify-center p-6 select-none" style={{ perspective: 2500 }}>
              
              {/* Optional neon connecting laser beam guidelines in hologram mode */}
              {isHologram && (
                <div className="absolute inset-0 pointer-events-none z-0 flex items-center justify-center">
                  <div className="w-[340px] h-[620px] border border-dashed border-cyan-500/10 rounded-[50px] animate-pulse absolute" />
                  <div className="w-[310px] h-[590px] border border-dashed border-purple-500/10 rounded-[42px] absolute" />
                </div>
              )}

              {/* The actual 3D Phone Body */}
              <motion.div
                animate={{
                  rotateX: rotX,
                  rotateY: rotY,
                }}
                transition={{ type: "spring", stiffness: 100, damping: 25, mass: 0.5 }}
                className={`relative w-[300px] sm:w-[320px] h-[600px] rounded-[44px] p-3.5 bg-slate-950 border-[5px] border-slate-800/90 shadow-[0_30px_70px_rgba(0,0,0,0.95),0_0_60px_rgba(6,182,212,0.12)] flex flex-col ${
                  isHologram ? "overflow-visible" : "overflow-hidden"
                }`}
                style={{ 
                  transformStyle: "preserve-3d",
                }}
              >
                {/* 1. BACKPLANE: Wallpaper / Ambient BG Gradient */}
                <div 
                  className="absolute inset-0 w-full h-full rounded-[38px] overflow-hidden pointer-events-none transition-all duration-500"
                  style={{ 
                    transform: `translateZ(${isHologram ? -60 : 0}px)`,
                    transformStyle: "preserve-3d",
                  }}
                >
                  <div className={`absolute inset-0 w-full h-full bg-gradient-to-b ${
                    activeTab === "reels" ? REELS_TEMPLATES[reelIndex].bgGradient : 
                    activeTab === "ads" ? ADS_TEMPLATES[adIndex].bgGradient : 
                    "from-slate-950 to-slate-900"
                  }`} />
                  
                  {/* Connecting wireframe dots inside background */}
                  <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#06b6d4_1.5px,transparent_1.5px)] [background-size:20px_20px]" />
                </div>

                {/* Phone Camera Notch (Sits on top layer) */}
                <div 
                  className="absolute top-6 left-1/2 -translate-x-1/2 w-28 h-6 bg-black rounded-full z-40 flex items-center justify-between px-4 transition-transform duration-500"
                  style={{ transform: `translateZ(${isHologram ? 30 : 0}px)` }}
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center">
                    <span className="w-1 h-1 rounded-full bg-blue-900" />
                  </span>
                  <span className="w-6 h-1 rounded-full bg-slate-950" />
                </div>

                {/* 2. MAIN SCREEN AREA CONTAINER */}
                <div 
                  className="relative w-full h-full rounded-[34px] bg-slate-900/10 flex flex-col justify-between"
                  style={{ transformStyle: "preserve-3d" }}
                >
                  
                  {/* Reels View Screen */}
                  {activeTab === "reels" && (
                    <div className="relative w-full h-full flex flex-col justify-between p-4 pt-12" style={{ transformStyle: "preserve-3d" }}>
                      
                      {/* Header bar (Floats subtly) */}
                      <div 
                        className="flex justify-between items-center text-white/80 transition-transform duration-500"
                        style={{ transform: `translateZ(${isHologram ? 40 : 0}px)` }}
                      >
                        <span className="text-[10px] font-bold tracking-widest uppercase">Digital Orbit Productions</span>
                        <div className="flex gap-2 text-xs">
                          <span className="px-1.5 py-0.5 rounded bg-black/30 backdrop-blur-sm text-[8px] font-bold">1080p 60fps</span>
                        </div>
                      </div>

                      {/* Centered Play Button Indicator overlay (Floats significantly forward) */}
                      <div 
                        className="absolute inset-0 flex items-center justify-center pointer-events-none transition-transform duration-500"
                        style={{ transform: `translateZ(${isHologram ? 100 : 0}px)` }}
                      >
                        <div className="w-14 h-14 rounded-full bg-white/10 backdrop-blur-md border border-white/25 flex items-center justify-center text-white animate-pulse">
                          <Play className="w-6 h-6 fill-current translate-x-0.5" />
                        </div>
                      </div>

                      {/* Sidebar action icons (Floats high with shadow) */}
                      <div 
                        className="absolute right-3.5 bottom-24 flex flex-col items-center gap-4 text-white transition-transform duration-500"
                        style={{ transform: `translateZ(${isHologram ? 80 : 0}px)` }}
                      >
                        <div className="flex flex-col items-center">
                          <div className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center hover:bg-black/60 transition-all cursor-pointer shadow-lg border border-white/10">
                            <Heart className="w-5 h-5 fill-red-500 text-red-500" />
                          </div>
                          <span className="text-[10px] font-mono mt-1 font-bold">{REELS_TEMPLATES[reelIndex].likes}</span>
                        </div>
                        
                        <div className="flex flex-col items-center">
                          <div className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center hover:bg-black/60 transition-all cursor-pointer shadow-lg border border-white/10">
                            <MessageCircle className="w-5 h-5" />
                          </div>
                          <span className="text-[10px] font-mono mt-1 font-bold">{REELS_TEMPLATES[reelIndex].comments}</span>
                        </div>

                        <div className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center cursor-pointer shadow-lg border border-white/10">
                          <Share2 className="w-4 h-4" />
                        </div>
                      </div>

                      {/* Reel Footer details (Floats out gracefully) */}
                      <div 
                        className="bg-slate-950/70 backdrop-blur-md p-3.5 rounded-2xl text-white mr-12 self-end w-full border border-slate-800/80 shadow-2xl transition-transform duration-500"
                        style={{ transform: `translateZ(${isHologram ? 65 : 0}px)` }}
                      >
                        <div className="flex items-center gap-2 mb-1.5">
                          <div className="w-6 h-6 rounded-full bg-cyan-500 flex items-center justify-center text-[10px] font-bold text-slate-950">
                            DO
                          </div>
                          <span className="text-xs font-bold font-display">digitalorbit.in</span>
                          <span className="text-[9px] bg-cyan-400 text-slate-950 px-1 rounded font-bold uppercase">Kanpur</span>
                        </div>
                        <p className="text-[10px] text-slate-200 font-sans line-clamp-2 leading-relaxed font-semibold">
                          {REELS_TEMPLATES[reelIndex].title}
                        </p>
                        <p className="text-[8px] text-slate-400 mt-2 font-mono flex items-center gap-1">
                          <Sparkles className="w-2.5 h-2.5 text-cyan-400" /> {REELS_TEMPLATES[reelIndex].audio}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Ads View Screen */}
                  {activeTab === "ads" && (
                    <div className="relative w-full h-full flex flex-col justify-between p-4 pt-12 text-white" style={{ transformStyle: "preserve-3d" }}>
                      
                      {/* Sponsored Header (Floats) */}
                      <div 
                        className="flex items-center gap-2 pb-3 border-b border-white/10 transition-transform duration-500"
                        style={{ transform: `translateZ(${isHologram ? 40 : 0}px)` }}
                      >
                        <div className="w-8 h-8 rounded-full bg-cyan-500 flex items-center justify-center text-xs font-bold text-slate-950 font-display">
                          DO
                        </div>
                        <div className="flex flex-col">
                          <span className="text-xs font-bold font-display">Digital Orbit India</span>
                          <span className="text-[8px] text-cyan-400 font-mono font-medium tracking-wide uppercase">Sponsored • Kanpur Reach</span>
                        </div>
                      </div>

                      {/* Main Creative Card mock (Floats out significantly) */}
                      <div className="flex-grow flex flex-col justify-center gap-4 py-4" style={{ transformStyle: "preserve-3d" }}>
                        <div 
                          className="bg-slate-950/85 backdrop-blur-md border border-slate-800 rounded-2xl p-4.5 space-y-3 shadow-2xl transition-transform duration-500"
                          style={{ transform: `translateZ(${isHologram ? 90 : 0}px)` }}
                        >
                          <div className="inline-block px-2.5 py-0.5 bg-cyan-400 text-slate-950 rounded text-[9px] font-mono tracking-wider font-extrabold uppercase">
                            Lead Campaign
                          </div>
                          <h4 className="text-sm font-bold font-display tracking-tight leading-snug">
                            {ADS_TEMPLATES[adIndex].title}
                          </h4>
                          <p className="text-[10px] text-slate-300 leading-relaxed font-sans">
                            {ADS_TEMPLATES[adIndex].body}
                          </p>
                        </div>
                      </div>

                      {/* Instagram/Meta CTA Action Bar (Floats highest) */}
                      <div 
                        className="bg-cyan-500 text-slate-950 rounded-xl p-3 flex items-center justify-between hover:bg-cyan-400 transition-all cursor-pointer shadow-[0_4px_15px_rgba(6,182,212,0.3)] transition-transform duration-500"
                        style={{ transform: `translateZ(${isHologram ? 110 : 0}px)` }}
                      >
                        <span className="text-xs font-bold font-display uppercase tracking-wider pl-1">
                          {ADS_TEMPLATES[adIndex].cta}
                        </span>
                        <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                      </div>
                    </div>
                  )}

                  {/* Grid Preview Sandbox */}
                  {activeTab === "grid" && (
                    <div className="relative w-full h-full flex flex-col justify-between p-4 pt-12 text-white" style={{ transformStyle: "preserve-3d" }}>
                      
                      {/* Customized Sandbox Top */}
                      <div 
                        className="flex flex-col items-center justify-center gap-1 mt-4 transition-transform duration-500"
                        style={{ transform: `translateZ(${isHologram ? 50 : 0}px)` }}
                      >
                        <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-cyan-500 to-purple-500 p-0.5 animate-pulse-slow">
                          <div className="w-full h-full bg-slate-950 rounded-full flex items-center justify-center text-xs font-bold text-cyan-400 font-display">
                            DO
                          </div>
                        </div>
                        <h4 className="text-xs font-bold tracking-wide uppercase mt-1">
                          {customBrandName || "Your Brand"}
                        </h4>
                        <p className="text-[9px] text-slate-400 font-mono">
                          Active Simulation Mode
                        </p>
                      </div>

                      {/* Custom Campaign Card (Floats high) */}
                      <div className="flex-grow flex items-center justify-center py-4" style={{ transformStyle: "preserve-3d" }}>
                        <div 
                          className="w-full bg-slate-900 border border-slate-800 rounded-2xl p-4.5 text-center space-y-3 relative shadow-2xl overflow-hidden transition-transform duration-500"
                          style={{ transform: `translateZ(${isHologram ? 95 : 0}px)` }}
                        >
                          {/* Circular orbit ring backdrop */}
                          <div className="absolute -top-10 -right-10 w-24 h-24 rounded-full border border-cyan-500/10" />

                          <div className="text-[9px] font-mono tracking-widest text-cyan-400 uppercase font-semibold">
                            Digital Orbit Kanpur Agency
                          </div>
                          <h5 className="text-sm font-extrabold font-display leading-tight text-white px-2">
                            {customTagline || "Your Campaign Tagline"}
                          </h5>
                          
                          <div className="pt-2">
                            <span className="inline-block text-[9px] bg-slate-800 border border-slate-700/80 rounded px-2.5 py-1 text-slate-300 font-mono">
                              ⚡ Est. Leads: 150+ / month
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Standard Action mock */}
                      <div 
                        className="w-full bg-slate-900 border border-slate-850 rounded-xl p-2.5 flex items-center justify-between text-slate-400 text-[10px] transition-transform duration-500"
                        style={{ transform: `translateZ(${isHologram ? 60 : 0}px)` }}
                      >
                        <span>Simulator Interactive</span>
                        <span className="text-cyan-400 flex items-center gap-1 font-bold">
                          Online <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                        </span>
                      </div>
                    </div>
                  )}

                </div>
              </motion.div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
