import React from 'react';

// 만든 사람들. 이 배열만 고치면 됩니다 (인원이 늘거나 줄어도 됩니다).
const CREDITS = [
  { name: "서관우", role: "사이트 제작, 종교 구체화" },
  { name: "신가림", role: "피드백 정리 및 수용, 종교 구체화, 종교 설계(회의 주도)" },
  { name: "정우진", role: "노래 제작, PPT 제작, 종교 아이디어 제시" },
];

export const FoundersSection: React.FC = () => {
  return (
    <section id="founders" className="py-24 sm:py-32 bg-ivory">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Section Header */}
        <div className="max-w-3xl mb-16 space-y-4">
          <h2 className="text-4xl sm:text-6xl font-serif font-semibold text-ink leading-tight">
            만든 사람들
          </h2>
          <p className="text-lg text-ink leading-relaxed">
            접지회에서 곁까지, 이 종교와 안내소를 함께 지은 사람들입니다.
          </p>
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CREDITS.map((credit, idx) => (
            <li key={idx} className="p-6 sm:p-8 bg-paper space-y-3 min-w-0">
              {credit.name.trim() ? (
                <h3 className="text-2xl font-serif font-semibold text-ink break-words">{credit.name}</h3>
              ) : (
                <h3 className="text-2xl font-serif font-semibold text-muted">
                  <span className="inline-block w-24 border-b border-dashed border-muted">이름</span>
                </h3>
              )}
              {credit.role.trim() ? (
                <p className="text-lg text-ink leading-relaxed break-words">{credit.role}</p>
              ) : (
                <p className="text-lg text-muted">
                  <span className="inline-block w-40 max-w-full border-b border-dashed border-muted">역할</span>
                </p>
              )}
            </li>
          ))}
        </ul>

        <p className="mt-12 text-base text-muted">
          인간과 종교 · 조별 프로젝트 · 2026
        </p>

      </div>
    </section>
  );
};
