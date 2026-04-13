import React from 'react';
import { Space } from '../data/spacesData';
import { CheckCircle2, Shield, Calendar, Key, Mail, Download, X, ArrowRight } from 'lucide-react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  bookingData: {
    space: Space;
    date: string;
    selectedSlots: string[];
    addOns: string[];
    attendees: number;
    totalAmount: number;
  } | null;
}

export const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose, bookingData }) => {
  if (!isOpen || !bookingData) return null;

  const bookingRef = `FT-${Math.floor(100000 + Math.random() * 900000)}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-[#FAF8F5] max-w-lg w-full rounded-lg border border-[#E2DDD3] shadow-2xl overflow-hidden relative space-y-6 p-6 sm:p-8 text-[#2B2620]">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-[#8F877B] hover:text-[#2B2620] rounded-full hover:bg-[#EBE7DF] transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Success Icon & Header */}
        <div className="text-center space-y-2">
          <div className="w-14 h-14 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-700 mx-auto flex items-center justify-center">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <div className="text-xs font-mono-tech text-[#D97706] font-bold uppercase tracking-widest">
            RESERVATION CONFIRMED • {bookingRef}
          </div>
          <h3 className="font-serif-display text-2xl text-[#2B2620]">
            Your Mobile Key Pass is Activated
          </h3>
          <p className="text-xs text-[#6B6358] font-sans-body">
            We've generated your digital entrance pass for {bookingData.space.name}.
          </p>
        </div>

        {/* Details Card */}
        <div className="bg-[#F3F1EC] p-4 rounded border border-[#E2DDD3] space-y-2 text-xs font-mono-tech">
          <div className="flex justify-between border-b border-[#E2DDD3] pb-2">
            <span className="text-[#8F877B]">Space:</span>
            <span className="font-bold text-[#2B2620]">{bookingData.space.name}</span>
          </div>
          <div className="flex justify-between border-b border-[#E2DDD3] pb-2">
            <span className="text-[#8F877B]">Date:</span>
            <span className="font-bold text-[#2B2620]">{bookingData.date}</span>
          </div>
          <div className="flex justify-between border-b border-[#E2DDD3] pb-2">
            <span className="text-[#8F877B]">Time Slots:</span>
            <span className="font-bold text-[#2B2620]">{bookingData.selectedSlots.join(', ')}</span>
          </div>
          <div className="flex justify-between border-b border-[#E2DDD3] pb-2">
            <span className="text-[#8F877B]">Attendees:</span>
            <span className="font-bold text-[#2B2620]">{bookingData.attendees} Person(s)</span>
          </div>
          <div className="flex justify-between pt-1 text-sm font-bold">
            <span className="text-[#2B2620]">Total Paid:</span>
            <span className="text-[#D97706] font-serif-display text-xl">${bookingData.totalAmount}</span>
          </div>
        </div>

        {/* Keyless Entry Instructions */}
        <div className="p-3.5 bg-[#2B2620] text-[#F3F1EC] rounded space-y-1.5 text-xs font-mono-tech">
          <div className="flex items-center gap-2 text-[#D97706] font-bold uppercase">
            <Key className="w-4 h-4" />
            <span>Kisi Mobile App Key Instructions:</span>
          </div>
          <p className="text-[11px] text-[#C5BEB3] leading-normal">
            Check your inbox for a digital invitation link from Kisi Access. Tap the link on your iPhone or Android device to store your digital door pass in your Apple Wallet or Kisi App.
          </p>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <button
            onClick={() => {
              alert(`Calendar file (${bookingRef}.ics) downloaded!`);
              onClose();
            }}
            className="flex-1 py-3 px-4 bg-[#D97706] hover:bg-[#B45309] text-white text-xs font-mono-tech font-bold uppercase tracking-wider rounded transition-colors flex items-center justify-center gap-2"
          >
            <Download className="w-4 h-4" />
            <span>Download .ICS Calendar</span>
          </button>
          
          <button
            onClick={onClose}
            className="py-3 px-6 border border-[#2B2620] text-[#2B2620] hover:bg-[#2B2620] hover:text-white text-xs font-mono-tech font-bold uppercase tracking-wider rounded transition-colors"
          >
            Done
          </button>
        </div>

      </div>
    </div>
  );
};
