'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatCurrency } from '@/lib/calculations';
import type { SensitivityPoint } from '@/lib/types';
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
    ReferenceLine,
} from 'recharts';

interface SensitivityChartProps {
    data: SensitivityPoint[];
    crossoverPoint: number | null;
}

export function SensitivityChart({ data, crossoverPoint }: SensitivityChartProps) {
    // 차트 데이터 포맷팅
    const chartData = data.map((point) => ({
        share: point.share,
        'Scenario A (현상유지)': point.profitA,
        'Scenario B (신규진입)': point.profitB,
    }));

    // Cross-over Point 찾기
    const crossoverData = crossoverPoint !== null ? {
        share: crossoverPoint,
        profit: data[0]?.profitA || 0,
    } : null;

    const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ name: string; value: number; color: string }>; label?: string }) => {
        if (active && payload && payload.length) {
            return (
                <div className="bg-slate-800 border border-slate-600 rounded-lg p-4 shadow-xl">
                    <p className="text-white font-bold mb-2">시장 점유율: {label}%</p>
                    {payload.map((entry, index) => (
                        <p key={index} style={{ color: entry.color }} className="text-sm">
                            {entry.name}: ₩{formatCurrency(entry.value)}
                        </p>
                    ))}
                </div>
            );
        }
        return null;
    };

    return (
        <div className="space-y-6">
            <Card className="bg-slate-800/50 border-slate-700 backdrop-blur">
                <CardHeader className="border-b border-slate-700">
                    <CardTitle className="text-white">📉 민감도 분석 (Sensitivity Analysis)</CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                    <div className="h-[400px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                                <XAxis
                                    dataKey="share"
                                    stroke="#9ca3af"
                                    tickFormatter={(value) => `${value}%`}
                                    label={{ value: '시장 점유율 (%)', position: 'bottom', fill: '#9ca3af' }}
                                />
                                <YAxis
                                    stroke="#9ca3af"
                                    tickFormatter={(value) => `${(value / 100000000).toFixed(1)}억`}
                                    label={{ value: '영업이익 (억원)', angle: -90, position: 'insideLeft', fill: '#9ca3af' }}
                                />
                                <Tooltip content={<CustomTooltip />} />
                                <Legend wrapperStyle={{ paddingTop: '20px' }} />

                                {/* Scenario A - 수평선 */}
                                <Line
                                    type="monotone"
                                    dataKey="Scenario A (현상유지)"
                                    stroke="#60a5fa"
                                    strokeWidth={3}
                                    dot={false}
                                />

                                {/* Scenario B - 우상향 */}
                                <Line
                                    type="monotone"
                                    dataKey="Scenario B (신규진입)"
                                    stroke="#22d3ee"
                                    strokeWidth={3}
                                    dot={{ r: 4, fill: '#22d3ee' }}
                                />

                                {/* Cross-over Point 표시 */}
                                {crossoverData && crossoverData.share >= 0 && crossoverData.share <= 30 && (
                                    <ReferenceLine
                                        x={crossoverData.share}
                                        stroke="#f59e0b"
                                        strokeWidth={2}
                                        strokeDasharray="5 5"
                                        label={{
                                            value: `Cross-over: ${crossoverData.share.toFixed(1)}%`,
                                            position: 'top',
                                            fill: '#f59e0b',
                                        }}
                                    />
                                )}

                                {/* 0선 */}
                                <ReferenceLine y={0} stroke="#ef4444" strokeWidth={1} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </CardContent>
            </Card>

            {/* Cross-over Point 정보 */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="bg-slate-800/50 border-slate-700 backdrop-blur">
                    <CardContent className="pt-6 text-center">
                        <div className="text-sm text-slate-200 mb-2">Cross-over Point</div>
                        <div className="text-3xl font-bold text-amber-400">
                            {crossoverPoint !== null ? `${crossoverPoint.toFixed(1)}%` : 'N/A'}
                        </div>
                        <div className="text-xs text-slate-500 mt-2">이 점유율 이상이면 B가 유리</div>
                    </CardContent>
                </Card>

                <Card className="bg-slate-800/50 border-slate-700 backdrop-blur">
                    <CardContent className="pt-6 text-center">
                        <div className="text-sm text-slate-200 mb-2">Base Case (10%)</div>
                        <div className={`text-3xl font-bold ${data.find(d => d.share === 10)?.delta ?? 0 >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                            ₩{formatCurrency(data.find(d => d.share === 10)?.profitB ?? 0)}
                        </div>
                        <div className="text-xs text-slate-500 mt-2">점유율 10% 달성 시 이익</div>
                    </CardContent>
                </Card>

                <Card className="bg-slate-800/50 border-slate-700 backdrop-blur">
                    <CardContent className="pt-6 text-center">
                        <div className="text-sm text-slate-200 mb-2">Best Case (20%)</div>
                        <div className="text-3xl font-bold text-emerald-400">
                            ₩{formatCurrency(data.find(d => d.share === 20)?.profitB ?? 0)}
                        </div>
                        <div className="text-xs text-slate-500 mt-2">점유율 20% 달성 시 이익</div>
                    </CardContent>
                </Card>
            </div>

            {/* 해석 가이드 */}
            <Card className="bg-slate-800/50 border-slate-700 backdrop-blur">
                <CardHeader className="border-b border-slate-700">
                    <CardTitle className="text-slate-100 text-lg">💡 분석 해석</CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                        <div className="p-4 rounded-lg bg-rose-900/20 border border-rose-800">
                            <div className="font-bold text-rose-400 mb-2">🔴 Worst Case (0-3%)</div>
                            <div className="text-slate-400">오웬스코닝 견제로 시장 진입 실패</div>
                        </div>
                        <div className="p-4 rounded-lg bg-amber-900/20 border border-amber-800">
                            <div className="font-bold text-amber-400 mb-2">🟡 Base Case (5-10%)</div>
                            <div className="text-slate-400">현실적으로 달성 가능한 수준</div>
                        </div>
                        <div className="p-4 rounded-lg bg-emerald-900/20 border border-emerald-800">
                            <div className="font-bold text-emerald-400 mb-2">🟢 Best Case (15-20%)</div>
                            <div className="text-slate-400">시장 안착 성공</div>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
