import React from 'react';
import { Wifi, ShieldCheck, Airplay, Coffee, Key, Armchair, Sun, Cpu } from 'lucide-react';

export const SpecsGrid: React.FC = () => {
  const specs = [
    {
      icon: Wifi,
      title: '1Gbps Symmetrical Fiber + Starlink',
      subtitle: 'Redundant Network Infrastructure',
      desc: 'Primary Wave Enterprise Fiber line with sub-4ms ping, backed up by automatic failover Starlink Satellite. Ethernet jacks at all dedicated desks.'
    },
    {
      icon: ShieldCheck,
      title: 'STC 54 Acoustic Isolation',
      subtitle: 'Confidential Phone Pods',
      desc: 'Triple-pane soundproof telephone booths with wool felt acoustic baffling. Tested below 35 dB ambient interior sound level.'
    },
    {
      icon: Airplay,
      title: 'MERV 13 Air Filtration & CO2',
      subtitle: 'Real-Time Air Quality Monitoring',
      desc: 'Continuous HVAC air exchanges with MERV 13 HEPA filters and live interior CO2 sensors maintaining ambient levels under 600 ppm for alertness.'
    },
    {
      icon: Armchair,
      title: 'Herman Miller & Steelcase Ergonomics',
      subtitle: 'Postural Health Furniture',
      desc: 'Every chair is a fully adjustable Herman Miller Aeron or Steelcase Gesture. Electric dual-motor sit-stand desks in private studios.'
    },
    {
      icon: Coffee,
      title: 'La Marzocco Espresso Bar',
      subtitle: 'Heart Coffee Roasters',
      desc: 'Dual-group La Marzocco Linea PB machine stocked with single-origin beans roasted weekly in Portland. Oatly oat milk & cold brew on tap.'
    },
    {
      icon: Key,
      title: 'Kisi Bluetooth Mobile Access',
      subtitle: '24/7 Keyless Door Locks',
      desc: 'Instant iOS & Android digital key pass link. Tap your phone against brass readers for keyless building, elevator, and suite entry.'
    }
  ];

  return (
    <section className="py-20 border-b border-[#E2DDD3] bg-[#2B2620] text-[#F3F1EC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mb-12 space-y-3">
          <div className="text-xs font-mono-tech text-[#D97706] font-bold uppercase tracking-wider">
            Building Infrastructure & Technical Specifications
          </div>
          <h2 className="font-serif-display text-3xl sm:text-4xl text-[#F3F1EC]">
            Engineered like a modern data center, styled like a design studio
          </h2>
          <p className="text-sm text-[#C5BEB3] font-sans-body">
            We believe workspace productivity is a direct function of physical air quality, network latency, ergonomics, and acoustic isolation.
          </p>
        </div>

        {/* Specs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {specs.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="p-6 bg-[#383129] border border-[#4A4238] rounded-lg hover:border-[#D97706] transition-colors space-y-3"
              >
                <div className="w-10 h-10 rounded bg-[#2B2620] border border-[#524940] flex items-center justify-center text-[#D97706]">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] font-mono-tech text-[#D97706] uppercase tracking-wider font-bold">
                    {item.subtitle}
                  </div>
                  <h3 className="font-serif-display text-xl text-[#F3F1EC] mt-0.5">
                    {item.title}
                  </h3>
                </div>
                <p className="text-xs text-[#C5BEB3] font-sans-body leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
