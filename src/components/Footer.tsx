import React from 'react';
import { GyeotMark } from './Illustrations';
import { NAV_LINKS } from './Navbar';

export const Footer: React.FC<{ onNavigate: (id: string) => void }> = ({ onNavigate }) => (
  <footer className="bg-ink text-ivory pt-20 pb-10">
    <div className="max-w-7xl mx-auto px-5 sm:px-8">
      <p className="text-3xl sm:text-5xl font-serif leading-snug max-w-4xl">
        우리가 바라는 것은 AI보다 뛰어난 인간이 되는 것이 아니라, 서로의 곁에서 살아갈 수 있는 인간이 되는 것입니다.
      </p>

      <div className="mt-16 grid md:grid-cols-12 gap-10">
        <div className="md:col-span-5">
          <div className="flex items-center gap-3">
            <GyeotMark size={44} color="#F7F2E9" />
            <span className="text-5xl font-serif font-semibold">곁</span>
            <span className="text-lg">GYEOT</span>
          </div>
          <p className="mt-5 text-lg">“오늘도 당신의 곁에.” — “나도 당신의 곁에.”</p>
        </div>

        <nav className="md:col-span-4 grid grid-cols-2 gap-x-6 gap-y-2 text-base" aria-label="바닥 메뉴">
          {[...NAV_LINKS, { label: '만든 사람들', id: 'founders' }].map((l) => (
            <button key={l.id} onClick={() => onNavigate(l.id)} className="text-left py-1 hover:underline underline-offset-4 cursor-pointer">
              {l.label}
            </button>
          ))}
        </nav>

        <div className="md:col-span-3 text-base leading-relaxed">
          <p className="font-semibold">인간과 종교 수업에서 설계한 2035년 가상 종교 프로젝트</p>
          <p className="mt-3 text-ivory/85">
            곁과 첫곁 윤서온, 곁집, 곁의 밤, 《닿음의 책》은 모두 창작한 설정입니다. 실제 운영 단체나 종교 권유 사이트가 아니며,
            이미지는 직접 그린 일러스트입니다.
          </p>
        </div>
      </div>

      <p className="mt-16 text-sm text-ivory/85">© 2026 인간과 종교 5조 · 곁 GYEOT, A place beside you</p>
    </div>
  </footer>
);
