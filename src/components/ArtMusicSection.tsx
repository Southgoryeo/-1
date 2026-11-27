import React, { useState } from 'react';
import { ANTHEM_VERSES } from '../data/groundedData';
import { Music } from 'lucide-react';

const LIGHT_SHEETS = ['#D95328', '#7A8A70', '#E3A56B'];

// 「겹빛」: 반투명 종이를 겹치면 겹친 자리에 새 색이 생긴다
const LayeredLight: React.FC = () => {
  const [closeness, setCloseness] = useState(30);
  const spread = (100 - closeness) * 0.9;
  return (
    <div className="p-6 bg-[#141312] border border-[#2D2A26] space-y-4">
      <div className="relative h-56 overflow-hidden" aria-hidden="true">
        {LIGHT_SHEETS.map((color, i) => (
          <div
            key={color}
            className="absolute top-1/2 left-1/2 w-36 h-36 rounded-full mix-blend-screen transition-transform duration-300 motion-reduce:transition-none"
            style={{
              backgroundColor: color,
              opacity: 0.7,
              transform: `translate(calc(-50% + ${(i - 1) * spread}px), calc(-50% + ${i === 1 ? -spread * 0.35 : spread * 0.2}px))`,
            }}
          />
        ))}
      </div>
      <label className="block">
        <span className="text-xs font-mono text-[#8C8479]">종이를 서로 가까이 겹쳐 보세요</span>
        <input
          type="range"
          min={0}
          max={100}
          value={closeness}
          onChange={(e) => setCloseness(Number(e.target.value))}
          className="mt-2 w-full accent-[#D95328] cursor-pointer"
        />
      </label>
      <p className="text-xs text-[#A8A29A]">
        {closeness > 75 ? '세 장이 겹친 자리에, 어느 한 장에도 없던 빛이 생겼습니다.' : '아직 각자의 색입니다. 조금 더 가까이.'}
      </p>
    </div>
  );
};

export const ArtMusicSection: React.FC = () => (
  <section id="art" className="py-24 border-b border-[#2C2925] bg-[#161514]">
    <div className="max-w-6xl mx-auto px-6">

      {/* Section Header */}
      <div className="max-w-3xl mb-16 space-y-3">
        <div className="text-xs font-mono text-[#D95328] tracking-widest uppercase">
          PART 4 — 예술과 음악
        </div>
        <h2 className="text-3xl sm:text-4xl font-serif text-[#F4F0E8] font-medium leading-tight">
          관계가 쌓이며 변하는 작품, 함께 부르는 노래
        </h2>
        <p className="text-sm sm:text-base text-[#9E968A] leading-relaxed">
          곁의 작품과 성가는 하나의 주제, 누구에게나 곁에 있을 자리가 있다는 믿음에서 나왔습니다.
        </p>
      </div>

      {/* Artworks */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-20">
        <div className="space-y-6">
          <div className="p-8 bg-[#1A1816] border border-[#2D2A26] space-y-3">
            <div className="text-xs font-mono text-[#D95328]">대표 작품</div>
            <h3 className="text-2xl font-serif text-[#F4F0E8]">「남겨진 자리」</h3>
            <p className="text-sm text-[#C7C0B5] leading-relaxed font-light">
              곁집 기억방 한쪽에 오래된 식탁과 빈 의자를 두고, 원하는 사람이 익명으로 종이 편지나 이야기를 남길 수 있게 합니다.
              완성된 형태를 보존하는 작품이 아니라 관계가 쌓이며 변해 가는 작품입니다.
            </p>
            <p className="text-xs text-[#8C8479] leading-relaxed">
              공개 여부와 철회 방법을 안내하며, 개인의 슬픔을 전시하기 위해 이야기를 억지로 모으지 않습니다.
            </p>
          </div>
          <div className="p-8 bg-[#1A1816] border border-[#2D2A26] space-y-3">
            <div className="text-xs font-mono text-[#D95328]">보조 작품</div>
            <h3 className="text-2xl font-serif text-[#F4F0E8]">「겹빛」</h3>
            <p className="text-sm text-[#C7C0B5] leading-relaxed font-light">
              서로 다른 색의 반투명 종이를 겹쳐 빛을 통과시킵니다. 겹쳐진 부분의 새로운 색은 함께 감당하는 성사를 눈으로 보여 줍니다.
            </p>
          </div>
        </div>
        <LayeredLight />
      </div>

      {/* Anthem */}
      <div className="p-8 md:p-12 bg-[#1C1A18] border border-[#2D2A26] space-y-10">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2">
            <div className="text-xs font-mono text-[#D95328] uppercase tracking-wider">대표 성가 · 신규 가사 초안</div>
            <h3 className="text-3xl font-serif text-[#F4F0E8]">「오늘도 곁에」</h3>
            <p className="text-sm text-[#9E968A]">함께 살아가는 모든 사람을 위한 노래</p>
          </div>
          <Music className="text-[#D95328]" size={24} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
          {ANTHEM_VERSES.map((verse) => (
            <div key={verse.label} className="space-y-2">
              <div className="text-xs font-mono text-[#8C8479]">{verse.label}</div>
              <p className={`text-lg font-serif leading-loose ${verse.label.includes('후렴') ? 'text-[#E06D44]' : 'text-[#E8E2D7]'}`}>
                {verse.lines.map((line, i) => (
                  <React.Fragment key={i}>
                    {line}
                    {i < verse.lines.length - 1 && <br />}
                  </React.Fragment>
                ))}
              </p>
            </div>
          ))}
        </div>

        <div className="pt-6 border-t border-[#2C2925] grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-[#A8A29A] leading-relaxed">
          <p>
            <span className="font-mono text-[#D95328]">제작 방향</span> — 피아노와 어쿠스틱 기타, 따뜻한 현악, 후반부의 소규모 합창.
            약 72~80 BPM의 느린 4/4박자, 쉬운 후렴과 편안한 음역. 음악 생성 AI를 쓸 경우 제작 과정을 밝히고 자동 재생하지 않습니다.
          </p>
          <p>
            <span className="font-mono text-[#D95328]">창교 배경 음악</span> — 접지회 시절의 AI 활용 창작곡과
            "기계는 대신할 수 있다. 그러나 책임질 수는 없다"라는 메시지는 곁의 창교 배경 음악으로 보존합니다.
            새 성가의 음원은 아직 제작 전이라 가사만 공개합니다.
          </p>
        </div>
      </div>

    </div>
  </section>
);
