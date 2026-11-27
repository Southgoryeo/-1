/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { LayoutList, Columns } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { HomeOverviewSection } from './components/HomeOverviewSection';
import { WorldviewSection } from './components/WorldviewSection';
import { BeliefsSection } from './components/BeliefsSection';
import { OriginSection } from './components/OriginSection';
import { PracticeSection } from './components/PracticeSection';
import { SanctuarySection } from './components/SanctuarySection';
import { FestivalSection } from './components/FestivalSection';
import { ArtSection } from './components/ArtSection';
import { FaqSection } from './components/FaqSection';
import { FoundersSection } from './components/FoundersSection';
import { Footer } from './components/Footer';
import { PracticeModal } from './components/PracticeModal';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [viewMode, setViewMode] = useState<'paged' | 'all'>('paged');
  const [isPracticeOpen, setIsPracticeOpen] = useState(false);
  const openPractice = () => setIsPracticeOpen(true);

  const handleNavigate = (tabId: string) => {
    setActiveTab(tabId);
    if (viewMode === 'all') {
      document.getElementById(`page-${tabId}`)?.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const pages: Record<string, React.ReactNode> = {
    home: (
      <>
        <HeroSection onNavigate={handleNavigate} onOpenPractice={openPractice} />
        <HomeOverviewSection onNavigate={handleNavigate} onOpenPractice={openPractice} />
      </>
    ),
    beliefs: (
      <>
        <BeliefsSection />
        <WorldviewSection />
      </>
    ),
    origin: <OriginSection />,
    practice: <PracticeSection onOpenPractice={openPractice} />,
    house: <SanctuarySection />,
    night: <FestivalSection />,
    art: <ArtSection />,
    faq: <FaqSection />,
    founders: <FoundersSection />,
  };

  return (
    <div className="min-h-screen bg-ivory text-ink font-sans antialiased selection:bg-clay selection:text-white">
      <div className="bg-forest text-ivory py-2 px-5 sm:px-8 flex items-center justify-between gap-4 text-sm">
        <p className="truncate">
          <span className="font-medium">인간과 종교 수업의 2035년 가상 종교 프로젝트</span>
          <span className="hidden md:inline"> · 실제 단체가 아닙니다</span>
        </p>
        <button
          onClick={() => setViewMode(viewMode === 'paged' ? 'all' : 'paged')}
          className="shrink-0 flex items-center gap-1.5 hover:underline underline-offset-4 cursor-pointer"
        >
          {viewMode === 'paged' ? <LayoutList size={14} /> : <Columns size={14} />}
          <span>{viewMode === 'paged' ? '전체 펼쳐보기' : '페이지별 보기'}</span>
        </button>
      </div>

      <Navbar activeTab={activeTab} onOpenPractice={openPractice} onNavigate={handleNavigate} />

      <main>
        {viewMode === 'all' ? (
          Object.entries(pages).map(([id, node]) => (
            <div key={id} id={`page-${id}`} className="scroll-mt-16">
              {node}
            </div>
          ))
        ) : (
          <div key={activeTab} id={`page-${activeTab}`} className="animate-fadeIn">
            {pages[activeTab]}
          </div>
        )}
      </main>

      <Footer onNavigate={handleNavigate} />

      <PracticeModal isOpen={isPracticeOpen} onClose={() => setIsPracticeOpen(false)} />
    </div>
  );
}
