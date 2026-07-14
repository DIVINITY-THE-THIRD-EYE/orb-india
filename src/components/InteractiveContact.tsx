import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Phone, MapPin, Send, CheckCircle, Sparkles, Building, Briefcase, Calendar, MessageSquare, ClipboardCheck } from "lucide-react";
import { Plan } from "../types";

interface InteractiveContactProps {
  selectedPlan: Plan | null;
  onClearPlan: () => void;
}

export default function InteractiveContact({ selectedPlan, onClearPlan }: InteractiveContactProps) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    business: "",
    planId: selectedPlan ? selectedPlan.id : "pro",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Synchronize chosen plan from props if it changes
  React.useEffect(() => {
    if (selectedPlan) {
      setFormData((prev) => ({ ...prev, planId: selectedPlan.id }));
    }
  }, [selectedPlan]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert("Please enter at least your Name and Contact Number.");
      return;
    }

    setIsSubmitting(true);
    // Simulate real database or service endpoint call beautifully
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      
      // Save locally to localStorage so user can see they did it
      const savedleads = JSON.parse(localStorage.getItem("digital_orbit_leads") || "[]");
      savedleads.push({
        ...formData,
        date: new Date().toISOString(),
        id: Math.random().toString(36).substr(2, 9),
      });
      localStorage.setItem("digital_orbit_leads", JSON.stringify(savedleads));
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-950 relative overflow-hidden border-t border-slate-900">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-950/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Panel: Contact information & Kanpur Office Details */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-950/40 border border-cyan-800/40 text-cyan-400 font-mono text-xs uppercase tracking-widest mb-4">
                <Sparkles className="w-3.5 h-3.5" /> Orbit HQ Kanpur
              </div>
              <h2 className="font-display font-extrabold text-4xl text-white tracking-tight leading-tight">
                Let&apos;s Build Your <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-purple-400">
                  Digital Empire
                </span>
              </h2>
              <p className="mt-4 text-slate-400 text-sm leading-relaxed">
                Connect with Kanpur’s premier media generation and digital marketing squad. We do not just run ads—we build sustainable pipelines of local and national consumer traffic.
              </p>
            </div>

            {/* Direct Details Card */}
            <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800/80 space-y-6">
              
              {/* Phone Detail */}
              <a
                href="tel:8004651041"
                className="flex items-start gap-4 p-3 rounded-xl hover:bg-slate-800/30 border border-transparent hover:border-slate-800/60 transition-all group"
              >
                <div className="p-3 rounded-xl bg-cyan-950/50 border border-cyan-800/50 text-cyan-400 group-hover:bg-cyan-500 group-hover:text-slate-950 transition-all">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono tracking-widest text-slate-400 uppercase">Call / WhatsApp HQ</span>
                  <p className="text-base font-bold text-white mt-0.5 group-hover:text-cyan-400 transition-all">+91 8004651041</p>
                  <p className="text-[10px] text-slate-500 font-mono">Available 10:00 AM - 8:00 PM IST</p>
                </div>
              </a>

              {/* Address Detail */}
              <div className="flex items-start gap-4 p-3 rounded-xl border border-transparent">
                <div className="p-3 rounded-xl bg-purple-950/50 border border-purple-800/50 text-purple-400">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono tracking-widest text-slate-400 uppercase">Agency Office</span>
                  <p className="text-base font-bold text-white mt-0.5">Civil Lines, Kanpur</p>
                  <p className="text-[10px] text-slate-500 font-mono">Uttar Pradesh, India (208001)</p>
                </div>
              </div>

              {/* Years of Service badge */}
              <div className="flex items-start gap-4 p-3 rounded-xl border border-transparent">
                <div className="p-3 rounded-xl bg-amber-950/50 border border-amber-850/50 text-amber-400">
                  <Building className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono tracking-widest text-slate-400 uppercase">Company Heritage</span>
                  <p className="text-base font-bold text-white mt-0.5">2 Years of Media Growth</p>
                  <p className="text-[10px] text-slate-500 font-mono">Full-service digital launching pad</p>
                </div>
              </div>

            </div>

            {/* Simulated interactive minimalist Map layout */}
            <div className="relative w-full h-44 rounded-2xl bg-slate-900 border border-slate-800/80 overflow-hidden flex items-center justify-center">
              <div className="absolute inset-0 opacity-25 bg-[radial-gradient(#1e293b_1.5px,transparent_1.5px)] [background-size:16px_16px]" />
              <div className="absolute w-2.5 h-2.5 bg-cyan-400 rounded-full animate-ping" />
              <div className="absolute w-3 h-3 bg-cyan-500 rounded-full border-2 border-slate-900" />
              <div className="absolute mt-10 px-3 py-1 bg-slate-950 border border-slate-800 rounded-lg text-[10px] font-mono font-bold tracking-wider uppercase text-cyan-400">
                Civil Lines, Kanpur
              </div>
            </div>

          </div>

          {/* Right Panel: Beautiful Interactive Lead Form */}
          <div className="lg:col-span-7">
            <div className="bg-slate-900/50 border border-slate-800/80 rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.form
                    key="lead-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-6"
                  >
                    <div className="border-b border-slate-800 pb-4 mb-2 flex items-center justify-between">
                      <div>
                        <h3 className="text-xl font-bold font-display text-white">Orbit Strategy Booking</h3>
                        <p className="text-xs text-slate-400">Fill in your business details for a custom execution roadmap.</p>
                      </div>
                      <ClipboardCheck className="w-5 h-5 text-cyan-400" />
                    </div>

                    {/* Pre-selected plan banner notification */}
                    {selectedPlan && (
                      <motion.div
                        initial={{ scale: 0.95, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="p-3 rounded-xl bg-cyan-950/30 border border-cyan-500/30 text-xs text-cyan-300 flex items-center justify-between"
                      >
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-white uppercase bg-cyan-500 text-slate-950 px-1.5 py-0.5 rounded text-[9px]">
                            {selectedPlan.name}
                          </span>
                          <span>Pre-selected for booking</span>
                        </div>
                        <button
                          type="button"
                          onClick={onClearPlan}
                          className="text-[10px] underline hover:text-white transition-all"
                        >
                          Change
                        </button>
                      </motion.div>
                    )}

                    {/* Fields */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-mono tracking-widest text-slate-400 uppercase mb-1.5">
                          Your Name <span className="text-cyan-400">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="e.g. Rahul Mishra"
                          className="w-full bg-slate-950 border border-slate-800 hover:border-slate-700 focus:border-cyan-500 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-600 outline-none transition-all duration-250"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-mono tracking-widest text-slate-400 uppercase mb-1.5">
                          Contact Number <span className="text-cyan-400">*</span>
                        </label>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="e.g. +91 8004651041"
                          className="w-full bg-slate-950 border border-slate-800 hover:border-slate-700 focus:border-cyan-500 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-600 outline-none transition-all duration-250"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-mono tracking-widest text-slate-400 uppercase mb-1.5">
                          Company / Business Name
                        </label>
                        <input
                          type="text"
                          value={formData.business}
                          onChange={(e) => setFormData({ ...formData, business: e.target.value })}
                          placeholder="e.g. Swaroop Sweets Kanpur"
                          className="w-full bg-slate-950 border border-slate-800 hover:border-slate-700 focus:border-cyan-500 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-600 outline-none transition-all duration-250"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-mono tracking-widest text-slate-400 uppercase mb-1.5">
                          Select Orbit Plan
                        </label>
                        <select
                          value={formData.planId}
                          onChange={(e) => setFormData({ ...formData, planId: e.target.value })}
                          className="w-full bg-slate-950 border border-slate-800 hover:border-slate-700 focus:border-cyan-500 rounded-xl px-4 py-3 text-xs text-white outline-none transition-all duration-250"
                        >
                          <option value="starter">Starter Spark Plan (₹6,999/mo)</option>
                          <option value="pro">Professional Orbit Plan (₹11,999/mo)</option>
                          <option value="advance">Advance Orbit Premium (₹19,999/mo)</option>
                          <option value="handover">Complete Handover Suite (₹49,999/mo)</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono tracking-widest text-slate-400 uppercase mb-1.5">
                        Tell Us About Your Goals
                      </label>
                      <textarea
                        rows={3}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="State your business goals, what services you want to launch, or any query about our media capabilities..."
                        className="w-full bg-slate-950 border border-slate-800 hover:border-slate-700 focus:border-cyan-500 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-600 outline-none transition-all duration-250 resize-none"
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      id="btn-submit-lead"
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 rounded-xl font-bold text-xs tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-purple-500 text-white hover:opacity-95 shadow-[0_4px_15px_rgba(6,182,212,0.2)] disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                          Scheduling Launch Orbit...
                        </>
                      ) : (
                        <>
                          Request Free Strategy Call <Send className="w-3.5 h-3.5" />
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success-container"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-center py-12 px-4 space-y-6 flex flex-col items-center justify-center"
                  >
                    <div className="w-16 h-16 rounded-full bg-cyan-950 border-2 border-cyan-500 flex items-center justify-center text-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.4)]">
                      <CheckCircle className="w-8 h-8" />
                    </div>
                    
                    <div className="space-y-2">
                      <h3 className="font-display font-extrabold text-2xl text-white">Orbit Request Locked In!</h3>
                      <p className="text-sm text-slate-300 max-w-md mx-auto">
                        Thank you, <span className="text-cyan-400 font-bold">{formData.name}</span>! Our Kanpur-based digital launch engineers will analyze your brand and call you on <span className="text-cyan-400 font-bold">{formData.phone}</span> within 2 hours.
                      </p>
                    </div>

                    <div className="p-4 rounded-xl bg-slate-950 border border-slate-850 text-[11px] font-mono text-slate-400 max-w-sm w-full">
                      <div className="flex justify-between border-b border-slate-900 pb-1.5 mb-1.5">
                        <span>Lead Status:</span>
                        <span className="text-emerald-400 font-bold">Active Connection</span>
                      </div>
                      <div className="flex justify-between border-b border-slate-900 pb-1.5 mb-1.5">
                        <span>Selected Plan:</span>
                        <span className="text-cyan-400 font-bold uppercase">{formData.planId}</span>
                      </div>
                      <p className="text-left leading-normal text-slate-500 text-[10px]">
                        Alternatively, skip the wait and connect with our account director directly at <strong>+91 8004651041</strong>.
                      </p>
                    </div>

                    <div className="flex gap-4">
                      <button
                        onClick={() => {
                          setIsSubmitted(false);
                          onClearPlan();
                        }}
                        className="px-6 py-2.5 bg-slate-800 hover:bg-slate-700 rounded-lg text-[10px] font-bold tracking-wider uppercase text-slate-300 transition-all"
                      >
                        Submit Another Inquiry
                      </button>
                      <a
                        href={`https://wa.me/918004651041?text=Hi%20Digital%20Orbit%20India,%20I%20just%20submitted%20a%20request%20on%20your%20website%20under%20the%20name%20${encodeURIComponent(formData.name)}.`}
                        target="_blank"
                        rel="noreferrer"
                        className="px-6 py-2.5 bg-cyan-500 hover:bg-cyan-400 rounded-lg text-[10px] font-bold tracking-wider uppercase text-slate-950 transition-all flex items-center gap-1.5"
                      >
                        Ping WhatsApp
                      </a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
