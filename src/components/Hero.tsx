import React from 'react';
import { ArrowDownRight, Calendar, ShieldCheck, Wifi, Sparkles, MapPin, CheckCircle2 } from 'lucide-react';

interface HeroProps {
  onOpenBooking: () => void;
  onOpenTour: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking, onOpenTour }) => {
  return (
    <section className="relative pt-10 pb-16 lg:pt-16 lg:pb-24 border-b border-[#E2DDD3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Top Badges & Context */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FAF8F5] border border-[#E2DDD3] text-xs font-mono-tech text-[#2B2620]">
            <span className="w-2 h-2 rounded-full bg-[#D97706]"></span>
            <span>RESTORED 1924 BRASS FOUNDRY • DISTRICT 4</span>
          </div>

          <div className="flex items-center gap-6 text-xs font-mono-tech text-[#6B6358]">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#D97706]" />
              STC 54 Acoustic Rating
            </span>
            <span className="hidden sm:flex items-center gap-1.5">
              <Wifi className="w-4 h-4 text-[#D97706]" />
              Symmetrical 1Gbps Fiber
            </span>
          </div>
        </div>

        {/* Asymmetric Hero Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
          
          {/* Main Headline & Description Column (7 Cols) */}
          <div className="lg:col-span-7 space-y-6">
            <h1 className="font-serif-display text-4xl sm:text-5xl lg:text-6xl tracking-tight text-[#2B2620] leading-[1.08]">
              A workspace built for <span className="italic text-[#D97706]">uninterrupted focus</span>, solid oak, and natural light.
            </h1>

            <p className="text-base sm:text-lg text-[#6B6358] max-w-2xl font-sans-body leading-relaxed">
              We repurposed a 1920s Pacific industrial brass foundry into an architectural workspace. Engineered with soundproof acoustic telephone booths, Herman Miller ergonomics, gigabit fiber redundancy, and single-origin coffee.
            </p>

            {/* Quick Spec Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2 pb-4">
              <div className="p-3 bg-[#FAF8F5] border border-[#E2DDD3] rounded">
                <div className="font-mono-tech text-xl font-bold text-[#2B2620]">18 FT</div>
                <div className="text-xs text-[#8F877B] font-sans-body">Factory Ceilings</div>
              </div>
              <div className="p-3 bg-[#FAF8F5] border border-[#E2DDD3] rounded">
                <div className="font-mono-tech text-xl font-bold text-[#2B2620]">35 dB</div>
                <div className="text-xs text-[#8F877B] font-sans-body">Quiet Pod STC 54</div>
              </div>
              <div className="p-3 bg-[#FAF8F5] border border-[#E2DDD3] rounded">
                <div className="font-mono-tech text-xl font-bold text-[#2B2620]">100%</div>
                <div className="text-xs text-[#8F877B] font-sans-body">Pacific Oak Surfaces</div>
              </div>
              <div className="p-3 bg-[#FAF8F5] border border-[#E2DDD3] rounded">
                <div className="font-mono-tech text-xl font-bold text-[#D97706]">14 OPEN</div>
                <div className="text-xs text-[#8F877B] font-sans-body">Desks Left Today</div>
              </div>
            </div>

            {/* Primary Calls to Action */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <button
                onClick={onOpenBooking}
                className="px-6 py-3.5 bg-[#D97706] hover:bg-[#B45309] text-white font-mono-tech font-bold text-xs uppercase tracking-wider rounded shadow-md transition-all flex items-center justify-center gap-2 group"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Desk or Room</span>
                <ArrowDownRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform" />
              </button>

              <button
                onClick={onOpenTour}
                className="px-6 py-3.5 border border-[#2B2620] hover:bg-[#2B2620] hover:text-[#F3F1EC] text-[#2B2620] font-mono-tech font-bold text-xs uppercase tracking-wider rounded transition-all text-center"
              >
                Schedule Physical Tour
              </button>
            </div>

            {/* Real Feature Checks */}
            <div className="pt-4 flex flex-wrap gap-x-6 gap-y-2 text-xs text-[#6B6358] font-mono-tech">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#D97706]" />
                No 12-Month Lock-in
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#D97706]" />
                Instant Kisi Mobile App Key
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#D97706]" />
                Heart Coffee Roasters Included
              </span>
            </div>
          </div>

          {/* Featured Imagery Stack Column (5 Cols) */}
          <div className="lg:col-span-5 relative space-y-4">
            {/* Primary Main Photo */}
            <div className="relative rounded-lg overflow-hidden border border-[#E2DDD3] shadow-lg group">
              <img
                src="https://images.unsplash.com/photo-1527192491265-7e15c55b1ed2?q=80&w=1200&auto=format&fit=crop"
                alt="Foundry main mill floor with white oak desks, steel beam columns and warm natural arch light"
                className="w-full h-[360px] sm:h-[420px] object-cover group-hover:scale-[1.02] transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2B2620]/80 via-transparent to-transparent"></div>
              
              {/* Photo Caption Overlay */}
              <div className="absolute bottom-4 left-4 right-4 text-white p-4 bg-[#2B2620]/90 backdrop-blur-sm rounded border border-white/10 flex justify-between items-center">
                <div>
                  <div className="font-mono-tech text-xs text-[#D97706] font-bold uppercase tracking-wider">
                    Level 1 — The Mill Floor
                  </div>
                  <div className="font-sans-body text-xs text-[#E5E2DA] mt-0.5">
                    Solid Oregon White Oak Workbenches & North Arch Windows
                  </div>
                </div>
                <a
                  href="#floorplan"
                  className="text-xs font-mono-tech underline hover:text-[#D97706] text-white/90"
                >
                  View Floorplan
                </a>
              </div>
            </div>

            {/* Secondary Dual Vignettes */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-[#FAF8F5] rounded border border-[#E2DDD3] space-y-1">
                <div className="font-mono-tech text-xs text-[#8F877B] uppercase">Acoustics</div>
                <div className="font-serif-display text-lg text-[#2B2620]">Triple-Pane Glass</div>
                <p className="text-[11px] text-[#6B6358]">STC 54 rating keeps voice calls isolated and quiet.</p>
              </div>

              <div className="p-4 bg-[#FAF8F5] rounded border border-[#E2DDD3] space-y-1">
                <div className="font-mono-tech text-xs text-[#8F877B] uppercase">Coffee & Water</div>
                <div className="font-serif-display text-lg text-[#2B2620]">La Marzocco Bar</div>
                <p className="text-[11px] text-[#6B6358]">Heart Coffee single-origin roast & Oatly milk on tap.</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
