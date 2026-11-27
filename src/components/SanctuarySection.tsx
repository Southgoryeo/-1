import React, { useState } from 'react';
import { PageIntro, Reveal, FictionNote } from './ui';

const SPACES = [
  { id: 'table', name: '열린 식탁', setup: '커다란 나무 식탁, 따뜻한 조명', experience: '예약이나 신앙 검증 없이 환대받는 공동 식사' },
  { id: 'workshop', name: '온기 공방', setup: '수선 도구, 공유 물건, 손작업 공간', experience: '버려질 물건을 함께 고치고 사연을 나눔' },
  { id: 'memory', name: '기억방', setup: '사진, 편지, 사물, 조용한 기록 공간', experience: '떠난 사람과 지나간 시간의 의미를 돌아봄' },
  { id: 'quiet', name: '조용한 방', setup: '편안한 의자, 소음이 적은 환경', experience: '말하지 않고 쉬거나 기도할 수 있는 자리' },
  { id: 'entrance', name: '열린 입구', setup: '자발적 휴대전화 보관함, 휠체어 접근 동선', experience: '연결 방식을 각자가 선택할 수 있는 환영' },
];

const ROLES = [
  { name: '곁사람', desc: '신앙을 받아들였거나 곁의 길을 함께 걷고 싶은 사람. 가입 여부와 관계없이 열린 행사에 참석할 수 있다.' },
  { name: '동행자', desc: '돌봄과 안내를 자발적으로 나누는 사람. 전문적 도움이 필요하면 해당 기관을 안내하며, 타인의 신앙이나 삶을 감독하지 않는다.' },
  { name: '첫곁', desc: '창교자의 존칭. 종신 운영권이나 신적 권위는 없다.' },
  { name: '곁집 운영자', desc: '일정 기간 공간·재정·행사 운영을 맡는다. 권한과 임기를 공개하고 구성원 합의로 선출한다.' },
];

const PROGRAMS = [
  ['한 끼의 곁', '주 1회 무료 열린 식탁을 목표로 운영. 식품 알레르기·식이 제한을 확인하고 침묵 참여도 허용'],
  ['고쳐 쓰는 토요일', '물건을 함께 수선하거나 기술을 배우는 선택형 모임'],
  ['마음을 듣는 저녁', '이야기하거나 조용히 머무르는 비강제적 모임. 치료·상담을 대신하지 않음'],
  ['온기 나눔', '동의 기반으로 식사·생활 지원을 연결. 필요하면 복지기관과 연계'],
  ['멀리서도 곁', '지역·건강·이동 제약이 있는 사람을 위한 원격 모임 및 접근성 지원'],
];

const PRINCIPLES = [
  '참여와 탈퇴는 자유롭고, 신앙 여부와 무관하게 서로의 존엄을 존중합니다.',
  '회비·기부는 자발적이며 사용 내역을 공개합니다.',
  '개인 고백이나 연락처 공유는 선택입니다.',
  '구성원 사이의 갈등은 당사자의 동의와 안전을 우선해 다룹니다.',
  '운영자에 대한 이의 제기와 외부 신고를 막지 않습니다.',
  '가족·친구·다른 종교와의 관계를 이어가기를 권합니다.',
];

