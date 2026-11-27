import React from 'react';
import { GroundedEmblem } from './GroundedEmblem';

interface FooterProps {
  onScrollTo: (id: string) => void;
  onOpenVisitModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onScrollTo, onOpenVisitModal }) => {
  return (
    <footer className="bg-[#121110] border-t border-[#262421] text-[#8C8479] py-16">
      <div className="max-w-6xl mx-auto px-6 space-y-12">

        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          
          {/* Brand & Creed Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <GroundedEmblem size="sm" />
              <div>
                <div className="text-base font-serif text-[#F4F0E8] tracking-wider">
                  곁 GYEOT
                </div>
                <div className="text-xs font-mono tracking-widest text-[#736C63]">
                  A PLACE BESIDE YOU · 2035
                </div>
              </div>
            </div>

            <p className="text-sm font-serif text-[#C7C0B5] leading-relaxed pt-2">
              "무엇도 증명하지 않아도, 당신은 소중합니다."<br />
              오늘도 당신의 곁에. — 나도 당신의 곁에.
            </p>

            <div className="text-xs text-[#736C63] leading-relaxed font-light">
              본 웹사이트는 인간과 종교 수업에서 설계한 2035년 가상 종교 프로젝트입니다. 
              곁, 첫곁 윤서온, 곁집, 곁의 밤은 모두 창작한 설정이며 실제 운영 단체나 종교 권유 사이트가 아닙니다.
            </div>
          </div>

          {/* Directory Links */}
          <div className="md:col-span-3 space-y-3">
            <div className="text-xs font-mono uppercase tracking-widest text-[#D95328]">
              교단 문서고 및 바로가기
            </div>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => onScrollTo('origin')}
                  className="hover:text-[#F4F0E8] transition-colors cursor-pointer text-left"
                >
                  창교 신화 (첫 번째 식탁)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onScrollTo('doctrine')}
                  className="hover:text-[#F4F0E8] transition-colors cursor-pointer text-left"
                >
                  닿음의 신관과 책임 회피 판별
                </button>
              </li>
              <li>
                <button
                  onClick={() => onScrollTo('rites')}
                  className="hover:text-[#F4F0E8] transition-colors cursor-pointer text-left"
                >
                  여섯 가지 일상 의례와 기도문
                </button>
              </li>
              <li>
                <button
                  onClick={() => onScrollTo('sanctuary')}
                  className="hover:text-[#F4F0E8] transition-colors cursor-pointer text-left"
                >
                  곁집 공간과 공동체
                </button>
              </li>
              <li>
                <button
                  onClick={() => onScrollTo('festival')}
                  className="hover:text-[#F4F0E8] transition-colors cursor-pointer text-left"
                >
                  연례 축제 곁의 밤
                </button>
              </li>
              <li>
                <button
                  onClick={() => onScrollTo('art')}
                  className="hover:text-[#F4F0E8] transition-colors cursor-pointer text-left"
                >
                  상징과 성가 「오늘도 곁에」
                </button>
              </li>
              <li>
                <button
                  onClick={() => onScrollTo('journal')}
                  className="hover:text-[#F4F0E8] transition-colors cursor-pointer text-left"
                >
                  오늘의 닿음 기록
                </button>
              </li>
              <li>
                <button
                  onClick={() => onScrollTo('dialogue')}
                  className="hover:text-[#F4F0E8] transition-colors cursor-pointer text-left"
                >
                  자주 묻는 질문과 열린 질문
                </button>
              </li>
              <li>
                <button
                  onClick={() => onScrollTo('founders')}
                  className="hover:text-[#F4F0E8] transition-colors cursor-pointer text-left"
                >
                  창시자 (만든 사람들)
                </button>
              </li>
            </ul>
          </div>

          {/* Sanctuary Location & Hours */}
          <div className="md:col-span-4 space-y-3 text-xs leading-relaxed">
            <div className="text-xs font-mono uppercase tracking-widest text-[#D95328]">
              곁집 안내 (가상)
            </div>
            <div>
              <p className="font-serif text-[#C7C0B5]">첫 번째 곁집</p>
              <p className="text-[#787168]">첫곁 윤서온이 처음 문을 연 동네의 작은 식탁</p>
            </div>
            <div className="pt-1">
              <p className="font-serif text-[#C7C0B5]">한 끼의 곁 · 온전한 저녁</p>
              <p className="text-[#787168]">주 1회 열린 식탁 (30~60분, 화면 휴식은 자율)</p>
            </div>
            <div className="pt-2">
              <button
                onClick={onOpenVisitModal}
                className="px-4 py-2 border border-[#3E3A34] hover:border-[#8C8479] text-[#E0DDD5] hover:text-white transition-colors cursor-pointer"
              >
                곁집 방문 안내 (데모)
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Line */}
        <div className="pt-8 border-t border-[#1F1E1B] flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono text-[#666057]">
          <div>
            © 2026 인간과 종교 5조 · 곁 GYEOT (전신 접지회 接地會). A Place Beside You.
          </div>
          <div>
            인간과 종교 수업에서 설계한 2035년 가상 종교 프로젝트
          </div>
        </div>

      </div>
    </footer>
  );
};
