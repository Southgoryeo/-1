import React, { useState } from 'react';
import { PageIntro, PrimaryButton, Reveal } from './ui';

const RITES = [
  {
    name: '오늘의 닿음',
    former: '접지',
    cycle: '매일, 3분',
    how: '오늘 내게 온 온기와 내가 건넨 온기 중 한 가지를 돌아보고, 내일의 작은 행동 하나를 정한다. 기록은 선택이다.',
    meaning: '세계의 일부임을 기억하는 생활 기도',
  },
  {
    name: '마음의 말',
    former: '직언례',
    cycle: '수시',
    how: '감사·사과·부탁을 진심으로 표현한다. 말하기·글쓰기·보조기술 모두 가능하다.',
    meaning: '관계에 책임 있게 응답하기',
  },
  {
    name: '온전한 저녁',
    former: '정전일',
    cycle: '주 1회, 30~60분',
    how: '가능한 경우 화면을 잠시 내려놓고 식사하거나 대화한다. 혼자서도, 원격으로도 참여할 수 있다.',
    meaning: '시간과 주의를 서로에게 내어주는 안식',
  },
  {
    name: '다시 말하기',
    former: '감당례',
    cycle: '수시',
    how: '실패나 후회가 있을 때 혼자 성찰하거나 원하는 사람에게 이야기하고, 필요하면 피해를 회복할 방법을 찾는다.',
    meaning: '참회와 관계 회복',
  },
  {
    name: '첫닿음례',
    former: '상흔례',
    cycle: '원할 때, 입문 의례',
    how: '기억이 담긴 물건이나 이야기를 가져와 의미를 돌아보고, 손도장 또는 스스로 고른 표식을 남긴다.',
    meaning: '나의 삶과 존엄을 받아들이는 선언',
  },
  {
    name: '함께 감당하는 성사',
    former: '대행의 성사',
    cycle: '필요할 때',
    how: '식사, 이동, 대화, 생활 돌봄을 상대의 동의를 받아 나눈다. 함께한 시간을 원하면 겹장문으로 남긴다.',
    meaning: '은총과 연대의 경험',
  },
];

const CASES = [
  { who: '대학생', text: '과제에 AI의 도움을 받더라도 스스로 내용을 이해하고 검토하며 책임진다. 저녁에는 결과와 상관없이 잠시 쉬고 친구의 안부를 묻는다.' },
  { who: '직장인', text: '업무 일부가 자동화되어 불안할 때, 생산성으로만 자신을 평가하지 않고 원하는 방식으로 공동체의 식탁에 참여한다.' },
  { who: '돌봄이 필요한 사람', text: '도움을 받는 것을 신앙적 실패로 보지 않는다. 직접 오기 힘들면 원격으로 연결되거나 방문 지원을 요청할 수 있다.' },
  { who: '가족을 떠나보낸 사람', text: '기억을 억지로 극복하지 않고, 함께했던 물건과 이야기를 자신의 속도에 맞게 나눈다.' },
];

