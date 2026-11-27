import React from 'react';
import { TableScene } from './Illustrations';
import { Reveal, FictionNote } from './ui';

const SCHEDULE = [
  ['17:30', '환영과 자리 안내', '처음 온 사람도 편하게 머무를 수 있도록 자리를 안내합니다.'],
  ['18:00', '모두의 식탁', '함께 식사하며 같은 존엄을 경험합니다.'],
  ['19:00', '등불 점등', '집과 공동체의 불빛으로 보이지 않는 연결을 기억합니다.'],
  ['19:10', '곁편지', '감사하거나 기억하고 싶은 사람에게 편지를 씁니다. 전달과 공개는 선택입니다.'],
  ['19:30', '빈 의자의 의례', '오늘 함께하지 못한 사람, 떠난 사람, 아직 오지 않은 사람을 위한 자리를 마련합니다.'],
  ['19:40', '합창 「오늘도 곁에」', '같은 후렴을 함께 부릅니다. 듣기만 해도 됩니다.'],
  ['20:00', '온기 선물 교환과 마무리', '손편지, 차, 작은 물건처럼 부담 없는 선물을 나눕니다. 비용을 쓸 의무는 없습니다.'],
];

const SYMBOLS = [
  ['창가의 등불', '멀리서도 누군가를 기억하는 마음'],
  ['빈 의자 하나', '부재한 사람과 아직 도착하지 않은 사람의 자리'],
  ['따뜻한 식탁', '차이를 넘어 함께 살아가는 일상'],
  ['겹장문', '함께 감당한 시간, 은총'],
];

export const FestivalSection: React.FC = () => (
  <>
    {/* 첫 화면: 무엇, 언제 */}
    <section id="night" className="bg-[#24312A] text-ivory">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-20 pb-24 sm:pt-28 sm:pb-32 grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 animate-fadeIn">
          <h1 className="text-5xl sm:text-7xl font-serif font-semibold leading-[1.1] tracking-tight">곁의 밤</h1>
          <p className="mt-5 text-2xl sm:text-3xl font-serif text-[#E3A56B]">매년 10월 둘째 토요일 저녁</p>
          <div className="mt-8 space-y-5 text-lg leading-relaxed max-w-xl">
            <p>일 년에 하루, 우리는 서로의 자리를 마련합니다.</p>
            <p>
              곁의 밤에는 누가 얼마나 잘 살아왔는지 묻지 않습니다. 함께 밥을 먹고, 떠오르는 사람에게 편지를 쓰고, 작은 불빛을 켭니다.
              식탁에는 언제나 빈 의자가 하나 놓여 있습니다. 아직 도착하지 못한 누군가를 위해서입니다.
            </p>
            <p className="text-xl font-serif">올해 당신이 혼자라면, 그 자리는 당신을 위한 자리일지도 모릅니다.</p>
          </div>
        </div>
        <figure className="lg:col-span-6">
          <TableScene night className="w-full h-auto" label="밤, 창가에 등불이 켜져 있고 식탁 곁에 빈 의자 하나가 놓여 있다." />
        </figure>
      </div>
    </section>

    {/* 유래와 대상 */}
    <section className="bg-ivory py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 grid lg:grid-cols-2 gap-12">
        <Reveal>
          <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-ink leading-tight">누구에게나 곁에 있을 자리가 있다</h2>
          <p className="mt-6 text-lg text-ink leading-relaxed">
            2031년 가을, 윤서온이 이웃과 식탁을 함께 쓰며 처음 닿음을 경험한 날을 기념합니다. 신도, 친구, 가족, 이웃, 혼자 온 사람 모두
            참여할 수 있고 신앙을 고백할 필요는 없습니다.
          </p>
          <p className="mt-5 text-lg text-ink leading-relaxed">
            교리를 배우지 않아도 식사와 음악과 선물로 함께할 수 있는 연례 축제처럼, 곁의 밤도 종교 내부 의례를 넘어 일상의 문화로
            경험되도록 설계했습니다. 상징은 다른 종교의 축제가 아니라 곁의 창교 서사에서 가져왔습니다.
          </p>
        </Reveal>
        <Reveal>
          <dl className="space-y-7">
            {SYMBOLS.map(([name, meaning]) => (
              <div key={name}>
                <dt className="text-2xl font-serif font-semibold text-clay">{name}</dt>
                <dd className="mt-1 text-lg text-ink">{meaning}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>

    {/* 순서 */}
    <section className="bg-paper py-24 sm:py-32">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <Reveal>
          <h2 className="text-3xl sm:text-5xl font-serif font-semibold text-ink leading-tight">그날 저녁의 순서</h2>
          <p className="mt-4 text-lg text-muted">시간은 예시입니다.</p>
        </Reveal>
        <ol className="mt-12 space-y-10">
          {SCHEDULE.map(([time, title, body]) => (
            <Reveal as="li" key={time} className="grid grid-cols-[5rem_1fr] sm:grid-cols-[8rem_1fr] gap-4 sm:gap-8">
              <time className="text-2xl sm:text-3xl font-serif font-semibold text-clay tabular-nums">{time}</time>
              <div>
                <h3 className="text-2xl font-serif font-semibold text-ink">{title}</h3>
                <p className="mt-2 text-lg text-ink leading-relaxed">{body}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>

    {/* 멀리서 참여하기 */}
    <section className="bg-clay text-white py-24 sm:py-28">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <Reveal>
          <h2 className="text-3xl sm:text-4xl font-serif font-semibold leading-tight">올 수 없다면, 창가에 불을 켜 주세요</h2>
          <p className="mt-6 text-lg leading-relaxed max-w-3xl">
            축제에 올 수 없는 사람은 창가에 조명을 켜거나, 떠오르는 사람에게 안부를 전하는 방식으로 함께할 수 있습니다.
            실내와 가정에서는 화재 예방을 위해 LED 등불을 사용합니다.
          </p>
          <div className="mt-8">
            <FictionNote light>곁의 밤은 가상 종교의 연례 기념일 제안이며, 실제로 열리는 행사가 아닙니다.</FictionNote>
          </div>
        </Reveal>
      </div>
    </section>
  </>
);