export const SanctuarySection: React.FC = () => {
  const [selectedId, setSelectedId] = useState('table');
  const space = SPACES.find((s) => s.id === selectedId) ?? SPACES[0];

  // 함수로 렌더링해야 클릭 후에도 포커스가 유지된다
  const room = (id: string, className = '') => {
    const s = SPACES.find((x) => x.id === id)!;
    const active = id === selectedId;
    return (
      <button
        key={id}
        onClick={() => setSelectedId(id)}
        aria-pressed={active}
        className={`p-4 text-left font-serif font-semibold transition cursor-pointer ${
          active ? 'bg-clay text-white' : 'bg-ivory text-ink hover:bg-[#FBF7F0]'
        } ${className}`}
      >
        {s.name}
      </button>
    );
  };

  return (
    <>
      <PageIntro
        id="house"
        title="곁집, 당신을 위한 자리"
        lead="잘 지내지 못한 날에도 들어올 수 있는 곳. 이곳에 당신의 자리가 있습니다."
      />

      {/* 공간 */}
      <section className="bg-paper py-24 sm:py-32">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <Reveal>
            <h2 className="text-3xl sm:text-5xl font-serif font-semibold text-ink leading-tight">동네의 작은 거점</h2>
            <p className="mt-5 text-lg text-ink leading-relaxed max-w-3xl">
              접지소의 토방·화덕·공방을 이어받되, 맨발이나 기기 반납을 강제하지 않습니다. 미래 한국의 주거 환경과 접근성을 생각해
              동네의 작은 공간으로 설계했습니다. 평면도에서 방을 눌러 보세요.
            </p>
          </Reveal>

          <div className="mt-12 grid lg:grid-cols-12 gap-8 items-stretch">
            <Reveal className="lg:col-span-6">
              <div className="grid grid-cols-3 grid-rows-[repeat(3,minmax(5rem,auto))] gap-2 bg-[#D9CCB8] p-2 text-lg">
                {room('memory', 'row-span-2')}
                {room('table', 'col-span-2 row-span-2 text-2xl')}
                {room('quiet')}
                {room('workshop')}
                {room('entrance')}
              </div>
              <p className="mt-3 text-sm text-muted">곁집 평면 개념도 (가상 설계)</p>
            </Reveal>

            <div key={space.id} className="lg:col-span-6 bg-ivory p-7 sm:p-10 animate-fadeIn">
              <h3 className="text-3xl sm:text-4xl font-serif font-semibold text-ink">{space.name}</h3>
              <p className="mt-6 text-base font-semibold text-muted">구성</p>
              <p className="mt-1 text-lg text-ink">{space.setup}</p>
              <p className="mt-6 text-base font-semibold text-muted">경험</p>
              <p className="mt-1 text-xl font-serif text-clay leading-snug">{space.experience}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 공동체 */}
      <section className="bg-ivory py-24 sm:py-32">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-12">
          <Reveal className="lg:col-span-4">
            <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-ink leading-tight">위계 없이, 곁에 있을 뿐</h2>
            <p className="mt-5 text-lg text-ink leading-relaxed">
              운영에 필요한 역할과 종교적 우월성을 구별합니다. 접지회의 권위 없는 동행을 이어받았습니다.
            </p>
          </Reveal>
          <dl className="lg:col-span-8 space-y-10">
            {ROLES.map((r) => (
              <Reveal key={r.name} className="grid sm:grid-cols-[10rem_1fr] gap-2 sm:gap-8">
                <dt className="text-2xl font-serif font-semibold text-clay">{r.name}</dt>
                <dd className="text-lg text-ink leading-relaxed">{r.desc}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      {/* 활동 */}
      <section className="bg-forest text-ivory py-24 sm:py-32">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <Reveal>
            <h2 className="text-3xl sm:text-5xl font-serif font-semibold leading-tight">곁집에서 하는 일</h2>
          </Reveal>
          <dl className="mt-12 grid md:grid-cols-2 gap-x-12 gap-y-10">
            {PROGRAMS.map(([name, how]) => (
              <Reveal key={name}>
                <dt className="text-2xl font-serif font-semibold">{name}</dt>
                <dd className="mt-2 text-lg leading-relaxed text-ivory/90">{how}</dd>
              </Reveal>
            ))}
          </dl>
          <div className="mt-14 max-w-3xl">
            <FictionNote light>
              실제 운영 중인 프로그램이 아니라 종교 세계관 속 설계입니다. 식사와 지원의 규모는 자원과 안전 여건에 맞추며, 종교 가입을 조건으로 삼지 않습니다.
            </FictionNote>
          </div>
        </div>
      </section>

      {/* 운영 원칙 */}
      <section className="bg-paper py-24 sm:py-32">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-12">
          <Reveal className="lg:col-span-4">
            <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-ink leading-tight">신뢰를 위한 약속</h2>
          </Reveal>
          <ul className="lg:col-span-8 space-y-5 text-xl text-ink leading-relaxed list-disc pl-6 marker:text-clay">
            {PRINCIPLES.map((p) => (
              <Reveal as="li" key={p}>{p}</Reveal>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
};
