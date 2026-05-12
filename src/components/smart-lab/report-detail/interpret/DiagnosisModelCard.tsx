'use client';

import { useState } from 'react';
import { ChevronDown, Brain, Activity } from 'lucide-react';
import { DiagnosisModel } from '@/lib/mock-report-data';
import Tabs from '../shared/Tabs';
import RiskGauge from './RiskGauge';
import RiskTrendChart from './RiskTrendChart';

interface DiagnosisModelCardProps {
  models: DiagnosisModel[];
}

type SubTab = '诊断依据' | '疾病简介' | '常开检验' | '诊断标准和病情评估' | '临床表现' | '性能' | 'ROC曲线' | 'SHAP图';
const SUB_TABS: SubTab[] = ['诊断依据', '疾病简介', '常开检验', '诊断标准和病情评估', '临床表现', '性能', 'ROC曲线', 'SHAP图'];

function RocChart({ model }: { model: DiagnosisModel }) {
  const w = 200, h = 200;
  const pad = 28;
  const cW = w - pad * 2, cH = h - pad * 2;

  const pts = model.rocPoints.map((p) => ({
    x: pad + p.fpr * cW,
    y: pad + (1 - p.tpr) * cH,
  }));
  const line = pts.map((p) => `${p.x},${p.y}`).join(' ');
  const area = `M ${pad},${pad + cH} ${pts.map((p) => `L ${p.x},${p.y}`).join(' ')} L ${pad + cW},${pad + cH} Z`;

  return (
    <div className="flex flex-col items-center py-3">
      <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="w-full max-w-[200px]">
        {/* Grid */}
        {[0, 0.25, 0.5, 0.75, 1].map((f) => (
          <g key={`g${f}`}>
            <line x1={pad} x2={pad + cW} y1={pad + cH * (1 - f)} y2={pad + cH * (1 - f)} stroke="#e2e8f0" strokeWidth="0.5" />
            <line x1={pad + cW * f} x2={pad + cW * f} y1={pad} y2={pad + cH} stroke="#e2e8f0" strokeWidth="0.5" />
            <text x={pad - 4} y={pad + cH * (1 - f) + 3} textAnchor="end" fill="#94a3b8" fontSize="8">{f.toFixed(1)}</text>
            <text x={pad + cW * f} y={pad + cH + 12} textAnchor="middle" fill="#94a3b8" fontSize="8">{f.toFixed(1)}</text>
          </g>
        ))}
        {/* Diagonal */}
        <line x1={pad} y1={pad + cH} x2={pad + cW} y2={pad} stroke="#cbd5e1" strokeWidth="1" strokeDasharray="4 2" />
        {/* Area */}
        <path d={area} fill="#1677FF" opacity="0.08" />
        {/* Curve */}
        <polyline points={line} fill="none" stroke="#1677FF" strokeWidth="2" strokeLinejoin="round" />
        {/* Current point */}
        <circle cx={pts[pts.length - 2]?.x} cy={pts[pts.length - 2]?.y} r="3" fill="white" stroke="#1677FF" strokeWidth="2" />
        {/* Labels */}
        <text x={w / 2} y={h - 2} textAnchor="middle" fill="#64748b" fontSize="9">FPR (1-特异性)</text>
        <text x={4} y={h / 2} textAnchor="middle" fill="#64748b" fontSize="9" transform={`rotate(-90 8 ${h / 2})`}>TPR (敏感性)</text>
      </svg>
      <p className="text-[10px] text-slate-500 mt-1">AUC = {model.performanceMetrics.auc.toFixed(3)}</p>
    </div>
  );
}

function ShapChart({ model }: { model: DiagnosisModel }) {
  const maxAbs = Math.max(...model.shapFeatures.map((f) => Math.abs(f.value)), 0.01);
  return (
    <div className="py-2 space-y-2">
      <h4 className="text-[11px] font-medium text-slate-600">特征重要性 (SHAP)</h4>
      {model.shapFeatures.map((feat) => {
        const pct = (Math.abs(feat.value) / maxAbs) * 100;
        const isPos = feat.value >= 0;
        return (
          <div key={feat.name} className="flex items-center gap-2">
            <span className="text-[10px] text-slate-600 w-24 truncate text-right">{feat.name}</span>
            <div className="flex-1 h-3 flex items-center">
              {/* center-aligned bar */}
              <div className="relative w-full h-full bg-slate-100 rounded-full overflow-hidden">
                {isPos ? (
                  <div
                    className="absolute left-1/2 top-0 h-full bg-red-400 rounded-r-full"
                    style={{ width: `${pct / 2}%` }}
                  />
                ) : (
                  <div
                    className="absolute top-0 h-full bg-blue-400 rounded-l-full"
                    style={{ width: `${pct / 2}%`, right: '50%' }}
                  />
                )}
                {/* Center line */}
                <div className="absolute left-1/2 top-0 w-px h-full bg-slate-300" />
              </div>
            </div>
            <span className={`text-[10px] w-10 text-right ${isPos ? 'text-red-500' : 'text-blue-500'}`}>
              {feat.value > 0 ? '+' : ''}{feat.value.toFixed(2)}
            </span>
          </div>
        );
      })}
      <div className="flex justify-between text-[9px] text-slate-400 px-[calc(6rem+8px)]">
        <span>← 降低风险</span>
        <span>增加风险 →</span>
      </div>
    </div>
  );
}

