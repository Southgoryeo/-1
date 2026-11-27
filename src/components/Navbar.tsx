import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { GyeotMark } from './Illustrations';

interface NavbarProps {
  activeTab: string;
  onOpenPractice: () => void;
  onNavigate: (tabId: string) => void;
}

// 기획서 9.1 사이트 전체 구조
export const NAV_LINKS = [
  { label: '홈', id: 'home' },
  { label: '우리가 믿는 것', id: 'beliefs' },
  { label: '첫 번째 식탁', id: 'origin' },
  { label: '오늘의 수행', id: 'practice' },
  { label: '곁집', id: 'house' },
  { label: '곁의 밤', id: 'night' },
  { label: '예술과 음악', id: 'art' },
  { label: '자주 묻는 질문', id: 'faq' },
];

export const Navbar: React.FC<NavbarProps> = ({ activeTab, onOpenPractice, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-ivory">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-6">
        <button
          onClick={() => onNavigate('home')}
          className="flex items-center gap-2 text-ink hover:text-clay transition-colors cursor-pointer"
        >
          <GyeotMark size={26} />
          <span className="text-xl font-serif font-semibold">곁</span>
          <span className="text-sm font-medium text-muted">GYEOT</span>
        </button>

        <nav className="hidden xl:flex items-center gap-6 text-[15px] text-muted">
          {NAV_LINKS.map((link) => {
            const isActive = activeTab === link.id;
            return (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`py-1 cursor-pointer whitespace-nowrap transition-colors ${
                  isActive ? 'text-ink font-semibold' : 'hover:text-ink'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={onOpenPractice}
            className="px-5 py-2.5 text-sm font-medium text-white bg-clay hover:bg-clay-dark active:scale-[0.97] transition rounded-full whitespace-nowrap cursor-pointer"
          >
            오늘의 3분
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden p-2 text-ink cursor-pointer"
            aria-label={mobileMenuOpen ? '메뉴 닫기' : '메뉴 열기'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav className="xl:hidden bg-paper px-5 sm:px-8 py-4 grid grid-cols-2 gap-x-6">
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              onClick={() => handleLinkClick(link.id)}
              className={`text-left py-2.5 text-base cursor-pointer ${
                activeTab === link.id ? 'text-clay font-semibold' : 'text-ink'
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>
      )}
    </header>
  );
};
