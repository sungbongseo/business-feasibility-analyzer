'use client';

import { useStore } from '@/lib/store';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';

export function InputPanel() {
    const { scenarioA, scenarioB, scenarioC, market, setScenarioA, setScenarioB, setScenarioC, setMarket, resetAll } = useStore();

    const handleNumberChange = (
        setter: (data: Record<string, number>) => void,
        field: string,
        value: string
    ) => {
        const numValue = parseFloat(value) || 0;
        setter({ [field]: numValue });
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Scenario A */}
            <Card className="bg-slate-800/50 border-slate-700 backdrop-blur">
                <CardHeader className="border-b border-slate-700">
                    <CardTitle className="text-blue-400 flex items-center gap-2">
                        📦 Scenario A: 현상 유지
                        <span className="text-xs text-slate-200 font-normal">(오웬스코닝 납품)</span>
                    </CardTitle>
                </CardHeader>
                <CardContent className="pt-6 space-y-4">
                    <div className="space-y-2">
                        <Label className="text-slate-100">램컴파운드 판매 단가 (P_raw)</Label>
                        <div className="flex items-center gap-2">
                            <Input
                                type="number"
                                value={scenarioA.pRaw}
                                onChange={(e) => handleNumberChange(setScenarioA, 'pRaw', e.target.value)}
                                className="bg-slate-900 border-slate-600 text-white"
                            />
                            <span className="text-slate-200 text-sm w-16">원/kg</span>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label className="text-slate-100">램컴파운드 변동비 (C_raw)</Label>
                        <div className="flex items-center gap-2">
                            <Input
                                type="number"
                                value={scenarioA.cRaw}
                                onChange={(e) => handleNumberChange(setScenarioA, 'cRaw', e.target.value)}
                                className="bg-slate-900 border-slate-600 text-white"
                            />
                            <span className="text-slate-200 text-sm w-16">원/kg</span>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label className="text-slate-100">연간 납품 수량 (Q_oc)</Label>
                        <div className="flex items-center gap-2">
                            <Input
                                type="number"
                                value={scenarioA.qOc}
                                onChange={(e) => handleNumberChange(setScenarioA, 'qOc', e.target.value)}
                                className="bg-slate-900 border-slate-600 text-white"
                            />
                            <span className="text-slate-200 text-sm w-16">kg/년</span>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Scenario B */}
            <Card className="bg-slate-800/50 border-slate-700 backdrop-blur">
                <CardHeader className="border-b border-slate-700">
                    <CardTitle className="text-cyan-400 flex items-center gap-2">
                        🚀 Scenario B: 신규 진입
                        <span className="text-xs text-slate-200 font-normal">(완제품 판매)</span>
                    </CardTitle>
                </CardHeader>
                <CardContent className="pt-6 space-y-4">
                    <div className="space-y-2">
                        <Label className="text-slate-100">완제품 예상 판매가 (P_prod)</Label>
                        <div className="flex items-center gap-2">
                            <Input
                                type="number"
                                value={scenarioB.pProd}
                                onChange={(e) => handleNumberChange(setScenarioB, 'pProd', e.target.value)}
                                className="bg-slate-900 border-slate-600 text-white"
                            />
                            <span className="text-slate-200 text-sm w-16">원/kg</span>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label className="text-slate-100">완제품 변동비 (C_prod)</Label>
                        <div className="flex items-center gap-2">
                            <Input
                                type="number"
                                value={scenarioB.cProd}
                                onChange={(e) => handleNumberChange(setScenarioB, 'cProd', e.target.value)}
                                className="bg-slate-900 border-slate-600 text-white"
                            />
                            <span className="text-slate-200 text-sm w-16">원/kg</span>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label className="text-slate-100">예상 연간 판매량 (Q_new)</Label>
                        <div className="flex items-center gap-2">
                            <Input
                                type="number"
                                value={scenarioB.qNew}
                                onChange={(e) => handleNumberChange(setScenarioB, 'qNew', e.target.value)}
                                className="bg-slate-900 border-slate-600 text-white"
                            />
                            <span className="text-slate-200 text-sm w-16">kg/년</span>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label className="text-slate-100">신규 고정비 증가분 (FC_new)</Label>
                        <div className="flex items-center gap-2">
                            <Input
                                type="number"
                                value={scenarioB.fcNew}
                                onChange={(e) => handleNumberChange(setScenarioB, 'fcNew', e.target.value)}
                                className="bg-slate-900 border-slate-600 text-white"
                            />
                            <span className="text-slate-200 text-sm w-16">원/년</span>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Market Data */}
            <Card className="bg-slate-800/50 border-slate-700 backdrop-blur">
                <CardHeader className="border-b border-slate-700">
                    <CardTitle className="text-purple-400 flex items-center gap-2">
                        🌐 시장 데이터
                    </CardTitle>
                </CardHeader>
                <CardContent className="pt-6 space-y-4">
                    <div className="space-y-2">
                        <Label className="text-slate-100">전체 시장 규모 (TAM)</Label>
                        <div className="flex items-center gap-2">
                            <Input
                                type="number"
                                value={market.tam}
                                onChange={(e) => handleNumberChange(setMarket, 'tam', e.target.value)}
                                className="bg-slate-900 border-slate-600 text-white"
                            />
                            <span className="text-slate-200 text-sm w-16">kg/년</span>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label className="text-slate-100">경쟁사 제품 시장가</Label>
                        <div className="flex items-center gap-2">
                            <Input
                                type="number"
                                value={market.pComp}
                                onChange={(e) => handleNumberChange(setMarket, 'pComp', e.target.value)}
                                className="bg-slate-900 border-slate-600 text-white"
                            />
                            <span className="text-slate-200 text-sm w-16">원/kg</span>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label className="text-slate-100">초기 설비 투자액 (CAPEX)</Label>
                        <div className="flex items-center gap-2">
                            <Input
                                type="number"
                                value={market.capex}
                                onChange={(e) => handleNumberChange(setMarket, 'capex', e.target.value)}
                                className="bg-slate-900 border-slate-600 text-white"
                            />
                            <span className="text-slate-200 text-sm w-16">원</span>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Scenario C */}
            <Card className="bg-slate-800/50 border-slate-700 backdrop-blur">
                <CardHeader className="border-b border-slate-700">
                    <CardTitle className="text-amber-400 flex items-center gap-2">
                        🔄 Scenario C: 혼합 전략
                    </CardTitle>
                </CardHeader>
                <CardContent className="pt-6 space-y-4">
                    <div className="space-y-2">
                        <Label className="text-slate-100">부분 납품량 (Q_oc_partial)</Label>
                        <div className="flex items-center gap-2">
                            <Input
                                type="number"
                                value={scenarioC.qOcPartial}
                                onChange={(e) => handleNumberChange(setScenarioC, 'qOcPartial', e.target.value)}
                                className="bg-slate-900 border-slate-600 text-white"
                            />
                            <span className="text-slate-200 text-sm w-16">kg/년</span>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label className="text-slate-100">부분 판매량 (Q_new_partial)</Label>
                        <div className="flex items-center gap-2">
                            <Input
                                type="number"
                                value={scenarioC.qNewPartial}
                                onChange={(e) => handleNumberChange(setScenarioC, 'qNewPartial', e.target.value)}
                                className="bg-slate-900 border-slate-600 text-white"
                            />
                            <span className="text-slate-200 text-sm w-16">kg/년</span>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label className="text-slate-100">대체 거래처 납품량</Label>
                        <div className="flex items-center gap-2">
                            <Input
                                type="number"
                                value={scenarioC.qAlt}
                                onChange={(e) => handleNumberChange(setScenarioC, 'qAlt', e.target.value)}
                                className="bg-slate-900 border-slate-600 text-white"
                            />
                            <span className="text-slate-400 text-sm w-16">kg/년</span>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label className="text-slate-300">부분 고정비</Label>
                        <div className="flex items-center gap-2">
                            <Input
                                type="number"
                                value={scenarioC.fcPartial}
                                onChange={(e) => handleNumberChange(setScenarioC, 'fcPartial', e.target.value)}
                                className="bg-slate-900 border-slate-600 text-white"
                            />
                            <span className="text-slate-400 text-sm w-16">원/년</span>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Reset Button */}
            <div className="lg:col-span-2 flex justify-end">
                <Button
                    onClick={resetAll}
                    variant="outline"
                    className="border-slate-600 text-slate-300 hover:bg-slate-700"
                >
                    🔄 기본값으로 초기화
                </Button>
            </div>
        </div>
    );
}
