import React from 'react';
import { TableScene } from './Illustrations';
import { PrimaryButton, TextLink } from './ui';

interface HeroSectionProps {
  onNavigate: (id: string) => void;
  onOpenPractice: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate, onOpenPractice }) => (
  <section id="hero" className="bg-ivory">
    <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-12 pb-20 sm:pt-16 lg:pb-28 grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
      <div className="lg:col-span-7 animate-fadeIn">
        <p className="text-base text-muted">
          <span className="font-serif font-semibold text-ink">곁 GYEOT</span> · A place beside you · 2035
        </p>
        {/* 한 줄 11자 남짓이 칼럼 폭에 들어가도록 단계별 크기 */}
        <h1 className="mt-6 text-[2rem] sm:text-5xl md:text-6xl lg:text-5xl xl:text-6xl font-serif font-semibold text-ink leading-[1.15] tracking-tight">
          무엇도 증명하지 않아도,
          <br />
          당신은 소중합니다.
        </h1>
        <p className="mt-8 text-lg sm:text-xl text-ink leading-relaxed max-w-xl">
          AI가 많은 일을 대신할 수 있는 시대에도, 당신이 살아온 시간과 존재의 의미는 사라지지 않습니다.
          곁은 우리가 서로의 삶에 닿고, 함께 살아가는 의미를 되찾는 종교입니다.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
          <PrimaryButton onClick={onOpenPractice}>오늘의 3분, 곁에 머물기</PrimaryButton>
          <TextLink onClick={() => onNavigate('beliefs')}>우리는 무엇을 믿나요?</TextLink>
        </div>
      </div>

      <figure className="lg:col-span-5">
        <TableScene
          className="w-full h-auto"
          label="자연광이 드는 식탁 위에 잔 두 개와 국그릇이 놓여 있고, 식탁에서 조금 빼둔 빈 의자 하나가 있다."
        />
        <figcaption className="mt-3 text-sm text-muted">
          빈 의자 하나는 아직 오지 않은 누군가의 자리입니다. (일러스트)
        </figcaption>
      </figure>
    </div>
  </section>
);
