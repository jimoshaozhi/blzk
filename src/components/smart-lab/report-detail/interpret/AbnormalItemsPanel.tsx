'use client';

import { AlertTriangle, Info } from 'lucide-react';
import { AbnormalItem } from '@/lib/mock-report-data';

interface AbnormalItemsPanelProps {
  items: AbnormalItem[];
}

export default function AbnormalItemsPanel({ items }: AbnormalItemsPanelProps) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="px-3 py-2 bg-slate-50 border-b border-slate-200">
        <h3 className="text-xs font-semibold text-slate-800">还需关注的项目</h3>
      </div>

      <div className="p-3">
        <div className="flex items-start gap-2 p-2 bg-amber-50 rounded-lg border border-amber-100 mb-3">
          <Info className="w-3 h-3 text-amber-500 mt-0.5 shrink-0" />
          <p className="text-[10px] text-amber-700">
            鉴于检验指标临床意义的复杂性，如下异常指标对疾病的意义较为复杂，请阅读项目知识百科，以促进对结果的理解。
          </p>
        </div>

        <div className="space-y-1.5 max-h-44 overflow-y-auto">
          {items.map((item, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between p-2 rounded-lg border border-slate-100 hover:border-slate-200 transition-colors"
            >
              <div className="flex items-center gap-1.5">
                <AlertTriangle className="w-3 h-3 text-amber-500" />
                <span className="text-xs text-slate-700">{item.name}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium text-slate-800">{item.value}</span>
                {item.hint && (
                  <span className="text-[10px] text-slate-400 max-w-32 truncate">{item.hint}</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
