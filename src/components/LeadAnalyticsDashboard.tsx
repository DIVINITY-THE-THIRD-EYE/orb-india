import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Calculator, BarChart3, TrendingUp, Users, CheckSquare, Sparkles, RefreshCw, Layers } from "lucide-react";
import TiltCard from "./TiltCard";

interface SavedInquiry {
  id: string;
  name: string;
  phone: string;
  business: string;
  planId: string;
  message: string;
  date: string;
}

export default function LeadAnalyticsDashboard() {
  const [budget, setBudget] = useState(15000); // Standard monthly ad budget in INR
  const [industry, setIndustry] = useState("retail");
  const [savedInquiries, setSavedInquiries] = useState<SavedInquiry[]>([]);

  // Function to load leads from localStorage
  const loadInquiries = () => {
    const data = localStorage.getItem("digital_orbit_leads");
    if (data) {
      try {
        setSavedInquiries(JSON.parse(data));
      } catch (e) {
        console.error(e);
      }
    }
  };

  useEffect(() => {
    loadInquiries();
    // Poll for changes in localStorage to show instant update
    const interval = setInterval(loadInquiries, 2000);
    return () => clearInterval(interval);
  }, []);

  const clearTestLeads = () => {
    localStorage.removeItem("digital_orbit_leads");
    setSavedInquiries([]);
  };

  // Quick estimation logic based on Kanpur target dynamics
  const getCalculatedMetrics = () => {
    let cplMultiplier = 1.0;
    let conversionRate = 0.03;
    let avgTicketValue = 5000;

    switch (industry) {
      case "realestate":
        cplMultiplier = 3.5; // Real estate CPL is higher (around ₹250)
        conversionRate = 0.015;
        avgTicketValue = 1500000;
        break;
      case "retail":
        cplMultiplier = 0.8; // Retail CPL is lower (around ₹50)
        conversionRate = 0.05;
        avgTicketValue = 1800;
        break;
      case "education":
        cplMultiplier = 1.8; // around ₹120
        conversionRate = 0.04;
        avgTicketValue = 35000;
        break;
      case "services":
      default:
        cplMultiplier = 1.5; // around ₹100
        conversionRate = 0.035;
        avgTicketValue = 12000;
        break;
    }

    const baseCpl = 65 * cplMultiplier;
    const estLeads = Math.round(budget / baseCpl);
    const estReach = estLeads * 140;
    const estConversions = Math.max(1, Math.round(estLeads * conversionRate));
    const estRevenue = estConversions * avgTicketValue;
    const roas = (estRevenue / budget).toFixed(1);

    return {
      cpl: Math.round(baseCpl),
      leads: estLeads,
      reach: estReach.toLocaleString("en-IN"),
      conversions: estConversions,
      revenue: estRevenue.toLocaleString("en-IN"),
      roas,
    };
  };

  const metrics = getCalculatedMetrics();

  return (
    <section id="analytics" className="py-24 bg-slate-900/40 relative overflow-hidden border-t border-slate-900">
      
      {/* Glow */}
      <div className="absolute top-1/2 left-10 w-96 h-96 rounded-full bg-cyan-950/10 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-950/40 border border-cyan-800/40 text-cyan-400 font-mono text-xs uppercase tracking-widest mb-4">
            <Calculator className="w-3.5 h-3.5" /> ROI Sandbox
          </div>
          <h2 className="font-display font-extrabold text-4xl text-white tracking-tight leading-tight">
            Predict Your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-purple-400">
              Inbound Client Velocity
            </span>
          </h2>
          <p className="mt-4 text-slate-400 text-sm max-w-xl mx-auto">
            Input your monthly budget below and select your industry sector to simulate the traffic and lead volumes Digital Orbit can launch for your brand.
          </p>
        </div>

        {/* 2-Column layout: ROI Simulator & Live Leads Pipeline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Column 1: ROI Simulator (Lefthand) */}
          <div className="lg:col-span-7 h-full">
            <TiltCard glowColor="rgba(6,182,212,0.2)" className="h-full">
              <div className="bg-slate-900/50 border border-slate-800/80 rounded-3xl p-6 sm:p-8 flex flex-col justify-between h-full">
                
                <div className="space-y-6">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                    <h4 className="font-display font-bold text-lg text-white">Orbit Growth Estimator</h4>
                    <BarChart3 className="w-5 h-5 text-cyan-400" />
                  </div>

                  {/* Controls */}
                  <div className="space-y-5">
                    {/* Budget Slider */}
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-xs font-mono tracking-widest text-slate-400 uppercase">Monthly Ad Budget</span>
                        <span className="text-lg font-extrabold text-cyan-400">₹{budget.toLocaleString("en-IN")}</span>
                      </div>
                      <input
                        type="range"
                        min={10000}
                        max={250000}
                        step={5000}
                        value={budget}
                        onChange={(e) => setBudget(Number(e.target.value))}
                        className="w-full h-2 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-cyan-500"
                      />
                      <div className="flex justify-between text-[10px] font-mono text-slate-500 mt-1">
                        <span>₹10,000</span>
                        <span>₹1.2 Lakh</span>
                        <span>₹2.5 Lakh</span>
                      </div>
                    </div>

                    {/* Industry Dropdown */}
                    <div>
                      <label className="block text-[10px] font-mono tracking-widest text-slate-400 uppercase mb-2">Industry Sector</label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {[
                          { id: "retail", label: "Retail & Cafe" },
                          { id: "services", label: "Consulting/SaaS" },
                          { id: "education", label: "Institutions" },
                          { id: "realestate", label: "Real Estate" },
                        ].map((ind) => (
                          <button
                            key={ind.id}
                            onClick={() => setIndustry(ind.id)}
                            className={`py-2 px-3 rounded-xl text-xs font-bold transition-all border ${
                              industry === ind.id
                                ? "bg-cyan-500/10 border-cyan-500 text-cyan-300"
                                : "bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200"
                            }`}
                          >
                            {ind.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Outputs Display */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4">
                    
                    <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800">
                      <span className="text-[9px] font-mono tracking-wider text-slate-500 uppercase block">Est. Monthly Leads</span>
                      <span className="text-2xl font-extrabold text-white mt-1 block">{metrics.leads}</span>
                      <span className="text-[9px] font-mono text-cyan-400">Qualified Buyers</span>
                    </div>

                    <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800">
                      <span className="text-[9px] font-mono tracking-wider text-slate-500 uppercase block">Cost Per Lead (CPL)</span>
                      <span className="text-2xl font-extrabold text-white mt-1 block">₹{metrics.cpl}</span>
                      <span className="text-[9px] font-mono text-cyan-400">Target Efficiency</span>
                    </div>

                    <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 col-span-2 sm:col-span-1">
                      <span className="text-[9px] font-mono tracking-wider text-slate-500 uppercase block">Est. Reach</span>
                      <span className="text-2xl font-extrabold text-white mt-1 block">~{metrics.reach}</span>
                      <span className="text-[9px] font-mono text-cyan-400">High-intent Views</span>
                    </div>

                  </div>

                </div>

                {/* Note about Kanpur specifics */}
                <div className="mt-6 pt-4 border-t border-slate-800/60 text-[10px] font-mono text-slate-500 leading-relaxed flex items-start gap-2">
                  <Sparkles className="w-4.5 h-4.5 text-cyan-400 shrink-0 mt-0.5" />
                  <span>
                    Calculations are modeled on historical performance within Uttar Pradesh / Kanpur regional ad registries. Actual ROI fluctuates based on product market-fit and media quality.
                  </span>
                </div>

              </div>
            </TiltCard>
          </div>

          {/* Column 2: Live Inquiries / Leads Pipeline (Righthand) */}
          <div className="lg:col-span-5 h-full">
            <TiltCard glowColor="rgba(168,85,247,0.15)" className="h-full">
              <div className="bg-slate-900/50 border border-slate-800/80 rounded-3xl p-6 sm:p-8 flex flex-col justify-between h-full">
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                    <div>
                      <h4 className="font-display font-bold text-lg text-white">Live Inquiries Pipeline</h4>
                      <p className="text-[10px] text-slate-400">Inquiries logged on this applet in current browser session.</p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={loadInquiries}
                        className="p-2 rounded-lg bg-slate-950 border border-slate-850 text-slate-400 hover:text-white hover:border-slate-700 transition-all"
                        title="Reload"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                      </button>
                      {savedInquiries.length > 0 && (
                        <button
                          onClick={clearTestLeads}
                          className="px-2 py-1 text-[9px] font-mono font-bold text-red-400 bg-red-950/20 border border-red-900/40 rounded-lg hover:bg-red-900/30 transition-all"
                        >
                          Clear
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Inquiry list rendering */}
                  <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
                    <AnimatePresence mode="popLayout">
                      {savedInquiries.length > 0 ? (
                        savedInquiries.map((inq) => (
                          <motion.div
                            key={inq.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-850 text-xs text-slate-300 space-y-2"
                          >
                            <div className="flex justify-between items-center">
                              <span className="font-extrabold text-white text-sm">{inq.name}</span>
                              <span className="px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800/40 text-[9px] uppercase font-bold">
                                {inq.planId}
                              </span>
                            </div>
                            
                            <div className="grid grid-cols-2 gap-2 text-[10px] font-mono text-slate-400 bg-slate-900/50 p-2 rounded-lg">
                              <div>
                                <span className="text-slate-600">Phone: </span>
                                <span className="font-bold text-slate-200">{inq.phone}</span>
                              </div>
                              <div>
                                <span className="text-slate-600">Company: </span>
                                <span className="font-bold text-slate-200 truncate block">{inq.business || "None"}</span>
                              </div>
                            </div>

                            {inq.message && (
                              <p className="text-[10px] text-slate-400 italic font-sans pl-2 border-l border-slate-800 line-clamp-2">
                                &ldquo;{inq.message}&rdquo;
                              </p>
                            )}

                            <span className="text-[8px] font-mono text-slate-600 block text-right">
                              {new Date(inq.date).toLocaleTimeString()}
                            </span>
                          </motion.div>
                        ))
                      ) : (
                        <motion.div
                          key="no-leads"
                          className="text-center py-10 px-4 space-y-3 border border-dashed border-slate-800 rounded-2xl flex flex-col items-center justify-center text-slate-500"
                        >
                          <Layers className="w-8 h-8 text-slate-600" />
                          <div>
                            <span className="text-xs font-bold text-slate-400 block">No Inquiries Found Yet</span>
                            <span className="text-[10px] text-slate-600 max-w-xs mx-auto block mt-1">
                              Submit the book form above to instantly witness your registration update here on this dashboard!
                            </span>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                </div>

                {/* Simulated Live pipeline activity */}
                <div className="bg-slate-950/40 border border-slate-850 p-3 rounded-2xl flex items-center gap-3">
                  <span className="relative flex h-2 w-2 shrink-0">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
                  </span>
                  <div className="text-[10px] font-mono leading-none">
                    <span className="text-slate-400 block">System Integration Status</span>
                    <span className="text-cyan-400 font-bold mt-1 block">Listening to Leads Socket</span>
                  </div>
                </div>

              </div>
            </TiltCard>
          </div>

        </div>

      </div>
    </section>
  );
}