const COMMON_TESTS: Record<string, string[]> = {
  '感染辅助诊断模型': ['血常规', 'C反应蛋白(CRP)', '降钙素原(PCT)', '血培养', '尿常规', '痰培养+药敏', '血沉(ESR)', '白介素-6(IL-6)'],
  '细菌感染辅助诊断模型': ['血常规+分类', 'C反应蛋白(CRP)', '降钙素原(PCT)', '血培养(需氧+厌氧)', '痰培养+药敏', '尿培养+药敏', 'G试验/GM试验', '内毒素检测'],
  '尿路感染辅助诊断模型': ['尿常规', '尿培养+药敏', '尿沉渣镜检', '血常规', 'C反应蛋白(CRP)', '肾功能(肌酐/尿素氮)', '泌尿系B超', '中段尿细菌计数'],
  '贫血辅助诊断模型': ['血常规+网织红细胞', '铁代谢(血清铁/铁蛋白/TIBC)', '叶酸', '维生素B12', '促红细胞生成素(EPO)', '溶血全套(LDH/间接胆红素/触珠蛋白)', '外周血涂片', '骨髓穿刺(必要时)'],
  default: ['血常规', '生化全套', '尿常规', 'C反应蛋白', '凝血功能', '血沉'],
};

const DIAGNOSIS_CRITERIA: Record<string, { title: string; items: string[] }[]> = {
  '感染辅助诊断模型': [
    { title: '感染诊断标准', items: ['体温>38℃或<36℃', '白细胞>10×10⁹/L或<4×10⁹/L', 'CRP>10mg/L', 'PCT>0.5ng/mL提示细菌感染'] },
    { title: '病情严重程度评估', items: ['轻度：局部感染，生命体征稳定', '中度：全身炎症反应，SIRS 2-3项', '重度：脓毒症，器官功能障碍（SOFA≥2）', '危重：脓毒性休克，需血管活性药物'] },
  ],
  '细菌感染辅助诊断模型': [
    { title: '细菌感染诊断依据', items: ['临床感染症状+体征', '白细胞升高伴核左移', 'CRP显著升高(>40mg/L)', 'PCT>0.5ng/mL', '病原学培养阳性为确诊依据'] },
    { title: '感染部位评估', items: ['肺部：咳嗽咳痰+影像学浸润', '泌尿系：尿频尿急+尿白细胞升高', '腹腔：腹痛+腹膜刺激征', '血流：反复高热寒战+血培养阳性'] },
  ],
  '尿路感染辅助诊断模型': [
    { title: 'UTI诊断标准', items: ['尿白细胞>5/HPF', '中段尿培养菌落>10⁵CFU/mL', '亚硝酸盐阳性', '临床症状：尿频、尿急、尿痛'] },
    { title: '感染分级', items: ['单纯性下尿路感染：膀胱炎', '复杂性尿路感染：伴有解剖/功能异常', '上尿路感染：急性肾盂肾炎', '尿脓毒症：需紧急处理'] },
  ],
  '贫血辅助诊断模型': [
    { title: '贫血诊断标准(WHO)', items: ['成年男性 HGB<130g/L', '成年女性 HGB<120g/L', '孕妇 HGB<110g/L'] },
    { title: '贫血严重程度分级', items: ['轻度：HGB 90-120g/L（女）/ 90-130g/L（男）', '中度：HGB 60-90g/L', '重度：HGB 30-60g/L', '极重度：HGB<30g/L'] },
    { title: '形态学分类', items: ['小细胞低色素性(MCV<80fL)：缺铁性贫血', '正细胞正色素性(MCV 80-100fL)：慢性病贫血、肾性贫血', '大细胞性(MCV>100fL)：巨幼细胞性贫血'] },
  ],
  default: [
    { title: '一般诊断标准', items: ['临床症状和体征', '实验室检查异常', '影像学改变'] },
    { title: '病情评估', items: ['轻度', '中度', '重度'] },
  ],
};

