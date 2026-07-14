import React, { useState } from "react";
import Hero from "./components/Hero";
import AboutSection from "./components/AboutSection";
import MediaShowcase from "./components/MediaShowcase";
import ServiceOrbitSystem from "./components/ServiceOrbitSystem";
import LeadAnalyticsDashboard from "./components/LeadAnalyticsDashboard";
import PricingSection from "./components/PricingSection";
import Testimonials from "./components/Testimonials";
import InteractiveContact from "./components/InteractiveContact";
import { Plan } from "./types";
import { Sparkles, Menu, X, Phone, MapPin, ExternalLink, ShieldCheck, Mail, ArrowUp } from "lucide-react";

export default function App() {
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSelectPlan = (plan: Plan) => {
    setSelectedPlan(plan);
    // Smooth scroll to contact form
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleClearPlan = () => {
    setSelectedPlan(null);
  };

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
      
      {/* Floating Glassmorphic Header */}
      <header className="fixed top-0 inset-x-0 h-16 bg-slate-950/80 backdrop-blur-md border-b border-slate-900/80 z-50 px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Brand Identity / Left */}
        <div 
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} 
          className="flex items-center gap-2.5 cursor-pointer select-none group"
        >
          {/* Glowing dot represent orbiting */}
          <div className="relative w-7 h-7 rounded-full bg-slate-900 border border-cyan-500/40 flex items-center justify-center text-[10px] font-bold text-cyan-400 group-hover:border-cyan-400 group-hover:text-white transition-all shadow-[0_0_10px_rgba(6,182,212,0.15)] overflow-hidden">
            <span className="absolute inset-0 bg-gradient-to-tr from-cyan-500/10 to-purple-500/10" />
            DO
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-xs font-mono font-bold tracking-widest text-slate-400 group-hover:text-slate-200 transition-all uppercase">
              Digital Orbit
            </span>
            <span className="text-[9px] font-mono text-cyan-500 tracking-[0.25em] uppercase font-bold mt-0.5">
              India
            </span>
          </div>
        </div>

        {/* Mid Navigation - Desktop */}
        <nav className="hidden md:flex items-center gap-7 text-xs font-mono tracking-wider text-slate-400">
          <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="hover:text-cyan-400 transition-colors uppercase">
            Home
          </button>
          <button onClick={() => scrollToSection("about")} className="hover:text-cyan-400 transition-colors uppercase">
            Our Story
          </button>
          <button onClick={() => scrollToSection("showcase")} className="hover:text-cyan-400 transition-colors uppercase">
            Showcase
          </button>
          <button onClick={() => scrollToSection("analytics")} className="hover:text-cyan-400 transition-colors uppercase">
            ROI Sandbox
          </button>
          <button onClick={() => scrollToSection("pricing")} className="hover:text-cyan-400 transition-colors uppercase">
            Growth Plans
          </button>
        </nav>

        {/* Action Button - Desktop */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href="tel:8004651041"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-[10px] font-mono text-slate-300 hover:text-white hover:border-slate-700 transition-all"
          >
            <Phone className="w-3.5 h-3.5 text-cyan-400 animate-pulse" /> 8004651041
          </a>
          <button
            onClick={() => scrollToSection("contact")}
            className="px-4 py-2 rounded-lg bg-cyan-500 text-slate-950 text-xs font-bold font-mono tracking-wider hover:bg-cyan-400 transition-colors uppercase shadow-[0_2px_10px_rgba(6,182,212,0.2)]"
          >
            Book Strategy Audit
          </button>
        </div>

        {/* Burger Button - Mobile */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-lg bg-slate-900 border border-slate-850 text-slate-400 hover:text-white"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

      </header>

      {/* Mobile Drawer menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-slate-950/98 z-40 pt-20 px-6 space-y-6 flex flex-col justify-between pb-10">
          <nav className="flex flex-col gap-5 text-sm font-mono tracking-widest text-slate-400">
            <button onClick={() => { window.scrollTo({ top: 0, behavior: "smooth" }); setMobileMenuOpen(false); }} className="text-left py-2 hover:text-cyan-400 transition-colors uppercase">
              Home
            </button>
            <button onClick={() => scrollToSection("about")} className="text-left py-2 hover:text-cyan-400 transition-colors uppercase">
              Our Story
            </button>
            <button onClick={() => scrollToSection("showcase")} className="text-left py-2 hover:text-cyan-400 transition-colors uppercase">
              Showcase
            </button>
            <button onClick={() => scrollToSection("analytics")} className="text-left py-2 hover:text-cyan-400 transition-colors uppercase">
              ROI Sandbox
            </button>
            <button onClick={() => scrollToSection("pricing")} className="text-left py-2 hover:text-cyan-400 transition-colors uppercase">
              Growth Plans
            </button>
            <button onClick={() => scrollToSection("contact")} className="text-left py-2 hover:text-cyan-400 transition-colors uppercase text-cyan-400">
              Book Audit
            </button>
          </nav>

          <div className="space-y-4">
            <a
              href="tel:8004651041"
              className="flex items-center justify-center gap-2 p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs font-mono text-slate-300"
            >
              <Phone className="w-4 h-4 text-cyan-400 animate-pulse" /> Call Direct: 8004651041
            </a>
            <div className="text-center text-[10px] font-mono text-slate-600">
              Civil Lines, Kanpur • Digital Orbit India
            </div>
          </div>
        </div>
      )}

      {/* Main Content Sections */}
      <main className="flex-grow">
        
        {/* Hero Section */}
        <Hero 
          onScrollToPricing={() => scrollToSection("pricing")} 
          onScrollToContact={() => scrollToSection("contact")} 
        />

        {/* Our Story / About Section */}
        <AboutSection />

        {/* Media Showcase Section */}
        <MediaShowcase />

        {/* Interactive 3D Service Orbit Cosmic System */}
        <ServiceOrbitSystem />

        {/* ROI Sandbox Analytics Section */}
        <LeadAnalyticsDashboard />

        {/* Pricing Comparison Section */}
        <PricingSection onSelectPlan={handleSelectPlan} />

        {/* Localized Testimonial Section */}
        <Testimonials />

        {/* Interactive Booking / Contact Form Section */}
        <InteractiveContact selectedPlan={selectedPlan} onClearPlan={handleClearPlan} />

      </main>

      {/* Aesthetic Footer */}
      <footer className="bg-slate-950 border-t border-slate-900/80 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          
          {/* Left Brand info */}
          <div className="text-center md:text-left space-y-3">
            <div className="flex items-center justify-center md:justify-start gap-2.5">
              <div className="w-6 h-6 rounded-full bg-slate-900 border border-cyan-500/40 flex items-center justify-center text-[9px] font-bold text-cyan-400">
                DO
              </div>
              <span className="font-display font-extrabold text-sm tracking-widest text-white uppercase">
                Digital Orbit India
              </span>
            </div>
            <p className="text-xs text-slate-500 max-w-sm">
              Premium media generation and high-ROI digital marketing frameworks. Based in Civil Lines, Kanpur, launching brands nationwide.
            </p>
          </div>

          {/* Right Direct Links & Details */}
          <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-12 text-xs font-mono text-slate-500">
            
            <div className="flex flex-col items-center sm:items-start gap-1">
              <span className="text-[9px] text-slate-600 uppercase tracking-widest font-bold">Office Address</span>
              <div className="flex items-center gap-1.5 text-slate-400 font-sans text-xs">
                <MapPin className="w-3.5 h-3.5 text-cyan-500/60" />
                <span>Civil Lines, Kanpur, UP, IN</span>
              </div>
            </div>

            <div className="flex flex-col items-center sm:items-start gap-1">
              <span className="text-[9px] text-slate-600 uppercase tracking-widest font-bold">Direct Hotline</span>
              <a href="tel:8004651041" className="flex items-center gap-1.5 text-slate-400 hover:text-cyan-400 transition-colors font-bold">
                <Phone className="w-3.5 h-3.5 text-cyan-400" />
                <span>8004651041</span>
              </a>
            </div>

            <div className="flex flex-col items-center sm:items-start gap-1">
              <span className="text-[9px] text-slate-600 uppercase tracking-widest font-bold">Operational Status</span>
              <div className="flex items-center gap-1.5 text-emerald-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>Active 2026 Fleet</span>
              </div>
            </div>

          </div>

        </div>

        {/* Sub-footer copyright / credentials */}
        <div className="max-w-7xl mx-auto mt-8 pt-8 border-t border-slate-900/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] font-mono text-slate-600">
          <p>© 2026 Digital Orbit India. All rights reserved.</p>
          <div className="flex gap-4">
            <span>Connect. Accelerate. Innovate.</span>
          </div>
        </div>

      </footer>

    </div>
  );
}
