import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, ShieldCheck, ArrowRight, CheckCircle2 } from 'lucide-react';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubscribed(true);
  };

  return (
    <footer className="bg-[#2B2620] text-[#F3F1EC] pt-16 pb-12 border-t border-[#3A332C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
        
        {/* Top Footer Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 items-start pb-12 border-b border-[#423B33]">
          
          {/* Brand Info (4 Cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded bg-[#D97706] text-white flex items-center justify-center font-mono-tech font-bold text-base">
                F&T
              </div>
              <span className="font-serif-display text-2xl tracking-tight">
                FOUNDRY & TIMBER
              </span>
            </div>

            <p className="text-xs text-[#C5BEB3] font-sans-body leading-relaxed max-w-sm">
              Architectural coworking and private studios in a restored 1924 brass foundry. Solid Oregon white oak, STC 54 acoustic telephone booths, and 1Gbps enterprise fiber.
            </p>

            <div className="text-xs font-mono-tech text-[#A39B90] space-y-1">
              <div>• 742 Industrial Way, District 4, SF</div>
              <div>• Operating Hours: 24/7 Keycard Member Access</div>
              <div>• Front Desk Hours: Mon–Fri, 8:00 AM – 6:00 PM</div>
            </div>
          </div>

          {/* Quick Navigation Links (4 Cols) */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-4 text-xs font-mono-tech">
            <div className="space-y-2">
              <div className="text-[#D97706] font-bold uppercase tracking-wider">Spaces</div>
              <ul className="space-y-1.5 text-[#C5BEB3]">
                <li><a href="#spaces" className="hover:text-white transition-colors">Mill Floor Hot Desks</a></li>
                <li><a href="#spaces" className="hover:text-white transition-colors">Private Studio Suites</a></li>
                <li><a href="#spaces" className="hover:text-white transition-colors">Acoustic Focus Pods</a></li>
                <li><a href="#spaces" className="hover:text-white transition-colors">Timber Boardroom</a></li>
                <li><a href="#spaces" className="hover:text-white transition-colors">Podcast & Audio Loft</a></li>
              </ul>
            </div>

            <div className="space-y-2">
              <div className="text-[#D97706] font-bold uppercase tracking-wider">Information</div>
              <ul className="space-y-1.5 text-[#C5BEB3]">
                <li><a href="#booking-calendar" className="hover:text-white transition-colors">Time-Slot Scheduler</a></li>
                <li><a href="#floorplan" className="hover:text-white transition-colors">Interactive CAD Floorplan</a></li>
                <li><a href="#memberships" className="hover:text-white transition-colors">Membership Pricing</a></li>
                <li><a href="#story" className="hover:text-white transition-colors">1924 Restoration Story</a></li>
                <li><a href="#faqs" className="hover:text-white transition-colors">Operations FAQ</a></li>
              </ul>
            </div>
          </div>

          {/* Availability Alert Newsletter (4 Cols) */}
          <div className="lg:col-span-4 space-y-3 bg-[#383129] p-5 rounded border border-[#4A4238]">
            <div className="text-xs font-mono-tech text-[#D97706] uppercase font-bold tracking-wider">
              Desk Availability Dispatch
            </div>
            <p className="text-xs text-[#C5BEB3] font-sans-body">
              Receive a weekly Monday morning dispatch on open hot desk capacity and private studio lease openings.
            </p>

            {!subscribed ? (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <input
                  type="email"
                  required
                  placeholder="Enter work email..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2 bg-[#2B2620] border border-[#524940] rounded text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#D97706]"
                />
                <button
                  type="submit"
                  className="w-full py-2.5 bg-[#D97706] hover:bg-[#B45309] text-white text-xs font-mono-tech uppercase font-bold tracking-wider rounded transition-colors flex items-center justify-center gap-1.5"
                >
                  <span>Subscribe to Capacity Alerts</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            ) : (
              <div className="p-3 bg-emerald-950/80 border border-emerald-500/30 rounded text-xs text-emerald-200 flex items-center gap-2 font-mono-tech">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Subscribed! You will receive capacity updates.</span>
              </div>
            )}
          </div>

        </div>

        {/* Bottom Copyright & Legal */}
        <div className="flex flex-col sm:flex-row justify-between items-center text-xs font-mono-tech text-[#8F877B] gap-4">
          <div>
            © {new Date().getFullYear()} Foundry & Timber Co. All rights reserved. Handcrafted Architecture & Space Design.
          </div>
          <div className="flex gap-6">
            <span className="hover:text-white cursor-pointer">Privacy Terms</span>
            <span>•</span>
            <span className="hover:text-white cursor-pointer">Security Spec</span>
            <span>•</span>
            <span className="hover:text-white cursor-pointer">Kisi Pass Support</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
