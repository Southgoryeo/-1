import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';

// 화면에 들어올 때 한 번 떠오른다. 스크립트/IntersectionObserver가 없거나 reduce-motion이면 바로 보인다.
export const Reveal: React.FC<{ children: React.ReactNode; className?: string; as?: 'div' | 'li' }> = ({
  children,
  className = '',
  as = 'div',
}) => {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const Tag = as as any;
  return (
    <Tag
      ref={ref}
      className={`transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
      } ${className}`}
    >
      {children}
    </Tag>
  );
};

// 각 페이지 첫머리: 큰 제목 + 한 문장
export const PageIntro: React.FC<{ title: React.ReactNode; lead: React.ReactNode; id?: string }> = ({ title, lead, id }) => (
  <header id={id} className="max-w-6xl mx-auto px-5 sm:px-8 pt-20 pb-16 sm:pt-28 sm:pb-20">
    <h1 className="text-4xl sm:text-6xl font-serif font-semibold text-ink leading-[1.15] tracking-tight max-w-4xl">
      {title}
    </h1>
    <p className="mt-6 text-lg sm:text-xl text-ink leading-relaxed max-w-2xl">{lead}</p>
  </header>
);

export const TextLink: React.FC<{ onClick: () => void; children: React.ReactNode; light?: boolean }> = ({
  onClick,
  children,
  light = false,
}) => (
  <button
    onClick={onClick}
    className={`group inline-flex items-center gap-2 text-base font-medium cursor-pointer underline-offset-4 hover:underline ${
      light ? 'text-ivory' : 'text-clay'
    }`}
  >
    {children}
    <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
  </button>
);

export const PrimaryButton: React.FC<{ onClick: () => void; children: React.ReactNode; light?: boolean }> = ({
  onClick,
  children,
  light = false,
}) => (
  <button
    onClick={onClick}
    className={`px-7 py-4 text-base font-medium rounded-full cursor-pointer transition active:scale-[0.97] ${
      light ? 'bg-ivory text-forest hover:bg-white' : 'bg-clay text-white hover:bg-clay-dark'
    }`}
  >
    {children}
  </button>
);

// 가상 설정임을 알리는 작은 안내 (기획서 9.4)
export const FictionNote: React.FC<{ children: React.ReactNode; light?: boolean }> = ({ children, light = false }) => (
  <p className={`text-sm leading-relaxed ${light ? 'text-ivory' : 'text-muted'}`}>{children}</p>
);
