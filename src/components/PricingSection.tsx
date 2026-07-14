import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Check, Sparkles, AlertCircle, ShoppingBag, ArrowRight, PhoneCall, CheckCircle2 } from "lucide-react";
import { Plan } from "../types";
import TiltCard from "./TiltCard";

interface PricingSectionProps {
  onSelectPlan: (plan: Plan) => void;
}

const PLANS: Plan[] = [
  {
    id: "starter",
    name: "Starter Spark",
    price: 6999,
    period: "month",
    tag: "Social Presence",
    badge: "Startup Friendly",
    description: "Perfect for local Kanpur startups looking to establish an elegant, consistent presence online.",
    features: [
      "1 Custom Cinematographic Reel per month",
      "8 Custom Branded Photo/Static Posts",
      "Full Social Media Account Setup & Auditing",
      "Captions & Keyword-rich Hashtag Strategy",
      "Account Handling (Instagram, Facebook)",
      "Monthly Growth Analytics Report",
    ],
  },
  {
    id: "pro",
    name: "Professional Orbit",
    price: 11999,
    period: "month",
    tag: "Brand Acceleration",
    badge: "Most Popular",
    popular: true,
    description: "Designed for scaling brands requiring multi-channel social growth and active website support.",
    features: [
      "2 Custom High-Engagement Reels per month",
      "16 Highly Polished Graphic/Photo Posts",
      "All Social Media Account Handling (IG, FB, LinkedIn)",
      "Active Community Management & Comment Moderation",
      "Comprehensive Monthly Strategy Sync Call",
      "Website Management (Content Updates, Daily Backups)",
      "Priority 24/7 Slack / WhatsApp Support",
    ],
  },
  {
    id: "advance",
    name: "Advance Orbit Premium",
    price: 19999,
    period: "month",
    tag: "Digital Supremacy",
    badge: "Hyper Growth",
    description: "A comprehensive digital ecosystem including a responsive business website, basic utility application, and ad campaigns.",
    features: [
      "Fully Custom Business Website (Responsive, Modern)",
      "Basic Utility Android/PWA Application",
      "4 Cinematic Reels + 16 Custom Posts per month",
      "Complete Social Media Growth Blueprint",
      "Personalized 1-on-1 Strategic Guidance (2 hrs/week)",
      "All-Inclusive Website Management & Security Patching",
      "Meta Ads Boost Plan (Ad Copywriting, Pixel Setup, Tracking)",
    ],
  },
  {
    id: "handover",
    name: "Complete Handover Suite",
    price: 49999,
    period: "month",
    tag: "Enterprise Dominance",
    badge: "Full Inbound Engine",
    description: "The ultimate marketing division. We build your systems, drive qualified high-value leads, and set up your permanent digital infrastructure.",
    features: [
      "Done-For-You Lead Generation System (Guaranteed Funnel)",
      "High-Fidelity Web App + Advance Android App",
      "4 Ultra-HD Promotional Reels + 16 Premium Graphic Posts",
      "Full Suite Social Media Autopilot & Strategy Handling",
      "Ongoing 1-on-1 CMO-Level Marketing Consultations",
      "Advanced Web/App Hosting, Maintenance & Premium CDN",
      "Meta, Google & LinkedIn Ads Boost Plans (Full optimization)",
      "Complete Sales Script & CRM Handover Playbook",
    ],
  },
];

