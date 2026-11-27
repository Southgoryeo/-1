import React, { useState } from 'react';
import { X, Feather, Check } from 'lucide-react';
import { GroundingLog } from '../types';

interface JournalModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddLog: (newLog: GroundingLog) => void;
}

export const JournalModal: React.FC<JournalModalProps> = ({ isOpen, onClose, onAddLog }) => {
  const [name, setName] = useState('');
  const [role, setRole] = useState<'곁사람' | '동행자' | '방문인'>('방문인');
  const [category, setCategory] = useState<'받은 온기' | '건넨 온기' | '마음의 말' | '온전한 저녁' | '다시 말하기'>('받은 온기');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [nextWarmth, setNextWarmth] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim() || !nextWarmth.trim()) return;

    // Local date, not UTC, so early-morning entries are not dated the day before
    const now = new Date();
    const pad = (n: number) => String(n).padStart(2, '0');

    const newLog: GroundingLog = {
      id: `user-log-${now.getTime()}`,
      name: name.trim() || '이름 없는 곁사람',
      role,
      date: `${now.getFullYear()}.${pad(now.getMonth() + 1)}.${pad(now.getDate())}`,
      category,
      title: title.trim(),
      content: content.trim(),
      nextWarmth: nextWarmth.trim(),
      verified: true,
      sealColor: '#D95328'
    };

    onAddLog(newLog);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div className="bg-[#1C1A18] border border-[#38332D] max-w-xl w-full p-8 relative max-h-[90vh] overflow-y-auto space-y-6">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-[#8C8479] hover:text-white cursor-pointer"
          aria-label="닫기"
        >
          <X size={20} />
        </button>

        {/* Modal Header */}
        <div className="space-y-1">
          <div className="text-xs font-mono text-[#D95328] uppercase">
            생활 기도 — 오늘의 닿음 (3분)
          </div>
          <h3 className="text-2xl font-serif text-[#F4F0E8]">
            오늘 나에게 닿은 것은 무엇이었나요?
          </h3>
          <p className="text-xs text-[#8C8479] leading-relaxed">
            오늘을 잘 보냈는지 평가하지 않습니다. 아무것도 떠오르지 않아도 괜찮고, 기록은 선택입니다. 남긴 기록은 이 브라우저에만 저장됩니다.
          </p>
        </div>

        {submitted ? (
          <div className="py-12 text-center space-y-3">
            <div className="w-12 h-12 rounded-full border border-[#D95328] text-[#D95328] flex items-center justify-center mx-auto">
              <Check size={24} />
            </div>
            <h4 className="text-xl font-serif text-[#F4F0E8]">
              오늘도 살아낸 당신의 하루에 온기를 보냅니다
            </h4>
            <p className="text-xs text-[#8C8479]">
              오늘도 당신의 곁에.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-mono text-[#8C8479] block mb-1">
                  이름 또는 별칭 (선택)
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="비워 두어도 됩니다"
                  className="w-full px-3 py-2 bg-[#141312] border border-[#2D2A26] text-sm text-[#F4F0E8] focus:border-[#D95328] focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-mono text-[#8C8479] block mb-1">
                  신분 / 관계
                </label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value as any)}
                  className="w-full px-3 py-2 bg-[#141312] border border-[#2D2A26] text-sm text-[#F4F0E8] focus:border-[#D95328] focus:outline-none"
                >
                  <option value="방문인">방문인</option>
                  <option value="곁사람">곁사람</option>
                  <option value="동행자">동행자</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs font-mono text-[#8C8479] block mb-1">
                오늘의 닿음 (분류)
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as any)}
                className="w-full px-3 py-2 bg-[#141312] border border-[#2D2A26] text-sm text-[#F4F0E8] focus:border-[#D95328] focus:outline-none"
              >
                <option value="받은 온기">받은 온기</option>
                <option value="건넨 온기">건넨 온기</option>
                <option value="마음의 말">마음의 말</option>
                <option value="온전한 저녁">온전한 저녁</option>
                <option value="다시 말하기">다시 말하기</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-mono text-[#8C8479] block mb-1">
                기록 제목
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="예: 퇴근길에 동료가 건넨 따뜻한 커피"
                className="w-full px-3 py-2 bg-[#141312] border border-[#2D2A26] text-sm text-[#F4F0E8] focus:border-[#D95328] focus:outline-none"
              />
            </div>

            <div>
              <label className="text-xs font-mono text-[#8C8479] block mb-1">
                오늘 나에게 닿은 것
              </label>
              <textarea
                required
                rows={4}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="누군가의 말, 따뜻한 밥, 창밖의 빛… 무엇이든 괜찮습니다."
                className="w-full px-3 py-2 bg-[#141312] border border-[#2D2A26] text-sm text-[#F4F0E8] focus:border-[#D95328] focus:outline-none leading-relaxed"
              />
            </div>

            <div>
              <label className="text-xs font-mono text-[#D95328] block mb-1">
                내일 건넬 작은 온기 하나
              </label>
              <input
                type="text"
                required
                value={nextWarmth}
                onChange={(e) => setNextWarmth(e.target.value)}
                placeholder="예: 오랜만에 친구에게 안부 문자 보내기"
                className="w-full px-3 py-2 bg-[#141312] border border-[#2D2A26] text-sm text-[#F4F0E8] focus:border-[#D95328] focus:outline-none"
              />
            </div>

            <div className="pt-4 flex items-center justify-end gap-3 border-t border-[#2C2925]">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs text-[#8C8479] hover:text-white cursor-pointer"
              >
                닫기
              </button>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(true);
                  setTimeout(() => {
                    setSubmitted(false);
                    onClose();
                  }, 1600);
                }}
                className="px-4 py-2 border border-[#3E3A34] hover:border-[#8C8479] text-xs text-[#E0DDD5] hover:text-white cursor-pointer"
              >
                기록하지 않고 마치기
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 bg-[#D95328] hover:bg-[#C2451C] text-white text-xs font-medium tracking-wide transition-colors cursor-pointer flex items-center gap-2"
              >
                <Feather size={14} />
                <span>기록 남기기</span>
              </button>
            </div>

          </form>
        )}

      </div>
    </div>
  );
};
