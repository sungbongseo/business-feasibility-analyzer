// 신규사업 타당성 분석 - Zustand 상태 관리

import { create } from 'zustand';
import type { ScenarioA, ScenarioB, ScenarioC, MarketData, RiskItem } from './types';

interface StoreState {
    // 시나리오 데이터
    scenarioA: ScenarioA;
    scenarioB: ScenarioB;
    scenarioC: ScenarioC;
    market: MarketData;
    risks: RiskItem[];
    growthInput: number;

    // 액션
    setScenarioA: (data: Partial<ScenarioA>) => void;
    setScenarioB: (data: Partial<ScenarioB>) => void;
    setScenarioC: (data: Partial<ScenarioC>) => void;
    setMarket: (data: Partial<MarketData>) => void;
    setRisks: (risks: RiskItem[]) => void;
    updateRisk: (id: string, data: Partial<RiskItem>) => void;
    setGrowthInput: (value: number) => void;
    resetAll: () => void;
}

// 기본값 (개발.md 예시 기반)
const defaultScenarioA: ScenarioA = {
    pRaw: 5000,        // 원/kg
    cRaw: 4000,        // 원/kg
    qOc: 100000,       // kg/년 (100톤)
};

const defaultScenarioB: ScenarioB = {
    pProd: 7000,       // 원/kg
    cProd: 5500,       // 원/kg
    qNew: 50000,       // kg/년 (50톤)
    fcNew: 50000000,   // 5천만원/년
};

const defaultScenarioC: ScenarioC = {
    qOcPartial: 50000,   // kg/년
    qNewPartial: 30000,  // kg/년
    qAlt: 20000,         // kg/년
    pAlt: 4500,          // 원/kg
    fcPartial: 30000000, // 3천만원/년
};

const defaultMarket: MarketData = {
    tam: 500000,          // 50만kg/년
    pComp: 8000,          // 경쟁사 가격
    capex: 200000000,     // 2억원
    workingCapital: 50000000, // 5천만원
};

const defaultRisks: RiskItem[] = [
    { id: '1', name: '거래처 보복', probability: 90, impact: 100000000, level: 'critical' },
    { id: '2', name: '가격 전쟁 (20% 인하)', probability: 60, impact: 30000000, level: 'high' },
    { id: '3', name: '특허 소송', probability: 30, impact: 100000000, level: 'high' },
    { id: '4', name: '재고 누적', probability: 40, impact: 20000000, level: 'medium' },
    { id: '5', name: '유통망 구축 실패', probability: 50, impact: 50000000, level: 'high' },
];

export const useStore = create<StoreState>((set) => ({
    scenarioA: defaultScenarioA,
    scenarioB: defaultScenarioB,
    scenarioC: defaultScenarioC,
    market: defaultMarket,
    risks: defaultRisks,
    growthInput: 50,

    setScenarioA: (data) => set((state) => ({
        scenarioA: { ...state.scenarioA, ...data }
    })),

    setScenarioB: (data) => set((state) => ({
        scenarioB: { ...state.scenarioB, ...data }
    })),

    setScenarioC: (data) => set((state) => ({
        scenarioC: { ...state.scenarioC, ...data }
    })),

    setMarket: (data) => set((state) => ({
        market: { ...state.market, ...data }
    })),

    setRisks: (risks) => set({ risks }),

    updateRisk: (id, data) => set((state) => ({
        risks: state.risks.map((risk) =>
            risk.id === id ? { ...risk, ...data } : risk
        )
    })),

    setGrowthInput: (value) => set({ growthInput: value }),

    resetAll: () => set({
        scenarioA: defaultScenarioA,
        scenarioB: defaultScenarioB,
        scenarioC: defaultScenarioC,
        market: defaultMarket,
        risks: defaultRisks,
        growthInput: 50,
    }),
}));
