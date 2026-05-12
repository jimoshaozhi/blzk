'use client';

import { use, useState, useRef } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  User,
  Activity,
  AlertTriangle,
  CheckCircle,
  Brain,
  Sparkles,
  TrendingUp,
  Info,
  Printer,
  Star,
  FileText,
  ChevronDown,
  Loader2,
} from 'lucide-react';

import { aiInterpretPatientsById } from '@/lib/ai-interpret-data';

const reportsByPatient: Record<string, {
  reportNo: string;
  testProject: string;
  reportDate: string;
  items: { name: string; value: string; unit: string; refRange: string; status: 'normal' | 'high' | 'low' }[];
  aiSummary: string;
  aiFindings: string[];
  aiSuggestions: string[];
  riskScore: number;
}[]> = {
  P20260401001: [
    {
      reportNo: 'LR-20260420-001', testProject: '肾功能+电解质', reportDate: '2026-04-20',
      items: [
        { name: '肌酐(Cr)', value: '145', unit: 'μmol/L', refRange: '57-111', status: 'high' },
        { name: '尿素氮(BUN)', value: '9.8', unit: 'mmol/L', refRange: '3.1-8.0', status: 'high' },
        { name: '血钾', value: '5.2', unit: 'mmol/L', refRange: '3.5-5.3', status: 'normal' },
        { name: '血钠', value: '138', unit: 'mmol/L', refRange: '137-147', status: 'normal' },
      ],
      aiSummary: '肌酐及尿素氮升高，提示肾功能减退，eGFR约42mL/min，处于CKD 3a期。电解质暂未见明显异常，但血钾接近上限需持续监测。',
      aiFindings: ['肌酐145μmol/L，高于正常上限', '尿素氮9.8mmol/L，轻度升高', '血钾5.2mmol/L接近上限'],
      aiSuggestions: ['建议2周后复查肾功能', '避免肾毒性药物', '低盐低蛋白饮食指导'],
      riskScore: 68,
    },
    {
      reportNo: 'LR-20260418-002', testProject: '尿常规', reportDate: '2026-04-18',
      items: [
        { name: '尿蛋白', value: '(++)', unit: '', refRange: '阴性', status: 'high' },
        { name: '尿潜血', value: '(+)', unit: '', refRange: '阴性', status: 'high' },
        { name: '尿白细胞', value: '阴性', unit: '', refRange: '阴性', status: 'normal' },
      ],
      aiSummary: '尿蛋白及尿潜血阳性，结合肾功能异常，需排除肾小球疾病。建议进一步行24h尿蛋白定量及肾脏超声检查。',
      aiFindings: ['尿蛋白(++)，提示肾小球滤过屏障受损', '尿潜血(+)，需排除泌尿系来源'],
      aiSuggestions: ['24h尿蛋白定量检测', '肾脏超声检查', '必要时肾活检评估'],
      riskScore: 72,
    },
    {
      reportNo: 'LR-20260415-003', testProject: '血常规', reportDate: '2026-04-15',
      items: [
        { name: '白细胞(WBC)', value: '7.2', unit: '×10⁹/L', refRange: '3.5-9.5', status: 'normal' },
        { name: '血红蛋白(HGB)', value: '118', unit: 'g/L', refRange: '130-175', status: 'low' },
        { name: '血小板(PLT)', value: '210', unit: '×10⁹/L', refRange: '125-350', status: 'normal' },
      ],
      aiSummary: '血红蛋白偏低，轻度贫血，可能与肾功能不全相关（肾性贫血）。建议查促红细胞生成素(EPO)及铁代谢指标。',
      aiFindings: ['HGB 118g/L，轻度贫血', '白细胞和血小板正常'],
      aiSuggestions: ['查EPO水平及铁代谢', '评估是否需要EPO替代治疗'],
      riskScore: 45,
    },
  ],
  P20260401002: [
    {
      reportNo: 'LR-20260419-011', testProject: '血气分析', reportDate: '2026-04-19',
      items: [
        { name: 'pH', value: '7.48', unit: '', refRange: '7.35-7.45', status: 'high' },
        { name: 'PaCO2', value: '30', unit: 'mmHg', refRange: '35-45', status: 'low' },
        { name: 'PaO2', value: '75', unit: 'mmHg', refRange: '80-100', status: 'low' },
        { name: 'HCO3-', value: '22', unit: 'mmol/L', refRange: '22-27', status: 'normal' },
      ],
      aiSummary: 'pH偏碱，PaCO2下降，符合呼吸性碱中毒表现。PaO2下降提示低氧血症，需评估肺通气换气功能。',
      aiFindings: ['呼吸性碱中毒', 'PaO2 75mmHg，低氧血症', 'HCO3-正常，尚未代偿'],
      aiSuggestions: ['评估过度通气原因', '必要时吸氧治疗', '完善肺功能检查'],
      riskScore: 62,
    },
  ],
};

