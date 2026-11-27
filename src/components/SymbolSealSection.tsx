import React, { useRef, useState, useEffect } from 'react';
import { CORE_DOCTRINES } from '../data/groundedData';
import { Fingerprint, Download, RotateCcw, Sparkles } from 'lucide-react';

export const SymbolSealSection: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [userName, setUserName] = useState('');
  const [stampDone, setStampDone] = useState(false);
  const [stampCount, setStampCount] = useState(1);

  // Initialize canvas
  useEffect(() => {
    drawCanvas();
  }, [stampDone, stampCount]);

  const drawCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Background
    ctx.fillStyle = '#181615';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle paper grain borders
    ctx.strokeStyle = '#2C2824';
    ctx.lineWidth = 1;
    ctx.strokeRect(10, 10, canvas.width - 20, canvas.height - 20);

    // Corner marks
    const cornerSize = 12;
    ctx.strokeStyle = '#D95328';
    ctx.lineWidth = 1.5;
    // top-left
    ctx.beginPath(); ctx.moveTo(10, 10 + cornerSize); ctx.lineTo(10, 10); ctx.lineTo(10 + cornerSize, 10); ctx.stroke();
    // top-right
    ctx.beginPath(); ctx.moveTo(canvas.width - 10 - cornerSize, 10); ctx.lineTo(canvas.width - 10, 10); ctx.lineTo(canvas.width - 10, 10 + cornerSize); ctx.stroke();
    // bottom-left
    ctx.beginPath(); ctx.moveTo(10, canvas.height - 10 - cornerSize); ctx.lineTo(10, canvas.height - 10); ctx.lineTo(10 + cornerSize, canvas.height - 10); ctx.stroke();
    // bottom-right
    ctx.beginPath(); ctx.moveTo(canvas.width - 10 - cornerSize, canvas.height - 10); ctx.lineTo(canvas.width - 10, canvas.height - 10); ctx.lineTo(canvas.width - 10, canvas.height - 10 - cornerSize); ctx.stroke();

    const cx = canvas.width / 2;
    const cy = 110;

    if (stampDone) {
      // 열린 원: 위쪽에 틈을 남긴 두 곡선
      const openCircle = (x: number, y: number, r: number, color: string) => {
        ctx.strokeStyle = color;
        ctx.lineWidth = 7;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(x, y, r, -Math.PI / 2 - 0.244, Math.PI / 2 + 0.07, true);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(x, y, r, -Math.PI / 2 + 0.244, Math.PI / 2 - 0.07);
        ctx.stroke();
      };

      ctx.save();
      ctx.globalAlpha = 0.9;
      openCircle(cx, cy, 45, '#D95328');

      // Vertical grounding line
      ctx.strokeStyle = '#D95328';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(cx, cy + 45);
      ctx.lineTo(cx, cy + 120);
      ctx.stroke();

      // Grounding bars
      ctx.beginPath(); ctx.moveTo(cx - 24, cy + 120); ctx.lineTo(cx + 24, cy + 120); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - 16, cy + 126); ctx.lineTo(cx + 16, cy + 126); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - 8, cy + 132); ctx.lineTo(cx + 8, cy + 132); ctx.stroke();

      // 겹장문: 함께 감당한 사람의 표식이 겹쳐진다
      if (stampCount === 2) {
        ctx.globalAlpha = 0.75;
        openCircle(cx + 16, cy - 8, 42, '#7A8A70');
      }
      ctx.restore();

      // Text label inside the card
      ctx.fillStyle = '#E8E2D7';
      ctx.font = '14px serif';
      ctx.textAlign = 'center';
      const displayName = userName.trim() || '곁사람';
      ctx.fillText(`표식 : ${displayName}`, cx, canvas.height - 35);

      ctx.fillStyle = '#8C8479';
      ctx.font = '10px monospace';
      ctx.fillText(stampCount === 2 ? '함께 감당하는 성사 · 겹장문(疊掌紋)' : '첫닿음례 · 나의 표식', cx, canvas.height - 18);
    } else {
      // Empty placeholder prompt
      ctx.strokeStyle = '#38342F';
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.arc(cx, cy, 45, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = '#736C63';
      ctx.font = '12px serif';
      ctx.textAlign = 'center';
      ctx.fillText('이곳에 나의 표식을 남겨 보세요', cx, cy + 4);
    }
  };

  const handleStamp = () => {
    setStampDone(true);
  };

  const handleOverlap = () => {
    setStampDone(true);
    setStampCount(prev => (prev === 1 ? 2 : 1));
  };

  const handleReset = () => {
    setStampDone(false);
    setStampCount(1);
    setUserName('');
  };

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = `곁_표식_${userName || '곁사람'}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  return (
    <section id="symbol" className="py-24 border-b border-[#2C2925] bg-[#141312]">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 space-y-3">
          <div className="text-xs font-mono text-[#D95328] tracking-widest uppercase">
            PART 4 — 상징(SYMBOL)과 표식
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif text-[#F4F0E8] font-medium leading-tight">
            열린 원은 아직 오지 않은 사람의 자리다
          </h2>
          <p className="text-sm sm:text-base text-[#9E968A] leading-relaxed">
            접지회의 장문과 접지선을 이어받되, 사람에게 자리를 내어주는 마음이 드러나도록 상징을 다시 그렸습니다.
            열린 원, 접지선, 겹장문, 등불, 빈 의자, 식탁이 곁의 여섯 가지 상징입니다.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left: Canon Explanation */}
          <div className="lg:col-span-6 space-y-8">
            <div className="p-8 bg-[#1A1816] border border-[#2D2A26] space-y-4">
              <h3 className="text-xl font-serif text-[#F4F0E8]">
                주 상징과 부 상징의 구성
              </h3>
              <p className="text-sm text-[#BDB5A8] leading-relaxed font-light">
                {CORE_DOCTRINES.symbolism.meaning}
              </p>
              <div className="pt-3 border-t border-[#2C2925]">
                <p className="text-xs text-[#8C8479] leading-relaxed">
                  {CORE_DOCTRINES.symbolism.wireMeaning}
                </p>
              </div>
            </div>

            {/* Overlap Seal & Taboo */}
            <div className="p-8 bg-[#1A1816] border border-[#2D2A26] space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-lg font-serif text-[#E06D44]">
                  겹장문 (疊掌紋) — 함께 감당하는 성사
                </h4>
                <span className="text-xs font-mono text-[#8C8479]">보조 상징</span>
              </div>
              <p className="text-sm text-[#BDB5A8] leading-relaxed font-light">
                {CORE_DOCTRINES.symbolism.overlapSeal}
              </p>
            </div>

            <div className="p-5 bg-[#201512] border border-[#8C2C16]/50 space-y-2">
              <div className="text-xs font-mono text-[#D95328] uppercase tracking-wider">
                금기의 해제 — 누구나 남길 수 있는 표식
              </div>
              <p className="text-xs text-[#E8C2B8] leading-relaxed">
                {CORE_DOCTRINES.symbolism.taboo}
              </p>
            </div>
          </div>

          {/* Right: Interactive Palm Stamp Workshop */}
          <div className="lg:col-span-6 bg-[#1A1816] border border-[#2D2A26] p-8 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-mono text-[#D95328] uppercase">
                  첫닿음례 체험
                </span>
                <h3 className="text-xl font-serif text-[#F4F0E8] mt-1">
                  나의 표식 남기기
                </h3>
              </div>
              <Fingerprint className="text-[#D95328]" size={24} />
            </div>

            <div className="flex flex-col items-center justify-center">
              <canvas
                ref={canvasRef}
                width={320}
                height={300}
                className="border border-[#38332D] shadow-inner bg-[#181615] max-w-full"
              />
            </div>

            <div className="space-y-3">
              <div>
                <label className="text-xs text-[#8C8479] block mb-1 font-mono">
                  이름 또는 별칭 (선택)
                </label>
                <input
                  type="text"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  placeholder="예: 서온"
                  className="w-full px-3 py-2 bg-[#141312] border border-[#2D2A26] text-sm text-[#F4F0E8] focus:border-[#D95328] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap gap-2 pt-2">
                <button
                  onClick={handleStamp}
                  className="px-4 py-2 bg-[#D95328] hover:bg-[#C2451C] text-white text-xs font-medium tracking-wide transition-colors cursor-pointer"
                >
                  나의 표식 찍기
                </button>

                <button
                  onClick={handleOverlap}
                  className="px-4 py-2 border border-[#3E3A34] hover:border-[#8C8479] text-[#E0DDD5] hover:text-white text-xs tracking-wide transition-colors cursor-pointer"
                >
                  {stampCount === 1 ? '겹장문 (함께 감당한 표식) 찍기' : '나의 표식만 보기'}
                </button>

                <button
                  onClick={handleReset}
                  className="p-2 text-[#8C8479] hover:text-white text-xs cursor-pointer"
                  title="초기화"
                >
                  <RotateCcw size={16} />
                </button>

                {stampDone && (
                  <button
                    onClick={handleDownload}
                    className="ml-auto px-4 py-2 bg-[#25221E] hover:bg-[#332F2A] text-[#E0DDD5] text-xs flex items-center gap-1.5 cursor-pointer"
                  >
                    <Download size={14} />
                    <span>표식 저장</span>
                  </button>
                )}
              </div>
            </div>

            <p className="text-[11px] text-[#736C63] font-mono leading-relaxed pt-2 border-t border-[#262421]">
              * 화면의 표식은 상징적 체험입니다. 손바닥 사진이나 생체 정보는 수집하지 않으며, 저장한 이미지는 당신의 기기에만 남습니다.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};
