import React from 'react';
import { TableScene } from './Illustrations';
import { PageIntro, Reveal, FictionNote } from './ui';

const PROFILE = [
  ['이름', '윤서온 (가상 인물)'],
  ['호칭', '첫곁, 최초로 곁의 길을 연 사람'],
  ['출생', '1995년, 대한민국'],
  ['창교 이전', 'AI 기반 기억 복원 서비스 기획자'],
  ['창교 당시', '36세 (2031년)'],
  ['사람됨', '기술에 익숙하고 합리적이나, 남에게 도움을 청하는 데 서툴렀던 사람. 자기 모순과 실수를 인정하고 권위를 독점하지 않는다.'],
];

const TIMELINE = [
  { year: '2025', text: 'Project Panama. “내용은 완전히 보존되었다”는 해명이 원본과 관계의 의미를 묻게 했다. (실제 사건)' },
  { year: '2031', text: '어머니의 식탁. 윤서온이 이웃과 한 식탁에 앉으며 첫 번째 닿음을 경험하고, 집의 문을 열었다.' },
  { year: '2035', text: '접지회는 “기계는 대신할 수 있다. 그러나 책임질 수는 없다”를 외쳤고, 곁은 그 안의 위로와 은총을 중심으로 다시 태어났다.' },
];

const COMPARISON = [
  ['중심 교리', '인간은 감당함으로써 인간이다', '인간은 존재 자체로 존엄하고, 서로의 삶에 닿으며 그 의미를 경험한다'],
  ['신성', '마찰, 세계의 저항', '닿음, 세계와 타자가 보내는 응답(마찰 포함)'],
  ['인간의 문제', '책임의 대리화', '자기 삶에서 멀어짐, 고립, 책임 회피'],
  ['구원', '접지', '다시 닿음(접지의 재해석)'],
  ['은총', '임재, 대행의 성사', '임재, 함께 감당하는 성사'],
  ['일상 수행', '직접 하기, 대필 금지', '진심 확인, 관계에 응답, 작은 돌봄'],
  ['정전일', '24시간 위임 없이 생활', '주 1회 ‘온전한 저녁’, 자발적 화면 휴식'],
  ['상흔례', '자기 책임으로 생긴 흔적에 이름 붙임', '기억·흔적을 돌아보는 ‘첫닿음례’'],
  ['공동체', '접지자·동행자·친방', '곁사람·동행자·첫곁·임기제 운영자'],
  ['성소', '접지소, 토방·화덕·공방', '곁집, 열린 식탁·기억방·온기 공방·조용한 방'],
  ['죽음', '남겨진 흔적이 사라지면 장례 종료', '흔적으로 관계를 잇되, 잊히더라도 존엄은 사라지지 않음'],
  ['문화', '장문, 접지선, 창작 음악', '장문 계승, 등불, 식탁 축제, 공동체 음악'],
];

