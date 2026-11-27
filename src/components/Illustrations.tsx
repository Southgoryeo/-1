import React from 'react';

// 열린 원 로고 (기획서 8.1): 위쪽에 틈을 남긴 두 곡선 + 아래의 짧은 접지선
export const GyeotMark: React.FC<{ size?: number; color?: string; className?: string }> = ({
  size = 40,
  color = 'var(--color-clay)',
  className = '',
}) => (
  <svg
    width={size}
    height={size * 1.04}
    viewBox="0 0 100 104"
    fill="none"
    className={className}
    role="img"
    aria-label="곁의 상징, 열린 원"
  >
    <path d="M41.78 11.01 A34 34 0 0 0 47.63 77.92" stroke={color} strokeWidth="7" strokeLinecap="round" />
    <path d="M58.22 11.01 A34 34 0 0 1 52.37 77.92" stroke={color} strokeWidth="7" strokeLinecap="round" />
    <path d="M50 86 V100" stroke={color} strokeWidth="7" strokeLinecap="round" />
  </svg>
);

// 햇빛이 드는 식탁과 빈 의자 하나 (기획서 9.2 SECTION 01 이미지). night: 곁의 밤 창가 등불 버전
export const TableScene: React.FC<{ night?: boolean; className?: string; label: string }> = ({
  night = false,
  className = '',
  label,
}) => {
  const wall = night ? '#2B3A2F' : '#EEE5D6';
  const floor = night ? '#24312A' : '#E2D5C1';
  const pane = night ? '#1C2621' : '#DCE3D2';
  return (
    <svg viewBox="0 0 640 520" className={className} role="img" aria-label={label}>
      <rect width="640" height="380" fill={wall} />
      <rect y="380" width="640" height="140" fill={floor} />

      {/* 창 */}
      <rect x="380" y="50" width="190" height="210" fill="#344538" />
      <rect x="392" y="62" width="77" height="88" fill={pane} />
      <rect x="481" y="62" width="77" height="88" fill={pane} />
      <rect x="392" y="162" width="77" height="86" fill={pane} />
      <rect x="481" y="162" width="77" height="86" fill={pane} />
      <rect x="370" y="258" width="210" height="12" fill="#5E4130" />

      {/* 창가의 등불 */}
      <circle cx="465" cy="222" r={night ? 70 : 34} fill="#E3A56B" opacity={night ? 0.28 : 0.22} />
      <circle cx="465" cy="222" r={night ? 34 : 18} fill="#E3A56B" opacity={night ? 0.45 : 0.3} />
      <path d="M447 214 h36 l-8 -22 h-20 z" fill="#A94E35" />
      <circle cx="465" cy="224" r="8" fill="#F6D7A6" />
      <rect x="456" y="232" width="18" height="26" fill="#3B3029" />

      {/* 바닥의 빛 */}
      {night ? (
        <polygon points="330,380 470,380 520,520 330,520" fill="#E3A56B" opacity="0.12" />
      ) : (
        <polygon points="300,380 520,380 600,520 330,520" fill="#F6EEE1" />
      )}
      <ellipse cx="280" cy="484" rx="210" ry="10" fill={night ? '#1A241E' : '#D6C7B0'} />

      {/* 왼쪽 의자 */}
      <rect x="30" y="250" width="14" height="134" fill="#7A8A70" />
      <rect x="30" y="370" width="84" height="14" fill="#7A8A70" />
      <rect x="34" y="384" width="10" height="96" fill="#5F6E57" />
      <rect x="100" y="384" width="10" height="96" fill="#5F6E57" />

      {/* 식탁 */}
      <rect x="90" y="300" width="380" height="22" fill="#7A5640" />
      <rect x="105" y="322" width="350" height="18" fill="#5E4130" />
      <rect x="115" y="340" width="16" height="140" fill="#5E4130" />
      <rect x="429" y="340" width="16" height="140" fill="#5E4130" />

      {/* 잔 두 개, 국그릇, 편지 */}
      <path d="M150 254 q8 -12 0 -24 M166 254 q8 -12 0 -24" stroke={night ? '#5E6B5F' : '#C9BBA6'} strokeWidth="3" fill="none" strokeLinecap="round" />
      <rect x="142" y="266" width="34" height="34" rx="4" fill="#F7F2E9" />
      <path d="M176 274 a9 9 0 0 1 0 18" stroke="#F7F2E9" strokeWidth="5" fill="none" />
      <path d="M230 286 h64 a32 14 0 0 1 -64 0 z" fill="#A94E35" />
      <rect x="330" y="266" width="34" height="34" rx="4" fill="#7A8A70" />
      <path d="M364 274 a9 9 0 0 1 0 18" stroke="#7A8A70" strokeWidth="5" fill="none" />
      <rect x="392" y="290" width="50" height="10" fill="#FFFFFF" transform="rotate(-4 417 295)" />

      {/* 빈 의자 하나: 식탁에서 조금 빼둔 자리 */}
      <rect x="536" y="250" width="14" height="134" fill="#A94E35" />
      <rect x="470" y="370" width="80" height="14" fill="#A94E35" />
      <rect x="474" y="384" width="10" height="96" fill="#8C3F2A" />
      <rect x="538" y="384" width="10" height="96" fill="#8C3F2A" />
    </svg>
  );
};
