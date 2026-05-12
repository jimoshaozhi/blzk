'use client';

import { useState, useRef } from 'react';
import {
  FileText,
  User,
  Search,
  Sparkles,
  Printer,
  Download,
  CheckCircle2,
  Clock,
  Loader2,
} from 'lucide-react';

interface Patient {
  id: string;
  name: string;
  age: number;
  gender: string;
  department: string;
  testDate: string;
}

const MOCK_PATIENTS: Patient[] = [
  { id: 'P001', name: '黎*英', age: 40, gender: '女', department: '呼吸与危重症医学科', testDate: '2026-01-09' },
  { id: 'P002', name: '张*明', age: 55, gender: '男', department: '心血管内科', testDate: '2026-01-09' },
  { id: 'P003', name: '王*华', age: 32, gender: '女', department: '内分泌科', testDate: '2026-01-08' },
  { id: 'P004', name: '李*强', age: 68, gender: '男', department: '肾内科', testDate: '2026-01-08' },
  { id: 'P005', name: '陈*芳', age: 45, gender: '女', department: '血液内科', testDate: '2026-01-07' },
];


export default function TotalReportPage() {
  const [search, setSearch] = useState('');
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [generating, setGenerating] = useState(false);
  const [reportText, setReportText] = useState('');
  const abortRef = useRef<AbortController | null>(null);

  const filteredPatients = MOCK_PATIENTS.filter(
    (p) => !search || p.name.includes(search) || p.id.includes(search),
  );

  const handleGenerate = async () => {
    if (!selectedPatient || generating) return;
    setGenerating(true);
    setReportText('');

    const controller = new AbortController();
    abortRef.current = controller;

    const patientContext = [
      `患者：${selectedPatient.name}，${selectedPatient.gender}，${selectedPatient.age}岁`,
      `科室：${selectedPatient.department}`,
      `检验日期：${selectedPatient.testDate}`,
      `异常指标：中性粒细胞百分数 87.3%↑；淋巴细胞绝对值 0.60×10⁹/L↓；C反应蛋白 0.80 mg/dL↑；血红蛋白 99 g/L↓；游离甲状腺素 18.72 pmol/L↑；B型利钠肽前体 2491.00 pg/mL↑↑`,
      `正常指标：白细胞计数正常、血小板正常、MCV正常、肝功能正常、电解质正常`,
    ].join('\n');

    try {
      const res = await fetch('/api/report-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'total-report',
          messages: [{ role: 'user', content: '请根据该患者的检验数据生成一份完整的总检报告。' }],
          patientContext,
        }),
        signal: controller.signal,
      });

      if (!res.ok) {
        setReportText('服务暂时不可用，请稍后重试。');
        setGenerating(false);
        return;
      }

      const reader = res.body!.getReader();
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
          if (payload === '[DONE]') break;
          try {
            const json = JSON.parse(payload);
            const token = json.choices?.[0]?.delta?.content || '';
            if (token) {
              accumulated += token;
              setReportText(accumulated);
            }
          } catch {}
        }
      }
    } catch (err: unknown) {
      if (err instanceof Error && err.name !== 'AbortError') {
        setReportText('请求失败，请重试。');
      }
    } finally {
      setGenerating(false);
      abortRef.current = null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-5xl mx-auto space-y-4">
        {/* Page header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#4c8df6] to-[#1677FF] flex items-center justify-center shadow-md">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-slate-800">总检报告</h1>
              <p className="text-xs text-slate-500">AI辅助生成患者检验综合报告</p>
            </div>
          </div>
          {reportText && !generating && (
            <div className="flex items-center gap-2">
              <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg text-slate-600 hover:border-[#1677FF] hover:text-[#1677FF] active:scale-[0.96] transition-all">
                <Printer className="w-3.5 h-3.5" />
                打印
              </button>
              <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg text-slate-600 hover:border-[#1677FF] hover:text-[#1677FF] active:scale-[0.96] transition-all">
                <Download className="w-3.5 h-3.5" />
                导出PDF
              </button>
            </div>
          )}
        </div>

        {/* Patient selector */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4">
          <h3 className="text-sm font-semibold text-slate-800 mb-3">选择患者</h3>
          <div className="flex items-center gap-3 mb-3">
            <div className="relative flex-1 max-w-xs">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="搜索姓名或编号..."
                className="w-full pl-8 pr-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-[#1677FF]"
              />
            </div>
            <button
              onClick={handleGenerate}
              disabled={!selectedPatient || generating}
              className="flex items-center gap-1.5 px-4 py-2 text-xs font-medium bg-gradient-to-r from-violet-500 to-blue-500 text-white rounded-lg shadow-[0_2px_12px_rgba(99,102,241,0.4)] hover:shadow-[0_4px_16px_rgba(99,102,241,0.5)] hover:from-violet-600 hover:to-blue-600 active:scale-[0.96] disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none transition-all"
            >
              <Sparkles className="w-3.5 h-3.5" />
              {generating ? '生成中...' : '生成总检报告'}
            </button>
          </div>

          {/* Patient list */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {filteredPatients.map((p) => (
              <button
                key={p.id}
                onClick={() => setSelectedPatient(p)}
                className={`flex items-center gap-2.5 p-2.5 rounded-lg border text-left transition-all ${
                  selectedPatient?.id === p.id
                    ? 'border-[#1677FF] bg-blue-50 ring-1 ring-[#1677FF]/20'
                    : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                  selectedPatient?.id === p.id ? 'bg-[#1677FF] text-white' : 'bg-slate-100 text-slate-500'
                }`}>
                  <User className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-medium text-slate-800">{p.name}</span>
                    <span className="text-[10px] text-slate-400">{p.age}岁/{p.gender}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[10px] text-slate-500">
                    <span>{p.department}</span>
                    <span className="flex items-center gap-0.5"><Clock className="w-2.5 h-2.5" />{p.testDate}</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Loading state */}
        {generating && !reportText && (
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-12 text-center">
            <div className="inline-flex items-center gap-2 text-[#1677FF]">
              <Loader2 className="w-5 h-5 animate-spin" />
              <span className="text-sm">AI正在生成总检报告...</span>
            </div>
          </div>
        )}

        {/* Generated report */}
        {reportText && (
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            {/* Report header */}
            <div className="px-6 py-4 bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-slate-200">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-base font-bold text-slate-800">检验总检报告</h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    患者: {selectedPatient?.name} | {selectedPatient?.age}岁/{selectedPatient?.gender} | {selectedPatient?.department} | 报告日期: {selectedPatient?.testDate}
                  </p>
                </div>
                {!generating && (
                  <div className="flex items-center gap-1.5 px-2.5 py-1 bg-green-100 text-green-700 rounded-full text-[11px] font-medium">
                    <CheckCircle2 className="w-3 h-3" />
                    已生成
                  </div>
                )}
              </div>
            </div>

            {/* Report content (markdown streamed) */}
            <div className="px-6 py-4">
              <div className="text-xs text-slate-700 leading-relaxed whitespace-pre-wrap">
                {reportText}
                {generating && <span className="inline-block w-1.5 h-3.5 bg-blue-400 ml-0.5 animate-pulse rounded-sm" />}
              </div>
            </div>

            {/* Footer */}
            <div className="px-6 py-3 bg-slate-50 border-t border-slate-100 text-center">
              <p className="text-[10px] text-slate-400">本报告由AI辅助生成，仅供临床参考，不作为最终诊断依据。审核医师签名：________</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
