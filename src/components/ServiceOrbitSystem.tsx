import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Video, Globe, Megaphone, BarChart3, AppWindow, ArrowRight, ShieldCheck, Heart, Orbit, Compass, Cpu, RefreshCw } from "lucide-react";

interface ServicePlanet {
  id: string;
  name: string;
  icon: React.ReactNode;
  color: string;
  bgGlow: string;
  angle: number; // default orbit angle
  radius: number; // orbit distance
  speed: number;  // animation speed factor
  metrics: string;
  deliverables: string[];
  kanpurSuccess: string;
  tagline: string;
}

const SERVICES: ServicePlanet[] = [
  {
    id: "media",
    name: "Media Generation",
    icon: <Video className="w-5 h-5" />,
    color: "from-amber-400 to-orange-500",
    bgGlow: "rgba(245,158,11,0.2)",
    angle: 0,
    radius: 95,
    speed: 15,
    tagline: "Cinema-Grade Vertical Storytelling",
    metrics: "+120% Brand Recall",
    deliverables: [
      "Ultra-HD Cinematic Reels",
      "Dynamic Voiceover Casting",
      "Kanpur Location Shoots",
      "Trending Audio Synchronization",
    ],
    kanpurSuccess: "Swaroop Sweets achieved 120k+ views using this framework.",
  },
  {
    id: "social",
    name: "Social Handling",
    icon: <Heart className="w-5 h-5" />,
    color: "from-pink-500 to-rose-600",
    bgGlow: "rgba(244,63,94,0.2)",
    angle: 72,
    radius: 135,
    speed: 22,
    tagline: "Omnichannel Organic Mastery",
    metrics: "4.8% Average Engagement",
    deliverables: [
      "Instagram & Facebook Autopilot",
      "Keyword-Rich Caption Design",
      "Daily Story Interactions",
      "Kanpur Community Moderation",
    ],
    kanpurSuccess: "Localized geo-targeting captured 4,000+ organic UP followers.",
  },
  {
    id: "web",
    name: "Web Architectures",
    icon: <Globe className="w-5 h-5" />,
    color: "from-cyan-400 to-blue-500",
    bgGlow: "rgba(6,182,212,0.2)",
    angle: 144,
    radius: 175,
    speed: 30,
    tagline: "Conversion-first Tech Infrastructures",
    metrics: "Sub-1s Load Velocities",
    deliverables: [
      "Responsive PWA/SPA Portals",
      "CDN edge-accelerated setups",
      "Enterprise security patching",
      "Interactive 3D UI Integrations",
    ],
    kanpurSuccess: "UP Textile Hub catalog load time dropped to 0.4 seconds.",
  },
  {
    id: "ads",
    name: "Paid Funnels",
    icon: <Megaphone className="w-5 h-5" />,
    color: "from-purple-500 to-indigo-600",
    bgGlow: "rgba(168,85,247,0.2)",
    angle: 216,
    radius: 215,
    speed: 38,
    tagline: "Scientific Performance Marketing",
    metrics: "3.8x Average Return (ROAS)",
    deliverables: [
      "Meta Ads Pixel Integrations",
      "Direct Lead Funnel Pipelines",
      "Competitor Ad Copy Audits",
      "Kanpur Geo-fence Campaigns",
    ],
    kanpurSuccess: "Kapoor Dental acquired 48 high-ticket implants leads in 30 days.",
  },
  {
    id: "apps",
    name: "Utility Android Apps",
    icon: <AppWindow className="w-5 h-5" />,
    color: "from-emerald-400 to-teal-500",
    bgGlow: "rgba(16,185,129,0.2)",
    angle: 288,
    radius: 255,
    speed: 45,
    tagline: "Lightweight High-Retention Apps",
    metrics: "99.9% Session Stability",
    deliverables: [
      "Custom Android Launcher SDKs",
      "Offline local data caches",
      "Push-notification engagement",
      "Interactive merchant dashboards",
    ],
    kanpurSuccess: "Wholesale merchants now place orders directly on customized client PWA.",
  },
];

