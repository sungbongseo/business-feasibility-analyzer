'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { formatCurrency } from '@/lib/calculations';
import type { AnalysisResult } from '@/lib/types';
import { useStore } from '@/lib/store';

interface PLComparisonProps {
    result: AnalysisResult;
}

export function PLComparison({ result }: PLComparisonProps) {
    const { scenarioA, scenarioB } = useStore();

    // 매출액 계산
    const revenueA = scenarioA.pRaw * scenarioA.qOc;
    const revenueB = scenarioB.pProd * scenarioB.qNew;

    // 변동비 총액
    const variableCostA = scenarioA.cRaw * scenarioA.qOc;
    const variableCostB = scenarioB.cProd * scenarioB.qNew;

    // 공헌이익
    const contributionA = revenueA - variableCostA;
    const contributionB = revenueB - variableCostB;

    // 영업이익률
    const opmA = revenueA > 0 ? (result.profitA / revenueA) * 100 : 0;
    const opmB = revenueB > 0 ? (result.profitB / revenueB) * 100 : 0;

    const rows = [
        { label: '매출액', a: revenueA, b: revenueB, highlight: false },
        { label: '변동비', a: variableCostA, b: variableCostB, highlight: false },
        { label: '공헌이익', a: contributionA, b: contributionB, highlight: true },
        { label: '고정비', a: 0, b: scenarioB.fcNew, highlight: false },
        { label: '영업이익', a: result.profitA, b: result.profitB, highlight: true },
    ];

    const getBestBadge = (a: number, b: number) => {
        if (a > b) return <span className="ml-2 text-xs bg-blue-600 px-2 py-0.5 rounded">Best</span>;
        if (b > a) return <span className="ml-2 text-xs bg-cyan-600 px-2 py-0.5 rounded">Best</span>;
        return null;
    };

    return (
        <div className="space-y-6">
            <Card className="bg-slate-800/50 border-slate-700 backdrop-blur">
                <CardHeader className="border-b border-slate-700">
                    <CardTitle className="text-white">📊 정량적 손익 비교 (P&L Comparison)</CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                    <Table>
                        <TableHeader>
                            <TableRow className="border-slate-700">
                                <TableHead className="text-slate-100">항목</TableHead>
                                <TableHead className="text-blue-400 text-right">Scenario A (현상유지)</TableHead>
                                <TableHead className="text-cyan-400 text-right">Scenario B (신규진입)</TableHead>
                                <TableHead className="text-slate-100 text-right">차이 (B-A)</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {rows.map((row) => (
                                <TableRow key={row.label} className={`border-slate-700 ${row.highlight ? 'bg-slate-700/30' : ''}`}>
                                    <TableCell className={`font-medium ${row.highlight ? 'text-white' : 'text-slate-100'}`}>
                                        {row.label}
                                    </TableCell>
                                    <TableCell className="text-right text-blue-300">
                                        ₩{formatCurrency(row.a)}
                                        {row.highlight && getBestBadge(row.a, row.b)}
                                    </TableCell>
                                    <TableCell className="text-right text-cyan-300">
                                        ₩{formatCurrency(row.b)}
                                        {row.highlight && row.b > row.a && getBestBadge(row.a, row.b)}
                                    </TableCell>
                                    <TableCell className={`text-right font-bold ${row.b - row.a >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                                        {row.b - row.a >= 0 ? '+' : ''}₩{formatCurrency(row.b - row.a)}
                                    </TableCell>
                                </TableRow>
                            ))}
                            <TableRow className="border-slate-700 bg-slate-700/50">
                                <TableCell className="font-bold text-white">영업이익률 (OPM)</TableCell>
                                <TableCell className="text-right text-blue-300">{opmA.toFixed(1)}%</TableCell>
                                <TableCell className="text-right text-cyan-300">{opmB.toFixed(1)}%</TableCell>
                                <TableCell className={`text-right font-bold ${opmB - opmA >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                                    {opmB - opmA >= 0 ? '+' : ''}{(opmB - opmA).toFixed(1)}%p
                                </TableCell>
                            </TableRow>
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

            {/* 혼합 전략 요약 */}
            <Card className="bg-slate-800/50 border-slate-700 backdrop-blur">
                <CardHeader className="border-b border-slate-700">
                    <CardTitle className="text-amber-400">🔄 Scenario C: 혼합 전략 결과</CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                    <div className="grid grid-cols-3 gap-4 text-center">
                        <div className="p-4 rounded-lg bg-slate-900/50">
                            <div className="text-sm text-slate-200 mb-1">예상 이익</div>
                            <div className="text-2xl font-bold text-amber-400">₩{formatCurrency(result.profitC)}</div>
                        </div>
                        <div className="p-4 rounded-lg bg-slate-900/50">
                            <div className="text-sm text-slate-200 mb-1">A 대비</div>
                            <div className={`text-2xl font-bold ${result.profitC - result.profitA >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                                {result.profitC - result.profitA >= 0 ? '+' : ''}₩{formatCurrency(result.profitC - result.profitA)}
                            </div>
                        </div>
                        <div className="p-4 rounded-lg bg-slate-900/50">
                            <div className="text-sm text-slate-200 mb-1">B 대비</div>
                            <div className={`text-2xl font-bold ${result.profitC - result.profitB >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                                {result.profitC - result.profitB >= 0 ? '+' : ''}₩{formatCurrency(result.profitC - result.profitB)}
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