export default function PricingSection({ onSelectPlan }: PricingSectionProps) {
  const [selectedPlanId, setSelectedPlanId] = useState<string>("pro");

  return (
    <section id="pricing" className="relative py-24 px-4 sm:px-6 lg:px-8 bg-slate-950 overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-cyan-950/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-96 h-96 rounded-full bg-purple-950/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-950/40 border border-cyan-800/40 text-cyan-400 font-mono text-xs uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5" /> Orbit Growth Plans
          </div>
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl text-white tracking-tight leading-tight">
            Transparent Pricing. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-purple-400">
              Fuelled by Real Results.
            </span>
          </h2>
          <p className="mt-4 text-slate-400 text-lg">
            Choose the perfect launching pad for your business. No hidden fees, cancel or upgrade anytime.
          </p>
        </div>

        {/* Pricing Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {PLANS.map((plan) => {
            const isSelected = selectedPlanId === plan.id;
            return (
              <TiltCard
                key={plan.id}
                glowColor={plan.popular ? "rgba(6,182,212,0.3)" : "rgba(148,163,184,0.1)"}
                className="h-full"
              >
                <div
                  onClick={() => setSelectedPlanId(plan.id)}
                  className={`relative flex flex-col h-full rounded-2xl p-6 cursor-pointer border transition-all duration-300 select-none h-full ${
                    plan.popular
                      ? "bg-slate-900/90 border-cyan-500/80 shadow-[0_0_30px_rgba(6,182,212,0.15)]"
                      : "bg-slate-900/40 border-slate-800/60 hover:border-slate-700/80"
                  }`}
                  style={{
                    transformStyle: "preserve-3d",
                  }}
                >
                  {/* Popular Badge */}
                  {plan.badge && (
                    <div className={`absolute -top-3.5 left-6 px-3 py-1 rounded-full text-[10px] font-mono tracking-wider font-semibold uppercase shadow-lg ${
                      plan.popular 
                        ? "bg-cyan-500 text-slate-950" 
                        : "bg-slate-800 text-cyan-400 border border-slate-700"
                    }`}>
                      {plan.badge}
                    </div>
                  )}

                  {/* Card Header */}
                  <div className="mb-6">
                    <span className="text-xs font-mono tracking-widest text-slate-400 uppercase">
                      {plan.tag}
                    </span>
                    <h3 className="text-xl font-bold font-display text-white mt-1">
                      {plan.name}
                    </h3>
                    <p className="text-xs text-slate-400 mt-2 line-clamp-2 h-10">
                      {plan.description}
                    </p>
                  </div>

                  {/* Price Display */}
                  <div className="mb-6 pb-6 border-b border-slate-800/80">
                    <div className="flex items-baseline gap-1">
                      <span className="text-slate-400 text-xl font-bold">₹</span>
                      <span className="text-4xl font-extrabold text-white tracking-tight">
                        {plan.price.toLocaleString("en-IN")}
                      </span>
                      <span className="text-slate-400 text-xs">/{plan.period}</span>
                    </div>
                    <span className="text-[10px] font-mono text-cyan-400/80 mt-1 block">
                      ~ ${(Math.round(plan.price / 83)).toLocaleString()} USD / month
                    </span>
                  </div>

                  {/* Features List */}
                  <div className="flex-grow space-y-3 mb-8">
                    {plan.features.map((feature, i) => (
                      <div key={i} className="flex items-start gap-2.5">
                        <div className="mt-1 flex-shrink-0">
                          <CheckCircle2 className={`w-4 h-4 ${plan.popular ? "text-cyan-400" : "text-slate-500"}`} />
                        </div>
                        <span className="text-xs text-slate-300 leading-relaxed font-sans">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Action Button */}
                  <button
                    id={`btn-plan-${plan.id}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectPlan(plan);
                    }}
                    className={`w-full py-3 rounded-xl font-bold text-xs tracking-wider uppercase transition-all duration-300 flex items-center justify-center gap-2 mt-auto ${
                      plan.popular
                        ? "bg-gradient-to-r from-cyan-500 to-sky-500 text-slate-950 hover:opacity-90 shadow-[0_4px_15px_rgba(6,182,212,0.3)]"
                        : "bg-slate-800 text-slate-200 hover:bg-slate-700"
                    }`}
                  >
                    Configure Launch <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </TiltCard>
            );
          })}
        </div>

        {/* Customized Agency Promise */}
        <div className="mt-16 bg-slate-900/30 border border-slate-800/80 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-xl bg-cyan-950/40 border border-cyan-800/50 text-cyan-400">
              <AlertCircle className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-display font-bold text-lg text-white">Need a Tailored Flight Path?</h4>
              <p className="text-sm text-slate-400 mt-1 max-w-xl">
                We custom design marketing blueprints specifically around your unique product requirements, monthly content cycles, and regional target demography.
              </p>
            </div>
          </div>
          <a
            href="tel:8004651041"
            className="flex-shrink-0 flex items-center gap-2.5 px-6 py-3.5 bg-slate-850 hover:bg-slate-800 border border-slate-700/80 rounded-xl text-slate-100 font-bold text-xs tracking-wider uppercase transition-all duration-300"
          >
            <PhoneCall className="w-4 h-4 text-cyan-400 animate-bounce" /> Call Direct: 8004651041
          </a>
        </div>
      </div>
    </section>
  );
}