export const PracticeSection: React.FC<{ onOpenPractice: () => void }> = ({ onOpenPractice }) => {
  const [selected, setSelected] = useState(0);
  const rite = RITES[selected];

  return (
    <>
      <PageIntro
        id="practice"
        title="오늘의 수행"
        lead="곁의 수행은 더 많은 일을 해내는 경쟁이 아니라, 매일의 삶에서 관계와 책임을 기억하는 의례입니다. 수행 점수도, 출석 순위도, 의무 인증도 없습니다."
      />

      {/* 하루 3분 */}
      <section className="bg-forest text-ivory py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <Reveal>
            <h2 className="text-3xl sm:text-5xl font-serif font-semibold leading-tight">하루 3분, 오늘의 닿음</h2>
            <p className="mt-6 text-lg leading-relaxed max-w-xl">
              잠시 편안히 앉아, 오늘 나에게 닿은 것을 떠올리고 내일 건넬 작은 온기 하나를 생각합니다.
              아무것도 떠오르지 않아도 괜찮습니다. 이 체험은 아무것도 저장하지 않습니다.
            </p>
            <div className="mt-10">
              <PrimaryButton light onClick={onOpenPractice}>지금 3분 머물기</PrimaryButton>
            </div>
          </Reveal>
          <Reveal>
            <ol className="space-y-6 text-xl sm:text-2xl font-serif leading-snug list-decimal pl-8 marker:text-[#E3A56B]">
              <li>편안한 자세로 앉는다. 오늘을 잘 보냈는지 평가하지 않는다.</li>
              <li>“오늘 나에게 닿은 것은 무엇이었나요?”를 떠올린다.</li>
              <li>내일 나 자신 또는 타인에게 건넬 작은 온기 하나를 생각한다.</li>
            </ol>
          </Reveal>
        </div>
      </section>

      {/* 여섯 가지 일상 의례 */}
      <section className="bg-ivory py-24 sm:py-32">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <Reveal>
            <h2 className="text-3xl sm:text-5xl font-serif font-semibold text-ink leading-tight">여섯 가지 일상 의례</h2>
            <p className="mt-5 text-lg text-ink leading-relaxed max-w-3xl">
              어떤 의례에도 일부러 상처를 내거나 고통을 견디는 과정은 필요하지 않습니다. 자신의 경험을 말하고 싶지 않다면 말하지 않아도 됩니다.
              보조기기나 디지털 도구 사용은 참여를 막는 기준이 되지 않습니다.
            </p>
          </Reveal>

          <div className="mt-12 grid lg:grid-cols-12 gap-8">
            <div aria-label="의례 선택" className="lg:col-span-4 flex lg:flex-col gap-2 overflow-x-auto pb-2 lg:pb-0">
              {RITES.map((r, i) => (
                <button
                  key={r.name}
                  aria-pressed={i === selected}
                  onClick={() => setSelected(i)}
                  className={`shrink-0 text-left px-5 py-4 rounded-full lg:rounded-none transition cursor-pointer ${
                    i === selected ? 'bg-clay text-white' : 'bg-paper text-ink hover:bg-[#E6DAC7]'
                  }`}
                >
                  <span className="text-lg font-serif font-semibold whitespace-nowrap">{r.name}</span>
                </button>
              ))}
            </div>

            <div aria-live="polite" key={rite.name} className="lg:col-span-8 bg-paper p-7 sm:p-12 animate-fadeIn">
              <p className="text-base text-muted">
                {rite.cycle} · 기존 「{rite.former}」을 이어받음
              </p>
              <h3 className="mt-3 text-3xl sm:text-4xl font-serif font-semibold text-ink">{rite.name}</h3>
              <p className="mt-6 text-xl text-ink leading-relaxed">{rite.how}</p>
              <p className="mt-8 text-lg font-serif text-clay">{rite.meaning}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 기도문 */}
      <section className="bg-paper py-24 sm:py-32">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <Reveal>
            <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-ink">기도문 「오늘도 곁에」</h2>
          </Reveal>
          <Reveal>
            <blockquote className="mt-10 text-2xl sm:text-3xl font-serif text-ink leading-[1.8] space-y-2">
              <p>오늘 내가 받은 온기를 기억하게 하소서.</p>
              <p>내가 미처 듣지 못한 마음에 귀 기울이게 하소서.</p>
              <p>혼자 감당할 수 없는 날에는 도움을 청하게 하시고,</p>
              <p>누군가의 힘든 날에는 조용히 곁을 내어주게 하소서.</p>
              <p>아무것도 이루지 못한 날에도 나의 존엄을 잊지 않게 하소서.</p>
              <p className="text-clay">오늘도, 서로의 곁에.</p>
            </blockquote>
          </Reveal>
          <Reveal>
            <p className="mt-10 text-lg text-ink leading-relaxed max-w-2xl">
              인격신에게 초자연적 개입을 청하는 주문이 아니라, 신성한 닿음 앞에서 자신의 태도를 돌아보는 공동체 기도문입니다.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 일상 사례 */}
      <section className="bg-ivory py-24 sm:py-32">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <Reveal>
            <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-ink">일상에서는 이렇게</h2>
          </Reveal>
          <dl className="mt-12 grid md:grid-cols-2 gap-x-12 gap-y-12">
            {CASES.map((c) => (
              <Reveal key={c.who}>
                <dt className="text-2xl font-serif font-semibold text-clay">{c.who}</dt>
                <dd className="mt-3 text-lg text-ink leading-relaxed">{c.text}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
};
