import React, { useState } from 'react';
import { SPACES, Space } from '../data/spacesData';
import { MapPin, Info, ArrowUpRight, Sun, Volume2, Users, Layers, ShieldCheck } from 'lucide-react';

interface FloorplanProps {
  onSelectSpace: (space: Space) => void;
}

export const FloorplanInteractive: React.FC<FloorplanProps> = ({ onSelectSpace }) => {
  const [activeFloor, setActiveFloor] = useState<'Level 1 (Mill Floor)' | 'Level 2 (Mezzanine Loft)'>('Level 1 (Mill Floor)');
  const [activeHotspot, setActiveHotspot] = useState<Space | null>(SPACES[0]);

  const floorSpaces = SPACES.filter(s => s.floor === activeFloor);

  return (
    <section id="floorplan" className="py-20 border-b border-[#E2DDD3] bg-[#F3F1EC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono-tech text-[#D97706] font-bold uppercase tracking-wider mb-2">
              <Layers className="w-4 h-4 text-[#D97706]" />
              Signature Architectural Floorplan Hotspots
            </div>
            <h2 className="font-serif-display text-3xl sm:text-4xl text-[#2B2620]">
              Explore the physical blueprint of the 1924 Foundry
            </h2>
          </div>

          {/* Floor Level Switcher */}
          <div className="flex items-center gap-2 p-1 bg-[#FAF8F5] border border-[#E2DDD3] rounded">
            <button
              onClick={() => {
                setActiveFloor('Level 1 (Mill Floor)');
                const firstLevel1 = SPACES.find(s => s.floor === 'Level 1 (Mill Floor)');
                if (firstLevel1) setActiveHotspot(firstLevel1);
              }}
              className={`px-4 py-2 rounded text-xs font-mono-tech font-bold uppercase tracking-wider transition-all ${
                activeFloor === 'Level 1 (Mill Floor)'
                  ? 'bg-[#2B2620] text-white shadow-sm'
                  : 'text-[#6B6358] hover:text-[#2B2620]'
              }`}
            >
              Level 1: Mill Floor
            </button>
            <button
              onClick={() => {
                setActiveFloor('Level 2 (Mezzanine Loft)');
                const firstLevel2 = SPACES.find(s => s.floor === 'Level 2 (Mezzanine Loft)');
                if (firstLevel2) setActiveHotspot(firstLevel2);
              }}
              className={`px-4 py-2 rounded text-xs font-mono-tech font-bold uppercase tracking-wider transition-all ${
                activeFloor === 'Level 2 (Mezzanine Loft)'
                  ? 'bg-[#2B2620] text-white shadow-sm'
                  : 'text-[#6B6358] hover:text-[#2B2620]'
              }`}
            >
              Level 2: Mezzanine Loft
            </button>
          </div>
        </div>

        {/* Floorplan Diagram & Hotspot Panel Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Visual Floorplan Schematic Canvas (7 Cols) */}
          <div className="lg:col-span-7 bg-[#2B2620] text-[#F3F1EC] p-6 sm:p-8 rounded-lg border border-[#3A332C] relative min-h-[420px] flex flex-col justify-between overflow-hidden shadow-xl">
            
            {/* Grid Blueprint Background Pattern */}
            <div className="absolute inset-0 bg-[radial-gradient(#524940_1px,transparent_1px)] [background-size:16px_16px] opacity-40"></div>

            {/* Architectural Header Label */}
            <div className="relative z-10 flex justify-between items-center border-b border-[#423B33] pb-4">
              <div>
                <div className="text-[10px] font-mono-tech uppercase text-[#D97706] tracking-widest font-bold">
                  CAD SCHEMATIC • {activeFloor.toUpperCase()}
                </div>
                <div className="font-serif-display text-xl text-[#F3F1EC] mt-0.5">
                  {activeFloor === 'Level 1 (Mill Floor)' ? 'The Original Foundry Works & Desks' : 'The Upper Mezzanine & Audio Loft'}
                </div>
              </div>
              <div className="text-right text-[11px] font-mono-tech text-[#A39B90]">
                Scale: 1:100 • STC Rated
              </div>
            </div>

            {/* Hotspot Map Overlay Canvas */}
            <div className="relative z-10 my-8 h-64 sm:h-72 border border-[#423B33] rounded bg-[#231E19]/80 flex items-center justify-center relative overflow-hidden">
              
              {/* Floor Plan Structural Outline Visual */}
              <div className="absolute inset-4 border-2 border-dashed border-[#524940] rounded flex flex-col justify-between p-4 pointer-events-none">
                <div className="flex justify-between text-[10px] font-mono-tech text-[#8F877B] uppercase">
                  <span>North High-Arch Light</span>
                  <span>East Entry</span>
                </div>
                <div className="flex justify-between text-[10px] font-mono-tech text-[#8F877B] uppercase">
                  <span>Acoustic Zone A</span>
                  <span>South Skylights</span>
                </div>
              </div>

              {/* Hotspot Markers */}
              {floorSpaces.map((space) => {
                const isSelected = activeHotspot?.id === space.id;
                const coords = space.hotspotCoordinates || { x: 50, y: 50 };

                return (
                  <button
                    key={space.id}
                    onClick={() => setActiveHotspot(space)}
                    style={{ left: `${coords.x}%`, top: `${coords.y}%` }}
                    className={`absolute transform -translate-x-1/2 -translate-y-1/2 z-20 group focus:outline-none`}
                  >
                    <div className={`relative flex items-center justify-center p-2 rounded-full transition-all ${
                      isSelected
                        ? 'bg-[#D97706] text-white ring-4 ring-[#D97706]/30 scale-125'
                        : 'bg-[#FAF8F5] text-[#2B2620] hover:bg-[#D97706] hover:text-white'
                    }`}>
                      <MapPin className="w-4 h-4" />
                      
                      {/* Tooltip on hover */}
                      <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 hidden group-hover:block bg-[#2B2620] text-white text-[11px] font-mono-tech px-2.5 py-1 rounded whitespace-nowrap shadow-lg border border-[#524940]">
                        {space.name} (${space.hourlyRate}/hr)
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Hotspot Legend */}
            <div className="relative z-10 pt-3 border-t border-[#423B33] flex flex-wrap justify-between items-center text-xs font-mono-tech text-[#A39B90] gap-2">
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#D97706]"></span> Active Hotspot
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FAF8F5]"></span> Space Hotspot
                </span>
              </div>
              <div>Click any pin to inspect specifications</div>
            </div>

          </div>

          {/* Hotspot Inspector Side Panel (5 Cols) */}
          <div className="lg:col-span-5 bg-[#FAF8F5] p-6 sm:p-8 rounded-lg border border-[#E2DDD3] flex flex-col justify-between shadow-sm space-y-6">
            {activeHotspot ? (
              <>
                <div className="space-y-4">
                  <div className="flex justify-between items-start border-b border-[#E2DDD3] pb-4">
                    <div>
                      <span className="px-2 py-0.5 bg-[#2B2620] text-white rounded text-[10px] font-mono-tech uppercase font-bold">
                        {activeHotspot.categoryLabel}
                      </span>
                      <h3 className="font-serif-display text-2xl text-[#2B2620] mt-2">
                        {activeHotspot.name}
                      </h3>
                      <p className="text-xs font-mono-tech text-[#8F877B] mt-0.5">
                        {activeHotspot.floor}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="font-mono-tech text-xl font-bold text-[#D97706]">
                        ${activeHotspot.hourlyRate}<span className="text-xs text-[#6B6358]">/hr</span>
                      </div>
                      <div className="text-xs font-mono-tech text-[#6B6358]">
                        ${activeHotspot.dailyRate}/day
                      </div>
                    </div>
                  </div>

                  {/* Image Preview */}
                  <div className="h-44 rounded overflow-hidden border border-[#E2DDD3]">
                    <img
                      src={activeHotspot.image}
                      alt={activeHotspot.imageAlt}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <p className="text-xs text-[#6B6358] font-sans-body leading-relaxed">
                    {activeHotspot.description}
                  </p>

                  {/* Technical Specs List */}
                  <div className="grid grid-cols-2 gap-3 text-xs font-mono-tech bg-[#F3F1EC] p-3 rounded border border-[#E2DDD3]">
                    <div>
                      <span className="text-[#8F877B] block text-[10px] uppercase">Capacity</span>
                      <span className="text-[#2B2620] font-bold">{activeHotspot.capacity}</span>
                    </div>
                    <div>
                      <span className="text-[#8F877B] block text-[10px] uppercase">Floor Area</span>
                      <span className="text-[#2B2620] font-bold">{activeHotspot.sqft} sq ft</span>
                    </div>
                    <div>
                      <span className="text-[#8F877B] block text-[10px] uppercase">Acoustic Isolation</span>
                      <span className="text-[#2B2620] font-bold">{activeHotspot.acousticRating}</span>
                    </div>
                    <div>
                      <span className="text-[#8F877B] block text-[10px] uppercase">Daylight Profile</span>
                      <span className="text-[#2B2620] font-bold truncate block">{activeHotspot.naturalLight}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    onClick={() => onSelectSpace(activeHotspot)}
                    className="w-full py-3 bg-[#D97706] hover:bg-[#B45309] text-white font-mono-tech font-bold text-xs uppercase tracking-wider rounded transition-colors flex items-center justify-center gap-2"
                  >
                    <span>Reserve Time Slot in {activeHotspot.name}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-center text-[#8F877B] py-12 space-y-2 font-mono-tech">
                <Info className="w-8 h-8 text-[#D97706]" />
                <p>Click any map hotspot pin on the floorplan to inspect space details.</p>
              </div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
};
