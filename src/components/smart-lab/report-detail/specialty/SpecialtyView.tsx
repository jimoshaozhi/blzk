'use client';

import { AlertCircle, CheckCircle2, Info } from 'lucide-react';
import { SpecialtyTabData } from '@/lib/mock-report-data';

interface SpecialtyViewProps {
  data: SpecialtyTabData;
}

export default function SpecialtyView({ data }: SpecialtyViewProps) {
  return (
    <div className="space-y-4">
      {/* Status card */}
      <div className={`rounded-xl border shadow-sm p-4 ${
        data.triggered
          ? 'bg-amber-50 border-amber-200'
          : 'bg-white border-slate-200'
      }`}>
        <div className="flex items-start gap-3">
          {data.triggered ? (
            <AlertCircle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
          ) : (
            <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
          )}
          <div>
            <h3 className="text-sm font-semibold text-slate-800 mb-1">{data.name}</h3>
            <p className="text-xs text-slate-600">{data.description}</p>
            {data.triggered ? (
              <p className="mt-1 text-xs text-amber-700 font-medium">触发原因：{data.triggerReason}</p>
            ) : (
              <p className="mt-1 text-xs text-green-700">当前检验指标未触发此评估模块</p>
            )}
          </div>
        </div>
      </div>

      {/* Relevant indicators */}
      {data.relevantIndicators.length > 0 && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-3">
          <h4 className="text-xs font-semibold text-slate-800 mb-2">相关指标</h4>
          <div className="space-y-1.5">
            {data.relevantIndicators.map((ind, idx) => (
              <div key={idx} className="flex items-center justify-between p-2 rounded-lg bg-slate-50">
                <span className="text-xs text-slate-700">{ind.name}</span>
                <span className={`text-xs font-medium ${
                  ind.status === 'high' ? 'text-red-600' : ind.status === 'low' ? 'text-blue-600' : 'text-green-600'
                }`}>
                  {ind.value}
                  {ind.status !== 'normal' && <span className="ml-0.5">{ind.status === 'high' ? '↑' : '↓'}</span>}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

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
