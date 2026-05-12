'use client';

import { useEffect, useRef, useState } from 'react';
import PatientCard from './PatientCard';
import ActionBar from './ActionBar';
import AffectedSystemsPanel from './AffectedSystemsPanel';
import AbnormalItemsPanel from './AbnormalItemsPanel';
import DiagnosisModelCard from './DiagnosisModelCard';
import DiagnosisBasisTable from './DiagnosisBasisTable';
import TrendChart from './TrendChart';
import LatestAnalysisCard from './LatestAnalysisCard';
import ChatModal from '../modals/ChatModal';
import ComprehensiveAnalysisModal from '../modals/ComprehensiveAnalysisModal';
import HistoryDiagnosisModal from '../modals/HistoryDiagnosisModal';
import { ComprehensiveAnalysis, getReportByDateIndex } from '@/lib/mock-report-data';

const ANALYSIS_PROMPT = '请根据该患者的检验数据生成综合分析报告。';

function formatStatusLabel(status: 'normal' | 'high' | 'low') {
  if (status === 'high') return '偏高';
  if (status === 'low') return '偏低';
  return '正常';
}

function formatComprehensiveAnalysis(analysis: ComprehensiveAnalysis) {
  const sections = analysis.sections
    .map((section) => `## ${section.title}\n${section.content}`)
    .join('\n\n');

  return `## 综合分析摘要\n${analysis.summary}${sections ? `\n\n${sections}` : ''}`;
}

