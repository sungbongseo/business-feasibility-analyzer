// 신규사업 타당성 분석 - 계산 로직

import type {
    ScenarioA,
    ScenarioB,
    ScenarioC,
    MarketData,
    RiskItem,
    AnalysisResult,
    SensitivityPoint,
    ScoreCard
} from './types';

// 시나리오 A 이익 계산 (현상 유지)
export function calculateProfitA(scenario: ScenarioA): number {
    return (scenario.pRaw - scenario.cRaw) * scenario.qOc;
}

// 시나리오 B 이익 계산 (신규 진입)
export function calculateProfitB(scenario: ScenarioB): number {
    return (scenario.pProd - scenario.cProd) * scenario.qNew - scenario.fcNew;
}

// 시나리오 C 이익 계산 (혼합 전략)
export function calculateProfitC(
    scenarioA: ScenarioA,
    scenarioB: ScenarioB,
    scenarioC: ScenarioC
): number {
    const partialRawProfit = (scenarioA.pRaw - scenarioA.cRaw) * scenarioC.qOcPartial;
    const partialProdProfit = (scenarioB.pProd - scenarioB.cProd) * scenarioC.qNewPartial;
    const altProfit = (scenarioC.pAlt - scenarioA.cRaw) * scenarioC.qAlt;
    return partialRawProfit + partialProdProfit + altProfit - scenarioC.fcPartial;
}

// 전환 손익분기점 (Switching BEP) 계산
export function calculateSwitchingBep(
    profitA: number,
    scenarioB: ScenarioB
): number {
    const unitContributionMargin = scenarioB.pProd - scenarioB.cProd;
    if (unitContributionMargin <= 0) return Infinity;
    return (profitA + scenarioB.fcNew) / unitContributionMargin;
}

// BEP 달성률 계산
export function calculateBepAchievementRate(
    qNew: number,
    switchingBep: number
): number {
    if (switchingBep === Infinity || switchingBep <= 0) return 0;
    return (qNew / switchingBep) * 100;
}

// 원가 경쟁력 계산
export function calculateCostCompetitiveness(
    pComp: number,
    cProd: number
): number {
    if (pComp <= 0) return 0;
    return ((pComp - cProd) / pComp) * 100;
}

// NPV 계산 (5년, 할인율 10%)
export function calculateNPV(
    annualProfit: number,
    capex: number,
    discountRate: number = 0.10,
    years: number = 5
): number {
    let npv = -capex;
    for (let year = 1; year <= years; year++) {
        npv += annualProfit / Math.pow(1 + discountRate, year);
    }
    return npv;
}

// IRR 계산 (뉴턴-랩슨 방법)
export function calculateIRR(
    annualProfit: number,
    capex: number,
    years: number = 5
): number {
    if (annualProfit <= 0) return -100;

    let irr = 0.10; // 초기 추정
    const tolerance = 0.0001;
    const maxIterations = 100;

    for (let i = 0; i < maxIterations; i++) {
        let npv = -capex;
        let derivative = 0;

        for (let year = 1; year <= years; year++) {
            const factor = Math.pow(1 + irr, year);
            npv += annualProfit / factor;
            derivative -= year * annualProfit / Math.pow(1 + irr, year + 1);
        }

        if (Math.abs(derivative) < 0.0001) break;

        const newIrr = irr - npv / derivative;
        if (Math.abs(newIrr - irr) < tolerance) {
            return newIrr * 100;
        }
        irr = newIrr;
    }

    return irr * 100;
}

// Payback Period 계산
export function calculatePaybackPeriod(
    annualProfit: number,
    capex: number
): number {
    if (annualProfit <= 0) return Infinity;
    return capex / annualProfit;
}

// 리스크 Expected Loss 계산
export function calculateExpectedLoss(risks: RiskItem[]): number {
    return risks.reduce((total, risk) => {
        return total + (risk.probability / 100) * risk.impact;
    }, 0);
}

