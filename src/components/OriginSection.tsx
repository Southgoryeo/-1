import React, { useState } from 'react';
import { ORIGIN_STORIES } from '../data/groundedData';
import { BookOpen, Hammer, Sparkles, AlertCircle } from 'lucide-react';

export const OriginSection: React.FC = () => {
  const [activeStoryIdx, setActiveStoryIdx] = useState(1); // Default to the Myth of the First Grounding

  const storyIcons = [BookOpen, Hammer, AlertCircle];

  return (
    <section id="origin" className="py-24 border-b border-[#2C2925] bg-[#141312]">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 space-y-3">
          <div className="text-xs font-mono text-[#D95328] tracking-widest uppercase">
            PART 1 — 왜 이 종교가 생겼는가
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif text-[#F4F0E8] font-medium leading-tight">
            완벽한 복제 대신, 함께 먹는 한 끼
          </h2>
          <p className="text-sm sm:text-base text-[#9E968A] leading-relaxed">
            정보는 완전하게 복제되어도, 그것을 사이에 두고 함께했던 시간까지 돌아오지는 않습니다.
            곁의 역사는 한 권의 파쇄된 책과, 첫곁 윤서온이 이웃과 함께 앉은 어머니의 식탁에서 시작되었습니다.
          </p>
        </div>

        {/* Timeline Tabs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-10 border-b border-[#2C2925] pb-4">
          {ORIGIN_STORIES.map((story, idx) => {
            const Icon = storyIcons[idx];
            const isActive = activeStoryIdx === idx;
            return (
              <button
                key={story.year}
                onClick={() => setActiveStoryIdx(idx)}
                className={`text-left p-4 transition-all duration-200 cursor-pointer border ${
                  isActive 
                    ? 'bg-[#1C1A18] border-[#D95328] text-white shadow-sm' 
                    : 'bg-transparent border-transparent hover:border-[#38342F] text-[#8C8479]'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-mono mb-2">
                  <span className={isActive ? 'text-[#D95328]' : 'text-[#706A62]'}>{story.year}</span>
                  <span>{story.tag}</span>
                </div>
                <div className={`text-base font-serif font-medium ${isActive ? 'text-[#F4F0E8]' : 'text-[#A8A29A]'}`}>
                  {story.title}
                </div>
              </button>
            );
          })}
        </div>

        {/* Featured Story Display */}
        {(() => {
          const current = ORIGIN_STORIES[activeStoryIdx];
          return (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 bg-[#1A1816] border border-[#2D2A26] p-8 md:p-12">
              
              {/* Main Narrative Column */}
              <div className="lg:col-span-8 space-y-6">
                <div className="flex items-center gap-3 text-xs font-mono text-[#D95328]">
                  <span>연대기 기록</span>
                  <span aria-hidden="true">·</span>
                  <span>{current.year} ARCHIVE</span>
                </div>

                <h3 className="text-2xl md:text-3xl font-serif text-[#F4F0E8] leading-snug">
                  {current.title}
                </h3>

                <blockquote className="border-l-2 border-[#D95328] pl-5 py-1 text-lg sm:text-xl font-serif text-[#E06D44] italic">
                  {current.summary}
                </blockquote>

                <p className="text-base text-[#BDB5A8] leading-relaxed whitespace-pre-line font-light">
                  {current.detail}
                </p>

                {activeStoryIdx === 1 && (
                  <div className="mt-8 p-5 bg-[#221F1C] border border-[#38342F] space-y-3">
                    <div className="text-xs font-mono uppercase tracking-wider text-[#A89E90]">
                      첫 번째 식탁이 남긴 두 문장
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                      <div className="p-3 bg-[#181615] border border-[#2D2925]">
                        <p className="text-sm font-serif text-[#F4F0E8]">
                          "혼자 고치지 못해도 괜찮아요. 같이 먹을 수 있으면 된 거죠." — 이웃
                        </p>
                      </div>
                      <div className="p-3 bg-[#181615] border border-[#2D2925]">
                        <p className="text-sm font-serif text-[#D95328]">
                          "세계는 나에게 저항했고, 나는 그 저항에 응답했다. 그리고 내가 응답할 수 없던 날, 누군가 나에게 응답해주었다." — 《닿음의 책》 1장
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Curatorial Annotation Column (Slide 3 & 4 Right Notes) */}
              <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-[#2C2925] lg:pl-8 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="text-xs font-mono uppercase tracking-widest text-[#8C8479]">
                    신학적 주석 (註釋)
                  </div>

                  {activeStoryIdx === 0 && (
                    <div className="text-xs text-[#A8A29A] leading-relaxed space-y-3">
                      <p className="font-serif text-[#E0DDD5]">이 장의 위치</p>
                      <p>
                        이것은 교리의 직접적 근거가 아니라 <strong>시대의 분위기</strong>입니다.
                        이 장만 실제 사건이며, 이후의 연대기는 2035년을 배경으로 한 가상 설정입니다.
                      </p>
                      <p className="text-[#756E65] pt-2 border-t border-[#2C2925]">
                        출처: 2025 법원 공개 문서 및 언론 보도 (Project Panama)
                      </p>
                    </div>
                  )}

                  {activeStoryIdx === 1 && (
                    <div className="text-xs text-[#A8A29A] leading-relaxed space-y-3">
                      <p className="font-serif text-[#E0DDD5]">첫곁 윤서온 (가상 인물)</p>
                      <p>
                        1995년생, 창교 전 AI 기반 기억 복원 서비스 기획자. 기술에 익숙하고 합리적이지만
                        남에게 도움을 청하는 데 서툴렀던 사람입니다. 매력의 중심은 무오류성이 아니라 변화의 과정입니다.
                      </p>
                      <p>
                        첫곁은 신의 대리인이나 구원의 중개자가 아니라, 그 길을 처음 걸은 구성원입니다.
                        그의 말도 비판하고 고칠 수 있으며, 재산·충성·개인정보를 바치는 의례는 없습니다.
                      </p>
                      <p className="text-[#D95328]">
                        → 완벽한 사람이 아니라, 다시 곁을 찾은 사람.
                      </p>
                    </div>
                  )}

                  {activeStoryIdx === 2 && (
                    <div className="text-xs text-[#A8A29A] leading-relaxed space-y-3">
                      <p className="font-serif text-[#E0DDD5]">부유(浮遊)의 고통</p>
                      <p>
                        "내가 없어도 세상이 굴러간다"는 절망 앞에서, 접지회는 직접 감당하라고 말했습니다.
                        곁은 책임을 버리지 않되 <strong>인간은 존재 자체로 존엄하며, 책임은 혼자 지는 짐이 아니라 서로를 돌보는 방식</strong>이라고 말합니다.
                      </p>
                    </div>
                  )}
                </div>

                <div className="p-4 bg-[#141312] border border-[#2B2824] text-xs text-[#8C8479]">
                  <span className="text-[#D95328] font-mono">{current.year}</span> 곁 교의문서고
                </div>
              </div>

            </div>
          );
        })()}

      </div>
    </section>
  );
};
