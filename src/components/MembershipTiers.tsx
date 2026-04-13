import React, { useState } from 'react';
import { MEMBERSHIP_TIERS, MembershipTier } from '../data/membershipData';
import { Check, Sparkles, Clock, ShieldCheck, ArrowRight, HelpCircle } from 'lucide-react';

interface MembershipProps {
  onOpenTour: () => void;
  onOpenBooking: () => void;
}

export const MembershipTiers: React.FC<MembershipProps> = ({ onOpenTour, onOpenBooking }) => {
  const [isAnnual, setIsAnnual] = useState<boolean>(true);

  return (
    <section id="memberships" className="py-20 border-b border-[#E2DDD3] bg-concrete-grain">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-mono-tech text-[#D97706] font-bold uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-[#D97706]"></span>
            Transparent Membership Engineering
          </div>
          <h2 className="font-serif-display text-3xl sm:text-4xl text-[#2B2620]">
            Simple monthly access, zero hidden facilities fees
          </h2>
          <p className="text-sm text-[#6B6358] font-sans-body">
            Choose the membership tier that fits your workflow. All memberships include 1Gbps Fiber Wi-Fi, single-origin espresso, and keyless mobile entry.
          </p>

          {/* Billing Toggle Switch */}
          <div className="pt-4 flex items-center justify-center gap-4">
            <span className={`text-xs font-mono-tech ${!isAnnual ? 'font-bold text-[#2B2620]' : 'text-[#8F877B]'}`}>
              Month-to-Month
            </span>
            <button
              onClick={() => setIsAnnual(!isAnnual)}
              className="w-14 h-7 bg-[#2B2620] rounded-full p-1 relative transition-colors focus:outline-none"
              aria-label="Toggle annual vs monthly billing"
            >
              <div
                className={`w-5 h-5 bg-[#D97706] rounded-full transition-transform ${
                  isAnnual ? 'translate-x-7' : 'translate-x-0'
                }`}
              ></div>
            </button>
            <div className="flex items-center gap-1.5">
              <span className={`text-xs font-mono-tech ${isAnnual ? 'font-bold text-[#2B2620]' : 'text-[#8F877B]'}`}>
                Annual Commitment
              </span>
              <span className="px-2 py-0.5 bg-[#D97706]/10 text-[#D97706] text-[10px] font-mono-tech font-bold rounded border border-[#D97706]/30">
                SAVE 15%
              </span>
            </div>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {MEMBERSHIP_TIERS.map((tier) => {
            const displayPrice = isAnnual ? tier.annualMonthlyPrice : tier.monthlyPrice;

            return (
              <div
                key={tier.id}
                className={`rounded-lg p-6 flex flex-col justify-between border transition-all relative ${
                  tier.popular
                    ? 'bg-[#2B2620] text-[#F3F1EC] border-[#2B2620] shadow-xl scale-[1.02]'
                    : 'bg-[#FAF8F5] text-[#2B2620] border-[#E2DDD3] hover:border-[#2B2620]'
                }`}
              >
                {/* Popular Badge */}
                {tier.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-[#D97706] text-white text-[10px] font-mono-tech uppercase font-bold tracking-widest rounded-full shadow-md">
                    Most Popular Resident Tier
                  </div>
                )}

                <div>
                  {/* Header */}
                  <div className="border-b border-[#E2DDD3]/40 pb-4 mb-4">
                    <div className="text-xs font-mono-tech uppercase text-[#8F877B] font-semibold">
                      {tier.idealFor}
                    </div>
                    <h3 className={`font-serif-display text-2xl mt-1 ${tier.popular ? 'text-[#F3F1EC]' : 'text-[#2B2620]'}`}>
                      {tier.name}
                    </h3>
                    <p className={`text-xs font-sans-body mt-1 leading-relaxed ${tier.popular ? 'text-[#C5BEB3]' : 'text-[#6B6358]'}`}>
                      {tier.tagline}
                    </p>
                  </div>

                  {/* Price Block */}
                  <div className="mb-6">
                    <div className="flex items-baseline gap-1">
                      <span className="font-serif-display text-4xl text-[#D97706] font-bold">
                        ${displayPrice}
                      </span>
                      <span className={`text-xs font-mono-tech ${tier.popular ? 'text-[#C5BEB3]' : 'text-[#6B6358]'}`}>
                        {tier.id === 'day-pass' ? '/day' : '/mo'}
                      </span>
                    </div>
                    <div className={`text-[11px] font-mono-tech mt-1 ${tier.popular ? 'text-[#A39B90]' : 'text-[#8F877B]'}`}>
                      {isAnnual ? 'Billed annually' : 'Flexible monthly terms'}
                    </div>
                  </div>

                  {/* Access & Credits Highlights */}
                  <div className={`p-3 rounded mb-6 text-xs font-mono-tech space-y-1.5 ${
                    tier.popular ? 'bg-[#3A332C] text-[#E5E2DA]' : 'bg-[#F3F1EC] text-[#2B2620]'
                  }`}>
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#D97706] shrink-0" />
                      <span className="truncate">{tier.accessHours}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#D97706] shrink-0" />
                      <span className="truncate">{tier.creditsIncluded}</span>
                    </div>
                  </div>

                  {/* Features List */}
                  <div className="space-y-2 mb-8">
                    <div className={`text-[11px] font-mono-tech uppercase font-bold ${
                      tier.popular ? 'text-[#C5BEB3]' : 'text-[#8F877B]'
                    }`}>
                      Included Features:
                    </div>
                    <ul className="space-y-2 text-xs font-sans-body">
                      {tier.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-[#D97706] shrink-0 mt-0.5" />
                          <span className={tier.popular ? 'text-[#E5E2DA]' : 'text-[#6B6358]'}>
                            {feat}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Card Action Button */}
                <button
                  onClick={tier.id === 'enterprise-floor' || tier.id === 'private-studio' ? onOpenTour : onOpenBooking}
                  className={`w-full py-3 px-4 rounded text-xs font-mono-tech font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 ${
                    tier.popular
                      ? 'bg-[#D97706] hover:bg-[#B45309] text-white shadow-md'
                      : 'bg-[#2B2620] hover:bg-[#D97706] text-[#F3F1EC]'
                  }`}
                >
                  <span>{tier.ctaText}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
