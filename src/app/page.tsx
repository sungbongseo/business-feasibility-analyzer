'use client';

import { useMemo } from 'react';
import { useStore } from '@/lib/store';
import { performFullAnalysis, sensitivityAnalysis, findCrossoverPoint, formatCurrency, formatPercent } from '@/lib/calculations';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';

import { InputPanel } from '@/components/InputPanel';
import { PLComparison } from '@/components/PLComparison';
import { BEPAnalysis } from '@/components/BEPAnalysis';
import { SensitivityChart } from '@/components/SensitivityChart';
import { RiskMatrix } from '@/components/RiskMatrix';
import { ScoreCard } from '@/components/ScoreCard';

export default function DashboardPage() {
  const { scenarioA, scenarioB, scenarioC, market, risks, growthInput } = useStore();

  // 분석 결과 계산
  const result = useMemo(() => {
    return performFullAnalysis(scenarioA, scenarioB, scenarioC, market, risks, growthInput);
  }, [scenarioA, scenarioB, scenarioC, market, risks, growthInput]);

  // 민감도 분석
  const sensitivityData = useMemo(() => {
    return sensitivityAnalysis(scenarioA, scenarioB, market);
  }, [scenarioA, scenarioB, market]);

  // Cross-over Point
  const crossoverPoint = useMemo(() => {
    return findCrossoverPoint(scenarioA, scenarioB, market);
  }, [scenarioA, scenarioB, market]);

  // 의사결정 배지 색상
  const getDecisionColor = (decision: string) => {
    switch (decision) {
      case 'GO': return 'bg-emerald-500 hover:bg-emerald-600';
      case 'CONDITIONAL': return 'bg-amber-500 hover:bg-amber-600';
      case 'STOP': return 'bg-rose-500 hover:bg-rose-600';
      default: return 'bg-slate-500';
    }
  };

  const getDecisionEmoji = (decision: string) => {
    switch (decision) {
      case 'GO': return '🚀';
      case 'CONDITIONAL': return '⚠️';
      case 'STOP': return '🛑';
      default: return '❓';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                신규사업 타당성 분석
              </h1>
              <p className="text-sm text-slate-200">Business Feasibility Analyzer</p>
            </div>
            <div className="flex items-center gap-4">
              <Badge className={`${getDecisionColor(result.decision)} text-white px-4 py-2 text-lg font-bold`}>
                {getDecisionEmoji(result.decision)} {result.decision}
              </Badge>
              <div className="text-right">
                <div className="text-2xl font-bold text-white">{result.score.toFixed(0)}점</div>
                <div className="text-xs text-slate-200">종합 점수</div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* KPI Cards */}
      <div className="container mx-auto px-6 py-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
          <Card className="bg-slate-800/50 border-slate-700 backdrop-blur">
            <CardHeader className="pb-2">
              <CardDescription className="text-slate-200">기존 이익 (A)</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-400">₩{formatCurrency(result.profitA)}</div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800/50 border-slate-700 backdrop-blur">
            <CardHeader className="pb-2">
              <CardDescription className="text-slate-200">예상 이익 (B)</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-cyan-400">₩{formatCurrency(result.profitB)}</div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800/50 border-slate-700 backdrop-blur">
            <CardHeader className="pb-2">
              <CardDescription className="text-slate-400">손익 차이</CardDescription>
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold ${result.delta >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                {result.delta >= 0 ? '+' : ''}₩{formatCurrency(result.delta)}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800/50 border-slate-700 backdrop-blur">
            <CardHeader className="pb-2">
              <CardDescription className="text-slate-400">원가 경쟁력</CardDescription>
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold ${result.costCompetitiveness >= 20 ? 'text-emerald-400' : 'text-amber-400'}`}>
                {formatPercent(result.costCompetitiveness)}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800/50 border-slate-700 backdrop-blur">
            <CardHeader className="pb-2">
              <CardDescription className="text-slate-400">BEP 달성률</CardDescription>
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold ${result.bepAchievementRate >= 100 ? 'text-emerald-400' : 'text-amber-400'}`}>
                {formatPercent(result.bepAchievementRate)}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="input" className="space-y-6">
          <TabsList className="bg-slate-800/50 border border-slate-700 p-1">
            <TabsTrigger value="input" className="text-white data-[state=active]:bg-blue-600 data-[state=active]:text-white">📊 입력</TabsTrigger>
            <TabsTrigger value="analysis" className="text-white data-[state=active]:bg-blue-600 data-[state=active]:text-white">📈 손익 비교</TabsTrigger>
            <TabsTrigger value="bep" className="text-white data-[state=active]:bg-blue-600 data-[state=active]:text-white">🎯 BEP 분석</TabsTrigger>
            <TabsTrigger value="sensitivity" className="text-white data-[state=active]:bg-blue-600 data-[state=active]:text-white">📉 민감도</TabsTrigger>
            <TabsTrigger value="risk" className="text-white data-[state=active]:bg-blue-600 data-[state=active]:text-white">⚠️ 리스크</TabsTrigger>
            <TabsTrigger value="decision" className="text-white data-[state=active]:bg-blue-600 data-[state=active]:text-white">✅ 의사결정</TabsTrigger>
          </TabsList>

          <TabsContent value="input">
            <InputPanel />
          </TabsContent>

          <TabsContent value="analysis">
            <PLComparison result={result} />
          </TabsContent>

          <TabsContent value="bep">
            <BEPAnalysis result={result} scenarioB={scenarioB} />
          </TabsContent>

          <TabsContent value="sensitivity">
            <SensitivityChart data={sensitivityData} crossoverPoint={crossoverPoint} />
          </TabsContent>

          <TabsContent value="risk">
            <RiskMatrix expectedLoss={result.expectedLoss} />
          </TabsContent>

          <TabsContent value="decision">
            <ScoreCard result={result} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
