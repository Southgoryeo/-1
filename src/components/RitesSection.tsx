import React, { useState } from 'react';
import { RITES } from '../data/groundedData';
import { RiteItem } from '../types';
import { Calendar, MessageSquare, Utensils, UserCheck, Award, HandHeart } from 'lucide-react';

interface RitesSectionProps {
  onOpenJournal: () => void;
}

export const RitesSection: React.FC<RitesSectionProps> = ({ onOpenJournal }) => {
  const [selectedRiteId, setSelectedRiteId] = useState<string>(RITES[0].id);

  const selectedRite = RITES.find((r) => r.id === selectedRiteId) || RITES[0];

  const riteIcons: Record<string, React.ReactNode> = {
    'daily-touch': <Calendar size={18} className="text-[#D95328]" />,
    'words-of-heart': <MessageSquare size={18} className="text-[#D95328]" />,
    'whole-evening': <Utensils size={18} className="text-[#D95328]" />,
    'speak-again': <UserCheck size={18} className="text-[#D95328]" />,
    'first-touch': <Award size={18} className="text-[#D95328]" />,
    'bear-together': <HandHeart size={18} className="text-[#D95328]" />
  };

  return (
    <section id="rites" className="py-24 border-b border-[#2C2925] bg-[#141312]">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 space-y-3">
          <div className="text-xs font-mono text-[#D95328] tracking-widest uppercase">
            PART 3 — 어떻게 사는가 · 오늘의 수행
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif text-[#F4F0E8] font-medium leading-tight">
            더 해내기 위한 수행이 아니라, 서로를 기억하는 의례
          </h2>
          <p className="text-sm sm:text-base text-[#9E968A] leading-relaxed">
            수행 점수도, 출석 순위도, 의무 인증도 없습니다. 접지회의 다섯 의례를 하루 3분, 주 1회 식사처럼 쉬운 일상 의례로 바꾸고 함께 감당하는 성사를 더했습니다.
            어떤 의례에도 상처를 내거나 고통을 견딜 필요가 없으며, 보조기기나 디지털 도구 사용은 참여를 막지 않습니다.
          </p>
        </div>

        {/* 5 Rites Navigation Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-10">
          {RITES.map((rite, idx) => {
            const isSelected = rite.id === selectedRiteId;
            return (
              <button
                key={rite.id}
                onClick={() => setSelectedRiteId(rite.id)}
                className={`text-left p-5 border transition-all cursor-pointer flex flex-col justify-between h-44 ${
                  isSelected
                    ? 'bg-[#1C1A18] border-[#D95328] shadow-sm'
                    : 'bg-[#181615] border-[#2C2925] hover:border-[#3E3A34]'
                }`}
              >
                <div>
                  {/* Card shows the short frequency only; the full schedule is in the detail view */}
                  <div className="flex items-center justify-between gap-3 text-xs font-mono text-[#8C8479] mb-3 whitespace-nowrap">
                    <span>0{idx + 1}</span>
                    <span>{rite.frequency.split(' (')[0]}</span>
                  </div>
                  <div className="text-xl font-serif text-[#F4F0E8] flex items-center gap-2">
                    <span>{rite.korean}</span>
                    <span className="text-xs text-[#8C8479] font-normal">(옛 {rite.formerName})</span>
                  </div>
                </div>

                <div className="text-xs text-[#9E968A] line-clamp-3 mt-2 leading-relaxed">
                  {rite.summary}
                </div>
              </button>
            );
          })}
        </div>

        {/* Featured Rite In-Depth Detail View */}
        <div className="bg-[#1A1816] border border-[#2D2A26] p-8 md:p-12 space-y-8">
          
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#2C2925] pb-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[#24211D] border border-[#38332D] flex items-center justify-center">
                {riteIcons[selectedRite.id]}
              </div>
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-[#D95328]">
                  <span>{selectedRite.type}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedRite.frequency}</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-serif text-[#F4F0E8]">
                  {selectedRite.korean}
                </h3>
              </div>
            </div>

            {selectedRite.id === 'daily-touch' && (
              <button
                onClick={onOpenJournal}
                className="px-4 py-2 bg-[#D95328] hover:bg-[#C2451C] text-white text-xs font-medium tracking-wide transition-colors cursor-pointer whitespace-nowrap"
              >
                오늘의 닿음 해 보기
              </button>
            )}
          </div>

          {/* Core Precept */}
          <div className="border-l-2 border-[#D95328] pl-5 py-1">
            <div className="text-xs font-mono text-[#8C8479] uppercase mb-1">
              의미 (MEANING) · 접지회의 「{selectedRite.formerName}」을 이어받음
            </div>
            <p className="text-lg sm:text-xl font-serif text-[#E06D44]">
              "{selectedRite.precept}"
            </p>
          </div>

          {/* Description */}
          <p className="text-base text-[#C7C0B5] leading-relaxed max-w-3xl font-light">
            {selectedRite.description}
          </p>

          {/* Detailed Guide Checklist */}
          <div className="pt-6 border-t border-[#2C2925] space-y-4">
            <h4 className="text-xs font-mono text-[#8C8479] tracking-wider uppercase">
              해 보는 방법 (HOW TO)
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {selectedRite.detailedGuide.map((guide, gIdx) => (
                <div key={gIdx} className="p-4 bg-[#141312] border border-[#262421] space-y-2">
                  <div className="text-xs font-mono text-[#D95328]">
                    0{gIdx + 1}
                  </div>
                  <p className="text-xs text-[#B5ADA0] leading-relaxed">
                    {guide}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Prayer 「오늘도 곁에」 */}
        <div className="mt-12 p-8 md:p-12 bg-[#1A1816] border border-[#2D2A26] grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4 space-y-3">
            <div className="text-xs font-mono text-[#D95328] uppercase tracking-wider">
              공동체 기도문
            </div>
            <h3 className="text-2xl font-serif text-[#F4F0E8]">「오늘도 곁에」</h3>
            <p className="text-xs text-[#8C8479] leading-relaxed">
              인격신에게 초자연적 개입을 청하는 주문이 아니라, 신성한 닿음 앞에서 자신의 태도를 돌아보는 기도문입니다.
            </p>
          </div>
          <blockquote className="lg:col-span-8 text-lg sm:text-xl font-serif text-[#E8E2D7] leading-loose border-l-2 border-[#D95328] pl-6">
            오늘 내가 받은 온기를 기억하게 하소서.<br />
            내가 미처 듣지 못한 마음에 귀 기울이게 하소서.<br />
            혼자 감당할 수 없는 날에는 도움을 청하게 하시고,<br />
            누군가의 힘든 날에는 조용히 곁을 내어주게 하소서.<br />
            아무것도 이루지 못한 날에도 나의 존엄을 잊지 않게 하소서.<br />
            <span className="text-[#E06D44]">오늘도, 서로의 곁에.</span>
          </blockquote>
        </div>

      </div>
    </section>
  );
};
