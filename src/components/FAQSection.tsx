import React, { useState } from 'react';
import { FAQS } from '../data/faqData';
import { ChevronDown, HelpCircle, MessageSquare } from 'lucide-react';

export const FAQSection: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const [filterCat, setFilterCat] = useState<string>('All');

  const categories = ['All', 'Access', 'Amenities', 'Acoustics', 'Billing'];

  const filteredFaqs = filterCat === 'All'
    ? FAQS
    : FAQS.filter(f => f.category === filterCat);

  return (
    <section id="faqs" className="py-20 border-b border-[#E2DDD3] bg-[#FAF8F5]">
      <div className="max-w-5xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-mono-tech text-[#D97706] font-bold uppercase tracking-wider">
            <HelpCircle className="w-4 h-4 text-[#D97706]" />
            Frequently Answered Operations Questions
          </div>
          <h2 className="font-serif-display text-3xl sm:text-4xl text-[#2B2620]">
            Everything you need to know about working at Foundry
          </h2>
          <p className="text-sm text-[#6B6358] font-sans-body">
            Direct answers regarding door access app setup, fiber speeds, guest passes, coffee, and billing terms.
          </p>

          {/* Category Filter Pills */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilterCat(cat)}
                className={`px-3.5 py-1.5 rounded text-xs font-mono-tech uppercase tracking-wider transition-all border ${
                  filterCat === cat
                    ? 'bg-[#2B2620] text-white border-[#2B2620]'
                    : 'bg-[#F3F1EC] text-[#6B6358] border-[#E2DDD3] hover:border-[#2B2620]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {filteredFaqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="bg-[#F3F1EC] border border-[#E2DDD3] rounded-lg overflow-hidden transition-colors"
              >
                <button
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full p-5 text-left flex justify-between items-center gap-4 hover:bg-[#EBE7DF] transition-colors focus:outline-none"
                >
                  <div className="flex items-center gap-3">
                    <span className="px-2 py-0.5 bg-[#FAF8F5] border border-[#E2DDD3] rounded text-[10px] font-mono-tech text-[#D97706] font-bold uppercase">
                      {faq.category}
                    </span>
                    <span className="font-serif-display text-lg sm:text-xl text-[#2B2620]">
                      {faq.question}
                    </span>
                  </div>
                  <ChevronDown className={`w-5 h-5 text-[#2B2620] shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-[#6B6358] font-sans-body leading-relaxed border-t border-[#E2DDD3]/50">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
