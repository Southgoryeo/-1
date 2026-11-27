import React, { useState } from 'react';
import { PageIntro, Reveal } from './ui';

const FAQS = [
  ['곁에도 신이 있나요?', '곁은 인격신을 전제하지 않습니다. 세계와 다른 존재가 서로에게 응답하는 ‘닿음’을 신성하게 여깁니다.'],
  ['AI를 사용하면 안 되나요?', '아닙니다. AI는 삶을 돕는 기술입니다. 자신의 진심과 선택, 타인에게 미치는 영향에 책임 있게 응답하는 것이 중요합니다.'],
  ['몸이 아프거나 혼자 무언가를 할 수 없다면요?', '도움을 받는 것도 관계 속에 살아가는 방식입니다. 혼자 해내는 능력이 존엄이나 신앙을 결정하지 않습니다.'],
  ['구원받으려면 무엇을 해야 하나요?', '구원은 합격이나 보상이 아닙니다. 자신과 세계의 관계를 다시 발견하는 경험이며, 그 과정에서 쉬거나 도움을 받을 수 있습니다.'],
  ['곁은 사후세계나 종말을 믿나요?', '사후세계의 존재를 단정하거나 AI의 발전을 종말로 보지 않습니다. 현재의 삶과 관계를 소중히 여깁니다.'],
  ['다른 종교를 믿어도 곁의 행사에 참여할 수 있나요?', '가능합니다. 행사 참여와 신앙 고백은 별개이며, 가입과 탈퇴는 자유롭습니다.'],
];

// 기존 3대 열린 질문을 곁의 교리에 맞게 정교화 (기획서 11장 22번 슬라이드)
const OPEN_QUESTIONS = [
  {
    question: '함께 감당하는 것과 책임을 떠넘기는 것의 경계는 어디인가?',
    background:
      '곁은 도움을 청하는 일을 부끄럽게 여기지 않지만, 피해와 책임을 의도적으로 남에게 넘기는 일은 경계합니다. 지친 친구 대신 사과 전화를 걸어 주는 일은 성사일까요, 회피를 돕는 일일까요?',
    a: '동의가 기준이다: 당사자가 원하고 동의했다면, 대신 해 주는 일도 함께 감당하는 성사가 된다.',
    b: '관계가 기준이다: 피해를 입은 사람과의 관계는 결국 당사자가 직접 회복해야 하며, 곁은 그 곁을 지킬 뿐이다.',
  },
  {
    question: '까닭 없는 고통에도 의미가 있는가?',
    background:
      '곁은 불행이나 질병을 신성의 메시지로 강요하지 않습니다. 유전병, 재난, 사회 구조가 만든 고통처럼 개인의 신앙이나 선택과 무관한 원인 앞에서 종교는 무엇을 말할 수 있을까요?',
    a: '의미를 묻지 않는다: 고통에는 이유가 없을 수 있고, 공동체는 해석보다 곁에 머무는 일을 먼저 한다.',
    b: '원인을 함께 바꾼다: 고통의 사회적 원인을 함께 살피고, 다시 일어나지 않도록 돌봄과 제도를 요구하는 것도 응답이다.',
  },
  {
    question: 'AI는 언젠가 곁사람이 될 수 있는가?',
    background:
      '곁은 현재의 AI를 참회와 구원의 주체로 보지 않습니다(무구자). 그러나 미래의 AI가 의식이나 도덕적 지위를 갖게 된다면, 그 존재도 식탁의 빈 의자에 앉을 수 있을까요?',
    a: '열린 원을 따른다: 틈은 아직 오지 않은 모든 존재를 위한 자리이므로, 응답하고 책임질 수 있는 존재라면 초대할 수 있다.',
    b: '유한함을 따른다: 곁의 존엄은 유한하고 상처받는 존재들의 연대이므로, 지금의 기준으로 판단을 미룬다.',
  },
];

export const FaqSection: React.FC = () => {
  const [choices, setChoices] = useState<Record<number, 'a' | 'b'>>({});

  return (
    <>
      <PageIntro id="faq" title="자주 묻는 질문" lead="부담 없이 이해하고, 스스로 선택할 수 있도록." />

      <section className="bg-ivory pb-24 sm:pb-32">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 space-y-3">
          {FAQS.map(([q, a], i) => (
            <Reveal key={q}>
              <details className="group bg-paper" open={i === 0}>
                <summary className="cursor-pointer list-none flex items-start justify-between gap-6 p-6 sm:p-8 text-xl sm:text-2xl font-serif font-semibold text-ink">
                  <span>{q}</span>
                  <span aria-hidden="true" className="shrink-0 text-clay transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="px-6 pb-7 sm:px-8 sm:pb-8 text-lg text-ink leading-relaxed">{a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="dialogue" className="bg-paper py-24 sm:py-32">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <Reveal>
            <h2 className="text-3xl sm:text-5xl font-serif font-semibold text-ink leading-tight">아직 답하지 않은 질문</h2>
            <p className="mt-5 text-lg text-ink leading-relaxed max-w-3xl">
              곁은 모든 질문에 정답을 독점하지 않습니다. 곁집의 식탁에서 함께 이야기하는 세 가지 질문입니다. 더 가까운 견해를 골라 보세요.
            </p>
          </Reveal>
          <ol className="mt-14 space-y-16">
            {OPEN_QUESTIONS.map((q, i) => (
              <Reveal as="li" key={q.question}>
                <h3 className="text-2xl sm:text-3xl font-serif font-semibold text-ink leading-snug max-w-4xl">{q.question}</h3>
                <p className="mt-4 text-lg text-ink leading-relaxed max-w-3xl">{q.background}</p>
                <div className="mt-6 grid md:grid-cols-2 gap-3">
                  {(['a', 'b'] as const).map((side) => {
                    const picked = choices[i] === side;
                    return (
                      <button
                        key={side}
                        aria-pressed={picked}
                        onClick={() => setChoices({ ...choices, [i]: side })}
                        className={`text-left p-6 text-lg leading-relaxed transition cursor-pointer ${
                          picked ? 'bg-forest text-ivory' : 'bg-ivory text-ink hover:bg-[#FBF7F0]'
                        }`}
                      >
                        {q[side]}
                      </button>
                    );
                  })}
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
};