// Generate default reports for patients without specific data
function getReports(pid: string) {
  if (reportsByPatient[pid]) return reportsByPatient[pid];
  return [{
    reportNo: `LR-${pid.slice(-3)}-001`, testProject: '血常规', reportDate: '2026-04-20',
    items: [
      { name: '白细胞(WBC)', value: '6.8', unit: '×10⁹/L', refRange: '3.5-9.5', status: 'normal' as const },
      { name: '血红蛋白(HGB)', value: '142', unit: 'g/L', refRange: '130-175', status: 'normal' as const },
      { name: '血小板(PLT)', value: '198', unit: '×10⁹/L', refRange: '125-350', status: 'normal' as const },
    ],
    aiSummary: '血常规各项指标均在正常范围内，未见明显异常。',
    aiFindings: ['各项指标正常'],
    aiSuggestions: ['定期体检复查即可'],
    riskScore: 15,
  }];
}

function AiInterpretBlock({ report, patient, patientId }: {
  report: { testProject: string; items: { name: string; value: string; unit: string; refRange: string; status: string }[] };
  patient: { name: string; gender: string; age: number; department: string };
  patientId: string;
}) {
  const [expanded, setExpanded] = useState(false);
  const [loading, setLoading] = useState(false);
  const [content, setContent] = useState('');
  const abortRef = useRef<AbortController | null>(null);

  const handleExpand = async () => {
    if (expanded) {
      setExpanded(false);
      return;
    }
    setExpanded(true);
    if (content) return; // already generated

    setLoading(true);
    const controller = new AbortController();
    abortRef.current = controller;

    const patientContext = [
      `患者：${patient.name}，${patient.gender}，${patient.age}岁，${patient.department}`,
      `检验项目：${report.testProject}`,
      `检验结果：${report.items.map((i) => `${i.name}=${i.value}${i.unit}(${i.status === 'normal' ? '正常' : i.status === 'high' ? '偏高' : '偏低'},参考${i.refRange})`).join('；')}`,
    ].join('\n');

    try {
      const res = await fetch('/api/report-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'interpret',
          messages: [{ role: 'user', content: '请对该检验报告进行智能解读，包含：综合摘要、关键发现、风险评估和处置建议。' }],
          patientContext,
        }),
        signal: controller.signal,
      });

      if (!res.ok) {
        setContent('服务暂时不可用，请稍后重试。');
        setLoading(false);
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
              setContent(accumulated);
            }
          } catch {}
        }
      }
    } catch (err: unknown) {
      if (err instanceof Error && err.name !== 'AbortError') {
        setContent('请求失败，请重试。');
      }
    } finally {
      setLoading(false);
      abortRef.current = null;
    }
  };

  return (
    <div className="rounded-lg border border-blue-100 overflow-hidden">
      {/* Toggle button */}
      <button
        onClick={handleExpand}
        className="w-full flex items-center justify-between px-4 py-3 bg-gradient-to-r from-blue-50 to-indigo-50 hover:from-blue-100 hover:to-indigo-100 transition-colors"
      >
        <div className="flex items-center gap-2">
          <Brain size={16} className="text-[#1677FF]" />
          <span className="text-sm font-semibold text-[#1677FF]">AI智能解读</span>
          <Sparkles size={12} className="text-[#1677FF]" />
        </div>
        <div className="flex items-center gap-2">
          {loading && <Loader2 size={14} className="text-[#1677FF] animate-spin" />}
          <ChevronDown size={16} className={`text-[#1677FF] transition-transform ${expanded ? 'rotate-180' : ''}`} />
        </div>
      </button>

      {/* Expandable content */}
      {expanded && (
        <div className="px-4 py-3 bg-gradient-to-r from-blue-50/50 to-indigo-50/50 space-y-2">
          {content ? (
            <div className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">
              {content}
              {loading && <span className="inline-block w-1.5 h-3.5 bg-blue-400 ml-0.5 animate-pulse rounded-sm" />}
            </div>
          ) : loading ? (
            <div className="flex items-center gap-2 py-4 justify-center text-xs text-slate-400">
              <Loader2 size={14} className="animate-spin" />
              <span>AI正在分析检验数据...</span>
            </div>
          ) : null}

          <div className="flex items-start gap-1.5 text-xs text-amber-600 bg-amber-50 rounded-lg p-2 border border-amber-100 mt-2">
            <Info size={13} className="mt-0.5 shrink-0" />
            以上分析由AI自动生成，仅供临床参考。
          </div>
        </div>
      )}
    </div>
  );
}

