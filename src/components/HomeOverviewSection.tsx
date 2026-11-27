import React from 'react';
import { TableScene } from './Illustrations';
import { PrimaryButton, Reveal, TextLink, FictionNote } from './ui';

interface HomeOverviewSectionProps {
  onNavigate: (tabId: string) => void;
  onOpenPractice: () => void;
}

const THREE_BELIEFS = [
  { title: '존재는 성과보다 먼저입니다.', body: '우리는 더 잘해야만 가치 있는 존재가 되는 것이 아닙니다.' },
  { title: '세계는 서로의 응답으로 이루어집니다.', body: '삶의 의미는 완벽한 결과뿐 아니라 우리가 서로에게 남긴 관계에서도 발견됩니다.' },
  { title: '구원은 지금의 삶에서 시작됩니다.', body: '혼자 감당해야 한다는 마음을 내려놓고 다시 세계와 관계 맺는 것, 그것이 곁의 구원입니다.' },
];

const EVALUATION_QUESTIONS = [
  'AI 시대에 이 종교가 왜 존재하는지 이해되었는가?',
  '세계관·인간관·구원관이 서로 일관되게 연결되는가?',
  '창교자의 서사가 기억에 남고 공감되는가?',
  '공동체와 수행을 실제로 경험해보고 싶은가?',
  '축제, 상징, 음악이 이 종교만의 매력을 형성하는가?',
];

