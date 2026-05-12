'use client';

import { AlertCircle, Info, Clock } from 'lucide-react';
import { specialtyTabsData } from '@/lib/mock-report-data';

interface BloodGasEvent {
  date: string;
  time: string;
  ph: string;
  pao2: string;
  paco2: string;
  hco3: string;
  be: string;
  sao2: string;
  interpretation: string;
}

const bloodGasTimeline: BloodGasEvent[] = [
  {
    date: '2026/01/09', time: '08:30',
    ph: '7.38', pao2: '72', paco2: '36', hco3: '21.5', be: '-2.8', sao2: '94%',
    interpretation: 'pH正常低限，PaO₂轻度降低，提示轻度低氧血症。代谢性酸中毒趋势（BE偏低）。',
  },
  {
    date: '2026/01/06', time: '14:20',
    ph: '7.41', pao2: '78', paco2: '38', hco3: '23.2', be: '-1.2', sao2: '96%',
    interpretation: 'pH正常，氧合尚可。各指标在正常范围内。',
  },
  {
    date: '2025/12/29', time: '10:15',
    ph: '7.35', pao2: '65', paco2: '42', hco3: '22.0', be: '-3.5', sao2: '92%',
    interpretation: 'pH正常低限，PaO₂降低（低氧血症），PaCO₂正常高限。提示I型呼吸衰竭前期，建议密切监测。',
  },
  {
    date: '2025/12/28', time: '06:45',
    ph: '7.33', pao2: '58', paco2: '44', hco3: '21.0', be: '-4.2', sao2: '89%',
    interpretation: '酸中毒倾向，PaO₂明显降低，SaO₂<90%。低氧血症，建议氧疗并查找原因。',
  },
];

const PARAM_LABELS = [
  { key: 'ph', label: 'pH', ref: '7.35-7.45' },
  { key: 'pao2', label: 'PaO₂ (mmHg)', ref: '80-100' },
  { key: 'paco2', label: 'PaCO₂ (mmHg)', ref: '35-45' },
  { key: 'hco3', label: 'HCO₃⁻ (mmol/L)', ref: '22-26' },
  { key: 'be', label: 'BE (mmol/L)', ref: '-3~+3' },
  { key: 'sao2', label: 'SaO₂', ref: '95-100%' },
];

export default function BloodGasView() {
  const data = specialtyTabsData['bloodgas'];

  return (
    <div className="space-y-4">
      {/* Status card */}
      <div className="bg-amber-50 rounded-xl border border-amber-200 shadow-sm p-4">
        <div className="flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
          <div>
            <h3 className="text-sm font-semibold text-slate-800 mb-1">{data.name}</h3>
            <p className="text-xs text-slate-600">{data.description}</p>
            <p className="mt-1 text-xs text-amber-700 font-medium">触发原因：{data.triggerReason}</p>
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4">
        <div className="flex items-center gap-2 mb-4">
          <Clock className="w-4 h-4 text-[#1677FF]" />
          <h4 className="text-sm font-semibold text-slate-800">血气分析时间轴</h4>
        </div>

        <div className="relative pl-6">
          {/* Vertical line */}
          <div className="absolute left-[9px] top-2 bottom-2 w-px bg-slate-200" />

          <div className="space-y-6">
            {bloodGasTimeline.map((event, idx) => (
              <div key={idx} className="relative">
                {/* Dot */}
                <div className={`absolute -left-6 top-1 w-[11px] h-[11px] rounded-full border-2 ${
                  idx === 0 ? 'border-[#1677FF] bg-[#1677FF]' : 'border-[#1677FF] bg-white'
                }`} />

                <div className={`rounded-lg border p-3 ${idx === 0 ? 'border-blue-200 bg-blue-50/30' : 'border-slate-100 bg-slate-50'}`}>
                  {/* Header */}
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs font-semibold text-slate-800">{event.date}</span>
                    <span className="text-[11px] text-slate-500">{event.time}</span>
                    {idx === 0 && <span className="px-1.5 py-0.5 text-[10px] bg-[#1677FF] text-white rounded">最新</span>}
                  </div>

                  {/* Values grid */}
                  <div className="grid grid-cols-3 gap-x-4 gap-y-1.5 mb-2">
                    {PARAM_LABELS.map((param) => {
                      const val = event[param.key as keyof BloodGasEvent] as string;
                      return (
                        <div key={param.key} className="flex items-center justify-between">
                          <span className="text-[10px] text-slate-500">{param.label}</span>
                          <span className="text-[11px] font-medium text-slate-800">{val}</span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Interpretation */}
                  <p className="text-[11px] text-slate-600 leading-relaxed border-t border-slate-100 pt-2 mt-1">
                    {event.interpretation}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Introduction */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4">
        <div className="flex items-start gap-2 mb-2">
          <Info className="w-4 h-4 text-[#1677FF] shrink-0 mt-0.5" />
          <h4 className="text-xs font-semibold text-slate-800">模块介绍</h4>
        </div>
        <p className="text-xs text-slate-600 leading-relaxed pl-6">{data.introduction}</p>
      </div>
    </div>
  );
}