export default function PatientDetailPage({ params }: { params: Promise<{ patientId: string }> }) {
  const { patientId } = use(params);
  const patient = aiInterpretPatientsById[patientId];
  const reports = getReports(patientId);

  if (!patient) {
    return (
      <div className="p-6">
        <Link href="/smart-lab/ai-interpret" className="inline-flex items-center gap-1.5 text-sm text-[#1677FF] hover:text-[#4096ff] mb-4">
          <ArrowLeft size={16} /> 返回列表
        </Link>
        <div className="flex flex-col items-center justify-center py-20 text-slate-400">
          <User size={48} className="mb-3 stroke-[1.2]" />
          <p>未找到患者信息</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Link href="/smart-lab/ai-interpret" className="inline-flex items-center gap-1.5 text-sm text-[#1677FF] hover:text-[#4096ff]">
          <ArrowLeft size={16} /> 返回报告列表
        </Link>
        <div className="flex items-center gap-2">
          <button className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 text-sm text-slate-600 hover:bg-slate-50 transition">
            <Star size={15} /> 收藏
          </button>
          <button className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 text-sm text-slate-600 hover:bg-slate-50 transition">
            <Printer size={15} /> 打印
          </button>
        </div>
      </div>

      {/* Patient Info */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-full bg-[#1677FF]/10 flex items-center justify-center">
            <User size={24} className="text-[#1677FF]" />
          </div>
          <div>
            <h1 className="text-lg font-semibold text-slate-800">{patient.name}</h1>
            <p className="text-sm text-slate-500">{patientId}</p>
          </div>
        </div>
        <div className="grid grid-cols-5 gap-4 text-sm">
          <div><span className="text-slate-400">性别：</span><span className="text-slate-700">{patient.gender}</span></div>
          <div><span className="text-slate-400">年龄：</span><span className="text-slate-700">{patient.age}岁</span></div>
          <div><span className="text-slate-400">科室：</span><span className="text-slate-700">{patient.department}</span></div>
          <div><span className="text-slate-400">医生：</span><span className="text-slate-700">{patient.doctor}</span></div>
          <div><span className="text-slate-400">报告数：</span><span className="text-slate-700 font-medium">{patient.reportCount}份</span></div>
        </div>
      </div>

      {/* Reports */}
      {reports.map((report, idx) => (
        <div key={report.reportNo} className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          {/* Report Header */}
          <div className="flex items-center justify-between px-5 py-3 bg-slate-50 border-b border-slate-200">
            <div className="flex items-center gap-3">
              <FileText size={16} className="text-[#1677FF]" />
              <span className="text-sm font-medium text-slate-800">{report.testProject}</span>
              <span className="text-xs text-slate-400">{report.reportNo}</span>
            </div>
            <span className="text-xs text-slate-500">{report.reportDate}</span>
          </div>

          <div className="p-5 space-y-4">
            {/* Test Results */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Activity size={15} className="text-slate-500" />
                <span className="text-sm font-medium text-slate-700">检验结果</span>
              </div>
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-100">
                    <th className="text-left py-1.5 text-xs font-medium text-slate-500">项目</th>
                    <th className="text-right py-1.5 text-xs font-medium text-slate-500">结果</th>
                    <th className="text-left py-1.5 pl-2 text-xs font-medium text-slate-500">单位</th>
                    <th className="text-left py-1.5 text-xs font-medium text-slate-500">参考范围</th>
                  </tr>
                </thead>
                <tbody>
                  {report.items.map((item, i) => (
                    <tr key={i} className="border-b border-slate-50">
                      <td className="py-2 text-slate-700">{item.name}</td>
                      <td className={`py-2 text-right font-medium ${item.status === 'high' ? 'text-[#FF4D4F]' : item.status === 'low' ? 'text-[#1677FF]' : 'text-slate-800'}`}>
                        {item.value}
                        {item.status !== 'normal' && <span className="ml-1 text-xs">{item.status === 'high' ? '↑' : '↓'}</span>}
                      </td>
                      <td className="py-2 pl-2 text-slate-500">{item.unit}</td>
                      <td className="py-2 text-slate-400">{item.refRange}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* AI Interpretation - click to expand */}
            <AiInterpretBlock report={report} patient={patient} patientId={patientId} />
          </div>
        </div>
      ))}
    </div>
  );
}