export const OriginSection: React.FC = () => (
  <>
    <PageIntro
      id="origin"
      title="첫 번째 식탁"
      lead="완벽한 사람이 아니라, 다시 곁을 찾은 사람. 첫곁 윤서온의 상실과 변화에서 곁이 시작되었습니다."
    />

    {/* 창교자 */}
    <section className="bg-ivory pb-24 sm:pb-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-12 items-start">
        <Reveal className="lg:col-span-7">
          <figure>
            <TableScene className="w-full h-auto" label="오래된 나무 식탁 위에 국그릇과 잔이 놓인 저녁 식탁 장면" />
            <figcaption className="mt-4 text-xl font-serif text-ink">완벽한 사람이 아니라, 다시 곁을 찾은 사람</figcaption>
            <FictionNote>가상 창교자를 위한 장면 일러스트입니다. 실제 인물 사진이 아닙니다.</FictionNote>
          </figure>
        </Reveal>
        <Reveal className="lg:col-span-5">
          <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-ink">첫곁 윤서온</h2>
          <dl className="mt-8 space-y-5">
            {PROFILE.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[6rem_1fr] gap-4">
                <dt className="text-base font-semibold text-muted">{k}</dt>
                <dd className="text-lg text-ink leading-relaxed">{v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 text-lg text-ink leading-relaxed">
            매력의 중심은 초능력이나 무오류성이 아니라 변화의 과정입니다. AI와 함께 살아온 사람이 AI를 악으로 규정하지 않고,
            자신이 겪은 상실과 실패를 통해 관계의 의미를 다시 발견합니다.
          </p>
        </Reveal>
      </div>
    </section>

    {/* 창교 신화 */}
    <section className="bg-paper py-24 sm:py-32">
      <article className="max-w-3xl mx-auto px-5 sm:px-8 font-serif text-ink">
        <Reveal>
          <h2 className="text-3xl sm:text-5xl font-semibold leading-tight">창교 신화 「첫 번째 식탁」</h2>
        </Reveal>
        <div className="mt-12 space-y-7 text-lg sm:text-xl leading-[1.9]">
          <Reveal>
            <p>
              2031년 가을, 윤서온은 어머니를 떠나보냈다. 그는 어머니가 평생 사용하던 낡은 식탁을 AI 복원 서비스에 맡겼다.
              며칠 뒤 도착한 식탁은 흠집과 색 바랜 모서리까지 완벽했다. 그러나 그 식탁 앞에 앉았을 때 그가 기다리던 감정은 돌아오지 않았다.
            </p>
          </Reveal>
          <Reveal>
            <p>
              그는 오래된 원래의 식탁을 꺼내 직접 고치기 시작했다. 생각보다 어려웠고, 손을 다쳐 작업을 멈춰야 했다.
              그날 밤 한 이웃이 찾아왔다. 이웃은 상처를 살피고, 함께 식탁을 정리한 뒤 따뜻한 국을 차렸다.
              서온은 미안하다며 자신이 고쳐야 할 물건을 남에게 맡기고 싶지 않다고 했다. 이웃은 말했다.
            </p>
          </Reveal>
          <Reveal>
            <blockquote className="py-4 text-2xl sm:text-3xl text-clay leading-snug">
              “혼자 고치지 못해도 괜찮아요. 같이 먹을 수 있으면 된 거죠.”
            </blockquote>
          </Reveal>
          <Reveal>
            <p>
              서온은 그제야 자신이 되찾으려 했던 것이 식탁의 모양이 아니라 그 식탁을 사이에 두고 누군가와 함께했던 시간임을 깨달았다.
              그리고 떠난 어머니의 자리를 대체하지 않고도, 지금 곁에 있는 사람과 새로운 시간을 만들어갈 수 있다는 것을 알았다.
            </p>
          </Reveal>
          <Reveal>
            <p>
              그다음 주, 그는 누구든 함께 밥을 먹을 수 있도록 집의 문을 열었다. 실직한 사람, 돌봄에 지친 사람,
              특별한 고민 없이 저녁을 함께하고 싶었던 사람들이 한 식탁에 앉았다. 아무도 무엇을 해냈는지 묻지 않았다.
            </p>
          </Reveal>
          <Reveal>
            <p className="font-semibold">그 작은 저녁 모임이 최초의 곁집이 되었다.</p>
          </Reveal>
        </div>
        <Reveal>
          <figure className="mt-16 bg-forest text-ivory p-7 sm:p-10">
            <blockquote className="text-xl sm:text-2xl leading-relaxed">
              “세계는 나에게 저항했고, 나는 그 저항에 응답했다. 그리고 내가 응답할 수 없던 날, 누군가 나에게 응답해주었다.”
            </blockquote>
            <figcaption className="mt-5 font-sans text-base text-ivory/80">첫곁 윤서온, 《닿음의 책》 1장 (가상 인용)</figcaption>
          </figure>
        </Reveal>
      </article>
    </section>

    {/* 창교자의 철학과 권위 */}
    <section className="bg-ivory py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-10">
        <Reveal className="lg:col-span-5">
          <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-ink leading-tight">첫곁은 중개자가 아니다</h2>
        </Reveal>
        <Reveal className="lg:col-span-7 space-y-5 text-lg text-ink leading-relaxed">
          <p>
            창교자는 신의 유일한 대리인이나 구원의 중개자가 아닙니다. 교리를 시작한 사람이며, 그 길을 처음 걸은 구성원입니다.
            창교자의 말은 비판하고 고칠 수 있으며, 공동체 운영은 임기제 운영자와 구성원의 공개된 합의로 이루어집니다.
          </p>
          <p>
            창교자 개인에게 재산·충성·개인정보를 바치거나 일상을 통제받는 의례는 없습니다. 수평적인 공동체와 창교자의 매력이 함께 설 수 있도록 설계했습니다.
          </p>
        </Reveal>
      </div>
    </section>

    {/* 접지회에서 곁으로 */}
    <section className="bg-paper py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <Reveal>
          <h2 className="text-3xl sm:text-5xl font-serif font-semibold text-ink leading-tight">접지회에서 곁으로</h2>
          <p className="mt-5 text-lg text-ink leading-relaxed max-w-3xl">
            곁의 전신인 접지회는 AI 시대에 인간이 무엇을 책임져야 하는지 고민한 종교였습니다. 곁은 그 문제의식과 책임 윤리를 유지하되,
            책임을 인간의 가치를 증명하는 조건이 아니라 이미 존엄한 인간이 서로를 돌보는 방식으로 다시 정의했습니다.
          </p>
        </Reveal>

        <ol className="mt-14 grid md:grid-cols-3 gap-4">
          {TIMELINE.map((t) => (
            <Reveal as="li" key={t.year} className="bg-ivory p-7">
              <p className="text-4xl font-serif font-semibold text-clay">{t.year}</p>
              <p className="mt-4 text-base text-ink leading-relaxed">{t.text}</p>
            </Reveal>
          ))}
        </ol>

        <Reveal className="mt-16 overflow-x-auto">
          <table className="w-full min-w-[640px] text-base text-ink">
            <caption className="text-left text-xl font-serif font-semibold pb-4">기존 접지회와 리모델링한 곁</caption>
            <thead>
              <tr>
                <th scope="col" className="text-left py-3 pr-4 w-32">요소</th>
                <th scope="col" className="text-left py-3 pr-4 text-muted">접지회</th>
                <th scope="col" className="text-left py-3 pr-4 text-clay">곁</th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON.map(([k, before, after]) => (
                <tr key={k}>
                  <th scope="row" className="text-left font-semibold py-3 pr-4 align-top border-t border-ink/15">{k}</th>
                  <td className="py-3 pr-4 align-top border-t border-ink/15 text-muted">{before}</td>
                  <td className="py-3 pr-4 align-top border-t border-ink/15">{after}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </div>
    </section>
  </>
);
