import React, { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';

// 기획서 5.1 하루 3분 수행. 입력·저장 없이 생각해보는 체험으로 제공한다.
const STEPS = [
  { title: '잠시 편안한 자세로 앉아 보세요.', body: '오늘을 잘 보냈는지 평가하지 않습니다. 숨이 들고 나는 것을 몇 번만 느껴 보세요.' },
  { title: '오늘 나에게 닿은 것은 무엇이었나요?', body: '누군가의 말, 따뜻한 밥, 창밖의 빛, 무엇이든 괜찮습니다. 아무것도 떠오르지 않아도 괜찮습니다.' },
  { title: '내일 건넬 작은 온기 하나를 생각해 보세요.', body: '나 자신에게든, 다른 누군가에게든. 안부 한 줄, 일찍 잠들기, 고맙다는 말 한마디처럼 작아도 됩니다.' },
];

export const PracticeModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState(0);
  const actionRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (isOpen) setStep(0);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) actionRef.current?.focus();
  }, [isOpen, step]);

  if (!isOpen) return null;

  const done = step >= STEPS.length;
  const current = STEPS[step];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/60 animate-fadeIn"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="practice-title"
        onClick={(e) => e.stopPropagation()}
        className="bg-ivory max-w-xl w-full p-8 sm:p-12 relative max-h-[90vh] overflow-y-auto shadow-2xl"
      >
        <button onClick={onClose} className="absolute top-5 right-5 p-1 text-muted hover:text-ink cursor-pointer" aria-label="닫기">
          <X size={22} />
        </button>

        <div className="flex justify-center" aria-hidden="true">
          <div className="relative w-28 h-28">
            <div className="absolute inset-0 rounded-full bg-clay/20 animate-breathe" />
            <div className="absolute inset-8 rounded-full bg-clay" />
          </div>
        </div>

        <div key={step} className="mt-8 text-center animate-fadeIn">
          {done ? (
            <>
              <h2 id="practice-title" className="text-2xl sm:text-3xl font-serif font-semibold text-ink leading-snug">
                오늘도 살아낸 당신의 하루에 온기를 보냅니다.
              </h2>
              <p className="mt-4 text-lg text-ink">오늘도 당신의 곁에.</p>
              <button
                ref={actionRef}
                onClick={onClose}
                className="mt-10 px-7 py-4 bg-clay hover:bg-clay-dark text-white text-base font-medium rounded-full cursor-pointer transition active:scale-[0.97]"
              >
                나도 당신의 곁에
              </button>
            </>
          ) : (
            <>
              <p className="text-base text-muted">
                {step + 1} / {STEPS.length}
              </p>
              <h2 id="practice-title" className="mt-3 text-2xl sm:text-3xl font-serif font-semibold text-ink leading-snug">
                {current.title}
              </h2>
              <p className="mt-5 text-lg text-ink leading-relaxed">{current.body}</p>
              <div className="mt-10 flex items-center justify-center gap-6">
                {step > 0 && (
                  <button onClick={() => setStep(step - 1)} className="text-base text-muted hover:text-ink cursor-pointer">
                    이전
                  </button>
                )}
                <button
                  ref={actionRef}
                  onClick={() => setStep(step + 1)}
                  className="px-7 py-4 bg-clay hover:bg-clay-dark text-white text-base font-medium rounded-full cursor-pointer transition active:scale-[0.97]"
                >
                  {step === STEPS.length - 1 ? '마치기' : '다음'}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
