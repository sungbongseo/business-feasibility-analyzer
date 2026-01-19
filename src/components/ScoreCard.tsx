'use client';

import { useMemo } from 'react';
import { useStore } from '@/lib/store';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';
import { calculateScoreCard } from '@/lib/calculations';
import type { AnalysisResult } from '@/lib/types';

interface ScoreCardProps {
    result: AnalysisResult;
}

export function ScoreCard({ result }: ScoreCardProps) {
    const { growthInput, setGrowthInput } = useStore();

    const scoreCard = useMemo(() => {
        return calculateScoreCard(
            result.delta,
            result.bepAchievementRate,
            result.costCompetitiveness,
            result.expectedLoss,
            result.profitB,
            growthInput
        );
    }, [result, growthInput]);

    const getScoreColor = (score: number) => {
        if (score >= 70) return 'text-emerald-400';
        if (score >= 50) return 'text-amber-400';
        return 'text-rose-400';
    };

    const getScoreBg = (score: number) => {
        if (score >= 70) return 'bg-emerald-500/20 border-emerald-500';
        if (score >= 50) return 'bg-amber-500/20 border-amber-500';
        return 'bg-rose-500/20 border-rose-500';
    };

    const getDecisionInfo = (decision: string) => {
        switch (decision) {
            case 'GO':
                return {
                    emoji: '🚀',
                    title: 'GO - 진입 추천',
                    description: '수익성, BEP 달성 가능성, 원가 경쟁력 모두 양호합니다. 신규 사업 진입을 권장합니다.',
                    color: 'bg-emerald-600',
                };
            case 'CONDITIONAL':
                return {
                    emoji: '⚠️',
                    title: 'CONDITIONAL - 조건부 진입',
                    description: '일부 지표가 기준에 미달합니다. 추가 검토와 리스크 완화 방안 마련 후 진입을 고려하세요.',
                    color: 'bg-amber-600',
                };
            case 'STOP':
                return {
                    emoji: '🛑',
                    title: 'STOP - 진입 불가',
                    description: '수익성 또는 리스크 측면에서 현재 조건으로는 신규 사업 진입이 어렵습니다.',
                    color: 'bg-rose-600',
                };
            default:
                return {
                    emoji: '❓',
                    title: 'Unknown',
                    description: '',
                    color: 'bg-slate-600',
                };
        }
    };

    const decision = getDecisionInfo(result.decision);

    const criteria = [
        { name: '순이익 증가', score: scoreCard.profitScore, weight: '35%', desc: 'Delta > 0' },
        { name: 'BEP 달성 가능성', score: scoreCard.bepScore, weight: '25%', desc: 'BEP 달성률' },
        { name: '원가 경쟁력', score: scoreCard.costScore, weight: '20%', desc: '≥ 20% 권장' },
        { name: '리스크 점수', score: scoreCard.riskScore, weight: '15%', desc: 'EL 대비 이익' },
        { name: '시장 성장성', score: scoreCard.growthScore, weight: '5%', desc: '사용자 평가' },
    ];

    return (
        <div className="space-y-6">
            {/* 최종 판정 */}
            <Card className={`border-2 ${getScoreBg(scoreCard.totalScore)}`}>
                <CardContent className="pt-6">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                        <div className="flex items-center gap-4">
                            <div className="text-6xl">{decision.emoji}</div>
                            <div>
                                <h2 className="text-2xl font-bold text-white">{decision.title}</h2>
                                <p className="text-slate-200 max-w-md">{decision.description}</p>
                            </div>
                        </div>
                        <div className="text-center">
                            <div className={`text-7xl font-bold ${getScoreColor(scoreCard.totalScore)}`}>
                                {scoreCard.totalScore.toFixed(0)}
                            </div>
                            <div className="text-slate-200 text-sm">종합 점수 / 100</div>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* 스코어카드 상세 */}
            <Card className="bg-slate-800/50 border-slate-700 backdrop-blur">
                <CardHeader className="border-b border-slate-700">
                    <CardTitle className="text-white">✅ 의사결정 스코어카드</CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                    <div className="space-y-4">
                        {criteria.map((item) => (
                            <div key={item.name} className="space-y-2">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <span className="text-white font-medium">{item.name}</span>
                                        <Badge variant="outline" className="text-slate-200 border-slate-600">
                                            가중치 {item.weight}
                                        </Badge>
                                        <span className="text-xs text-slate-500">{item.desc}</span>
                                    </div>
                                    <span className={`font-bold ${getScoreColor(item.score)}`}>
                                        {item.score.toFixed(0)}점
                                    </span>
                                </div>
                                <div className="h-3 bg-slate-900 rounded-full overflow-hidden">
                                    <div
                                        className={`h-full rounded-full transition-all duration-500 ${item.score >= 70 ? 'bg-emerald-500' :
                                            item.score >= 50 ? 'bg-amber-500' : 'bg-rose-500'
                                            }`}
                                        style={{ width: `${item.score}%` }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>

            {/* 시장 성장성 슬라이더 */}
            <Card className="bg-slate-800/50 border-slate-700 backdrop-blur">
                <CardHeader className="border-b border-slate-700">
                    <CardTitle className="text-slate-100 text-lg">📊 시장 성장성 평가 (사용자 입력)</CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                            <span className="text-slate-200">시장 성장 전망</span>
                            <span className="text-white font-bold">{growthInput}점</span>
                        </div>
                        <Slider
                            value={[growthInput]}
                            onValueChange={(value) => setGrowthInput(value[0])}
                            max={100}
                            step={5}
                            className="w-full"
                        />
                        <div className="flex justify-between text-xs text-slate-500">
                            <span>🔴 저성장 (0)</span>
                            <span>🟡 보통 (50)</span>
                            <span>🟢 고성장 (100)</span>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* 판정 기준 */}
            <Card className="bg-slate-800/50 border-slate-700 backdrop-blur">
                <CardHeader className="border-b border-slate-700">
                    <CardTitle className="text-slate-300 text-lg">📐 판정 기준</CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="p-4 rounded-lg bg-emerald-900/20 border border-emerald-800 text-center">
                            <div className="text-4xl mb-2">🚀</div>
                            <div className="font-bold text-emerald-400">GO</div>
                            <div className="text-slate-400 text-sm">70점 이상</div>
                        </div>
                        <div className="p-4 rounded-lg bg-amber-900/20 border border-amber-800 text-center">
                            <div className="text-4xl mb-2">⚠️</div>
                            <div className="font-bold text-amber-400">CONDITIONAL</div>
                            <div className="text-slate-400 text-sm">50-69점</div>
                        </div>
                        <div className="p-4 rounded-lg bg-rose-900/20 border border-rose-800 text-center">
                            <div className="text-4xl mb-2">🛑</div>
                            <div className="font-bold text-rose-400">STOP</div>
                            <div className="text-slate-400 text-sm">50점 미만</div>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