function TabContent({ model, tab }: { model: DiagnosisModel; tab: SubTab }) {
  switch (tab) {
    case '诊断依据':
      return (
        <div className="space-y-3">
          <p className="text-xs text-slate-700 leading-relaxed">{model.diagnosisBasis}</p>
          <RiskTrendChart data={model.riskHistory} />
        </div>
      );
    case '疾病简介':
      return <p className="text-xs text-slate-700 leading-relaxed">{model.diseaseIntro}</p>;
    case '常开检验':
      return (
        <div className="space-y-2">
          <p className="text-[11px] text-slate-500 mb-2">该疾病常规开具的检验项目：</p>
          <div className="grid grid-cols-2 gap-2">
            {(COMMON_TESTS[model.name] || COMMON_TESTS['default']).map((item, i) => (
              <div key={i} className="flex items-center gap-2 px-2.5 py-1.5 bg-slate-50 rounded-lg border border-slate-100">
                <span className="w-1.5 h-1.5 rounded-full bg-[#1677FF] shrink-0" />
                <span className="text-[11px] text-slate-700">{item}</span>
              </div>
            ))}
          </div>
        </div>
      );
    case '诊断标准和病情评估':
      return (
        <div className="space-y-3">
          {(DIAGNOSIS_CRITERIA[model.name] || DIAGNOSIS_CRITERIA['default']).map((section, i) => (
            <div key={i}>
              <h4 className="text-[11px] font-semibold text-slate-800 mb-1">{section.title}</h4>
              <ul className="space-y-1">
                {section.items.map((item, j) => (
                  <li key={j} className="flex items-start gap-1.5 text-[11px] text-slate-600">
                    <span className="text-[#1677FF] mt-0.5 shrink-0">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      );
    case '临床表现':
      return <p className="text-xs text-slate-700 leading-relaxed">{model.clinicalFeatures}</p>;
    case '性能':
      return (
        <div className="space-y-3">
          <div className="grid grid-cols-4 gap-2">
            <div className="p-2 bg-blue-50 rounded-lg text-center">
              <div className="text-sm font-bold text-blue-600">{model.performanceMetrics.auc.toFixed(2)}</div>
              <div className="text-[10px] text-slate-500">AUC</div>
            </div>
            <div className="p-2 bg-indigo-50 rounded-lg text-center">
              <div className="text-sm font-bold text-indigo-600">{(model.performanceMetrics.accuracy * 100).toFixed(0)}%</div>
              <div className="text-[10px] text-slate-500">准确率</div>
            </div>
            <div className="p-2 bg-green-50 rounded-lg text-center">
              <div className="text-sm font-bold text-green-600">{(model.performanceMetrics.sensitivity * 100).toFixed(0)}%</div>
              <div className="text-[10px] text-slate-500">敏感性</div>
            </div>
            <div className="p-2 bg-amber-50 rounded-lg text-center">
              <div className="text-sm font-bold text-amber-600">{(model.performanceMetrics.specificity * 100).toFixed(0)}%</div>
              <div className="text-[10px] text-slate-500">特异性</div>
            </div>
          </div>
        </div>
      );
    case 'ROC曲线':
      return <RocChart model={model} />;
    case 'SHAP图':
      return <ShapChart model={model} />;
    default:
      return null;
  }
}

export default function DiagnosisModelCard({ models }: DiagnosisModelCardProps) {
  const [expandedModel, setExpandedModel] = useState<string | null>(models[0]?.name || null);
  const [activeTabs, setActiveTabs] = useState<Record<string, SubTab>>({
    [models[0]?.name || '']: '诊断依据',
  });

  const riskColorClass = (pct: number) =>
    pct >= 70 ? 'bg-red-100 text-red-600' : pct >= 40 ? 'bg-amber-100 text-amber-600' : 'bg-green-100 text-green-600';

  return (
    <div className="space-y-3">
      {models.map((model) => {
        const isExpanded = expandedModel === model.name;
        const activeTab = activeTabs[model.name] || '诊断依据';

        return (
          <div key={model.name} className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            {/* Header */}
            <button
              onClick={() => setExpandedModel(isExpanded ? null : model.name)}
              className="w-full flex items-center justify-between px-3 py-2.5 bg-gradient-to-r from-blue-50 to-indigo-50 hover:from-blue-100 hover:to-indigo-100 active:scale-[0.99] transition-all"
            >
              <div className="flex items-center gap-2">
                <Brain className="w-4 h-4 text-[#1677FF]" />
                <div className="text-left">
                  <h3 className="text-xs font-semibold text-slate-800">{model.name}</h3>
                  <p className="text-[10px] text-slate-500">本诊断由 {model.name} 提供</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${riskColorClass(model.riskPercent)}`}>
                  患病风险 {model.riskPercent}%
                </span>
                <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
              </div>
            </button>

            {/* Expanded content */}
            {isExpanded && (
              <div className="p-3">
                {/* Gauge + basic info row */}
                <div className="flex items-center gap-4 mb-3">
                  <div className="relative shrink-0">
                    <RiskGauge percent={model.riskPercent} size={80} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-slate-600 line-clamp-2">{model.diagnosisBasis.slice(0, 60)}...</p>
                  </div>
                </div>

                {/* Sub tabs */}
                <Tabs
                  tabs={SUB_TABS as unknown as string[]}
                  active={activeTab}
                  onChange={(tab) => setActiveTabs((prev) => ({ ...prev, [model.name]: tab as SubTab }))}
                  className="mb-3"
                />
                <TabContent model={model} tab={activeTab} />

                {/* Disclaimer */}
                <div className="flex items-start gap-1.5 mt-3 p-2 bg-slate-50 rounded-lg text-[10px] text-slate-500">
                  <Activity className="w-3 h-3 mt-0.5 shrink-0" />
                  <span>AI解读，仅供参考</span>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