export default function InterpretView() {
  const [isCollected, setIsCollected] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [analysisOpen, setAnalysisOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [dateIndex, setDateIndex] = useState(0);
  const [trendSelection, setTrendSelection] = useState<string[]>(() => {
    const firstTrend = getReportByDateIndex(0).trendItems[0]?.name;
    return firstTrend ? [firstTrend] : [];
  });
  const [analysisContent, setAnalysisContent] = useState(() =>
    formatComprehensiveAnalysis(getReportByDateIndex(0).comprehensiveAnalysis),
  );
  const [analysisLoading, setAnalysisLoading] = useState(false);
  const [analysisError, setAnalysisError] = useState('');
  const [analysisUpdatedAt, setAnalysisUpdatedAt] = useState<number | null>(null);

  const data = getReportByDateIndex(dateIndex);
  const abortRef = useRef<AbortController | null>(null);
  const analysisContentRef = useRef(analysisContent);

  useEffect(() => {
    analysisContentRef.current = analysisContent;
  }, [analysisContent]);

  useEffect(() => {
    abortRef.current?.abort();
    const nextContent = formatComprehensiveAnalysis(
      getReportByDateIndex(dateIndex).comprehensiveAnalysis,
    );
    setAnalysisContent(nextContent);
    setAnalysisLoading(false);
    setAnalysisError('');
    setAnalysisUpdatedAt(null);
  }, [dateIndex]);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const handleItemClick = (itemName: string) => {
    setTrendSelection((prev) =>
      prev.includes(itemName) ? prev.filter((name) => name !== itemName) : [...prev, itemName],
    );
  };

  const patientContext = [
    `患者：${data.patient.name}，${data.patient.gender}，${data.patient.age}岁`,
    `报告日期：${data.reportDate}`,
    `异常项目：${data.abnormalItems.map((item) => `${item.name}=${item.value}`).join('；')}`,
    `检验结果：${data.testResults
      .slice(0, 15)
      .map(
        (result) =>
          `${result.itemName}=${result.value}${result.unit}（${formatStatusLabel(result.status)}，参考范围 ${result.refRange}）`,
      )
      .join('；')}`,
  ].join('\n');

  const generateAnalysis = async () => {
    const previousContent = analysisContentRef.current;

    abortRef.current?.abort();
    setAnalysisLoading(true);
    setAnalysisError('');
    setAnalysisContent('');

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const res = await fetch('/api/report-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'analysis',
          messages: [{ role: 'user', content: ANALYSIS_PROMPT }],
          patientContext,
        }),
        signal: controller.signal,
      });

      if (!res.ok) {
        setAnalysisContent(previousContent);
        setAnalysisError('AI 综合分析暂时不可用，请稍后重试。');
        return;
      }

      const reader = res.body?.getReader();
      if (!reader) {
        setAnalysisContent(previousContent);
        setAnalysisError('未获取到分析结果，请稍后重试。');
        return;
      }

      const decoder = new TextDecoder();
      let buffer = '';
      let accumulated = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() || '';

        for (const line of lines) {
          if (!line.startsWith('data: ')) continue;
          const payload = line.slice(6).trim();
          if (payload === '[DONE]') continue;

          try {
            const json = JSON.parse(payload);
            const token = json.choices?.[0]?.delta?.content || '';
            if (!token) continue;
            accumulated += token;
            setAnalysisContent(accumulated);
          } catch {
            // Ignore malformed SSE chunks and keep streaming subsequent tokens.
          }
        }
      }

      if (!accumulated) {
        setAnalysisContent(previousContent);
        setAnalysisError('未获取到分析结果，请稍后重试。');
        return;
      }

      setAnalysisUpdatedAt(Date.now());
    } catch (error: unknown) {
      if (error instanceof Error && error.name === 'AbortError') {
        return;
      }

      setAnalysisContent(previousContent);
      setAnalysisError('分析请求失败，请稍后重试。');
    } finally {
      setAnalysisLoading(false);
      abortRef.current = null;
    }
  };

  const handleAnalysisOpen = () => {
    setAnalysisOpen(true);
    void generateAnalysis();
  };

  return (
    <div className="space-y-3">
      <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <PatientCard
            patient={data.patient}
            reportDate={data.reportDate}
            historicalReports={data.historicalReports}
            selectedIndex={dateIndex}
            onDateChange={setDateIndex}
          />
          <div className="shrink-0 lg:ml-auto">
            <ActionBar
              isCollected={isCollected}
              onCollect={() => setIsCollected((value) => !value)}
              onChat={() => setChatOpen(true)}
              onAnalysis={handleAnalysisOpen}
              onHistory={() => setHistoryOpen(true)}
            />
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3 lg:flex-row">
        <div className="shrink-0 space-y-3 lg:sticky lg:top-12 lg:w-[340px] lg:self-start">
          <AffectedSystemsPanel systems={data.affectedSystems} />
          <AbnormalItemsPanel items={data.abnormalItems} />
        </div>

        <div className="min-w-0 flex-1 space-y-3">
          <LatestAnalysisCard
            content={analysisContent}
            loading={analysisLoading}
            error={analysisError}
            updatedAt={analysisUpdatedAt}
            onRefresh={() => void generateAnalysis()}
          />

          <div>
            <h2 className="mb-2 text-sm font-semibold text-slate-800">AI 诊断模型详情</h2>
            <DiagnosisModelCard models={data.diagnosisModels} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
        <DiagnosisBasisTable
          results={data.testResults}
          selectedItemNames={trendSelection}
          onItemClick={handleItemClick}
        />
        <TrendChart
          items={data.trendItems}
          selectedItemNames={trendSelection}
          onSelectionChange={setTrendSelection}
        />
      </div>

      <ChatModal
        open={chatOpen}
        onClose={() => setChatOpen(false)}
        suggestions={data.liangYiSuggestions}
        patientContext={patientContext}
      />
      <ComprehensiveAnalysisModal
        open={analysisOpen}
        onClose={() => setAnalysisOpen(false)}
        content={analysisContent}
        loading={analysisLoading}
        error={analysisError}
        onRegenerate={() => void generateAnalysis()}
      />
      <HistoryDiagnosisModal
        open={historyOpen}
        onClose={() => setHistoryOpen(false)}
        diagnoses={data.historyDiagnoses}
      />
    </div>
  );
}
