'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatCurrency, formatPercent } from '@/lib/calculations';
import type { AnalysisResult, ScenarioB } from '@/lib/types';

interface BEPAnalysisProps {
    result: AnalysisResult;
    scenarioB: ScenarioB;
}

export function BEPAnalysis({ result, scenarioB }: BEPAnalysisProps) {
    const unitContributionMargin = scenarioB.pProd - scenarioB.cProd;
    const bepProgress = Math.min(result.bepAchievementRate, 150);

    const getProgressColor = (rate: number) => {
        if (rate >= 100) return 'bg-emerald-500';
        if (rate >= 75) return 'bg-amber-500';
        return 'bg-rose-500';
    };

    return (
        <div className="space-y-6">
            {/* BEP 게이지 */}
            <Card className="bg-slate-800/50 border-slate-700 backdrop-blur">
                <CardHeader className="border-b border-slate-700">
                    <CardTitle className="text-white">🎯 전환 손익분기점 (Switching BEP)</CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                    <div className="text-center mb-8">
                        <div className="text-sm text-slate-200 mb-2">BEP 달성률</div>
                        <div className={`text-6xl font-bold ${result.bepAchievementRate >= 100 ? 'text-emerald-400' : 'text-amber-400'}`}>
                            {formatPercent(result.bepAchievementRate)}
                        </div>
                        <div className="text-sm text-slate-200 mt-2">
                            {result.bepAchievementRate >= 100 ? '✅ BEP 초과 달성' : '⚠️ BEP 미달성'}
                        </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="relative w-full h-8 bg-slate-900 rounded-full overflow-hidden mb-4">
                        <div
                            className={`absolute left-0 top-0 h-full rounded-full transition-all duration-500 ${getProgressColor(result.bepAchievementRate)}`}
                            style={{ width: `${Math.min(bepProgress, 100)}%` }}
                        />
                        <div className="absolute left-[66.6%] top-0 h-full w-0.5 bg-slate-600" />
                        <div className="absolute left-[100%] -translate-x-1/2 top-0 h-full w-0.5 bg-white" />
                    </div>

                    <div className="flex justify-between text-xs text-slate-200">
                        <span>0%</span>
                        <span>BEP (100%)</span>
                        <span>150%</span>
                    </div>
                </CardContent>
            </Card>

            {/* BEP 상세 정보 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="bg-slate-800/50 border-slate-700 backdrop-blur">
                    <CardHeader className="border-b border-slate-700">
                        <CardTitle className="text-cyan-400 text-lg">📐 BEP 계산 상세</CardTitle>
                    </CardHeader>
                    <CardContent className="pt-6 space-y-4">
                        <div className="flex justify-between items-center p-3 bg-slate-900/50 rounded-lg">
                            <span className="text-slate-200">기존 이익 (A)</span>
                            <span className="text-blue-400 font-bold">₩{formatCurrency(result.profitA)}</span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-slate-900/50 rounded-lg">
                            <span className="text-slate-200">신규 고정비</span>
                            <span className="text-rose-400 font-bold">₩{formatCurrency(scenarioB.fcNew)}</span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-slate-900/50 rounded-lg">
                            <span className="text-slate-200">단위당 공헌이익</span>
                            <span className="text-cyan-400 font-bold">₩{unitContributionMargin.toLocaleString()}/kg</span>
                        </div>
                        <div className="border-t border-slate-600 pt-4">
                            <div className="flex justify-between items-center p-3 bg-blue-900/30 rounded-lg">
                                <span className="text-white font-bold">전환 BEP 수량</span>
                                <span className="text-white font-bold text-xl">
                                    {result.switchingBep === Infinity ? '계산불가' : `${result.switchingBep.toLocaleString()} kg`}
                                </span>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="bg-slate-800/50 border-slate-700 backdrop-blur">
                    <CardHeader className="border-b border-slate-700">
                        <CardTitle className="text-purple-400 text-lg">📊 투자 회수 분석</CardTitle>
                    </CardHeader>
                    <CardContent className="pt-6 space-y-4">
                        <div className="flex justify-between items-center p-3 bg-slate-900/50 rounded-lg">
                            <span className="text-slate-200">NPV (5년, 10%)</span>
                            <span className={`font-bold ${result.npv >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                                ₩{formatCurrency(result.npv)}
                            </span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-slate-900/50 rounded-lg">
                            <span className="text-slate-200">IRR</span>
                            <span className={`font-bold ${result.irr >= 15 ? 'text-emerald-400' : 'text-amber-400'}`}>
                                {result.irr.toFixed(1)}%
                            </span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-slate-900/50 rounded-lg">
                            <span className="text-slate-200">Payback Period</span>
                            <span className={`font-bold ${result.paybackPeriod <= 3 ? 'text-emerald-400' : 'text-amber-400'}`}>
                                {result.paybackPeriod === Infinity ? '회수불가' : `${result.paybackPeriod.toFixed(1)}년`}
                            </span>
                        </div>
                        <div className="border-t border-slate-600 pt-4">
                            <div className="p-3 bg-slate-900/30 rounded-lg text-sm text-slate-200">
                                💡 NPV &gt; 0, IRR &gt; 15%, Payback ≤ 3년 권장
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* BEP 공식 */}
            <Card className="bg-slate-800/50 border-slate-700 backdrop-blur">
                <CardHeader className="border-b border-slate-700">
                    <CardTitle className="text-slate-100 text-lg">📝 BEP 공식</CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                    <div className="p-6 bg-slate-900/50 rounded-lg text-center">
                        <div className="text-xl text-white font-mono">
                            전환 BEP = (기존이익 + 신규고정비) ÷ 단위당공헌이익
                        </div>
                        <div className="text-lg text-slate-200 font-mono mt-4">
                            = (₩{formatCurrency(result.profitA)} + ₩{formatCurrency(scenarioB.fcNew)}) ÷ ₩{unitContributionMargin.toLocaleString()}
                        </div>
                        <div className="text-2xl text-cyan-400 font-bold mt-4">
                            = {result.switchingBep === Infinity ? '∞' : `${Math.round(result.switchingBep).toLocaleString()} kg`}
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