export default function ServiceOrbitSystem() {
  const [selectedServiceId, setSelectedServiceId] = useState<string>("media");
  const [isRotating, setIsRotating] = useState(true);

  const activeService = SERVICES.find((s) => s.id === selectedServiceId) || SERVICES[0];

  const handlePlanetClick = (id: string) => {
    setSelectedServiceId(id);
    setIsRotating(false); // pause automatic mind share to let them explore
  };

  const handleInjectToForm = (planId: string) => {
    // Map selected service planet to suitable booking choices
    let mappedPlan = "pro";
    if (planId === "web" || planId === "apps") mappedPlan = "advance";
    if (planId === "ads") mappedPlan = "pro";
    if (planId === "media") mappedPlan = "starter";

    const planSelect = document.querySelector("select") as HTMLSelectElement;
    if (planSelect) {
      planSelect.value = mappedPlan;
      planSelect.dispatchEvent(new Event("change", { bubbles: true }));
    }

    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section id="services-system" className="py-24 bg-slate-950 relative overflow-hidden border-t border-slate-900">
      
      {/* Background Star Ambient Dust */}
      <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-20 pointer-events-none" />
      <div className="absolute top-1/4 right-10 w-96 h-96 rounded-full bg-cyan-950/10 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-10 w-96 h-96 rounded-full bg-purple-950/10 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-950/40 border border-cyan-800/40 text-cyan-400 font-mono text-xs uppercase tracking-widest mb-4">
            <Orbit className="w-3.5 h-3.5 animate-spin-slow" /> Interactive Marketing Cosmos
          </div>
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl text-white tracking-tight leading-tight">
            An Orbit of Integrated <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-purple-400">
              Brand Solutions.
            </span>
          </h2>
          <p className="mt-4 text-slate-400 text-sm max-w-xl mx-auto">
            Click on any orbiting Service Planet to dynamically align its core metrics, specific deliverables, and verified Kanpur success records inside our core digital receiver.
          </p>
        </div>

        {/* Outer Grid containing Interactive System & Display Terminal */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Column 1: Interactive 3D Cosmic System map (Left) */}
          <div className="lg:col-span-6 flex items-center justify-center relative min-h-[420px] sm:min-h-[480px]">
            
            {/* Ambient System Boundaries */}
            <div className="absolute inset-0 border border-slate-900 rounded-full scale-95 pointer-events-none" />
            <div className="absolute inset-0 border border-dashed border-cyan-500/5 rounded-full scale-75 pointer-events-none animate-orbit-spin-slow" />

            {/* Central Glow Sun Core */}
            <div className="absolute w-24 h-24 rounded-full bg-cyan-500/10 blur-xl pointer-events-none" />
            <div className="absolute w-16 h-16 rounded-full bg-slate-950 border border-cyan-500/30 flex items-center justify-center text-center shadow-[0_0_30px_rgba(6,182,212,0.15)] z-10 pointer-events-none">
              <div className="flex flex-col items-center">
                <Compass className="w-5 h-5 text-cyan-400 animate-spin-slow" />
                <span className="text-[8px] font-mono tracking-widest uppercase text-cyan-300 mt-1">CORE</span>
              </div>
            </div>

            {/* Simulated 3D Orbital Paths & Planets */}
            <div className="relative w-full h-full flex items-center justify-center" style={{ perspective: 1000 }}>
              
              {/* Dynamic rendering of orbiting planet rings */}
              {SERVICES.map((s, idx) => {
                const isActive = selectedServiceId === s.id;
                
                // Calculate static or animated degrees
                const rotateDegree = s.angle; 
                
                return (
                  <div
                    key={s.id}
                    className="absolute"
                    style={{
                      width: s.radius * 2,
                      height: s.radius * 2,
                    }}
                  >
                    {/* Ring Path line */}
                    <div className={`absolute inset-0 rounded-full border border-dashed transition-all duration-300 ${
                      isActive ? "border-cyan-500/40 border-2" : "border-slate-800/40"
                    }`} />

                    {/* Planet node positioned on the circle */}
                    <motion.button
                      id={`planet-btn-${s.id}`}
                      onClick={() => handlePlanetClick(s.id)}
                      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 cursor-pointer outline-none group z-20"
                      animate={isRotating ? {
                        rotate: [0, 360]
                      } : {}}
                      transition={{
                        repeat: Infinity,
                        duration: s.speed,
                        ease: "linear",
                      }}
                      style={{
                        originX: "0px",
                        originY: "0px",
                        x: Math.cos((rotateDegree * Math.PI) / 180) * s.radius,
                        y: Math.sin((rotateDegree * Math.PI) / 180) * s.radius,
                      }}
                    >
                      {/* Counter-rotation to keep the planet icon upright */}
                      <motion.div
                        animate={isRotating ? {
                          rotate: [0, -360]
                        } : {}}
                        transition={{
                          repeat: Infinity,
                          duration: s.speed,
                          ease: "linear",
                        }}
                        className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-slate-950 border transition-all duration-300 flex items-center justify-center text-white shadow-lg ${
                          isActive 
                            ? "border-cyan-400 bg-cyan-950/40 scale-110 ring-4 ring-cyan-500/20 shadow-[0_0_20px_rgba(6,182,212,0.4)]" 
                            : "border-slate-800 group-hover:border-slate-600 group-hover:scale-105"
                        }`}
                      >
                        {/* Glow color specific to service */}
                        <div 
                          className="absolute inset-0.5 rounded-full blur-[2px] opacity-0 group-hover:opacity-40 transition-opacity pointer-events-none" 
                          style={{ backgroundColor: s.bgGlow }}
                        />
                        <div className={`text-slate-300 ${isActive ? "text-cyan-400" : "group-hover:text-white"}`}>
                          {s.icon}
                        </div>
                      </motion.div>

                      {/* Floating mini tool-tag on hover */}
                      <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-slate-950/90 border border-slate-850 px-2 py-0.5 rounded text-[8px] font-mono tracking-wider uppercase text-slate-400 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                        {s.name}
                      </div>

                    </motion.button>
                  </div>
                );
              })}

              {/* Reset auto rotate control overlay */}
              {!isRotating && (
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2">
                  <button
                    onClick={() => setIsRotating(true)}
                    className="px-3 py-1.5 bg-slate-900 hover:bg-slate-850 border border-slate-800 rounded-full text-[9px] font-mono font-semibold tracking-wider uppercase text-cyan-400 flex items-center gap-1.5 transition-all"
                  >
                    <RefreshCw className="w-3 h-3 animate-spin" /> Resume Free Rotation
                  </button>
                </div>
              )}

            </div>

          </div>

          {/* Column 2: Digital Receiver Terminal (Right) */}
          <div className="lg:col-span-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="bg-slate-900/40 border border-slate-800/80 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl relative overflow-hidden"
              >
                {/* Glowing top backdrop ribbon */}
                <div className={`absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r ${activeService.color}`} />
                
                {/* Header info */}
                <div className="flex items-start justify-between border-b border-slate-800 pb-5">
                  <div>
                    <span className="text-[10px] font-mono tracking-widest text-cyan-400 uppercase font-bold">
                      Active Service Telemetry
                    </span>
                    <h3 className="text-2xl font-display font-extrabold text-white mt-1">
                      {activeService.name}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1 italic">
                      {activeService.tagline}
                    </p>
                  </div>

                  <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800 text-cyan-400">
                    {activeService.icon}
                  </div>
                </div>

                {/* Performance Core Metric Grid */}
                <div className="grid grid-cols-2 gap-4">
                  
                  <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-850">
                    <span className="text-[9px] font-mono text-slate-500 uppercase block">Projected Outcome</span>
                    <span className="text-lg font-extrabold text-white mt-1 block">
                      {activeService.metrics}
                    </span>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-850">
                    <span className="text-[9px] font-mono text-slate-500 uppercase block">Regional Success</span>
                    <span className="text-[10px] font-sans text-slate-300 mt-1 block leading-tight font-medium">
                      {activeService.kanpurSuccess}
                    </span>
                  </div>

                </div>

                {/* Specific Deliverables List */}
                <div className="space-y-3">
                  <span className="text-[10px] font-mono tracking-wider text-slate-400 uppercase">
                    Launch Deliverables included:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {activeService.deliverables.map((item, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-slate-300 bg-slate-950/40 p-2.5 rounded-xl border border-slate-850">
                        <div className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                        <span className="font-medium">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action button: Apply this dynamic system configuration */}
                <div className="pt-4 border-t border-slate-800/60 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-2 text-[10px] font-mono text-slate-500">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    <span>Direct-Response Guaranteed Framework</span>
                  </div>
                  
                  <button
                    id={`btn-inject-${activeService.id}`}
                    onClick={() => handleInjectToForm(activeService.id)}
                    className="w-full sm:w-auto px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 hover:text-white text-slate-200 font-bold text-[11px] tracking-wider uppercase transition-all duration-300 flex items-center justify-center gap-1.5"
                  >
                    Select as Launch Goal <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
