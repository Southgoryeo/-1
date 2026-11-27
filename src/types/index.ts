export interface GroundingLog {
  id: string;
  name: string;
  role: '곁사람' | '동행자' | '방문인';
  date: string;
  category: '받은 온기' | '건넨 온기' | '마음의 말' | '온전한 저녁' | '다시 말하기';
  title: string;
  content: string;
  nextWarmth: string; // 내일 건넬 작은 온기
  verified: boolean;
  sealColor?: string;
}

export interface DiscerningScenario {
  id: string;
  title: string;
  description?: string;
  actionType: '책임 회피 아님' | '책임 회피';
  isAvoidance: boolean;
  theologyExplanation: string;
  canonicalQuote: string;
}

export interface RiteItem {
  id: string;
  formerName: string; // 접지회 시절의 의례 이름
  korean: string;
  frequency: string;
  type: string;
  summary: string;
  description: string;
  precept: string;
  detailedGuide: string[];
}

export interface SanctuarySpace {
  id: string;
  name: string;
  purpose: string;
  rules: string;
  description: string;
  quote: string;
}

export interface OpenQuestion {
  number: string;
  question: string;
  background: string;
  communityPerspectives: {
    sideA: string;
    sideB: string;
  };
}
