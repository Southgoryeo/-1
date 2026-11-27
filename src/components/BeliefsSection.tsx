import React from 'react';
import { PageIntro, Reveal } from './ui';

const RESPONSIBILITY_CASES = [
  ['AI로 계산, 번역, 글쓰기 보조', '사용 가능. 결과를 필요에 따라 확인한다.'],
  ['AI의 도움으로 사과문 작성', '자신의 진심인지 검토하고, 직접 전달할 수 있는 방식으로 책임 있게 표현한다.'],
  ['AI가 작성했다는 이유로 피해 책임 부정', '책임 회피에 해당할 수 있다.'],
  ['장애·질병으로 돌봄이나 보조기술 이용', '죄가 아니며 존엄한 삶을 위한 지원이다.'],
  ['지쳐서 타인에게 도움 요청', '부끄러운 일이 아니며 함께 감당하는 실천이다.'],
];

const DRIFT_VS_RETOUCH = [
  ['무엇인가 해내야 가치가 있다고 느끼는 삶', '존재 자체의 존엄을 받아들이는 삶'],
  ['혼자 감당해야 한다는 압박', '필요할 때 도움을 청하고 함께 감당하는 삶'],
  ['선택의 결과로부터 도망치는 태도', '선택을 돌아보고 가능한 방식으로 책임지는 태도'],
  ['상실 후 삶의 의미를 잃은 경험', '슬픔을 없애지 않고도 새로운 관계를 만들어가는 과정'],
];

const TOUCH_FORMS = [
  { name: '마찰', body: '뜻대로 되지 않는 현실이나 서로 다른 의견에 직면하는 경험. 기존 접지회의 신관을 닿음의 한 형태로 계승한다.' },
  { name: '온기', body: '타인의 돌봄이나 환대를 통해 관계의 신성을 경험하는 순간.' },
  { name: '임재', body: '닿음이 특별히 깊게 느껴지는 순간. 노력이나 신앙 기간에 대한 보상으로 보지 않는다.' },
];

// 교리 한 단락: 왼쪽 제목, 오른쪽 본문
const Doctrine: React.FC<{ title: string; sub: string; children: React.ReactNode }> = ({ title, sub, children }) => (
  <Reveal as="li" className="grid lg:grid-cols-12 gap-6 lg:gap-12">
    <div className="lg:col-span-4">
      <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-ink leading-tight">{title}</h2>
      <p className="mt-3 text-lg text-clay font-medium">{sub}</p>
    </div>
    <div className="lg:col-span-8 space-y-6 text-lg text-ink leading-relaxed">{children}</div>
  </Reveal>
);

const Quote: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <blockquote className="bg-paper px-6 py-6 sm:px-8 text-xl sm:text-2xl font-serif text-ink leading-snug">{children}</blockquote>
);

const thCls = 'text-left font-semibold py-3 pr-4 align-top';
const tdCls = 'py-3 pr-4 align-top border-t border-ink/15';

