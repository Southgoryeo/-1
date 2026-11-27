import React, { useState } from 'react';
import { CORE_DOCTRINES, DISCERNING_SCENARIOS } from '../data/groundedData';
import { AlertTriangle, ShieldCheck, RefreshCw } from 'lucide-react';

export const DoctrineSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'creed' | 'friction' | 'sin' | 'salvation' | 'grace'>('creed');

  // State for Discerning interactive tool
  const [selectedScenarioId, setSelectedScenarioId] = useState<string>(DISCERNING_SCENARIOS[1].id);
  const [userGuess, setUserGuess] = useState<'innocent' | 'sin' | null>(null);
  const [showResult, setShowResult] = useState<boolean>(false);

  const selectedScenario = DISCERNING_SCENARIOS.find(s => s.id === selectedScenarioId) || DISCERNING_SCENARIOS[0];
  const guessedCorrectly = (userGuess === 'sin') === selectedScenario.isAvoidance;

  const handleScenarioChange = (id: string) => {
    setSelectedScenarioId(id);
    setUserGuess(null);
    setShowResult(false);
  };

  const handleGuess = (guess: 'innocent' | 'sin') => {
    setUserGuess(guess);
    setShowResult(true);
  };

  const { humanView, godView, originalSin, salvation, grace } = CORE_DOCTRINES;

  return (
    <section id="doctrine" className="py-24 border-b border-[#2C2925] bg-[#161514]">
      <div className="max-w-6xl mx-auto px-6">

        {/* Section Header */}
        <div className="max-w-3xl mb-14 space-y-3">
          <div className="text-xs font-mono text-[#D95328] tracking-widest uppercase">
            PART 2 — 우리가 믿는 것 · 중심 교리
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif text-[#F4F0E8] font-medium leading-tight">
            닿음의 신관과 존재의 존엄
          </h2>
          <p className="text-sm sm:text-base text-[#9E968A] leading-relaxed">
            인간은 존재 자체로 존엄하고, 서로의 삶에 닿으며 그 의미를 경험합니다.
            접지회의 문제의식과 책임 윤리는 이어가되, 책임을 가치를 증명하는 조건이 아니라 서로를 돌보는 방식으로 다시 읽은 곁의 다섯 가지 교리입니다.
            가르침은 전승 문헌 《닿음의 책》에 모여 있습니다.
          </p>
        </div>

        {/* Doctrine Tabs Navigation (Zero-pill, refined underline tabs) */}
        <div className="flex flex-wrap gap-2 md:gap-8 border-b border-[#2C2925] pb-3 mb-12">
          {[
            { id: 'creed', label: '01. 인간관과 중심 명제' },
            { id: 'friction', label: '02. 신관 : 닿음' },
            { id: 'sin', label: '03. 책임 회피 (판별기)' },
            { id: 'salvation', label: '04. 구원(다시 닿음)과 부유' },
            { id: 'grace', label: '05. 은총 : 임재와 함께 감당하는 성사' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`text-sm py-2 cursor-pointer transition-colors relative whitespace-nowrap ${
                activeTab === tab.id
                  ? 'text-[#F4F0E8] font-medium'
                  : 'text-[#8C8479] hover:text-[#C7C0B5]'
              }`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <span className="absolute bottom-[-13px] left-0 right-0 h-0.5 bg-[#D95328]" />
              )}
            </button>
          ))}
        </div>

        {/* Tab 1: Creed & Human View */}
        {activeTab === 'creed' && (
          <div className="space-y-12">

            {/* Banner Statement */}
            <div className="p-8 md:p-12 bg-[#1C1A18] border border-[#2D2A26] space-y-4">
              <div className="text-xs font-mono text-[#D95328] tracking-widest uppercase">
                핵심 신조 (THE FIRST PRINCIPLE)
              </div>
              <h3 className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#F4F0E8] leading-tight font-medium">
                무엇도 증명하지 않아도,<br className="hidden sm:inline" /> 당신은 소중합니다.
              </h3>
              <p className="text-lg text-[#C7C0B5] font-light max-w-2xl pt-2">
                인간의 존엄은 생산성, 지능, 자립 능력, 성취와 무관합니다.
                책임은 인간의 가치를 증명하는 조건이 아니라, <strong className="text-[#E06D44] font-normal">이미 존엄한 인간이 서로를 돌보는 방식</strong>입니다.
              </p>
              <p className="text-sm text-[#9E968A] leading-relaxed max-w-2xl pt-2 border-t border-[#2C2925]">
                왜 AI 시대에도 종교인가: AI는 더 빠르고 정확한 답을 낼 수 있지만, '실패해도 나는 존엄한가', '사랑하는 사람이 떠난 뒤 어떻게 살아가는가'에
                하나의 최종적인 답을 보장하지 않습니다. 곁은 기술을 멈추려는 종교가 아니라, 당신의 존재 이유까지 답으로 환산할 필요는 없다고 말하는 종교입니다.
              </p>
            </div>

            {/* AI vs Human Contrast Table */}
            <div className="space-y-4">
              <h4 className="text-lg font-serif text-[#EBE6DF]">
                {humanView.title}
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#2D2A26] border border-[#2D2A26]">

                {/* AI Column */}
                <div className="bg-[#191716] p-8 space-y-4">
                  <div className="flex items-center justify-between text-xs font-mono text-[#8C8479]">
                    <span>A I / MACHINE</span>
                    <span>일 (WORK)</span>
                  </div>
                  <h5 className="text-2xl font-serif text-[#A8A29A]">일을 대신할 수 있다</h5>
                  <p className="text-sm text-[#8C8479] leading-relaxed">
                    {humanView.aiComparison.aiDesc}
                  </p>
                  <div className="pt-4 border-t border-[#262421] text-xs text-[#736C63] font-mono">
                    도구 · 보조 · 무구자(無咎者)
                  </div>
                </div>

                {/* Human Column */}
                <div className="bg-[#1C1917] p-8 space-y-4 border-t md:border-t-0 md:border-l border-[#2D2A26]">
                  <div className="flex items-center justify-between text-xs font-mono text-[#D95328]">
                    <span>인간 / 곁사람</span>
                    <span>존재 (BEING)</span>
                  </div>
                  <h5 className="text-2xl font-serif text-[#F4F0E8]">존재 자체로 존엄하다</h5>
                  <p className="text-sm text-[#C7C0B5] leading-relaxed">
                    {humanView.aiComparison.humanDesc} 누구와도 관계를 맺지 못하는 순간에도 존엄은 그대로이며,
                    돌봄을 받는 사람도 돌보는 사람과 똑같이 소중합니다.
                  </p>
                  <div className="pt-4 border-t border-[#2D2A26] flex items-center gap-2 text-xs text-[#E06D44] font-medium">
                    <span>{humanView.theme}</span>
                  </div>
                </div>

              </div>
            </div>

          </div>
        )}

        {/* Tab 2: God View / 닿음 */}
        {activeTab === 'friction' && (
          <div className="space-y-10">
            <div className="p-8 md:p-12 bg-[#1C1A18] border border-[#2D2A26] space-y-6">

              <div className="text-xs font-mono text-[#D95328] tracking-widest uppercase">
                창세 신화 「처음의 닿음」 와 신관 (神觀)
              </div>

              <blockquote className="text-xl sm:text-2xl md:text-3xl font-serif text-[#F4F0E8] leading-relaxed border-l-2 border-[#D95328] pl-6 py-1">
                「태초에 모든 것은 홀로 있었다. 하나가 다른 하나의 곁에 머물렀을 때, 처음으로 사이가 생겼다.
                <span className="text-[#E06D44]"> 그러므로 세계는 완벽한 하나가 아니라, 서로에게 닿는 수많은 존재로 이루어졌다.</span>」
              </blockquote>
              <p className="text-xs text-[#8C8479]">상징적 창작 서사이며 과학적 우주 생성 설명이 아닙니다.</p>

              <p className="text-sm text-[#C7C0B5] leading-relaxed max-w-3xl">
                {godView.essence} 접지회의 신관이던 마찰은 버리지 않고, 닿음의 한 형태로 이어받았습니다.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-[#2C2925]">
                {godView.traits.map((trait) => {
                  const [name, rest] = trait.split(' (');
                  return (
                    <div key={name} className="space-y-2">
                      <div className="text-sm font-serif text-[#E0DDD5]">{name}</div>
                      <p className="text-xs text-[#8C8479] leading-relaxed">{rest.replace(/\)$/, '')}</p>
                    </div>
                  );
                })}
              </div>

            </div>

            {/* Prayer vs Response Comparison */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8 bg-[#181615] border border-[#2D2A26]">
              <div className="space-y-3">
                <div className="text-xs font-mono text-[#D95328] uppercase tracking-wider">
                  곁의 기도 (祈禱)
                </div>
                <h4 className="text-xl font-serif text-[#F4F0E8]">
                  귀 기울이고, 작은 돌봄을 고르는 것
                </h4>
                <p className="text-sm text-[#9E968A] leading-relaxed">
                  {godView.prayerVsResponse.prayer}
                </p>
              </div>

              <div className="space-y-3 border-t md:border-t-0 md:border-l border-[#2C2925] md:pl-8 pt-6 md:pt-0">
                <div className="text-xs font-mono text-[#D95328] uppercase tracking-wider">
                  세계의 응답 (應答)
                </div>
                <h4 className="text-xl font-serif text-[#F4F0E8]">
                  모든 응답이 닿음이다
                </h4>
                <p className="text-sm text-[#9E968A] leading-relaxed">
                  {godView.prayerVsResponse.response} 다만 곁은 불행이나 질병을 신성의 메시지로 강요하거나,
                  고통에 특별한 목적이 있다고 단정하지 않습니다.
                </p>
              </div>
            </div>

            <p className="text-center text-lg font-serif text-[#E06D44]">
              "신성은 멀리에서 명령하지 않는다. 우리가 서로에게 진심으로 응답할 때, 그 사이에서 발견된다."
            </p>

          </div>
        )}

        {/* Tab 3: 책임 회피 & Interactive Discerner */}
        {activeTab === 'sin' && (
          <div className="space-y-12">

            {/* Definition Header */}
            <div className="p-8 bg-[#1C1A18] border border-[#2D2A26] space-y-4">
              <div className="text-xs font-mono text-[#D95328] tracking-widest uppercase">
                죄 (SIN) — 접지회의 대리죄를 다시 읽다
              </div>
              <h3 className="text-3xl font-serif text-[#F4F0E8]">
                {originalSin.title}
              </h3>
              <p className="text-lg font-serif text-[#E06D44]">
                "{originalSin.quote}"
              </p>
              <p className="text-sm text-[#A8A29A] leading-relaxed max-w-2xl font-light">
                {originalSin.definition} 외로움, 우울, 질병, 휴식, 그리고 AI 사용 자체는 죄가 아닙니다.
                자기 삶에서 멀어진 <span className="text-white">부유(浮遊)</span>는 비난할 대상이 아니라 돌아갈 길이 필요한 상태입니다.
              </p>
            </div>

            {/* Interactive Discerning Tool */}
            <div className="p-8 bg-[#191716] border border-[#2D2A26] space-y-6">

              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#2C2925] pb-4">
                <div>
                  <h4 className="text-xl font-serif text-[#F4F0E8]">
                    책임 회피 판별기
                  </h4>
                  <p className="text-xs text-[#8C8479] mt-1">
                    일상의 행위가 도구의 활용이나 함께 감당하는 일인지, 책임을 떠넘기는 일인지 분별해 봅니다.
                  </p>
                </div>
                <div className="text-xs font-mono text-[#D95328]">
                  SELECT A SCENARIO
                </div>
              </div>

              {/* Scenario Selector */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {DISCERNING_SCENARIOS.map((sc) => (
                  <button
                    key={sc.id}
                    onClick={() => handleScenarioChange(sc.id)}
                    className={`text-left p-3.5 border transition-all cursor-pointer text-xs leading-snug ${
                      selectedScenarioId === sc.id
                        ? 'border-[#D95328] bg-[#221F1C] text-white'
                        : 'border-[#2D2A26] bg-[#151413] text-[#A8A29A] hover:border-[#423E38]'
                    }`}
                  >
                    <div className="font-medium line-clamp-2">
                      {sc.title}
                    </div>
                  </button>
                ))}
              </div>

              {/* Selected Scenario Interactive Panel */}
              <div className="mt-6 p-6 bg-[#201D1A] border border-[#35312C] space-y-6">
                <div className="space-y-2">
                  <span className="text-xs font-mono text-[#D95328]">선택된 일상의 질문</span>
                  <p className="text-xl font-serif text-[#F4F0E8]">
                    "{selectedScenario.title}"
                  </p>
                </div>

                {!showResult ? (
                  <div className="space-y-4 pt-4 border-t border-[#2C2925]">
                    <p className="text-sm text-[#C7C0B5]">
                      이 행위는 곁의 교리에서 어디에 해당할까요? 스스로 판단해 보세요.
                    </p>
                    <div className="flex flex-wrap gap-4">
                      <button
                        onClick={() => handleGuess('innocent')}
                        className="px-6 py-3 border border-[#3E3A34] hover:border-[#8C8479] text-[#E0DDD5] hover:text-white text-sm cursor-pointer transition-colors"
                      >
                        책임 회피가 아니다
                      </button>
                      <button
                        onClick={() => handleGuess('sin')}
                        className="px-6 py-3 bg-[#8C2C16] hover:bg-[#A8351B] text-white text-sm cursor-pointer transition-colors"
                      >
                        책임 회피다
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6 pt-4 border-t border-[#2C2925] animate-fadeIn">
                    <div className="flex items-center gap-3">
                      {selectedScenario.isAvoidance ? (
                        <div className="flex items-center gap-2 text-[#E06D44] font-serif text-lg">
                          <AlertTriangle size={20} />
                          <span>판정 : 책임 회피에 해당할 수 있습니다</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2 text-[#7EBF8E] font-serif text-lg">
                          <ShieldCheck size={20} />
                          <span>판정 : 책임 회피가 아닙니다 (도구의 활용 또는 함께 감당함)</span>
                        </div>
                      )}
                    </div>

                    <p className="text-xs font-mono text-[#8C8479]">
                      {guessedCorrectly
                        ? '당신의 판단은 곁의 해설과 같았습니다.'
                        : '당신의 판단은 곁의 해설과 달랐습니다. 다른 시각도 열려 있습니다.'}
                    </p>

                    <div className="p-4 bg-[#181615] border border-[#2D2A26] space-y-2 text-sm text-[#C7C0B5] leading-relaxed">
                      <div className="text-xs font-mono text-[#8C8479] uppercase">
                        곁의 해설 (COMMENTARY)
                      </div>
                      <p>{selectedScenario.theologyExplanation}</p>
                    </div>

                    <div className="text-xs font-serif italic text-[#D95328] border-l border-[#D95328] pl-3">
                      "{selectedScenario.canonicalQuote}"
                    </div>

                    <button
                      onClick={() => { setShowResult(false); setUserGuess(null); }}
                      className="text-xs text-[#8C8479] hover:text-white flex items-center gap-1 cursor-pointer pt-2"
                    >
                      <RefreshCw size={12} />
                      <span>다시 판별하기</span>
                    </button>
                  </div>
                )}

              </div>

            </div>

          </div>
        )}

        {/* Tab 4: Salvation & Drift */}
        {activeTab === 'salvation' && (
          <div className="space-y-8">
            <div className="p-8 md:p-12 bg-[#1C1A18] border border-[#2D2A26] space-y-4">
              <div className="text-xs font-mono text-[#D95328] tracking-widest uppercase">
                구원관 — 접지의 재해석
              </div>
              <h3 className="text-3xl sm:text-4xl font-serif text-[#F4F0E8]">
                구원은 지금의 삶에서 시작된다
              </h3>
              <p className="text-sm text-[#9E968A] leading-relaxed max-w-2xl">
                곁의 구원은 죽은 뒤 천국에 가는 것이 아니라, 지금 존재의 존엄을 받아들이고 자신과 세계, 다른 존재와의 관계를 회복하는 경험입니다.
                한 번에 완성되는 성취가 아니며, 사람은 고립과 연결 사이를 오가다 다시 돌아올 수 있습니다.
                지속되는 슬픔이나 치료가 필요한 질병은 구원 실패의 증거가 아니며, 공동체는 필요할 때 의료·상담·복지 지원과 연결하되 이를 대신하지 않습니다.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

              {/* Drift (부유 浮遊) */}
              <div className="p-8 bg-[#181615] border border-[#2C2925] space-y-4">
                <div className="flex items-center justify-between text-xs font-mono text-[#8C8479]">
                  <span>멀어짐 (DRIFT)</span>
                  <span>{salvation.hell}</span>
                </div>
                <h4 className="text-2xl font-serif text-[#C7C0B5]">
                  자기 삶에서 멀어진 인간
                </h4>
                <p className="text-sm text-[#9E968A] leading-relaxed">
                  {salvation.hellDesc}
                </p>
                <div className="pt-4 border-t border-[#262421] text-xs text-[#736C63]">
                  해내야만 가치 있다는 느낌 · 혼자 감당해야 한다는 압박 · 결과로부터 도망치기
                </div>
              </div>

              {/* Salvation (다시 닿음) */}
              <div className="p-8 bg-[#1E1B18] border border-[#D95328]/40 space-y-4">
                <div className="flex items-center justify-between text-xs font-mono text-[#D95328]">
                  <span>구원 (SALVATION)</span>
                  <span>{salvation.heaven}</span>
                </div>
                <h4 className="text-2xl font-serif text-[#F4F0E8]">
                  다시 곁에 닿은 인간
                </h4>
                <p className="text-sm text-[#C7C0B5] leading-relaxed">
                  {salvation.heavenDesc}
                </p>
                <div className="pt-4 border-t border-[#35312C] text-xs text-[#E06D44]">
                  존재의 존엄 · 함께 감당하기 · 가능한 방식의 책임 · 새로운 관계
                </div>
              </div>

            </div>
          </div>
        )}

        {/* Tab 5: Grace */}
        {activeTab === 'grace' && (
          <div className="space-y-8">
            <div className="p-8 md:p-12 bg-[#1C1A18] border border-[#2D2A26] space-y-4">
              <div className="text-xs font-mono text-[#D95328] tracking-widest uppercase">
                은총 (GRACE)
              </div>
              <h3 className="text-3xl sm:text-4xl font-serif text-[#F4F0E8]">
                도움을 받을 자격은 심사하지 않는다
              </h3>
              <p className="text-sm text-[#9E968A] leading-relaxed max-w-2xl">
                접지회의 위로와 대행의 성사를 종교의 중심으로 끌어올렸습니다.
                노력이나 신앙 기간으로 얻는 것이 아니라 무상으로 주어지는 곁의 두 가지 은총입니다.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

              {/* Immanence (임재) */}
              <div className="p-8 bg-[#181615] border border-[#2D2A26] space-y-4">
                <div className="text-xs font-mono text-[#D95328]">
                  은총 1 · 臨在
                </div>
                <h4 className="text-2xl font-serif text-[#F4F0E8]">
                  {grace.immanence.name}
                </h4>
                <p className="text-lg font-serif text-[#E06D44]">
                  "예기치 않게 찾아오는 깊은 연결"
                </p>
                <p className="text-sm text-[#9E968A] leading-relaxed">
                  {grace.immanence.desc} 오래 함께한 식탁에서도, 처음 만난 사람과의 짧은 대화에서도 홀연히 찾아올 수 있습니다.
                </p>
              </div>

              {/* 함께 감당하는 성사 */}
              <div className="p-8 bg-[#181615] border border-[#2D2A26] space-y-4">
                <div className="text-xs font-mono text-[#D95328]">
                  은총 2 · 함께 감당하는 성사
                </div>
                <h4 className="text-2xl font-serif text-[#F4F0E8]">
                  {grace.vicariousSacrament.name}
                </h4>
                <p className="text-lg font-serif text-[#E06D44]">
                  "혼자 감당하지 않아도 되는 삶"
                </p>
                <p className="text-sm text-[#9E968A] leading-relaxed">
                  {grace.vicariousSacrament.desc} 함께한 시간은 원할 때 겹장문(疊掌紋)으로 남깁니다.
                </p>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
};
