import React, { useState } from 'react';
import { Building2, Calendar, Clock, Mail, Phone, User, CheckCircle2, X } from 'lucide-react';

interface TourModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TourModal: React.FC<TourModalProps> = ({ isOpen, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [tourName, setTourName] = useState('');
  const [tourEmail, setTourEmail] = useState('');
  const [tourDate, setTourDate] = useState('');
  const [interest, setInterest] = useState('Dedicated Desk');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-[#FAF8F5] max-w-md w-full rounded-lg border border-[#E2DDD3] shadow-2xl overflow-hidden relative p-6 sm:p-8 text-[#2B2620]">
        
        <button
          onClick={() => {
            setSubmitted(false);
            onClose();
          }}
          className="absolute top-4 right-4 p-2 text-[#8F877B] hover:text-[#2B2620] rounded-full hover:bg-[#EBE7DF]"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <div className="text-xs font-mono-tech text-[#D97706] font-bold uppercase tracking-widest mb-1">
                IN-PERSON ARCHITECTURAL TOUR
              </div>
              <h3 className="font-serif-display text-2xl text-[#2B2620]">
                Schedule a 20-Min Space Walkthrough
              </h3>
              <p className="text-xs text-[#6B6358] font-sans-body mt-1">
                Meet co-founder Elena Rostova for espresso and a personal tour of the mill floor, phone pods, and available private studio suites.
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <div>
                <label className="block text-xs font-mono-tech text-[#2B2620] uppercase font-bold mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Marcus Vance"
                  value={tourName}
                  onChange={(e) => setTourName(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#F3F1EC] border border-[#E2DDD3] rounded text-xs text-[#2B2620] focus:outline-none focus:border-[#D97706]"
                />
              </div>

              <div>
                <label className="block text-xs font-mono-tech text-[#2B2620] uppercase font-bold mb-1">
                  Work Email *
                </label>
                <input
                  type="email"
                  required
                  placeholder="marcus@agency.com"
                  value={tourEmail}
                  onChange={(e) => setTourEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#F3F1EC] border border-[#E2DDD3] rounded text-xs text-[#2B2620] focus:outline-none focus:border-[#D97706]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-mono-tech text-[#2B2620] uppercase font-bold mb-1">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    required
                    value={tourDate}
                    onChange={(e) => setTourDate(e.target.value)}
                    className="w-full px-3 py-2 bg-[#F3F1EC] border border-[#E2DDD3] rounded text-xs text-[#2B2620] focus:outline-none focus:border-[#D97706]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono-tech text-[#2B2620] uppercase font-bold mb-1">
                    Space Interest
                  </label>
                  <select
                    value={interest}
                    onChange={(e) => setInterest(e.target.value)}
                    className="w-full px-3 py-2 bg-[#F3F1EC] border border-[#E2DDD3] rounded text-xs text-[#2B2620] focus:outline-none focus:border-[#D97706]"
                  >
                    <option>Flex Hot Desk</option>
                    <option>Dedicated Desk</option>
                    <option>Private Studio (4-12 seats)</option>
                    <option>Custom Enterprise Wing</option>
                  </select>
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-[#2B2620] hover:bg-[#D97706] text-white font-mono-tech font-bold text-xs uppercase tracking-wider rounded transition-colors mt-4"
            >
              Confirm Tour Reservation
            </button>
          </form>
        ) : (
          <div className="text-center space-y-4 py-4">
            <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="font-serif-display text-2xl text-[#2B2620]">
              Tour Request Received!
            </h3>
            <p className="text-xs text-[#6B6358] font-sans-body">
              Thank you {tourName}. Elena will email you a calendar invitation for {tourDate || 'your preferred date'} at 742 Industrial Way.
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="px-6 py-2.5 bg-[#2B2620] text-white text-xs font-mono-tech uppercase font-bold rounded"
            >
              Close
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
