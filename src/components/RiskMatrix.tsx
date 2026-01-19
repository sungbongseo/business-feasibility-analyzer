'use client';

import { useStore } from '@/lib/store';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { formatCurrency } from '@/lib/calculations';

interface RiskMatrixProps {
    expectedLoss: number;
}

export function RiskMatrix({ expectedLoss }: RiskMatrixProps) {
    const { risks, updateRisk } = useStore();

    const getLevelColor = (level: string) => {
        switch (level) {
            case 'critical': return 'bg-rose-600';
            case 'high': return 'bg-orange-500';
            case 'medium': return 'bg-amber-500';
            case 'low': return 'bg-emerald-500';
            default: return 'bg-slate-500';
        }
    };

    const getLevelLabel = (level: string) => {
        switch (level) {
            case 'critical': return 'Critical';
            case 'high': return 'High';
            case 'medium': return 'Medium';
            case 'low': return 'Low';
            default: return 'Unknown';
        }
    };

    return (
        <div className="space-y-6">
            {/* Expected Loss 요약 */}
            <Card className="bg-slate-800/50 border-slate-700 backdrop-blur">
                <CardHeader className="border-b border-slate-700">
                    <CardTitle className="text-white">⚠️ 리스크 정량화 분석</CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="p-6 rounded-lg bg-slate-900/50 text-center">
                            <div className="text-sm text-slate-200 mb-2">총 리스크 항목</div>
                            <div className="text-4xl font-bold text-white">{risks.length}개</div>
                        </div>
                        <div className="p-6 rounded-lg bg-rose-900/30 border border-rose-800 text-center">
                            <div className="text-sm text-slate-200 mb-2">Expected Loss (예상 손실)</div>
                            <div className="text-4xl font-bold text-rose-400">₩{formatCurrency(expectedLoss)}</div>
                            <div className="text-xs text-slate-500 mt-2">확률 × 영향 금액의 합계</div>
                        </div>
                        <div className="p-6 rounded-lg bg-slate-900/50 text-center">
                            <div className="text-sm text-slate-200 mb-2">Critical/High 리스크</div>
                            <div className="text-4xl font-bold text-orange-400">
                                {risks.filter(r => r.level === 'critical' || r.level === 'high').length}개
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* 리스크 항목별 상세 */}
            <Card className="bg-slate-800/50 border-slate-700 backdrop-blur">
                <CardHeader className="border-b border-slate-700">
                    <CardTitle className="text-slate-100 text-lg">📋 리스크 항목 상세</CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                    <div className="space-y-4">
                        {risks.map((risk) => {
                            const riskExpectedLoss = (risk.probability / 100) * risk.impact;
                            return (
                                <div
                                    key={risk.id}
                                    className="p-4 rounded-lg bg-slate-900/50 border border-slate-700"
                                >
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="flex items-center gap-3">
                                            <Badge className={`${getLevelColor(risk.level)} text-white`}>
                                                {getLevelLabel(risk.level)}
                                            </Badge>
                                            <span className="text-white font-medium">{risk.name}</span>
                                        </div>
                                        <div className="text-rose-400 font-bold">
                                            EL: ₩{formatCurrency(riskExpectedLoss)}
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <label className="text-xs text-slate-200">발생 확률 (%)</label>
                                            <Input
                                                type="number"
                                                min="0"
                                                max="100"
                                                value={risk.probability}
                                                onChange={(e) => updateRisk(risk.id, { probability: parseFloat(e.target.value) || 0 })}
                                                className="bg-slate-800 border-slate-600 text-white h-9"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-xs text-slate-200">영향 금액 (원)</label>
                                            <Input
                                                type="number"
                                                min="0"
                                                value={risk.impact}
                                                onChange={(e) => updateRisk(risk.id, { impact: parseFloat(e.target.value) || 0 })}
                                                className="bg-slate-800 border-slate-600 text-white h-9"
                                            />
                                        </div>
                                    </div>

                                    {/* 확률 바 */}
                                    <div className="mt-3">
                                        <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                                            <div
                                                className={`h-full rounded-full transition-all ${getLevelColor(risk.level)}`}
                                                style={{ width: `${risk.probability}%` }}
                                            />
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </CardContent>
            </Card>

            {/* 리스크 해석 가이드 */}
            <Card className="bg-slate-800/50 border-slate-700 backdrop-blur">
                <CardHeader className="border-b border-slate-700">
                    <CardTitle className="text-slate-300 text-lg">💡 Expected Loss 해석</CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                    <div className="p-4 bg-slate-900/50 rounded-lg">
                        <div className="text-white font-mono text-sm mb-4">
                            Expected Loss = Σ (발생 확률 × 영향 금액)
                        </div>
                        <div className="text-slate-400 text-sm space-y-2">
                            <p>• Expected Loss가 예상 이익(B)의 <span className="text-rose-400">50% 이상</span>이면 고위험</p>
                            <p>• Expected Loss가 예상 이익(B)의 <span className="text-amber-400">20-50%</span>이면 주의 필요</p>
                            <p>• Expected Loss가 예상 이익(B)의 <span className="text-emerald-400">20% 미만</span>이면 관리 가능</p>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
