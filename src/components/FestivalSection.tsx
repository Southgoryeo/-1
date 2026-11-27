import React from 'react';
import { FESTIVAL_SCHEDULE } from '../data/groundedData';
import { Lamp, Armchair, Utensils, Layers } from 'lucide-react';

const SYMBOLS = [
  { icon: Lamp, name: '창가의 등불', meaning: '멀리서도 누군가를 기억하는 마음' },
  { icon: Armchair, name: '빈 의자 하나', meaning: '부재한 사람과 아직 도착하지 않은 사람의 자리' },
  { icon: Utensils, name: '따뜻한 식탁', meaning: '서로의 차이를 넘어 함께 살아가는 일상' },
  { icon: Layers, name: '겹장문', meaning: '함께 감당한 시간, 은총' },
];

export const FestivalSection: React.FC = () => (
  <section id="festival" className="py-24 border-b border-[#2C2925] bg-[#141312]">
    <div className="max-w-6xl mx-auto px-6">

      {/* Section Header */}
      <div className="max-w-3xl mb-16 space-y-3">
        <div className="text-xs font-mono text-[#D95328] tracking-widest uppercase">
          PART 4 — 연례 축제 · THE NIGHT OF GYEOT
        </div>
        <h2 className="text-3xl sm:text-4xl font-serif text-[#F4F0E8] font-medium leading-tight">
          곁의 밤 — 매년 10월 둘째 토요일 저녁
        </h2>
        <p className="text-sm sm:text-base text-[#9E968A] leading-relaxed">
          2031년 가을, 윤서온이 이웃과 식탁을 함께 쓰며 처음 닿음을 경험한 날을 기념합니다.
          신도, 친구, 가족, 이웃, 혼자 온 사람 모두 참여할 수 있으며 신앙을 고백할 필요는 없습니다.
        </p>
      </div>

      {/* Invitation */}
      <div className="p-8 md:p-12 bg-[#1C1A18] border border-[#2D2A26] grid grid-cols-1 lg:grid-cols-12 gap-10 mb-16">
        <div className="lg:col-span-7 space-y-5">
          <div className="text-xs font-mono text-[#D95328] uppercase tracking-wider">
            축제 초대의 글
          </div>
          <p className="text-2xl sm:text-3xl font-serif text-[#F4F0E8] leading-snug">
            일 년에 하루, 우리는 서로의 자리를 마련합니다.
          </p>
          <p className="text-base text-[#C7C0B5] leading-relaxed font-light">
            곁의 밤에는 누가 얼마나 잘 살아왔는지 묻지 않습니다. 함께 밥을 먹고, 떠오르는 사람에게 편지를 쓰고, 작은 불빛을 켭니다.
            식탁에는 언제나 빈 의자가 하나 놓여 있습니다. 아직 도착하지 못한 누군가를 위해서입니다.
          </p>
          <p className="text-lg font-serif text-[#E06D44]">
            "올해 당신이 혼자라면, 그 자리는 당신을 위한 자리일지도 모릅니다."
          </p>
        </div>
        <div className="lg:col-span-5 grid grid-cols-2 gap-3">
          {SYMBOLS.map(({ icon: Icon, name, meaning }) => (
            <div key={name} className="p-4 bg-[#141312] border border-[#262421] space-y-2">
              <Icon size={18} className="text-[#D95328]" />
              <div className="text-sm font-serif text-[#F4F0E8]">{name}</div>
              <p className="text-xs text-[#8C8479] leading-relaxed">{meaning}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Program Timeline */}
      <div className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#2C2925] pb-4">
          <h3 className="text-2xl font-serif text-[#F4F0E8]">그날 저녁의 순서</h3>
          <span className="text-xs font-mono text-[#8C8479]">시간은 예시입니다</span>
        </div>
        <ol className="space-y-px bg-[#2D2A26] border border-[#2D2A26]">
          {FESTIVAL_SCHEDULE.map((item) => (
            <li key={item.time} className="bg-[#181615] p-5 sm:p-6 grid grid-cols-[4.5rem_1fr] sm:grid-cols-[6rem_1fr_1.4fr] gap-x-4 gap-y-1 items-baseline">
              <span className="text-lg font-mono text-[#D95328]">{item.time}</span>
              <span className="text-lg font-serif text-[#F4F0E8]">{item.title}</span>
              <span className="col-start-2 sm:col-start-3 text-sm text-[#A8A29A] leading-relaxed">{item.meaning}</span>
            </li>
          ))}
        </ol>
      </div>

      {/* Remote participation */}
      <div className="mt-12 p-6 bg-[#1A1816] border border-[#2D2A26] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <p className="text-sm text-[#C7C0B5] leading-relaxed max-w-3xl">
          축제에 올 수 없는 사람은 창가에 조명을 켜거나, 떠오르는 사람에게 안부를 전하는 방식으로 함께할 수 있습니다.
          실내와 가정에서는 화재 예방을 위해 LED 등불을 사용합니다. 선물은 손편지, 차, 작은 물건이면 충분하며 비용을 쓸 의무는 없습니다.
        </p>
        <span className="text-[11px] font-mono text-[#787168] shrink-0">가상 종교의 연례 기념일 제안</span>
      </div>

    </div>
  </section>
);
