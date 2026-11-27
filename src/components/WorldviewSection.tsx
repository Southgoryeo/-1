import React from 'react';
import { Reveal } from './ui';

// 기존 접지회의 문제의식(Project Panama → 2035년 위기)을 배경으로 유지한다. 실제 사건(1단계)과 가상 미래를 분리.
export const WorldviewSection: React.FC = () => (
  <section id="worldview" className="bg-paper py-24 sm:py-32">
    <div className="max-w-6xl mx-auto px-5 sm:px-8">
      <div className="max-w-3xl mb-16">
        <h2 className="text-3xl sm:text-5xl font-serif font-semibold text-ink leading-tight">배경: 우리가 본 2035년</h2>
        <p className="mt-5 text-lg text-ink leading-relaxed">
          곁은 하나의 실제 사건에서 출발해, 그 논리를 끝까지 따라가 본 결과입니다. 이 문제의식은 곁의 전신인 접지회에서 이어받았습니다.
        </p>
      </div>

      <ol className="space-y-16 sm:space-y-24">
        <Reveal as="li">
          <div className="bg-ivory p-7 sm:p-12">
            <h3 className="text-2xl sm:text-3xl font-serif font-semibold text-ink">실제 있었던 일, 2025</h3>
            <p className="mt-5 text-lg text-ink leading-relaxed max-w-3xl">
              2025년 6월, 법원 문서를 통해 한 AI 기업이 학습을 위해 수백만 권의 인쇄본을 구매해 제본을 절단·스캔한 뒤
              원본을 폐기한 사실이 공개됐다. 내부 명칭 'Project Panama'.
            </p>
            <p className="mt-4 text-lg text-ink leading-relaxed max-w-3xl">
              법원은 이 디지털화를 fair use(공정이용)로 인정했고, 그 근거 중 하나가 "스캔 후 원본을 파기했으므로 복제본이 늘지 않았다"는 점이었다.
            </p>
            <p className="mt-6 text-sm text-muted">
              출처: Bartz v. Anthropic (Alsup, 2025.6.23) / 워싱턴포스트·Ars Technica 보도 (2025). 이 단계만 실제 사건이며, 이후는 가상 미래 설정입니다.
            </p>
          </div>
        </Reveal>

        <Reveal as="li">
          <h3 className="text-lg font-medium text-muted">우리가 읽은 질문</h3>
          <blockquote className="mt-4 text-3xl sm:text-4xl font-serif text-ink leading-snug max-w-3xl">
            “내용이 완전히 보존되었다면, 원본은 사라져도 괜찮은가?”
          </blockquote>
          <p className="mt-6 text-lg text-ink leading-relaxed max-w-2xl">
            한 책의 가치는 그 안에 기록된 정보만으로 이루어져 있을까. 책에는 내용 외에도 누군가 읽은 흔적, 낡아간 시간,
            물질적 역사, 그리고 누군가와 맺었던 관계가 있다.
          </p>
        </Reveal>

        <Reveal as="li">
          <h3 className="text-2xl sm:text-3xl font-serif font-semibold text-ink">그 논리가 인간에게 확장된다</h3>
          <div className="mt-8 grid md:grid-cols-2 gap-4">
            <div className="bg-ivory p-7 sm:p-10">
              <p className="text-base font-medium text-muted">2025</p>
              <p className="mt-3 text-2xl font-serif text-ink leading-snug">“내용이 동일하다면, 원본 책이 꼭 필요한가?”</p>
            </div>
            <div className="bg-forest text-ivory p-7 sm:p-10">
              <p className="text-base font-medium text-ivory/80">2035</p>
              <p className="mt-3 text-2xl font-serif leading-snug">“결과가 동일하다면, 인간이 직접 해야 하는가?”</p>
            </div>
          </div>
          <p className="mt-8 text-lg text-ink leading-relaxed max-w-2xl">
            AI가 나 대신 글을 쓰고, 판단하고, 사과문을 쓰고, 로봇이 나 대신 만들고 고쳐도 결과는 남는다.
            그렇다면 내가 세계에 존재해야 할 이유는 무엇인가.
          </p>
        </Reveal>

        <Reveal as="li">
          <h3 className="text-2xl sm:text-3xl font-serif font-semibold text-ink">그래서 왜 종교인가</h3>
          <blockquote className="mt-5 text-2xl sm:text-3xl font-serif text-ink leading-snug max-w-3xl">
            “AI의 성능을 낮춘다고 해서 ‘인간은 왜 필요한가’라는 질문에 답할 수는 없다.”
          </blockquote>
          <p className="mt-6 text-lg text-ink leading-relaxed max-w-2xl">
            곁이 필요한 이유는 AI 문제를 해결하기 위해서가 아니라, AI 이후에도 인간의 존재 의미를 설명하기 위해서다.
            이것은 더 이상 기술의 문제가 아니라, 종교가 다뤄온 궁극적 질문이다.
          </p>
        </Reveal>
      </ol>
    </div>
  </section>
);
