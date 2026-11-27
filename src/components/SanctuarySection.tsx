import React, { useState } from 'react';
import { SANCTUARY_SPACES, COMMUNITY_ROLES, COMMUNITY_PROGRAMS } from '../data/groundedData';
import { SanctuarySpace } from '../types';
import { Utensils, Wrench, BookHeart, Armchair, DoorOpen } from 'lucide-react';

interface SanctuarySectionProps {
  onOpenVisitModal: () => void;
}

export const SanctuarySection: React.FC<SanctuarySectionProps> = ({ onOpenVisitModal }) => {
  const [selectedSpaceId, setSelectedSpaceId] = useState<string>(SANCTUARY_SPACES[0].id);

  const selectedSpace = SANCTUARY_SPACES.find(s => s.id === selectedSpaceId) || SANCTUARY_SPACES[0];

  const spaceIcons: Record<string, React.ReactNode> = {
    'open-table': <Utensils className="text-[#D95328]" size={20} />,
    'warm-workshop': <Wrench className="text-[#D95328]" size={20} />,
    'memory-room': <BookHeart className="text-[#D95328]" size={20} />,
    'quiet-room': <Armchair className="text-[#D95328]" size={20} />,
    'open-entrance': <DoorOpen className="text-[#D95328]" size={20} />
  };

  return (
    <section id="sanctuary" className="py-24 border-b border-[#2C2925] bg-[#161514]">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 space-y-3">
          <div className="text-xs font-mono text-[#D95328] tracking-widest uppercase">
            PART 3 — 공동체와 성소 · 곁집 (GYEOT HOUSE)
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif text-[#F4F0E8] font-medium leading-tight">
            위계는 없다. 곁에 있을 뿐이다
          </h2>
          <p className="text-sm sm:text-base text-[#9E968A] leading-relaxed">
            등급·심사·강등 없음 — 인간의 능력을 측정하는 것은 종교가 할 일이 아닙니다.
            곁집은 접지소의 토방·화덕·공방을 이어받되 맨발이나 기기 반납을 강제하지 않는, 동네의 작은 거점 공간입니다.
          </p>
        </div>

        {/* Entrance Gate Banners (Slide 13 & 14 Quotations) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-16">
          <div className="p-6 bg-[#1A1816] border border-[#2D2A26] flex items-start gap-4">
            <div className="p-2 bg-[#25221E] text-[#D95328] shrink-0 font-mono text-xs">
              문턱 1
            </div>
            <div>
              <div className="text-xs font-mono text-[#8C8479] uppercase">
                열린 입구 · 자발적 보관함
              </div>
              <p className="text-lg font-serif text-[#E06D44] mt-1">
                "당신은 아무것도 잘못하지 않았습니다."
              </p>
              <p className="text-xs text-[#8C8479] mt-1">
                접지회 시절 기기 반납함 위에 있던 문장을, 이제는 원하는 사람만 쓰는 보관함 위에 남겼습니다.
              </p>
            </div>
          </div>

          <div className="p-6 bg-[#1A1816] border border-[#2D2A26] flex items-start gap-4">
            <div className="p-2 bg-[#25221E] text-[#D95328] shrink-0 font-mono text-xs">
              문턱 2
            </div>
            <div>
              <div className="text-xs font-mono text-[#8C8479] uppercase">
                곁집 문턱 · 현판
              </div>
              <p className="text-lg font-serif text-[#E06D44] mt-1">
                "오늘은 아무것도 해내지 않아도 괜찮습니다. 당신의 자리가 있습니다."
              </p>
              <p className="text-xs text-[#8C8479] mt-1">
                "여기서는 아무도 당신을 대신해주지 않습니다"라는 접지회의 현판을 위로와 소속감의 문장으로 바꾸었습니다.
              </p>
            </div>
          </div>
        </div>

        {/* Architectural Space Layout Explorer */}
        <div className="mb-20 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h3 className="text-2xl font-serif text-[#F4F0E8]">
              곁집 — 평면 공간 설계
            </h3>
            <span className="text-xs font-mono text-[#8C8479]">
              ARCHITECTURAL FLOOR PLAN & CONDUCT
            </span>
          </div>

          {/* Interactive Sanctuary Blueprint */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left: Interactive Blueprint Diagram */}
            <div className="lg:col-span-6 bg-[#1A1816] border border-[#2D2A26] p-6 space-y-4">
              <div className="text-xs font-mono text-[#8C8479] uppercase tracking-wider mb-2">
                공간 조감도 (구역을 선택하십시오)
              </div>

              {/* Architectural Schematic SVG Diagram */}
              <div className="border border-[#332F2A] bg-[#141312] p-4 relative aspect-[4/3] flex flex-col">
                
                <div className="grid grid-cols-3 gap-3 flex-1">
                <button
                  onClick={() => setSelectedSpaceId('memory-room')}
                  className={`p-3 row-span-2 flex flex-col justify-center border text-center transition-all cursor-pointer ${
                    selectedSpaceId === 'memory-room' ? 'border-[#D95328] bg-[#221F1C] text-white' : 'border-[#332F2A] text-[#8C8479] hover:border-[#4D4740]'
                  }`}
                >
                  <span className="text-xs font-mono block">MEMORY</span>
                  <span className="text-sm font-serif">기억방</span>
                </button>
                <button
                  onClick={() => setSelectedSpaceId('open-table')}
                  className={`col-span-2 row-span-2 p-6 border text-center transition-all cursor-pointer flex flex-col justify-center ${
                    selectedSpaceId === 'open-table' ? 'border-[#D95328] bg-[#221F1C] text-white' : 'border-[#332F2A] text-[#8C8479] hover:border-[#4D4740]'
                  }`}
                >
                  <span className="text-xs font-mono text-[#D95328] block mb-1">CENTER</span>
                  <span className="text-xl font-serif">열린 식탁</span>
                  <span className="text-xs text-[#8C8479] block mt-1">누구나 앉는 나무 식탁</span>
                </button>
                <button
                  onClick={() => setSelectedSpaceId('quiet-room')}
                  className={`p-3 border text-center transition-all cursor-pointer ${
                    selectedSpaceId === 'quiet-room' ? 'border-[#D95328] bg-[#221F1C] text-white' : 'border-[#332F2A] text-[#8C8479] hover:border-[#4D4740]'
                  }`}
                >
                  <span className="text-xs font-mono block">QUIET</span>
                  <span className="text-sm font-serif">조용한 방</span>
                </button>
                <button
                  onClick={() => setSelectedSpaceId('warm-workshop')}
                  className={`p-3 col-span-2 border text-center transition-all cursor-pointer ${
                    selectedSpaceId === 'warm-workshop' ? 'border-[#D95328] bg-[#221F1C] text-white' : 'border-[#332F2A] text-[#8C8479] hover:border-[#4D4740]'
                  }`}
                >
                  <span className="text-xs font-mono block">WORKSHOP</span>
                  <span className="text-sm font-serif">온기 공방</span>
                </button>
                </div>

                <button
                  onClick={() => setSelectedSpaceId('open-entrance')}
                  className={`p-3 mt-3 border text-center transition-all cursor-pointer ${
                    selectedSpaceId === 'open-entrance' ? 'border-[#D95328] bg-[#221F1C] text-white' : 'border-[#332F2A] text-[#8C8479] hover:border-[#4D4740]'
                  }`}
                >
                  <span className="text-xs font-mono block">ENTRANCE</span>
                  <span className="text-sm font-serif">열린 입구 (자발적 보관함)</span>
                </button>

              </div>

              <p className="text-[11px] text-[#787168] font-mono text-center">
                잘 지내지 못한 날에도 들어올 수 있는 곳. 이곳에 당신의 자리가 있습니다.
              </p>
            </div>

            {/* Right: Selected Space Details */}
            <div className="lg:col-span-6 bg-[#1A1816] border border-[#2D2A26] p-8 space-y-6">
              
              <div className="flex items-center gap-3">
                <div className="p-3 bg-[#24211D] border border-[#38332D]">
                  {spaceIcons[selectedSpace.id]}
                </div>
                <div>
                  <div className="text-xs font-mono text-[#D95328]">
                    {selectedSpace.purpose}
                  </div>
                  <h4 className="text-2xl font-serif text-[#F4F0E8]">
                    {selectedSpace.name}
                  </h4>
                </div>
              </div>

              <blockquote className="border-l border-[#D95328] pl-4 py-1 text-base font-serif italic text-[#E06D44]">
                {selectedSpace.quote}
              </blockquote>

              <p className="text-sm text-[#C7C0B5] leading-relaxed font-light">
                {selectedSpace.description}
              </p>

              <div className="p-4 bg-[#141312] border border-[#2D2A26] space-y-1">
                <span className="text-xs font-mono text-[#8C8479] uppercase">공간 규율 (RULE)</span>
                <p className="text-xs text-[#A8A29A] leading-relaxed">
                  {selectedSpace.rules}
                </p>
              </div>

              <div className="pt-2">
                <button
                  onClick={onOpenVisitModal}
                  className="px-5 py-2.5 bg-[#D95328] hover:bg-[#C2451C] text-white text-xs font-medium tracking-wide transition-colors cursor-pointer"
                >
                  곁집 방문 안내 보기 (데모)
                </button>
              </div>

            </div>

          </div>
        </div>

        {/* Community Non-Hierarchy Roles (Slide 14) */}
        <div className="pt-12 border-t border-[#2C2925] space-y-8">
          <div>
            <span className="text-xs font-mono text-[#D95328] uppercase">
              공동체의 네 가지 모습
            </span>
            <h3 className="text-2xl font-serif text-[#F4F0E8] mt-1">
              운영의 역할은 있어도, 종교적 우월은 없다
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {COMMUNITY_ROLES.map((role, idx) => (
              <div key={idx} className="p-6 bg-[#1A1816] border border-[#2D2A26] space-y-3">
                <div className="flex items-center justify-between text-xs font-mono text-[#8C8479]">
                  <span>ROLE 0{idx + 1}</span>
                  <span className="text-[#D95328]">{role.badge}</span>
                </div>
                <h4 className="text-xl font-serif text-[#F4F0E8]">
                  {role.name}
                </h4>
                <div className="text-xs text-[#A8A29A] font-serif">
                  {role.subtitle}
                </div>
                <p className="text-xs text-[#8C8479] leading-relaxed pt-2 border-t border-[#262421]">
                  {role.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Community Programs */}
        <div className="mt-16 space-y-6">
          <div>
            <span className="text-xs font-mono text-[#D95328] uppercase">
              공동체 활동 프로그램
            </span>
            <h3 className="text-2xl font-serif text-[#F4F0E8] mt-1">
              곁집에서 하는 일
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {COMMUNITY_PROGRAMS.map((program) => (
              <div key={program.name} className="p-5 bg-[#1A1816] border border-[#2D2A26] space-y-2">
                <h4 className="text-lg font-serif text-[#F4F0E8]">{program.name}</h4>
                <p className="text-xs text-[#A8A29A] leading-relaxed">{program.desc}</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-[#8C8479] leading-relaxed">
            실제 운영 중인 프로그램이 아니라 종교 세계관 속 설계입니다. 식사와 지원의 규모는 자원과 안전 여건에 맞추며 종교 가입을 조건으로 삼지 않습니다.
            참여와 탈퇴는 자유롭고, 회비·기부는 자발적이며 사용 내역을 공개합니다. 운영자에 대한 이의 제기와 외부 신고를 막지 않습니다.
          </p>
        </div>

        {/* Death & Afterlife Concept */}
        <div className="mt-16 p-8 md:p-10 bg-[#1C1A18] border border-[#2D2A26] space-y-4">
          <div className="text-xs font-mono text-[#D95328] uppercase">
            죽음관 — 잊히더라도 존엄은 사라지지 않는다
          </div>
          <h3 className="text-2xl sm:text-3xl font-serif text-[#F4F0E8]">
            "모든 기억이 흐려져도, 그가 살아 있었다는 사실은 사라지지 않는다"
          </h3>
          <p className="text-sm text-[#BDB5A8] leading-relaxed max-w-3xl font-light">
            곁은 영혼의 불멸이나 사후세계의 존재를 단정하지 않습니다. 
            떠난 사람의 삶은 <strong className="text-white font-normal">함께했던 이야기, 남긴 물건, 다른 이들에게 전해진 습관과 마음</strong>을 통해 기억됩니다. 
            접지회의 '두 번째 죽음'은 장례가 끝나는 조건이 아니라 관계가 변하고 기억이 흐려지는 현상의 상징으로 남겼고, 곁집의 기억방은 그 기억을 각자의 속도로 돌아보는 자리입니다.
          </p>
        </div>

      </div>
    </section>
  );
};
