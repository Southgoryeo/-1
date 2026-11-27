import React from 'react';
import { ArrowRight, BookOpen, Compass, Flame, Footprints, Feather, ShieldCheck } from 'lucide-react';
import { GroundingLog } from '../types';

interface HomeOverviewSectionProps {
  onNavigateTab: (tabId: string) => void;
  onOpenJournalModal: () => void;
  onOpenVisitModal: () => void;
  recentLogs: GroundingLog[];
}

export const HomeOverviewSection: React.FC<HomeOverviewSectionProps> = ({
  onNavigateTab,
  onOpenJournalModal,
  onOpenVisitModal,
  recentLogs,
}) => {
  return (
    <div className="space-y-20 py-16">
      
      {/* 4 Core Pillars Overview Grid */}
      <section className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 border-b border-[#2C2925] pb-4">
          <div>
            <div className="text-xs font-mono text-[#D95328] uppercase tracking-widest">
              PILLARS OF GYEOT
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif text-[#F4F0E8] mt-1">
              곁 핵심 안내
            </h2>
          </div>
          <p className="text-xs text-[#8C8479] max-w-sm">
            각 항목을 누르면 해당 교의와 실천 지침의 상세 페이지로 이동합니다.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Card 1: Origin & First Grounding */}
          <div 
            onClick={() => onNavigateTab('origin')}
            className="p-8 bg-[#1A1816] border border-[#2D2A26] hover:border-[#D95328] transition-all cursor-pointer group flex flex-col justify-between space-y-6"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-mono text-[#8C8479]">
                <span>PART 1 · 創敎</span>
                <span className="text-[#D95328] group-hover:translate-x-1 transition-transform flex items-center gap-1">
                  자세히 보기 <ArrowRight size={14} />
                </span>
              </div>
              <h3 className="text-xl font-serif text-[#F4F0E8] group-hover:text-[#E06D44] transition-colors">
                첫 번째 식탁 — 어머니의 식탁과 이웃의 국
              </h3>
              <p className="text-sm text-[#9E968A] leading-relaxed line-clamp-3">
                AI는 식탁을 완벽하게 재현했지만, 그 식탁을 사이에 두고 함께했던 시간은 돌아오지 않았습니다.
                혼자 고치다 다친 첫곁 윤서온에게 이웃이 말했습니다. "혼자 고치지 못해도 괜찮아요. 같이 먹을 수 있으면 된 거죠."
              </p>
            </div>
            <div className="text-xs text-[#736C63] font-mono border-t border-[#262421] pt-3">
              2025 Project Panama · 2031 첫 번째 식탁 · 2035 접지회에서 곁으로
            </div>
          </div>

          {/* Card 2: Doctrine & Friction */}
          <div 
            onClick={() => onNavigateTab('doctrine')}
            className="p-8 bg-[#1A1816] border border-[#2D2A26] hover:border-[#D95328] transition-all cursor-pointer group flex flex-col justify-between space-y-6"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-mono text-[#8C8479]">
                <span>PART 2 · 敎理</span>
                <span className="text-[#D95328] group-hover:translate-x-1 transition-transform flex items-center gap-1">
                  자세히 보기 <ArrowRight size={14} />
                </span>
              </div>
              <h3 className="text-xl font-serif text-[#F4F0E8] group-hover:text-[#E06D44] transition-colors">
                닿음의 신관과 존재의 존엄
              </h3>
              <p className="text-sm text-[#9E968A] leading-relaxed line-clamp-3">
                인격신은 없습니다. 신성한 것은 세계와 타자가 서로에게 응답하는 '닿음'입니다.
                인간은 존재 자체로 존엄하며, AI 사용이 아니라 의도적인 책임 회피를 경계합니다.
              </p>
            </div>
            <div className="text-xs text-[#736C63] font-mono border-t border-[#262421] pt-3">
              인간관 · 마찰·온기·임재 · 책임 회피 판별기 · 다시 닿음 · 함께 감당하는 성사
            </div>
          </div>

          {/* Card 3: Five Rites */}
          <div 
            onClick={() => onNavigateTab('rites')}
            className="p-8 bg-[#1A1816] border border-[#2D2A26] hover:border-[#D95328] transition-all cursor-pointer group flex flex-col justify-between space-y-6"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-mono text-[#8C8479]">
                <span>PART 3 · 儀禮</span>
                <span className="text-[#D95328] group-hover:translate-x-1 transition-transform flex items-center gap-1">
                  자세히 보기 <ArrowRight size={14} />
                </span>
              </div>
              <h3 className="text-xl font-serif text-[#F4F0E8] group-hover:text-[#E06D44] transition-colors">
                여섯 가지 일상 의례 — 하루 3분부터
              </h3>
              <p className="text-sm text-[#9E968A] leading-relaxed line-clamp-3">
                매일 3분의 '오늘의 닿음', 진심을 전하는 '마음의 말', 주 1회 '온전한 저녁',
                후회를 돌아보는 '다시 말하기', 입문 의례 '첫닿음례', 그리고 '함께 감당하는 성사'.
              </p>
            </div>
            <div className="text-xs text-[#736C63] font-mono border-t border-[#262421] pt-3">
              수행 점수·출석 순위 없음 · 기도문 「오늘도 곁에」
            </div>
          </div>

          {/* Card 4: Sanctuary & Community */}
          <div 
            onClick={() => onNavigateTab('sanctuary')}
            className="p-8 bg-[#1A1816] border border-[#2D2A26] hover:border-[#D95328] transition-all cursor-pointer group flex flex-col justify-between space-y-6"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-mono text-[#8C8479]">
                <span>PART 3 · 聖所</span>
                <span className="text-[#D95328] group-hover:translate-x-1 transition-transform flex items-center gap-1">
                  자세히 보기 <ArrowRight size={14} />
                </span>
              </div>
              <h3 className="text-xl font-serif text-[#F4F0E8] group-hover:text-[#E06D44] transition-colors">
                곁집 — 당신을 위한 자리
              </h3>
              <p className="text-sm text-[#9E968A] leading-relaxed line-clamp-3">
                등급과 위계가 없는 동네의 작은 거점. 누구나 앉는 열린 식탁, 함께 고치는 온기 공방,
                떠난 이를 기억하는 기억방, 말없이 쉬는 조용한 방, 그리고 강제하지 않는 열린 입구.
              </p>
            </div>
            <div className="text-xs text-[#736C63] font-mono border-t border-[#262421] pt-3">
              곁집 평면도 · 곁사람/동행자/첫곁/임기제 운영자 · 죽음관 · 활동 프로그램
            </div>
          </div>

          {/* Card 5: Festival */}
          <div
            onClick={() => onNavigateTab('festival')}
            className="p-8 bg-[#1A1816] border border-[#2D2A26] hover:border-[#D95328] transition-all cursor-pointer group flex flex-col justify-between space-y-6"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-mono text-[#8C8479]">
                <span>PART 4 · 祝祭</span>
                <span className="text-[#D95328] group-hover:translate-x-1 transition-transform flex items-center gap-1">
                  자세히 보기 <ArrowRight size={14} />
                </span>
              </div>
              <h3 className="text-xl font-serif text-[#F4F0E8] group-hover:text-[#E06D44] transition-colors">
                곁의 밤 — 매년 10월 둘째 토요일
              </h3>
              <p className="text-sm text-[#9E968A] leading-relaxed line-clamp-3">
                일 년에 하루, 누군가를 위해 불을 켜고 식탁에 빈 의자 하나를 남깁니다.
                함께 밥을 먹고, 곁편지를 쓰고, 「오늘도 곁에」를 부릅니다. 신앙 고백은 필요 없습니다.
              </p>
            </div>
            <div className="text-xs text-[#736C63] font-mono border-t border-[#262421] pt-3">
              창가의 등불 · 빈 의자 · 모두의 식탁 · 저녁의 순서
            </div>
          </div>

          {/* Card 6: Art & Music */}
          <div
            onClick={() => onNavigateTab('art')}
            className="p-8 bg-[#1A1816] border border-[#2D2A26] hover:border-[#D95328] transition-all cursor-pointer group flex flex-col justify-between space-y-6"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-mono text-[#8C8479]">
                <span>PART 4 · 藝術</span>
                <span className="text-[#D95328] group-hover:translate-x-1 transition-transform flex items-center gap-1">
                  자세히 보기 <ArrowRight size={14} />
                </span>
              </div>
              <h3 className="text-xl font-serif text-[#F4F0E8] group-hover:text-[#E06D44] transition-colors">
                예술과 음악 — 열린 원과 「오늘도 곁에」
              </h3>
              <p className="text-sm text-[#9E968A] leading-relaxed line-clamp-3">
                아직 오지 않은 사람의 자리를 남긴 열린 원, 함께 감당한 시간을 겹친 겹장문,
                관계가 쌓이며 변하는 작품 「남겨진 자리」, 그리고 대표 성가의 가사.
              </p>
            </div>
            <div className="text-xs text-[#736C63] font-mono border-t border-[#262421] pt-3">
              첫닿음 표식 체험 · 겹빛 · 성가 가사
            </div>
          </div>

        </div>
      </section>

      {/* Recent Grounding Logs Preview (Compact 2 items) */}
      <section className="max-w-6xl mx-auto px-6">
        <div className="p-8 md:p-10 bg-[#1A1816] border border-[#2D2A26] space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#2C2925] pb-4">
            <div>
              <div className="text-xs font-mono text-[#D95328] uppercase tracking-wider">
                TODAY'S TOUCH · 예시 기록
              </div>
              <h3 className="text-xl font-serif text-[#F4F0E8] mt-1">
                오늘의 닿음 기록
              </h3>
            </div>
            
            <div className="flex items-center gap-3">
              <button
                onClick={onOpenJournalModal}
                className="px-4 py-2 bg-[#D95328] hover:bg-[#C2451C] text-white text-xs font-medium cursor-pointer flex items-center gap-1.5"
              >
                <Feather size={14} />
                <span>오늘의 3분 해 보기</span>
              </button>
              <button
                onClick={() => onNavigateTab('community')}
                className="px-4 py-2 border border-[#3E3A34] hover:border-[#8C8479] text-[#C7C0B5] hover:text-white text-xs cursor-pointer"
              >
                전체 피드 보기 ➔
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {recentLogs.slice(0, 2).map((log) => (
              <div key={log.id} className="p-5 bg-[#141312] border border-[#282622] space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono text-[#8C8479]">
                  <span className="text-[#D95328]">{log.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{log.date}</span>
                  <span aria-hidden="true">·</span>
                  <span>{log.name}</span>
                </div>
                <h4 className="text-base font-serif text-[#F4F0E8]">
                  {log.title}
                </h4>
                <p className="text-xs text-[#A8A29A] leading-relaxed line-clamp-2">
                  {log.content}
                </p>
                <div className="pt-2 border-t border-[#22201D] text-[11px] text-[#787168] italic">
                  내일의 작은 온기: "{log.nextWarmth}"
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sanctuary Invitation Callout */}
      <section className="max-w-6xl mx-auto px-6">
        <div className="p-8 md:p-12 bg-gradient-to-r from-[#1F1C19] to-[#171615] border border-[#332F2A] flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-3 max-w-xl">
            <span className="text-xs font-mono text-[#D95328] uppercase tracking-wider">
              곁집 초대
            </span>
            <h3 className="text-2xl sm:text-3xl font-serif text-[#F4F0E8] leading-snug">
              "오늘은 아무것도 해내지 않아도 괜찮습니다. 당신의 자리가 있습니다."
            </h3>
            <p className="text-sm text-[#A8A29A] leading-relaxed font-light">
              믿음을 결정하기 전에, 먼저 함께하는 시간을 만나보세요. 열린 식탁에서 말없이 밥만 먹고 가도 괜찮습니다.
              곁은 당신의 선택과 걸음을 존중합니다.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <button
              onClick={onOpenVisitModal}
              className="px-6 py-3.5 bg-[#D95328] hover:bg-[#C2451C] text-white text-xs font-medium tracking-wide transition-colors cursor-pointer shadow-sm text-center"
            >
              곁집 방문 안내 (데모)
            </button>
            <button
              onClick={() => onNavigateTab('sanctuary')}
              className="px-6 py-3.5 border border-[#3E3A34] hover:border-[#8C8479] text-[#E0DDD5] hover:text-white text-xs tracking-wide transition-colors cursor-pointer text-center"
            >
              곁집 둘러보기
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
