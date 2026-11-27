import React, { useState } from 'react';
import { GyeotMark } from './Illustrations';
import { PageIntro, Reveal, FictionNote } from './ui';

const SYMBOLS = [
  ['열린 원', '누구에게나 남겨진 자리, 완결되지 않은 관계'],
  ['접지선', '현실의 삶, 자신의 선택에 대한 책임'],
  ['겹장문', '함께 감당한 시간, 은총'],
  ['등불', '멀리서도 누군가를 기억하는 마음'],
  ['빈 의자', '부재한 사람과 아직 도착하지 않은 사람의 자리'],
  ['식탁', '서로의 차이를 넘어 함께 살아가는 일상'],
];

const COLORS = [
  { name: '따뜻한 아이보리', hex: '#F7F2E9', use: '기본 배경', meaning: '안식, 부드러운 종이', dark: false },
  { name: '깊은 갈색', hex: '#3B3029', use: '기본 글자', meaning: '신뢰와 안정', dark: true },
  { name: '테라코타', hex: '#A94E35', use: '포인트', meaning: '접지회 주황의 계승, 온기', dark: true },
  { name: '세이지 그린', hex: '#7A8A70', use: '보조', meaning: '성장과 회복', dark: true },
  { name: '짙은 숲색', hex: '#344538', use: '강조 배경', meaning: '조용한 기도와 성찰', dark: true },
];

const VERSES = [
  { label: '1절', lines: ['아무 말도 하기 힘든 저녁이면', '창가에 작은 불을 켜둘게', '오늘 하루 무얼 이루지 못해도', '여기 네가 앉을 자린 남아 있어'] },
  { label: '후렴', lines: ['오늘도 곁에, 내일도 곁에', '길을 잃은 날에는 함께 쉬어가', '모든 것을 다 해내지 않아도', '우린 서로에게 온기가 되어'] },
  { label: '2절', lines: ['오래 쓰던 잔에 마음을 담아', '잊고 있던 이름을 불러보면', '지나간 시간은 돌아오지 않아도', '새로운 하루를 함께 열 수 있어'] },
  { label: '마지막 후렴', lines: ['오늘도 곁에, 내일도 곁에', '서로 다른 걸음으로 걸어가', '빛나지 않아도 충분한 우리', '오늘도 당신의 곁에'] },
];

const LIGHT_SHEETS = ['#A94E35', '#7A8A70', '#E3A56B'];

// 「겹빛」: 반투명 종이 세 장을 겹치면 겹친 자리에 새 색이 생긴다
const LayeredLight: React.FC = () => {
  const [closeness, setCloseness] = useState(40);
  const spread = (100 - closeness) * 1.1; // px 단위 간격
  return (
    <div className="bg-ivory p-6 sm:p-10">
      <div className="relative h-64 sm:h-72 overflow-hidden" aria-hidden="true">
        {LIGHT_SHEETS.map((color, i) => (
          <div
            key={color}
            className="absolute top-1/2 left-1/2 w-40 h-40 sm:w-48 sm:h-48 rounded-full mix-blend-multiply transition-transform duration-300 motion-reduce:transition-none"
            style={{
              backgroundColor: color,
              opacity: 0.75,
              transform: `translate(calc(-50% + ${(i - 1) * spread}px), calc(-50% + ${i === 1 ? -spread * 0.35 : spread * 0.2}px))`,
            }}
          />
        ))}
      </div>
      <label className="mt-6 block">
        <span className="text-lg text-ink">종이를 서로 가까이 겹쳐 보세요</span>
        <input
          type="range"
          min={0}
          max={100}
          value={closeness}
          onChange={(e) => setCloseness(Number(e.target.value))}
          className="mt-3 w-full accent-[#A94E35] h-8 cursor-pointer"
        />
      </label>
      <p className="mt-2 text-base text-muted">
        {closeness > 75 ? '세 장이 겹친 자리에 어느 한 장에도 없던 색이 생겼습니다.' : '아직 각자의 색입니다. 조금 더 가까이.'}
      </p>
    </div>
  );
};

