import React, { useState } from 'react';
import { FAQS } from '../data/groundedData';
import { ChevronDown, ChevronUp } from 'lucide-react';

export const FaqSection: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 border-b border-[#2C2925] bg-[#161514]">
      <div className="max-w-6xl mx-auto px-6">

        {/* Section Header */}
        <div className="max-w-3xl mb-12 space-y-3">
          <div className="text-xs font-mono text-[#D95328] tracking-widest uppercase">
            자주 묻는 질문 — FAQ
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif text-[#F4F0E8] font-medium leading-tight">
            부담 없이 이해하고, 스스로 선택하도록
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.q} className="bg-[#1A1816] border border-[#2D2A26]">
                <button
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full text-left p-5 sm:p-6 flex items-start justify-between gap-4 cursor-pointer hover:bg-[#201D1A]"
                >
                  <span className="text-lg font-serif text-[#F4F0E8]">Q. {item.q}</span>
                  <span className="text-[#8C8479] shrink-0 mt-1">
                    {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                  </span>
                </button>
                {isOpen && (
                  <p className="px-5 pb-6 sm:px-6 text-sm text-[#C7C0B5] leading-relaxed animate-fadeIn">
                    A. {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