export const HomeOverviewSection: React.FC<HomeOverviewSectionProps> = ({ onNavigate, onOpenPractice }) => (
  <>
    {/* SECTION 02 — 우리가 믿는 세 가지 */}
    <section className="bg-paper py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-12">
        <Reveal className="lg:col-span-4">
          <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-ink leading-tight">우리가 믿는 세 가지</h2>
          <div className="mt-6">
            <TextLink onClick={() => onNavigate('beliefs')}>교리 자세히 보기</TextLink>
          </div>
        </Reveal>
        <ul className="lg:col-span-8 space-y-12">
          {THREE_BELIEFS.map((b) => (
            <Reveal as="li" key={b.title}>
              <p className="text-2xl sm:text-[2rem] font-serif font-semibold text-ink leading-snug">{b.title}</p>
              <p className="mt-3 text-lg text-ink leading-relaxed max-w-2xl">{b.body}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>

    {/* SECTION 03 — 한 사람의 식탁에서 시작된 이야기 */}
    <section className="bg-forest text-ivory py-24 sm:py-32">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <Reveal>
          <h2 className="text-lg font-medium text-ivory/80">한 사람의 식탁에서 시작된 이야기</h2>
          <blockquote className="mt-6 text-3xl sm:text-4xl font-serif leading-snug">
            “그가 되찾고 싶었던 것은 식탁이 아니라, 식탁을 사이에 두고 함께했던 시간이었습니다.”
          </blockquote>
          <p className="mt-8 text-lg leading-relaxed max-w-2xl">
            2031년 가을, 오래된 식탁 앞에서 시작된 첫곁 윤서온의 이야기를 만나보세요.
          </p>
          <div className="mt-8">
            <TextLink light onClick={() => onNavigate('origin')}>첫 번째 식탁 이야기 읽기</TextLink>
          </div>
        </Reveal>
      </div>
    </section>

    {/* SECTION 04 — 오늘 당신에게 닿은 것은 무엇인가요? */}
    <section className="bg-ivory py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid md:grid-cols-2 gap-14 items-center">
        <Reveal className="order-2 md:order-1 flex justify-center">
          <div className="relative w-64 h-64 sm:w-80 sm:h-80" aria-hidden="true">
            <div className="absolute inset-0 rounded-full bg-clay/15 animate-breathe" />
            <div className="absolute inset-10 rounded-full bg-clay/25 animate-breathe [animation-delay:-2s]" />
            <div className="absolute inset-20 rounded-full bg-clay" />
          </div>
        </Reveal>
        <Reveal className="order-1 md:order-2">
          <h2 className="text-3xl sm:text-5xl font-serif font-semibold text-ink leading-tight">
            오늘 당신에게 닿은 것은 무엇인가요?
          </h2>
          <p className="mt-6 text-lg text-ink leading-relaxed max-w-xl">
            오늘 받은 온기를 기억하고, 내일 건넬 온기를 생각하는 3분. 무엇도 기록하지 않아도, 매일 실천하지 않아도 괜찮습니다.
          </p>
          <div className="mt-10">
            <PrimaryButton onClick={onOpenPractice}>오늘의 닿음 시작하기</PrimaryButton>
          </div>
        </Reveal>
      </div>
    </section>

    {/* SECTION 05 — 곁집, 당신을 위한 자리 */}
    <section className="bg-paper py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-12 items-end">
        <Reveal className="lg:col-span-7">
          <h2 className="text-3xl sm:text-5xl font-serif font-semibold text-ink leading-tight">곁집, 당신을 위한 자리</h2>
          <p className="mt-6 text-lg text-ink leading-relaxed max-w-2xl">
            함께 밥을 먹고, 고장 난 물건을 고치고, 이야기를 듣거나 조용히 쉬어가는 공간.
            곁집에서는 누구도 자신의 가치를 증명할 필요가 없습니다.
          </p>
          <div className="mt-8">
            <TextLink onClick={() => onNavigate('house')}>곁집 둘러보기</TextLink>
          </div>
        </Reveal>
        <Reveal className="lg:col-span-5">
          <ul className="text-2xl sm:text-3xl font-serif text-ink leading-[1.7]">
            <li>열린 식탁</li>
            <li>온기 공방</li>
            <li>기억방</li>
            <li>조용한 방</li>
            <li className="text-clay">열린 입구</li>
          </ul>
        </Reveal>
      </div>
    </section>

    {/* SECTION 06 — 우리가 함께 기억하는 밤 */}
    <section className="bg-[#24312A] text-ivory">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-24 sm:py-32 grid lg:grid-cols-2 gap-12 items-center">
        <Reveal>
          <h2 className="text-3xl sm:text-5xl font-serif font-semibold leading-tight">우리가 함께 기억하는 밤</h2>
          <p className="mt-4 text-xl font-serif text-[#E3A56B]">곁의 밤 · 매년 10월 둘째 토요일 저녁</p>
          <p className="mt-6 text-lg leading-relaxed max-w-xl">
            일 년에 하루, 누군가를 위해 불을 켜고 식탁에 빈 의자 하나를 남깁니다.
          </p>
          <div className="mt-8">
            <TextLink light onClick={() => onNavigate('night')}>곁의 밤 만나보기</TextLink>
          </div>
        </Reveal>
        <Reveal>
          <TableScene night className="w-full h-auto" label="밤, 창가에 등불이 켜져 있고 식탁 곁에 빈 의자 하나가 놓여 있다." />
        </Reveal>
      </div>
    </section>

    {/* SECTION 07 — 우리의 노래 */}
    <section className="bg-ivory py-24 sm:py-32">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <Reveal>
          <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-ink">우리의 노래, 「오늘도 곁에」</h2>
          <p className="mt-4 text-lg text-ink">함께 살아가는 모든 사람을 위한 노래.</p>
          <p className="mt-10 text-2xl sm:text-3xl font-serif text-ink leading-[1.7]">
            오늘도 곁에, 내일도 곁에
            <br />
            길을 잃은 날에는 함께 쉬어가
            <br />
            모든 것을 다 해내지 않아도
            <br />
            우린 서로에게 온기가 되어
          </p>
          <div className="mt-10">
            <TextLink onClick={() => onNavigate('art')}>가사 전체 읽기</TextLink>
          </div>
        </Reveal>
      </div>
    </section>

    {/* SECTION 08 — 마무리 */}
    <section className="bg-clay text-white py-24 sm:py-32">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <Reveal>
          <p className="text-3xl sm:text-4xl font-serif leading-snug max-w-3xl">
            믿음을 결정하기 전에, 먼저 함께하는 시간을 만나보세요. 곁은 당신의 선택과 걸음을 존중합니다.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
            <PrimaryButton light onClick={() => onNavigate('beliefs')}>곁의 가치 알아보기</PrimaryButton>
          </div>
          <details className="mt-12 max-w-3xl group">
            <summary className="cursor-pointer text-lg font-medium underline underline-offset-4">
              프로젝트 피드백 남기기
            </summary>
            <div className="mt-6 space-y-4">
              <p className="text-base leading-relaxed">
                투표 전에 아래 다섯 가지를 떠올려 주세요. 동료 평가는 종교적 신념의 우열이나 개종 여부가 아니라,
                디자인된 종교의 설명력과 경험적 매력을 묻습니다.
              </p>
              <ol className="list-decimal pl-6 space-y-2 text-base leading-relaxed">
                {EVALUATION_QUESTIONS.map((q) => (
                  <li key={q}>{q}</li>
                ))}
              </ol>
              <FictionNote light>데모 안내: 이 사이트는 응답을 수집하지 않습니다. 공식 투표는 수업 안내 양식을 따릅니다.</FictionNote>
            </div>
          </details>
        </Reveal>
      </div>
    </section>
  </>
);
