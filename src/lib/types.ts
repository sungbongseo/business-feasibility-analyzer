// 신규사업 타당성 분석 - 타입 정의

export interface ScenarioA {
    pRaw: number;      // 램컴파운드 판매 단가 (원/kg)
    cRaw: number;      // 램컴파운드 변동비 (원/kg)
    qOc: number;       // 연간 납품 수량 (kg/년)
}

export interface ScenarioB {
    pProd: number;     // 완제품 예상 판매가 (원/kg)
    cProd: number;     // 완제품 변동비 (원/kg)
    qNew: number;      // 예상 연간 판매량 (kg/년)
    fcNew: number;     // 신규 고정비 증가분 (원/년)
}

export interface ScenarioC {
    qOcPartial: number;    // 오웬스코닝 부분 납품량 (kg/년)
    qNewPartial: number;   // 완제품 부분 판매량 (kg/년)
    qAlt: number;          // 대체 거래처 납품량 (kg/년)
    pAlt: number;          // 대체 거래처 단가 (원/kg)
    fcPartial: number;     // 부분 고정비 (원/년)
}

export interface MarketData {
    tam: number;           // 전체 시장 규모 (kg/년)
    pComp: number;         // 경쟁사 제품 시장가 (원/kg)
    capex: number;         // 초기 설비 투자액 (원)
    workingCapital: number; // 운전자금 (원)
}

export interface RiskItem {
    id: string;
    name: string;
    probability: number;   // 발생 확률 (0-100%)
    impact: number;        // 영향 금액 (원)
    level: 'critical' | 'high' | 'medium' | 'low';
}

export interface AnalysisResult {
    profitA: number;           // 시나리오 A 이익
    profitB: number;           // 시나리오 B 이익
    profitC: number;           // 시나리오 C 이익
    delta: number;             // 손익 차이 (B - A)
    switchingBep: number;      // 전환 손익분기점 (수량)
    bepAchievementRate: number; // BEP 달성률 (%)
    costCompetitiveness: number; // 원가 경쟁력 (%)
    decision: 'GO' | 'CONDITIONAL' | 'STOP';
    score: number;             // 종합 점수 (0-100)
    npv: number;               // NPV (5년)
    irr: number;               // IRR (%)
    paybackPeriod: number;     // 투자 회수 기간 (년)
    expectedLoss: number;      // 예상 리스크 손실
}

export interface SensitivityPoint {
    share: number;       // 시장 점유율 (%)
    qNew: number;        // 판매량
    profitA: number;     // 시나리오 A 이익
    profitB: number;     // 시나리오 B 이익
    delta: number;       // 차이
}

export interface ScoreCard {
    profitScore: number;       // 순이익 증가 점수 (0-100)
    bepScore: number;          // BEP 달성 가능성 점수 (0-100)
    costScore: number;         // 원가 경쟁력 점수 (0-100)
    riskScore: number;         // 리스크 점수 (0-100)
    growthScore: number;       // 시장 성장성 점수 (0-100)
    totalScore: number;        // 종합 점수
}
