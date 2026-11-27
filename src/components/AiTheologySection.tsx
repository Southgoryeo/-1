import React from 'react';

export const AiTheologySection: React.FC = () => {
  return (
    <section id="ai" className="py-24 border-b border-[#2C2925] bg-[#161514]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Section Header */}
        <div className="max-w-3xl mb-12 space-y-3">
          <div className="text-xs font-mono text-[#D95328] tracking-widest uppercase">
            이 종교에서 AI는 무엇인가
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif text-[#F4F0E8] font-medium leading-tight">
            AI는 신도 악마도 아니다
          </h2>
          <p className="text-base sm:text-lg text-[#D1CBC2] leading-relaxed pt-3">
            곁은 AI를 신이나 악마로 보지 않는다.<br />
            접지회에서 이어받은 무구자(無咎者)라는 이름은,<br />
            AI를 인간과 같은 참회와 구원의 주체로 보지 않는다는 뜻이다.<br />
            AI는 삶을 돕지만, 사람의 동의와 책임을 대신 선언할 수는 없다.
          </p>
        </div>

        {/* Canonical Quote */}
        <blockquote className="border-l-2 border-[#D95328] pl-5 sm:pl-8 py-2 mb-16 text-2xl sm:text-3xl font-serif text-[#F4F0E8] leading-snug max-w-4xl">
          "AI보다 뛰어난 인간이 되려는 것이 아니다.<br className="hidden sm:inline" />{' '}
          서로의 곁에서 살아갈 수 있는 인간이 되려는 것이다."
        </blockquote>

        {/* Three Principles on AI (Slide 13) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">

          {/* Principle 1 */}
          <div className="p-6 sm:p-8 bg-[#181615] border border-[#2C2925] space-y-4">
            <div className="text-xs font-mono text-[#D95328]">01</div>
            <h3 className="text-xl font-serif text-[#F4F0E8]">
              일상에서는 자유롭게 쓴다
            </h3>
            <p className="text-sm text-[#C7C0B5] leading-relaxed">
              곁은 회계·번역·기록·연락, 그리고 기도문 창작과 접근성 보조에도 AI를 쓴다.
              기술 사용은 죄가 아니기 때문이다.
            </p>
          </div>

          {/* Principle 2 */}
          <div className="p-6 sm:p-8 bg-[#181615] border border-[#2C2925] space-y-4">
            <div className="text-xs font-mono text-[#D95328]">02</div>
            <h3 className="text-xl font-serif text-[#F4F0E8]">
              동의와 책임은 대신할 수 없다
            </h3>
            <p className="text-sm text-[#C7C0B5] leading-relaxed">
              AI가 사과문을 다듬을 수는 있어도, 그 말이 내 진심이라고 대신 선언할 수는 없다.
              진심인지 검토하고 결과에 응답하는 것은 사람의 몫이다.
            </p>
          </div>

          {/* Principle 3 */}
          <div className="p-6 sm:p-8 bg-[#181615] border border-[#2C2925] space-y-4">
            <div className="text-xs font-mono text-[#D95328]">03</div>
            <h3 className="text-xl font-serif text-[#F4F0E8]">
              우리에게는 종말이 없다
            </h3>
            <p className="text-sm text-[#C7C0B5] leading-relaxed">
              곁은 AI의 발전을 종말로 보지 않는다.
              미래 AI의 의식이나 도덕적 지위는 열린 질문으로 남겨 둔다.
            </p>
          </div>

        </div>

        {/* Inscription beside the device return box */}
        <p className="mt-16 text-center text-base sm:text-lg font-serif text-[#E06D44] leading-relaxed">
          곁집 입구에는 이렇게 적혀 있다 —<br />
          "오늘은 아무것도 해내지 않아도 괜찮습니다. 당신의 자리가 있습니다."
        </p>

      </div>
    </section>
  );
};
