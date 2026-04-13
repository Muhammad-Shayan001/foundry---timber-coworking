import React, { useState } from 'react';
import { Building2, Calendar, MapPin, PhoneCall, ChevronRight, Menu, X, Clock } from 'lucide-react';

interface HeaderProps {
  onOpenBooking: () => void;
  onOpenTour: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenBooking, onOpenTour }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#F3F1EC]/95 backdrop-blur-md border-b border-[#E2DDD3]">
      {/* Top micro-bar */}
      <div className="bg-[#2B2620] text-[#F3F1EC] text-xs py-1.5 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2 font-mono-tech">
          <div className="flex items-center gap-4 text-xs opacity-90">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              742 Industrial Way, District 4
            </span>
            <span className="hidden md:inline-block text-[#8F877B]">|</span>
            <span className="hidden md:flex items-center gap-1 text-[#D97706]">
              <Clock className="w-3.5 h-3.5" />
              14 Desks Open Today
            </span>
          </div>
          <div className="flex items-center gap-4 text-[#C5BEB3]">
            <a href="tel:+15552348900" className="hover:text-[#D97706] transition-colors flex items-center gap-1">
              <PhoneCall className="w-3 h-3" /> +1 (555) 234-8900
            </a>
            <span>•</span>
            <span className="text-[#F3F1EC] font-semibold">1Gbps Fiber Active</span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-4 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#" className="flex items-center gap-3 group focus:outline-none">
          <div className="w-10 h-10 rounded bg-[#2B2620] flex items-center justify-center text-[#F3F1EC] font-mono-tech font-bold text-lg group-hover:bg-[#D97706] transition-colors shadow-sm">
            F&T
          </div>
          <div>
            <div className="font-serif-display text-2xl tracking-tight text-[#2B2620] leading-none">
              FOUNDRY & TIMBER
            </div>
            <div className="font-mono-tech text-[10px] tracking-widest text-[#8F877B] uppercase mt-0.5">
              Architectural Coworking
            </div>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-8 text-sm font-sans-body font-medium text-[#2B2620]">
          <a href="#spaces" className="hover:text-[#D97706] transition-colors py-1">
            Space Gallery
          </a>
          <a href="#booking-calendar" className="hover:text-[#D97706] transition-colors py-1 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D97706]"></span>
            Book Time Slot
          </a>
          <a href="#floorplan" className="hover:text-[#D97706] transition-colors py-1">
            Floorplan Hotspots
          </a>
          <a href="#memberships" className="hover:text-[#D97706] transition-colors py-1">
            Memberships
          </a>
          <a href="#story" className="hover:text-[#D97706] transition-colors py-1">
            1924 Foundry Story
          </a>
          <a href="#faqs" className="hover:text-[#D97706] transition-colors py-1">
            FAQ
          </a>
        </nav>

        {/* Action Buttons */}
        <div className="hidden sm:flex items-center gap-3">
          <button
            onClick={onOpenTour}
            className="px-4 py-2 text-xs font-mono-tech font-semibold tracking-wide uppercase text-[#2B2620] border border-[#2B2620]/30 rounded hover:bg-[#EBE7DF] transition-all"
          >
            Schedule Tour
          </button>
          <button
            onClick={onOpenBooking}
            className="px-5 py-2 text-xs font-mono-tech font-semibold tracking-wide uppercase bg-[#D97706] hover:bg-[#B45309] text-white rounded shadow-sm transition-all flex items-center gap-1.5"
          >
            <Calendar className="w-3.5 h-3.5" />
            Book a Space
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle mobile menu"
          className="lg:hidden p-2 text-[#2B2620] hover:text-[#D97706]"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#FAF8F5] border-b border-[#E2DDD3] px-6 py-6 space-y-4">
          <nav className="flex flex-col gap-3 font-sans-body font-medium text-base text-[#2B2620]">
            <a
              href="#spaces"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 hover:text-[#D97706]"
            >
              Space Gallery
            </a>
            <a
              href="#booking-calendar"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 text-[#D97706] font-semibold flex items-center justify-between"
            >
              <span>Book Time Slot</span>
              <ChevronRight className="w-4 h-4" />
            </a>
            <a
              href="#floorplan"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 hover:text-[#D97706]"
            >
              Interactive Floorplan
            </a>
            <a
              href="#memberships"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 hover:text-[#D97706]"
            >
              Membership Tiers
            </a>
            <a
              href="#story"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 hover:text-[#D97706]"
            >
              Foundry Story
            </a>
            <a
              href="#faqs"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 hover:text-[#D97706]"
            >
              FAQs
            </a>
          </nav>
          <div className="pt-4 border-t border-[#E2DDD3] flex flex-col gap-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full py-3 bg-[#D97706] text-white text-xs font-mono-tech font-bold uppercase tracking-wider rounded text-center"
            >
              Book Time Slot Now
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenTour();
              }}
              className="w-full py-3 border border-[#2B2620] text-[#2B2620] text-xs font-mono-tech font-bold uppercase tracking-wider rounded text-center"
            >
              Schedule In-Person Tour
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
