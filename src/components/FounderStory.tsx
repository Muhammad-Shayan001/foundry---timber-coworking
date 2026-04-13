import React from 'react';
import { Quote, Hammer, Sparkles, ShieldCheck, Compass, HeartHandshake } from 'lucide-react';

export const FounderStory: React.FC = () => {
  return (
    <section id="story" className="py-20 border-b border-[#E2DDD3] bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Asymmetric Founder Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Visual Historical Photo Collage (5 Cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="relative rounded-lg overflow-hidden border border-[#E2DDD3] shadow-md">
              <img
                src="https://images.unsplash.com/photo-1517502884422-41eaead166d4?q=80&w=1200&auto=format&fit=crop"
                alt="Foundry architectural restoration with original 1924 brass foundry brickwork and solid oak timber"
                className="w-full h-[380px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2B2620]/90 via-transparent to-transparent"></div>
              
              {/* Founder Tag Overlay */}
              <div className="absolute bottom-4 left-4 right-4 text-white p-4 bg-[#2B2620]/90 backdrop-blur-sm rounded border border-white/10">
                <div className="font-mono-tech text-xs text-[#D97706] font-bold uppercase tracking-wider">
                  FOUNDERS & ARCHITECTS
                </div>
                <div className="font-serif-display text-lg text-white mt-0.5">
                  Elena Rostova & Marcus Vance
                </div>
                <div className="text-[11px] text-[#C5BEB3] font-sans-body mt-1">
                  "We built the space we needed as architects: natural daylight, quiet phone booths, and real solid timber."
                </div>
              </div>
            </div>

            {/* Quick Historical Stats Grid */}
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="p-3 bg-[#F3F1EC] border border-[#E2DDD3] rounded">
                <div className="font-mono-tech text-lg font-bold text-[#2B2620]">1924</div>
                <div className="text-[10px] text-[#8F877B] font-mono-tech">Original Structure</div>
              </div>
              <div className="p-3 bg-[#F3F1EC] border border-[#E2DDD3] rounded">
                <div className="font-mono-tech text-lg font-bold text-[#2B2620]">2021</div>
                <div className="text-[10px] text-[#8F877B] font-mono-tech">Restoration Year</div>
              </div>
              <div className="p-3 bg-[#F3F1EC] border border-[#E2DDD3] rounded">
                <div className="font-mono-tech text-lg font-bold text-[#D97706]">STC 54</div>
                <div className="text-[10px] text-[#8F877B] font-mono-tech">Acoustic Spec</div>
              </div>
            </div>
          </div>

          {/* Right Column: Genuine Narrative Copy (7 Cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-mono-tech text-[#D97706] font-bold uppercase tracking-wider">
              <Hammer className="w-4 h-4 text-[#D97706]" />
              The 1924 Brass Foundry Story
            </div>

            <h2 className="font-serif-display text-3xl sm:text-4xl text-[#2B2620] leading-tight">
              "We got tired of cheap particle-board desks, hollow partition walls, and buzzing fluorescent lights."
            </h2>

            <div className="space-y-4 text-sm text-[#6B6358] font-sans-body leading-relaxed">
              <p>
                In 2021, when we set out to build Foundry & Timber, we bought a abandoned 12,000 sq ft brass casting foundry on 4th Street. The roof was leaking and the brick walls were blackened with soot, but the 18-foot clear-span ceiling arches and north-facing high-arch windows were irreplaceable.
              </p>

              <p>
                As an architect and industrial designer team, we made three strict construction rules:
              </p>

              <ul className="space-y-3 font-sans-body text-xs text-[#2B2620] pl-2 border-l-2 border-[#D97706]">
                <li className="flex items-start gap-2">
                  <span className="font-mono-tech font-bold text-[#D97706]">01.</span>
                  <span><strong>Solid White Oak, Never Veneer:</strong> Every workbench is milled from sustainable Pacific Northwest white oak so your arms rest on warm, natural grain rather than cold laminate.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-mono-tech font-bold text-[#D97706]">02.</span>
                  <span><strong>Acoustics Over Appearance:</strong> Glass walls look beautiful, but single-pane glass reflects sound like a drum. Every studio wall is double-glazed with STC 52 acoustic insulation so confidential investor calls stay confidential.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-mono-tech font-bold text-[#D97706]">03.</span>
                  <span><strong>Enterprise Fiber Infrastructure:</strong> Redundant 1Gbps fiber lines and dedicated subnet VLANs mean your build pipelines and video uploads never choke during peak afternoon hours.</span>
                </li>
              </ul>

              <p>
                Today, Foundry & Timber houses 60 independent software engineers, architects, founders, and creative directors who value craft, quiet spaces, and good coffee.
              </p>
            </div>

            {/* Signature Block */}
            <div className="pt-4 border-t border-[#E2DDD3] flex items-center justify-between">
              <div>
                <div className="font-serif-display text-xl text-[#2B2620]">
                  Elena Rostova & Marcus Vance
                </div>
                <div className="text-xs font-mono-tech text-[#8F877B]">
                  Co-Founders & Architectural Lead, Foundry & Timber
                </div>
              </div>
              <div className="px-3 py-1 bg-[#F3F1EC] rounded border border-[#E2DDD3] text-xs font-mono-tech text-[#2B2620]">
                District 4 • San Francisco
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
