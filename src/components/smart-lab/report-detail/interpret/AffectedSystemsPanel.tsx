'use client';

import { useState } from 'react';
import { ChevronDown, AlertCircle } from 'lucide-react';
import { AffectedSystem } from '@/lib/mock-report-data';

interface AffectedSystemsPanelProps {
  systems: AffectedSystem[];
}

export default function AffectedSystemsPanel({ systems }: AffectedSystemsPanelProps) {
  const [expandedSystems, setExpandedSystems] = useState<Set<string>>(new Set());
  const [showBasis, setShowBasis] = useState(false);

  const totalDiagnoses = systems.reduce((sum, s) => sum + s.count, 0);

  const toggleBasis = () => {
    const next = !showBasis;
    setShowBasis(next);
    if (next) {
      // Expand all systems when showing basis
      setExpandedSystems(new Set(systems.map((s) => s.category)));
    }
  };

  const toggleSystem = (category: string) => {
    setExpandedSystems((prev) => {
      const next = new Set(prev);
      if (next.has(category)) {
        next.delete(category);
      } else {
        next.add(category);
      }
      return next;
    });
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="px-3 py-2 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
        <h3 className="text-xs font-semibold text-slate-800">
          可能受累系统
          <span className="ml-2 text-xs text-slate-500">({totalDiagnoses}项)</span>
        </h3>
        <button
          onClick={toggleBasis}
          className={`text-[10px] px-2 py-0.5 rounded-full border active:scale-[0.93] transition-all ${
            showBasis
              ? 'bg-[#1677FF] text-white border-[#1677FF] shadow-sm'
              : 'bg-white text-slate-500 border-slate-200 hover:border-[#1677FF] hover:text-[#1677FF]'
          }`}
        >
          依据
        </button>
      </div>

      <div className="divide-y divide-slate-100 max-h-80 overflow-y-auto">
        {systems.map((system) => {
          const isExpanded = expandedSystems.has(system.category);
          return (
            <div key={system.category}>
              <button
                onClick={() => toggleSystem(system.category)}
                className="w-full flex items-center justify-between px-3 py-2 hover:bg-slate-50 transition-colors text-left"
              >
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-700">{system.category}</span>
                  <span className="px-1.5 py-0.5 bg-[#1677FF]/10 text-[#1677FF] text-[10px] rounded-full">
                    {system.count}
                  </span>
                </div>
                <ChevronDown
                  className={`w-3 h-3 text-slate-400 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                />
              </button>

              {isExpanded && (
                <div className="px-3 pb-3 space-y-2">
                  {system.diagnoses.map((diag, idx) => (
                    <div
                      key={idx}
                      className={`p-2 rounded-lg border ${
                        diag.type === '依据'
                          ? 'bg-blue-50 border-blue-100'
                          : 'bg-amber-50 border-amber-100'
                      }`}
                    >
                      <div className="flex items-start gap-1.5">
                        <AlertCircle
                          className={`w-3 h-3 mt-0.5 shrink-0 ${
                            diag.type === '依据' ? 'text-blue-500' : 'text-amber-500'
                          }`}
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-1.5 mb-1">
                            <span
                              className={`text-[11px] font-medium ${
                                diag.type === '依据' ? 'text-blue-700' : 'text-amber-700'
                              }`}
                            >
                              {diag.type === '依据' ? '诊断' : '怀疑'}
                            </span>
                            <span className="text-xs text-slate-800 truncate">{diag.disease}</span>
                            {diag.modelSource && (
                              <span className="text-[10px] text-slate-400 shrink-0">
                                （{diag.modelSource}）
                              </span>
                            )}
                          </div>
                          {showBasis && diag.indicators.length > 0 && (
                            <div className="text-[10px] text-slate-500">
                              <span className="font-medium">指标:</span>{' '}
                              {diag.indicators.slice(0, 3).join('、')}
                              {diag.indicators.length > 3 && ` 等${diag.indicators.length}项`}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