export const ArtSection: React.FC = () => (
  <>
    <PageIntro
      id="art"
      title="예술과 음악"
      lead="곁의 상징과 작품과 노래는 하나의 주제, 누구에게나 곁에 있을 자리가 있다는 믿음에서 나왔습니다."
    />

    {/* 로고 */}
    <section className="bg-paper py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 grid lg:grid-cols-2 gap-14 items-center">
        <Reveal className="flex justify-center bg-ivory py-16">
          <GyeotMark size={220} />
        </Reveal>
        <Reveal>
          <h2 className="text-3xl sm:text-5xl font-serif font-semibold text-ink leading-tight">열린 원</h2>
          <p className="mt-6 text-lg text-ink leading-relaxed">
            두 곡선이 마주하여 하나의 원을 이루려 하지만, 위쪽에 작은 틈을 남겼습니다. 그 틈은 아직 오지 않은 사람을 위한 자리입니다.
            아래의 짧은 수직선은 접지회의 접지선으로, 현실의 삶과 자기 선택에 대한 책임을 뜻합니다.
          </p>
          <p className="mt-5 text-lg text-ink leading-relaxed">
            접지회의 장문(손바닥 압흔)과 겹장문은 보조 상징으로 이어받았습니다. 실제 손바닥 식별 정보는 모으지 않으며, 손도장 대신
            스스로 고른 단순한 표식이나 디지털 이미지도 괜찮습니다.
          </p>
        </Reveal>
      </div>
    </section>

    {/* 상징 + 색 */}
    <section className="bg-ivory py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <Reveal>
          <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-ink">여섯 가지 상징</h2>
        </Reveal>
        <dl className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8">
          {SYMBOLS.map(([name, meaning]) => (
            <Reveal key={name}>
              <dt className="text-2xl font-serif font-semibold text-clay">{name}</dt>
              <dd className="mt-1 text-lg text-ink">{meaning}</dd>
            </Reveal>
          ))}
        </dl>

        <Reveal className="mt-24">
          <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-ink">곁의 색</h2>
          <p className="mt-4 text-lg text-ink">햇빛이 드는 식탁, 두 개의 잔, 편지, 수선된 사물, 창가 등불처럼 사람이 있었던 흔적의 색입니다.</p>
        </Reveal>
        <ul className="mt-10 grid grid-cols-2 md:grid-cols-5 gap-3">
          {COLORS.map((c) => (
            <Reveal as="li" key={c.hex}>
              <div
                className={`aspect-[4/5] p-4 flex flex-col justify-end ${c.dark ? 'text-ivory' : 'text-ink'} ${c.dark ? '' : 'bg-paper'}`}
                style={c.dark ? { backgroundColor: c.hex } : { backgroundColor: c.hex, boxShadow: 'inset 0 0 0 2px #E2D5C1' }}
              >
                <p className="text-lg font-serif font-semibold">{c.name}</p>
                <p className="text-sm tabular-nums">{c.hex}</p>
              </div>
              <p className="mt-3 text-base text-ink">
                <span className="font-semibold">{c.use}</span> · {c.meaning}
              </p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>

    {/* 작품 */}
    <section className="bg-paper py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 grid lg:grid-cols-2 gap-14">
        <Reveal>
          <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-ink leading-tight">대표 작품 「남겨진 자리」</h2>
          <p className="mt-6 text-lg text-ink leading-relaxed">
            곁집 한쪽에 오래된 식탁과 빈 의자를 두고, 원하는 사람이 익명으로 종이 편지나 이야기를 남길 수 있게 합니다.
            완성된 형태를 보존하는 작품이 아니라 관계가 쌓이며 변해 가는 작품입니다.
          </p>
          <p className="mt-5 text-lg text-ink leading-relaxed">
            공개 여부와 철회 방법을 안내하며, 개인의 슬픔을 전시하기 위해 이야기를 억지로 모으지 않습니다.
          </p>
          <h2 className="mt-16 text-3xl sm:text-4xl font-serif font-semibold text-ink leading-tight">보조 작품 「겹빛」</h2>
          <p className="mt-6 text-lg text-ink leading-relaxed">
            서로 다른 색의 반투명 종이를 겹쳐 빛을 통과시킵니다. 겹친 부분에 생긴 새로운 색은 함께 감당하는 성사를 눈으로 보여 줍니다.
          </p>
        </Reveal>
        <Reveal>
          <LayeredLight />
        </Reveal>
      </div>
    </section>

    {/* 성가 */}
    <section className="bg-forest text-ivory py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <Reveal>
          <h2 className="text-3xl sm:text-5xl font-serif font-semibold leading-tight">대표 성가 「오늘도 곁에」</h2>
          <p className="mt-5 text-lg leading-relaxed max-w-3xl">
            기술과의 대비보다 안식·환대·공동체의 경험을 노래합니다. 아래는 신규 가사 초안입니다.
          </p>
        </Reveal>
        <div className="mt-14 grid md:grid-cols-2 gap-x-16 gap-y-12">
          {VERSES.map((v) => (
            <Reveal key={v.label}>
              <h3 className="text-base font-medium text-[#E3A56B]">{v.label}</h3>
              <p className="mt-3 text-2xl font-serif leading-[1.8]">
                {v.lines.map((line, i) => (
                  <React.Fragment key={i}>
                    {line}
                    {i < v.lines.length - 1 && <br />}
                  </React.Fragment>
                ))}
              </p>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-16 grid md:grid-cols-2 gap-10 text-lg leading-relaxed">
          <p>
            제작 방향: 피아노와 어쿠스틱 기타, 따뜻한 현악, 후반부의 소규모 합창. 약 72~80 BPM의 느린 4/4박자, 쉬운 후렴과 편안한 음역.
            음악 생성 AI를 쓸 경우 제작 과정을 밝히고, 자동 재생 없이 듣는 사람이 재생을 고르게 합니다.
          </p>
          <p>
            접지회 시절의 AI 활용 창작곡과 “기계는 대신할 수 있다. 그러나 책임질 수는 없다”라는 메시지는 창교 배경 음악으로 보존합니다.
          </p>
        </Reveal>
        <div className="mt-10">
          <FictionNote light>새 성가의 음원은 아직 제작 전이라, 지금은 가사만 공개합니다.</FictionNote>
        </div>
      </div>
    </section>
  </>
);
