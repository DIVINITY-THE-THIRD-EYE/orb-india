import React from "react";
import { Star, Quote, Sparkles } from "lucide-react";

const TESTIMONIALS = [
  {
    id: "t1",
    name: "Amit Tripathi",
    role: "Proprietor",
    company: "Swaroop Sweets, Kanpur",
    content: "Digital Orbit completely revamped our digital assets. Their cinema-grade sweets promotional reels generated over 120k organic views inside Kanpur in just 14 days. Amazing visual team!",
    rating: 5,
    avatarText: "AT",
  },
  {
    id: "t2",
    name: "Dr. Ritu Kapoor",
    role: "Founder",
    company: "Kapoor Dental, Civil Lines",
    content: "We wasted thousands on traditional newspaper inserts. Digital Orbit designed a direct-response ad campaign targeting high-income Kanpur pockets. We captured 48 high-ticket implant leads in 30 days.",
    rating: 5,
    avatarText: "RK",
  },
  {
    id: "t3",
    name: "Vikram Chhabra",
    role: "Director",
    company: "UP Textile Hub",
    content: "Stepping ahead with their Advance Orbit package was the best decision. We got a lightning-fast responsive catalog website and a custom utility app that has completely streamlined our merchant bookings.",
    rating: 5,
    avatarText: "VC",
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-slate-950 relative overflow-hidden border-t border-slate-900">
      
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] bg-purple-950/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-950/40 border border-purple-800/40 text-purple-400 font-mono text-xs uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5" /> Client Trajectories
          </div>
          <h2 className="font-display font-extrabold text-4xl text-white tracking-tight">
            Loved by Local Icons. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-300 to-cyan-400">
              Trusted Across UP.
            </span>
          </h2>
          <p className="mt-4 text-slate-400 text-sm max-w-lg mx-auto">
            Read how businesses in Civil Lines, Swaroop Nagar, and greater Kanpur launched their digital channels with us.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800/80 flex flex-col justify-between relative hover:border-slate-700/80 transition-all duration-300 group"
            >
              {/* Quote Mark Decoration */}
              <Quote className="absolute top-6 right-6 w-12 h-12 text-slate-800/20 group-hover:text-cyan-500/10 transition-all pointer-events-none" />

              <div className="space-y-4">
                {/* Rating */}
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                <p className="text-xs text-slate-300 leading-relaxed italic font-sans">
                  &ldquo;{t.content}&rdquo;
                </p>
              </div>

              {/* Author Details */}
              <div className="mt-6 pt-6 border-t border-slate-800/60 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500/20 to-purple-500/20 border border-slate-700/80 flex items-center justify-center text-xs font-bold text-white font-display">
                  {t.avatarText}
                </div>
                <div>
                  <span className="text-xs font-bold text-white block">{t.name}</span>
                  <span className="text-[10px] text-slate-400 font-mono block">
                    {t.role} • <strong className="text-cyan-400/90 font-medium">{t.company}</strong>
                  </span>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