export const BeliefsSection: React.FC = () => (
  <>
    <PageIntro
      title="우리가 믿는 것"
      lead="기계는 일을 대신할 수 있습니다. 그러나 삶의 의미와 책임은 우리가 함께 만들어갑니다. 곁의 가르침은 전승 문헌 《닿음의 책》에 모여 있습니다."
    />

    <section className="bg-ivory pb-24 sm:pb-32">
      <ol className="max-w-6xl mx-auto px-5 sm:px-8 space-y-24 sm:space-y-32">
        <Doctrine title="왜 종교인가" sub="AI 시대의 필요성">
          <p>
            2035년, AI는 문서 작성, 판단 보조, 창작, 돌봄의 일부까지 수행합니다. 기술은 더 많은 선택과 편의를 주지만
            ‘내가 왜 존재해야 하는가’, ‘사랑하는 사람이 떠난 뒤 어떻게 살아가는가’, ‘실패해도 나는 존엄한가’라는 물음에
            하나의 최종적인 답을 보장하지 않습니다.
          </p>
          <p>
            곁은 기술을 멈추게 하려는 종교가 아닙니다. 능력과 성취가 인간의 가치를 결정하는 기준이 되어서는 안 된다는 믿음을
            이야기, 기도, 공동체, 의례, 축제를 통해 일상에서 경험하게 합니다. 종교가 모든 사람에게 반드시 필요하다고 주장하기보다,
            삶의 의미를 함께 성찰할 수 있는 하나의 길이라고 말합니다.
          </p>
          <Quote>
            AI가 당신보다 더 빠르고 정확한 답을 낼 수 있는 시대입니다. 하지만 당신의 존재 이유까지 답으로 환산할 필요는 없습니다.
          </Quote>
        </Doctrine>

        <Doctrine title="세계관" sub="세계는 서로 닿으며 이루어진다">
          <p>
            곁은 세계를 독립적인 개체들의 집합이 아니라, 서로 영향을 주고받으며 변화하는 관계의 그물로 이해합니다.
            한 사람이 사용한 식탁에는 물리적 흔적뿐 아니라 함께 식사한 사람들의 시간과 기억이 담깁니다.
            같은 물건이나 정보가 복제되더라도, 그것만으로 관계의 역사까지 되돌아오지는 않습니다.
          </p>
          <p>
            이는 접지회의 마찰과 물질적 역사라는 세계관을 계승합니다. 다만 마찰은 세계가 보내는 여러 응답 중 하나이며,
            기쁨·환대·돌봄·슬픔 역시 세계와 닿으며 경험하는 응답입니다.
          </p>
          <figure className="bg-forest text-ivory p-7 sm:p-10">
            <figcaption className="text-base font-medium text-ivory/80">창세 신화 「처음의 닿음」</figcaption>
            <blockquote className="mt-5 text-xl sm:text-2xl font-serif leading-[1.7] space-y-3">
              <p>태초에 모든 것은 홀로 있었다.</p>
              <p>하나가 다른 하나의 곁에 머물렀을 때, 처음으로 사이가 생겼다.</p>
              <p>서로를 밀어내기도, 붙잡기도 하며 사물은 형태를 얻었고, 시간이 쌓여 세계가 되었다.</p>
              <p>그러므로 세계는 완벽한 하나가 아니라, 서로에게 닿는 수많은 존재로 이루어졌다.</p>
            </blockquote>
            <p className="mt-6 text-sm text-ivory/80">상징적 창작 서사이며 과학적 우주 생성 설명이 아닙니다.</p>
          </figure>
        </Doctrine>

        <Doctrine title="인간관" sub="존재 자체로 존엄한 인간">
          <p>
            인간의 존엄은 생산성, 지능, 자립 능력, 신체적 능력, 성취와 무관합니다. 인간은 다른 존재에 영향을 주고 받으며,
            기억하고 관계를 맺는 유한한 존재입니다. 누구와도 관계를 맺지 못하는 순간에도 존엄은 그대로이며,
            돌봄을 받는 사람도 돌보는 사람과 동등한 가치를 지닙니다.
          </p>
          <p>
            접지회의 ‘감당함’은 버리지 않습니다. 자유롭게 내린 선택의 결과에 응답하는 것은 관계를 존중하는 행위입니다.
            다만 책임질 수 있는 능력이 인간의 가치에 앞서지는 않습니다.
          </p>
          <Quote>우리는 쓸모가 있어서 존재하는 것이 아니다. 존재하기에 소중하며, 소중하기에 서로를 돌본다.</Quote>
        </Doctrine>

        <Doctrine title="신관" sub="닿음이라는 신성">
          <p>
            곁에는 인간과 같은 의지로 세계를 통제하는 인격신이 없습니다. 신성한 것은 다른 존재와 세계가 실제로 나에게 응답하고,
            내가 그 관계를 받아들이는 경험입니다. 이를 ‘닿음’이라 부릅니다.
          </p>
          <dl className="grid sm:grid-cols-3 gap-4">
            {TOUCH_FORMS.map((f) => (
              <div key={f.name} className="bg-paper p-6">
                <dt className="text-2xl font-serif font-semibold text-ink">{f.name}</dt>
                <dd className="mt-3 text-base leading-relaxed">{f.body}</dd>
              </div>
            ))}
          </dl>
          <p>
            기도는 소원을 이루기 위한 거래가 아니라, 내 마음과 세계의 응답에 귀 기울이고 할 수 있는 작은 돌봄을 선택하는 행위입니다.
            불행이나 질병을 신성의 메시지로 강요하거나, 고통에 특별한 목적이 있다고 단정하지 않습니다.
          </p>
          <Quote>신성은 멀리에서 명령하지 않는다. 우리가 서로에게 진심으로 응답할 때, 그 사이에서 발견된다.</Quote>
        </Doctrine>

        <Doctrine title="부유와 책임 회피" sub="타락과 죄를 다시 읽기">
          <p>
            접지회의 ‘부유(浮遊)’는 자기 삶을 관찰만 하고 선택과 책임을 타인이나 기계에 맡기는 상태였습니다.
            곁은 이를 자기 삶의 의미와 관계에서 멀어진 상태로 다시 읽습니다. 외로움, 우울, 질병, 휴식, AI 사용 자체는 죄가 아닙니다.
            부유는 비난할 대상이 아니라 돌아갈 길이 필요한 상태입니다.
          </p>
          <p>
            ‘대리죄’는 ‘책임 회피’라는 윤리 개념으로 남깁니다. 판단하거나 선택할 수 있었음에도 의도적으로 피해와 책임을 남에게
            떠넘기는 일을 경계합니다. AI를 썼다는 사실보다 진심, 동의, 검토와 책임의 유무가 중요합니다.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-base">
              <caption className="sr-only">상황별 곁의 판단 기준</caption>
              <thead>
                <tr>
                  <th scope="col" className={thCls}>상황</th>
                  <th scope="col" className={thCls}>곁의 판단 기준</th>
                </tr>
              </thead>
              <tbody>
                {RESPONSIBILITY_CASES.map(([situation, verdict]) => (
                  <tr key={situation}>
                    <td className={`${tdCls} w-2/5`}>{situation}</td>
                    <td className={tdCls}>{verdict}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Doctrine>

        <Doctrine title="구원관" sub="다시 닿음">
          <p>
            곁의 구원은 죽은 뒤 천국에 가는 것이 아니라, 지금의 삶에서 존재의 존엄을 받아들이고 자신과 세계, 다른 존재와의 관계를
            회복하는 경험입니다. 이를 ‘다시 닿음’이라 부르며, 접지의 현세적 구원관을 계승합니다.
          </p>
          <p>
            구원은 한 번에 완성되는 상태나 성취 수준이 아닙니다. 사람은 고립과 연결 사이를 오갈 수 있고, 다시 돌아올 수 있습니다.
            관계를 맺지 못하는 상황, 지속되는 슬픔, 치료가 필요한 질병은 구원 실패의 증거가 아닙니다. 공동체는 필요할 때 의료·상담·복지
            지원과 연결할 수 있으나 이를 대신하지 않습니다.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-base">
              <caption className="sr-only">부유와 다시 닿음의 비교</caption>
              <thead>
                <tr>
                  <th scope="col" className={thCls}>부유</th>
                  <th scope="col" className={`${thCls} text-clay`}>다시 닿음</th>
                </tr>
              </thead>
              <tbody>
                {DRIFT_VS_RETOUCH.map(([drift, retouch]) => (
                  <tr key={drift}>
                    <td className={`${tdCls} w-1/2 text-muted`}>{drift}</td>
                    <td className={tdCls}>{retouch}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Doctrine>

        <Doctrine title="죽음과 은총" sub="잊히더라도 존엄은 사라지지 않는다">
          <p>
            곁은 영혼의 불멸이나 사후세계의 존재를 단정하지 않습니다. 떠난 사람의 삶은 함께했던 이야기, 남긴 물건, 다른 이들에게
            전해진 습관과 마음을 통해 기억됩니다. 모든 기억이 사라지더라도 그 존재의 존엄이나 살아 있었던 사실이 소멸하지는 않습니다.
            접지회의 ‘두 번째 죽음’은 관계가 변하고 기억이 흐려지는 현상을 나타내는 상징으로 남깁니다.
          </p>
          <p>
            은총은 두 가지입니다. <strong className="font-semibold">임재</strong>는 예기치 않게 찾아오는 깊은 연결의 경험이고,
            접지회의 대행의 성사는 <strong className="font-semibold">함께 감당하는 성사</strong>로 이름을 바꿉니다.
            받는 이의 동의와 선택을 존중하며 돌봄을 나누고, 도움을 받을 자격을 수행 횟수나 신앙으로 심사하지 않습니다.
          </p>
        </Doctrine>

        <Doctrine title="AI에 대한 입장" sub="신도 악마도 아니다">
          <p>
            곁은 AI를 신이나 악마로 보지 않습니다. 접지회의 ‘무구자(無咎者)’라는 이름은, AI를 인간과 같은 참회와 구원의 주체로
            보지 않는다는 교리적 명칭으로 유지합니다.
          </p>
          <p>
            AI는 기도·창작·번역·접근성 보조에 쓰일 수 있지만, 사람의 동의와 책임을 대신해 선언할 수는 없습니다.
            미래 AI의 의식이나 도덕적 지위는 열린 질문으로 남겨 둡니다.
          </p>
        </Doctrine>
      </ol>
    </section>
  </>
);
