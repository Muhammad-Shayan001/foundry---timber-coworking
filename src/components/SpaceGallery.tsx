import React, { useState } from 'react';
import { SPACES, Space } from '../data/spacesData';
import { Users, Maximize2, Volume2, Sun, Wifi, Check, Calendar, ArrowRight } from 'lucide-react';

interface SpaceGalleryProps {
  onSelectSpaceForBooking: (space: Space) => void;
}

export const SpaceGallery: React.FC<SpaceGalleryProps> = ({ onSelectSpaceForBooking }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Spaces' },
    { id: 'hotdesk', label: 'Hot Desks' },
    { id: 'private_office', label: 'Private Studios' },
    { id: 'meeting_room', label: 'Meeting Rooms' },
    { id: 'acoustic_pod', label: 'Acoustic Pods' },
    { id: 'creative_loft', label: 'Podcast Loft' },
  ];

  const filteredSpaces = selectedCategory === 'all'
    ? SPACES
    : SPACES.filter(s => s.category === selectedCategory);

  return (
    <section id="spaces" className="py-20 border-b border-[#E2DDD3] bg-concrete-grain">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono-tech text-[#D97706] font-bold uppercase tracking-wider mb-2">
              <span className="w-2 h-2 rounded-full bg-[#D97706]"></span>
              Architectural Space Inventory
            </div>
            <h2 className="font-serif-display text-3xl sm:text-4xl text-[#2B2620]">
              Spaces designed around light, timber, and acoustics
            </h2>
          </div>
          <p className="text-sm text-[#6B6358] max-w-md font-sans-body">
            Every desk, studio, and acoustic booth at Foundry & Timber is cataloged with real physical dimensions, acoustic ratings, and equipment specs.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded text-xs font-mono-tech uppercase tracking-wider whitespace-nowrap transition-all border ${
                selectedCategory === cat.id
                  ? 'bg-[#2B2620] text-[#F3F1EC] border-[#2B2620]'
                  : 'bg-[#FAF8F5] text-[#6B6358] border-[#E2DDD3] hover:border-[#2B2620] hover:text-[#2B2620]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Spaces Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredSpaces.map((space) => (
            <div
              key={space.id}
              className="bg-[#FAF8F5] rounded-lg border border-[#E2DDD3] overflow-hidden flex flex-col justify-between hover:border-[#D97706]/60 transition-all duration-300 group shadow-sm"
            >
              <div>
                {/* Image & Badge Header */}
                <div className="relative h-56 overflow-hidden bg-[#2B2620]">
                  <img
                    src={space.image}
                    alt={space.imageAlt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-95"
                  />
                  <div className="absolute top-3 left-3 flex gap-2">
                    <span className="px-2.5 py-1 bg-[#2B2620]/90 text-white backdrop-blur-md rounded text-[11px] font-mono-tech uppercase font-semibold">
                      {space.categoryLabel}
                    </span>
                  </div>
                  <div className="absolute top-3 right-3">
                    <span className={`px-2.5 py-1 rounded text-[11px] font-mono-tech font-bold uppercase ${
                      space.availableToday
                        ? 'bg-emerald-800/90 text-emerald-100 border border-emerald-500/30'
                        : 'bg-amber-900/90 text-amber-200 border border-amber-500/30'
                    }`}>
                      {space.availableToday ? 'Open Today' : 'Book in Advance'}
                    </span>
                  </div>
                  <div className="absolute bottom-3 left-3 right-3 bg-[#2B2620]/80 backdrop-blur-sm text-white px-3 py-1.5 rounded text-xs font-mono-tech flex justify-between items-center">
                    <span>{space.floor}</span>
                    <span className="text-[#D97706] font-bold">${space.hourlyRate}/hr • ${space.dailyRate}/day</span>
                  </div>
                </div>

                {/* Content Body */}
                <div className="p-6 space-y-4">
                  <div>
                    <h3 className="font-serif-display text-2xl text-[#2B2620] leading-snug group-hover:text-[#D97706] transition-colors">
                      {space.name}
                    </h3>
                    <p className="text-xs text-[#6B6358] font-sans-body mt-2 leading-relaxed">
                      {space.description}
                    </p>
                  </div>

                  {/* Physical Metrics Grid */}
                  <div className="grid grid-cols-2 gap-2 text-xs font-mono-tech py-3 border-y border-[#E2DDD3]">
                    <div className="flex items-center gap-1.5 text-[#2B2620]">
                      <Users className="w-3.5 h-3.5 text-[#D97706]" />
                      <span>{space.capacity}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-[#2B2620]">
                      <Maximize2 className="w-3.5 h-3.5 text-[#D97706]" />
                      <span>{space.sqft} sq ft</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-[#2B2620]">
                      <Volume2 className="w-3.5 h-3.5 text-[#D97706]" />
                      <span>{space.acousticRating}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-[#2B2620]">
                      <Sun className="w-3.5 h-3.5 text-[#D97706]" />
                      <span className="truncate">{space.naturalLight}</span>
                    </div>
                  </div>

                  {/* Included Equipment Bullet List */}
                  <div className="space-y-1.5">
                    <div className="text-[11px] font-mono-tech uppercase text-[#8F877B] font-semibold">
                      Key Hardware & Specs:
                    </div>
                    <ul className="grid grid-cols-1 gap-1 text-xs text-[#6B6358]">
                      {space.equipment.slice(0, 3).map((item, idx) => (
                        <li key={idx} className="flex items-center gap-1.5">
                          <Check className="w-3 h-3 text-[#D97706] shrink-0" />
                          <span className="truncate">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Card Footer Action */}
              <div className="p-6 pt-0">
                <button
                  onClick={() => onSelectSpaceForBooking(space)}
                  className="w-full py-2.5 px-4 bg-[#2B2620] hover:bg-[#D97706] text-[#F3F1EC] text-xs font-mono-tech font-bold uppercase tracking-wider rounded transition-colors flex items-center justify-center gap-2"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Select & Reserve Time Slot</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
