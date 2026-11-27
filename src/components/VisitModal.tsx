import React, { useState } from 'react';
import { X, Check, MapPin, Calendar, Clock, ShieldCheck } from 'lucide-react';

interface VisitModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const VisitModal: React.FC<VisitModalProps> = ({ isOpen, onClose }) => {
  const [visitorName, setVisitorName] = useState('');
  const [sanctuaryLocation, setSanctuaryLocation] = useState('첫 번째 곁집');
  const [program, setProgram] = useState('한 끼의 곁 (열린 식탁)');
  const [visitDate, setVisitDate] = useState('2035-10-20');
  const [agreeDeviceReturn, setAgreeDeviceReturn] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreeDeviceReturn) return;
    setSubmitted(true);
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
            곁집 방문 안내 · 데모
          </div>
          <h3 className="text-2xl font-serif text-[#F4F0E8]">
            곁집에 들러 보기
          </h3>
          <p className="text-xs text-[#8C8479] leading-relaxed">
            예약이나 신앙 확인 없이 누구나 앉을 수 있는 열린 식탁으로 초대합니다. 이 화면은 가상 종교 프로젝트의 데모이며, 실제로 접수되거나 저장되지 않습니다.
          </p>
        </div>

        {submitted ? (
          <div className="py-8 space-y-6 text-center">
            <div className="w-12 h-12 rounded-full border border-[#D95328] text-[#D95328] flex items-center justify-center mx-auto">
              <Check size={24} />
            </div>

            <div className="space-y-2">
              <h4 className="text-xl font-serif text-[#F4F0E8]">
                방문 접수가 완료되었습니다
              </h4>
              <p className="text-xs text-[#C7C0B5] max-w-md mx-auto leading-relaxed">
                [{sanctuaryLocation}] 에서 <br />
                {visitorName.trim() || '당신'}의 자리를 마련해 두겠습니다.
              </p>
            </div>

            <div className="p-4 bg-[#141312] border border-[#2D2A26] text-left text-xs space-y-2 max-w-md mx-auto">
              <div className="flex justify-between text-[#8C8479] font-mono">
                <span>예약 일자:</span>
                <span className="text-[#E0DDD5]">{visitDate}</span>
              </div>
              <div className="flex justify-between text-[#8C8479] font-mono">
                <span>선택 의례:</span>
                <span className="text-[#E0DDD5]">{program}</span>
              </div>
              <div className="pt-2 border-t border-[#262421] text-[#D95328] font-serif">
                "오늘은 아무것도 해내지 않아도 괜찮습니다. 당신의 자리가 있습니다."
              </div>
            </div>

            <button
              onClick={() => { setSubmitted(false); onClose(); }}
              className="px-6 py-2.5 bg-[#D95328] hover:bg-[#C2451C] text-white text-xs font-medium cursor-pointer"
            >
              확인 및 창 닫기
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            
            <div className="p-4 bg-[#151413] border border-[#2D2A26] space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono text-[#D95328]">
                <ShieldCheck size={14} />
                <span>열린 입구 안내</span>
              </div>
              <p className="text-xs text-[#A8A29A] leading-relaxed">
                입구의 휴대전화 보관함은 자발적입니다. 맡기지 않아도 들어올 수 있고, 휠체어 접근 동선을 갖추었습니다. 
                보조기기와 디지털 도구도 자유롭게 쓸 수 있으며, 말없이 밥만 먹고 가도 괜찮습니다.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-mono text-[#8C8479] block mb-1">
                  이름 또는 별칭 (선택)
                </label>
                <input
                  type="text"
                  value={visitorName}
                  onChange={(e) => setVisitorName(e.target.value)}
                  placeholder="비워 두어도 됩니다"
                  className="w-full px-3 py-2 bg-[#141312] border border-[#2D2A26] text-sm text-[#F4F0E8] focus:border-[#D95328] focus:outline-none"
                />
              </div>

            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-mono text-[#8C8479] block mb-1">
                  방문할 곁집 (가상)
                </label>
                <select
                  value={sanctuaryLocation}
                  onChange={(e) => setSanctuaryLocation(e.target.value)}
                  className="w-full px-3 py-2 bg-[#141312] border border-[#2D2A26] text-sm text-[#F4F0E8] focus:border-[#D95328] focus:outline-none"
                >
                  <option value="첫 번째 곁집">첫 번째 곁집 (첫곁이 문을 연 식탁)</option>
                  <option value="골목 곁집">골목 곁집 (온기 공방이 있는 곳)</option>
                  <option value="멀리서도 곁">멀리서도 곁 (원격 모임)</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-mono text-[#8C8479] block mb-1">
                  들르고 싶은 날
                </label>
                <input
                  type="date"
                  required
                  value={visitDate}
                  onChange={(e) => setVisitDate(e.target.value)}
                  className="w-full px-3 py-2 bg-[#141312] border border-[#2D2A26] text-sm text-[#F4F0E8] focus:border-[#D95328] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-mono text-[#8C8479] block mb-1">
                참여 의례 및 프로그램
              </label>
              <select
                value={program}
                onChange={(e) => setProgram(e.target.value)}
                className="w-full px-3 py-2 bg-[#141312] border border-[#2D2A26] text-sm text-[#F4F0E8] focus:border-[#D95328] focus:outline-none"
              >
                <option value="한 끼의 곁 (열린 식탁)">한 끼의 곁 (주 1회 열린 식탁)</option>
                <option value="고쳐 쓰는 토요일">고쳐 쓰는 토요일 (함께 수선하기)</option>
                <option value="마음을 듣는 저녁">마음을 듣는 저녁 (이야기하거나 조용히 머물기)</option>
                <option value="곁의 밤">곁의 밤 (10월 둘째 토요일)</option>
              </select>
            </div>

            {/* Covenant Checkbox */}
            <div className="pt-2">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  required
                  checked={agreeDeviceReturn}
                  onChange={(e) => setAgreeDeviceReturn(e.target.checked)}
                  className="mt-1 accent-[#D95328]"
                />
                <span className="text-xs text-[#C7C0B5] leading-relaxed">
                  [필수] 이 화면이 가상 종교 프로젝트의 데모이며, 실제로 접수되거나 저장되지 않는다는 것을 확인했습니다. 
                  
                </span>
              </label>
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
                type="submit"
                disabled={!agreeDeviceReturn}
                className="px-6 py-2.5 bg-[#D95328] hover:bg-[#C2451C] disabled:bg-[#473027] disabled:text-[#887870] text-white text-xs font-medium tracking-wide transition-colors cursor-pointer"
              >
                방문 안내 받기 (데모)
              </button>
            </div>

          </form>
        )}

      </div>
    </div>
  );
};
