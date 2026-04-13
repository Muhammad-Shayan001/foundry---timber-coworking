import React, { useState } from 'react';
import { SPACES, Space } from '../data/spacesData';
import { Calendar as CalendarIcon, Clock, CheckCircle2, Coffee, Video, Sparkles, AlertCircle, Shield, ArrowRight, UserCheck } from 'lucide-react';

interface BookingCalendarProps {
  initialSelectedSpace?: Space | null;
  onConfirmBooking: (bookingDetails: {
    space: Space;
    date: string;
    selectedSlots: string[];
    addOns: string[];
    attendees: number;
    totalAmount: number;
  }) => void;
}

const TIME_SLOTS = [
  '08:00 AM', '09:00 AM', '10:00 AM', '11:00 AM',
  '12:00 PM', '01:00 PM', '02:00 PM', '03:00 PM',
  '04:00 PM', '05:00 PM', '06:00 PM', '07:00 PM'
];

const ADDONS = [
  { id: 'espresso', name: 'La Marzocco Espresso Service', price: 15, icon: Coffee, desc: 'Unlimited specialty coffee pour-over & espresso for all attendees' },
  { id: 'av_kit', name: '4K Broadcast & Mic Kit', price: 25, icon: Video, desc: 'Neat Bar 4K camera dock + wireless lapel mics for remote presentation' },
  { id: 'whiteboard', name: 'Acoustic Whiteboard Kit', price: 10, icon: Sparkles, desc: 'Mobile dry-erase easel with recycled glass boards and fresh markers' },
];