// 스코어카드 계산
export function calculateScoreCard(
    delta: number,
    bepRate: number,
    costCompetitiveness: number,
    expectedLoss: number,
    profitB: number,
    growthInput: number = 50
): ScoreCard {
    // 순이익 증가 점수 (delta > 0이면 높은 점수)
    const profitScore = delta > 0 ? Math.min(100, 50 + (delta / 100000000) * 50) : Math.max(0, 50 + (delta / 100000000) * 50);

    // BEP 달성 가능성 점수
    const bepScore = Math.min(100, bepRate);

    // 원가 경쟁력 점수
    const costScore = Math.min(100, costCompetitiveness * 3.33);

    // 리스크 점수 (Expected Loss가 낮을수록 높은 점수)
    const riskRatio = profitB > 0 ? expectedLoss / profitB : 1;
    const riskScore = Math.max(0, 100 - riskRatio * 100);

    // 시장 성장성 점수 (사용자 입력)
    const growthScore = growthInput;

    // 가중 평균 계산
    const totalScore =
        profitScore * 0.35 +
        bepScore * 0.25 +
        costScore * 0.20 +
        riskScore * 0.15 +
        growthScore * 0.05;

    return {
        profitScore,
        bepScore,
        costScore,
        riskScore,
        growthScore,
        totalScore
    };
}

// 의사결정 판정
export function getDecision(score: number): 'GO' | 'CONDITIONAL' | 'STOP' {
    if (score >= 70) return 'GO';
    if (score >= 50) return 'CONDITIONAL';
    return 'STOP';
}

// 민감도 분석
export function sensitivityAnalysis(
    scenarioA: ScenarioA,
    scenarioB: ScenarioB,
    market: MarketData,
    shareRange: number[] = [0, 5, 10, 15, 20, 25, 30]
): SensitivityPoint[] {
    const profitA = calculateProfitA(scenarioA);

    return shareRange.map(share => {
        const qNew = market.tam * (share / 100);
        const profitB = (scenarioB.pProd - scenarioB.cProd) * qNew - scenarioB.fcNew;

        return {
            share,
            qNew,
            profitA,
            profitB,
            delta: profitB - profitA
        };
    });
}

// Cross-over Point 찾기
export function findCrossoverPoint(
    scenarioA: ScenarioA,
    scenarioB: ScenarioB,
    market: MarketData
): number | null {
    const profitA = calculateProfitA(scenarioA);
    const unitCM = scenarioB.pProd - scenarioB.cProd;

    if (unitCM <= 0) return null;

    // profitB = profitA 되는 점
    // (pProd - cProd) * qNew - fcNew = profitA
    // qNew = (profitA + fcNew) / unitCM
    const crossoverQty = (profitA + scenarioB.fcNew) / unitCM;
    const crossoverShare = (crossoverQty / market.tam) * 100;

    return crossoverShare;
}

// 전체 분석 수행
export function performFullAnalysis(
    scenarioA: ScenarioA,
    scenarioB: ScenarioB,
    scenarioC: ScenarioC,
    market: MarketData,
    risks: RiskItem[],
    growthInput: number = 50
): AnalysisResult {
    const profitA = calculateProfitA(scenarioA);
    const profitB = calculateProfitB(scenarioB);
    const profitC = calculateProfitC(scenarioA, scenarioB, scenarioC);
    const delta = profitB - profitA;

    const switchingBep = calculateSwitchingBep(profitA, scenarioB);
    const bepAchievementRate = calculateBepAchievementRate(scenarioB.qNew, switchingBep);
    const costCompetitiveness = calculateCostCompetitiveness(market.pComp, scenarioB.cProd);

    const npv = calculateNPV(profitB, market.capex);
    const irr = calculateIRR(profitB, market.capex);
    const paybackPeriod = calculatePaybackPeriod(profitB, market.capex);

    const expectedLoss = calculateExpectedLoss(risks);

    const scoreCard = calculateScoreCard(
        delta,
        bepAchievementRate,
        costCompetitiveness,
        expectedLoss,
        profitB,
        growthInput
    );

    return {
        profitA,
        profitB,
        profitC,
        delta,
        switchingBep,
        bepAchievementRate,
        costCompetitiveness,
        decision: getDecision(scoreCard.totalScore),
        score: scoreCard.totalScore,
        npv,
        irr,
        paybackPeriod,
        expectedLoss
    };
}

// 숫자 포맷팅 (억원 단위)
export function formatCurrency(value: number): string {
    const absValue = Math.abs(value);
    if (absValue >= 100000000) {
        return `${(value / 100000000).toFixed(1)}억`;
    } else if (absValue >= 10000) {
        return `${(value / 10000).toFixed(0)}만`;
    }
    return value.toLocaleString();
}

// 퍼센트 포맷팅
export function formatPercent(value: number): string {
    return `${value.toFixed(1)}%`;
}