export const BookingCalendar: React.FC<BookingCalendarProps> = ({ initialSelectedSpace, onConfirmBooking }) => {
  // Today's date string YYYY-MM-DD
  const todayStr = new Date().toISOString().split('T')[0];
  const [selectedDate, setSelectedDate] = useState<string>(todayStr);
  const [selectedSpaceId, setSelectedSpaceId] = useState<string>(
    initialSelectedSpace ? initialSelectedSpace.id : SPACES[0].id
  );
  const [selectedSlots, setSelectedSlots] = useState<string[]>(['09:00 AM', '10:00 AM']);
  const [selectedAddons, setSelectedAddons] = useState<string[]>(['espresso']);
  const [attendeeCount, setAttendeeCount] = useState<number>(1);
  const [guestName, setGuestName] = useState<string>('');
  const [guestEmail, setGuestEmail] = useState<string>('');
  const [formError, setFormError] = useState<string>('');

  const currentSpace = SPACES.find(s => s.id === selectedSpaceId) || SPACES[0];

  // Calculate pricing
  const totalHours = selectedSlots.length;
  const baseSpaceCost = totalHours * currentSpace.hourlyRate;
  const addonsCost = selectedAddons.reduce((sum, addonId) => {
    const item = ADDONS.find(a => a.id === addonId);
    return sum + (item ? item.price : 0);
  }, 0);
  const totalAmount = baseSpaceCost + addonsCost;

  const toggleSlot = (slot: string) => {
    if (selectedSlots.includes(slot)) {
      if (selectedSlots.length === 1) return; // Keep at least one
      setSelectedSlots(selectedSlots.filter(s => s !== slot));
    } else {
      setSelectedSlots([...selectedSlots, slot].sort((a, b) => TIME_SLOTS.indexOf(a) - TIME_SLOTS.indexOf(b)));
    }
  };

  const toggleAddon = (addonId: string) => {
    if (selectedAddons.includes(addonId)) {
      setSelectedAddons(selectedAddons.filter(a => a !== addonId));
    } else {
      setSelectedAddons([...selectedAddons, addonId]);
    }
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim()) {
      setFormError('Please provide your full name for door security pass generation.');
      return;
    }
    if (!guestEmail.trim() || !guestEmail.includes('@')) {
      setFormError('Please enter a valid work email address for your mobile Kisi key link.');
      return;
    }
    if (selectedSlots.length === 0) {
      setFormError('Please select at least one 1-hour time slot on the calendar.');
      return;
    }

    setFormError('');
    onConfirmBooking({
      space: currentSpace,
      date: selectedDate,
      selectedSlots,
      addOns: selectedAddons,
      attendees: attendeeCount,
      totalAmount
    });
  };

  return (
    <section id="booking-calendar" className="py-20 bg-[#FAF8F5] border-b border-[#E2DDD3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Title */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-mono-tech text-[#D97706] font-bold uppercase tracking-wider mb-2">
            <CalendarIcon className="w-4 h-4 text-[#D97706]" />
            Live Space Scheduler & Time-Slot Matrix
          </div>
          <h2 className="font-serif-display text-3xl sm:text-4xl text-[#2B2620]">
            Select a space, date, and time slot for immediate keyless access
          </h2>
          <p className="text-sm text-[#6B6358] font-sans-body mt-2">
            Book hourly or full-day passes with instant digital Kisi smartphone door access. No registration delays or front-desk check-in queues.
          </p>
        </div>

        {/* Interactive Workspace Booking Console Grid */}
        <form onSubmit={handleBookingSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Space Selector & Calendar Time Grid (8 Cols) */}
          <div className="lg:col-span-8 bg-[#F3F1EC] p-6 sm:p-8 rounded-lg border border-[#E2DDD3] space-y-8">
            
            {/* Step 1: Space Type Selector */}
            <div className="space-y-3">
              <label className="block text-xs font-mono-tech uppercase font-bold text-[#2B2620]">
                Step 1: Choose Target Space
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {SPACES.map((space) => (
                  <button
                    key={space.id}
                    type="button"
                    onClick={() => {
                      setSelectedSpaceId(space.id);
                      setAttendeeCount(1);
                    }}
                    className={`p-3 text-left rounded border transition-all ${
                      selectedSpaceId === space.id
                        ? 'bg-[#2B2620] text-[#F3F1EC] border-[#2B2620] shadow-md'
                        : 'bg-[#FAF8F5] text-[#2B2620] border-[#E2DDD3] hover:border-[#2B2620]'
                    }`}
                  >
                    <div className="font-mono-tech text-xs font-bold truncate">{space.name}</div>
                    <div className="flex justify-between items-center text-[11px] mt-1 opacity-80">
                      <span>{space.categoryLabel}</span>
                      <span className="font-bold text-[#D97706]">${space.hourlyRate}/hr</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Date & Capacity Selector */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#E2DDD3]">
              <div className="space-y-2">
                <label className="block text-xs font-mono-tech uppercase font-bold text-[#2B2620] flex items-center gap-1.5">
                  <CalendarIcon className="w-3.5 h-3.5 text-[#D97706]" />
                  Step 2: Select Date
                </label>
                <input
                  type="date"
                  value={selectedDate}
                  min={todayStr}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full px-4 py-2.5 bg-[#FAF8F5] border border-[#E2DDD3] rounded text-sm font-mono-tech text-[#2B2620] focus:outline-none focus:border-[#D97706]"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-mono-tech uppercase font-bold text-[#2B2620] flex items-center gap-1.5">
                  <UserCheck className="w-3.5 h-3.5 text-[#D97706]" />
                  Expected Attendees ({currentSpace.capacity})
                </label>
                <input
                  type="number"
                  min="1"
                  max="20"
                  value={attendeeCount}
                  onChange={(e) => setAttendeeCount(parseInt(e.target.value) || 1)}
                  className="w-full px-4 py-2.5 bg-[#FAF8F5] border border-[#E2DDD3] rounded text-sm font-mono-tech text-[#2B2620] focus:outline-none focus:border-[#D97706]"
                />
              </div>
            </div>

            {/* Step 3: Interactive Time-Slot Grid */}
            <div className="space-y-3 pt-4 border-t border-[#E2DDD3]">
              <div className="flex justify-between items-center">
                <label className="block text-xs font-mono-tech uppercase font-bold text-[#2B2620] flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#D97706]" />
                  Step 3: Select 1-Hour Time Slots
                </label>
                <span className="text-xs font-mono-tech text-[#6B6358]">
                  {selectedSlots.length} Hr{selectedSlots.length > 1 ? 's' : ''} Selected (${baseSpaceCost})
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
                {TIME_SLOTS.map((slot) => {
                  const isSelected = selectedSlots.includes(slot);
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => toggleSlot(slot)}
                      className={`py-2.5 px-3 rounded text-xs font-mono-tech font-semibold transition-all border flex items-center justify-between ${
                        isSelected
                          ? 'bg-[#D97706] text-white border-[#D97706] shadow-sm'
                          : 'bg-[#FAF8F5] text-[#2B2620] border-[#E2DDD3] hover:border-[#D97706]'
                      }`}
                    >
                      <span>{slot}</span>
                      {isSelected && <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 4: Optional Add-ons */}
            <div className="space-y-3 pt-4 border-t border-[#E2DDD3]">
              <label className="block text-xs font-mono-tech uppercase font-bold text-[#2B2620]">
                Step 4: Optional On-Site Add-Ons
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {ADDONS.map((addon) => {
                  const Icon = addon.icon;
                  const isSelected = selectedAddons.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => toggleAddon(addon.id)}
                      className={`p-3 text-left rounded border transition-all ${
                        isSelected
                          ? 'bg-[#2B2620] text-[#F3F1EC] border-[#2B2620]'
                          : 'bg-[#FAF8F5] text-[#2B2620] border-[#E2DDD3] hover:border-[#2B2620]'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <Icon className={`w-4 h-4 ${isSelected ? 'text-[#D97706]' : 'text-[#6B6358]'}`} />
                        <span className="font-mono-tech text-xs font-bold text-[#D97706]">+${addon.price}</span>
                      </div>
                      <div className="font-mono-tech text-xs font-bold">{addon.name}</div>
                      <div className="text-[10px] text-[#8F877B] mt-1 leading-tight">{addon.desc}</div>
                    </button>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Right Column: Order Summary & Checkout Card (4 Cols) */}
          <div className="lg:col-span-4 bg-[#2B2620] text-[#F3F1EC] p-6 sm:p-8 rounded-lg border border-[#2B2620] shadow-xl sticky top-24 space-y-6">
            
            <div className="border-b border-[#423B33] pb-4">
              <div className="text-xs font-mono-tech text-[#D97706] uppercase tracking-widest font-bold">
                Reservation Summary
              </div>
              <h3 className="font-serif-display text-2xl text-[#F3F1EC] mt-1">
                {currentSpace.name}
              </h3>
              <p className="text-xs text-[#C5BEB3] font-mono-tech mt-0.5">
                {currentSpace.floor} • STC {currentSpace.acousticRating}
              </p>
            </div>

            {/* Selected Details List */}
            <div className="space-y-3 text-xs font-mono-tech border-b border-[#423B33] pb-4">
              <div className="flex justify-between text-[#C5BEB3]">
                <span>Date:</span>
                <span className="text-white font-bold">{selectedDate}</span>
              </div>
              <div className="flex justify-between text-[#C5BEB3]">
                <span>Duration ({totalHours} hrs):</span>
                <span className="text-white font-bold">{selectedSlots[0]} – {selectedSlots[selectedSlots.length - 1]}</span>
              </div>
              <div className="flex justify-between text-[#C5BEB3]">
                <span>Rate (${currentSpace.hourlyRate}/hr):</span>
                <span className="text-white font-bold">${baseSpaceCost}</span>
              </div>
              {selectedAddons.length > 0 && (
                <div className="flex justify-between text-[#C5BEB3]">
                  <span>Add-Ons Total:</span>
                  <span className="text-[#D97706] font-bold">+${addonsCost}</span>
                </div>
              )}
              <div className="pt-2 border-t border-[#423B33] flex justify-between text-sm font-bold">
                <span>Total Due:</span>
                <span className="text-2xl font-serif-display text-[#D97706]">${totalAmount}</span>
              </div>
            </div>

            {/* Guest Form Fields */}
            <div className="space-y-3">
              <div>
                <label className="block text-[11px] font-mono-tech text-[#C5BEB3] uppercase mb-1">
                  Full Name (For Access Key) *
                </label>
                <input
                  type="text"
                  placeholder="e.g. Elena Rostova"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  className="w-full px-3 py-2 bg-[#3A332C] border border-[#524940] rounded text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#D97706]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono-tech text-[#C5BEB3] uppercase mb-1">
                  Work Email (Kisi Link Sent Here) *
                </label>
                <input
                  type="email"
                  placeholder="elena@studio.com"
                  value={guestEmail}
                  onChange={(e) => setGuestEmail(e.target.value)}
                  className="w-full px-3 py-2 bg-[#3A332C] border border-[#524940] rounded text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#D97706]"
                />
              </div>

              {formError && (
                <div className="p-2.5 bg-rose-950/80 border border-rose-500/50 rounded text-[11px] text-rose-200 flex items-center gap-1.5">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0 text-rose-400" />
                  <span>{formError}</span>
                </div>
              )}
            </div>

            {/* Confirm Reservation Action */}
            <button
              type="submit"
              className="w-full py-3.5 bg-[#D97706] hover:bg-[#B45309] text-white font-mono-tech font-bold text-xs uppercase tracking-wider rounded transition-all shadow-lg flex items-center justify-center gap-2"
            >
              <Shield className="w-4 h-4" />
              <span>Confirm & Generate Mobile Key</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="text-[10px] text-[#A39B90] text-center font-mono-tech leading-relaxed">
              Instant email confirmation with calendar invite (.ics) & Kisi Bluetooth unlock key. Cancel free up to 2 hours prior.
            </div>

          </div>

        </form>

      </div>
    </section>
  );
};
