'use client';

import { useState, Fragment } from 'react';
import { ChevronDown } from 'lucide-react';
import { TestResult } from '@/lib/mock-report-data';

interface DiagnosisBasisTableProps {
  results: TestResult[];
  selectedItemNames?: string[];
  onItemClick?: (itemName: string) => void;
}

type GroupBy = 'none' | 'specimen' | 'status';

const STATUS_COLORS = { normal: 'text-green-600', high: 'text-red-600', low: 'text-blue-600' };
const STATUS_LABELS = { normal: '正常', high: '偏高', low: '偏低' };
const SPECIMEN_COLORS: Record<string, string> = {
  全血: 'bg-red-50 text-red-600 border-red-200',
  血清: 'bg-purple-50 text-purple-600 border-purple-200',
  动脉血: 'bg-blue-50 text-blue-600 border-blue-200',
  尿液: 'bg-amber-50 text-amber-600 border-amber-200',
  粪便: 'bg-green-50 text-green-600 border-green-200',
};

export default function DiagnosisBasisTable({ results, selectedItemNames = [], onItemClick }: DiagnosisBasisTableProps) {
  const [groupBy, setGroupBy] = useState<GroupBy>('none');
  const [showAll, setShowAll] = useState(false);

  const displayedResults = showAll ? results : results.slice(0, 10);

  const groupedResults =
    groupBy === 'none'
      ? null
      : results.reduce(
          (acc, r) => {
            const key = groupBy === 'specimen' ? r.specimen : r.status;
            if (!acc[key]) acc[key] = [];
            acc[key].push(r);
            return acc;
          },
          {} as Record<string, TestResult[]>,
        );

  const renderRow = (item: TestResult, idx: number, keyPrefix = '') => {
    const isSelected = selectedItemNames.includes(item.itemName);
    return (
      <tr
        key={`${keyPrefix}${idx}`}
        className={`border-b border-slate-50 cursor-pointer transition-colors ${isSelected ? 'bg-blue-50' : 'hover:bg-slate-50'}`}
        onClick={() => onItemClick?.(item.itemName)}
      >
        <td className="px-2 py-1.5">
          <span
            className={`inline-block px-1.5 py-0.5 text-[10px] rounded border ${
              SPECIMEN_COLORS[item.specimen] || 'bg-slate-50 text-slate-600 border-slate-200'
            }`}
          >
            {item.specimen}
          </span>
        </td>
        <td className="px-2 py-1.5 text-[11px] text-slate-700">{item.itemName}</td>
        <td className={`px-2 py-1.5 text-right font-medium text-[11px] ${STATUS_COLORS[item.status]}`}>
          {item.value}
          {item.status !== 'normal' && (
            <span className="ml-0.5 text-[10px]">{item.status === 'high' ? '↑' : '↓'}</span>
          )}
        </td>
        <td className="px-2 py-1.5 text-[11px] text-slate-500">{item.unit}</td>
        <td className="px-2 py-1.5 text-[11px] text-slate-400">{item.refRange}</td>
        <td className="px-2 py-1.5 text-[11px] text-slate-500">{item.date}</td>
      </tr>
    );
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="px-3 py-2 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
        <h3 className="text-xs font-semibold text-slate-800">检验诊断依据</h3>
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-slate-500">分组:</span>
          <select
            value={groupBy}
            onChange={(e) => setGroupBy(e.target.value as GroupBy)}
            className="text-[10px] border border-slate-200 rounded px-1.5 py-0.5 bg-white focus:outline-none focus:border-[#1677FF]"
          >
            <option value="none">不分组</option>
            <option value="specimen">按标本</option>
            <option value="status">按状态</option>
          </select>
        </div>
      </div>

      <div className={`overflow-x-auto ${showAll ? '' : 'max-h-72'} overflow-y-auto`}>
        <table className="w-full text-xs">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-[10px]">
              <th className="px-2 py-1.5 text-left font-medium text-slate-500">标本</th>
              <th className="px-2 py-1.5 text-left font-medium text-slate-500">检验名称</th>
              <th className="px-2 py-1.5 text-right font-medium text-slate-500">结果</th>
              <th className="px-2 py-1.5 text-left font-medium text-slate-500">单位</th>
              <th className="px-2 py-1.5 text-left font-medium text-slate-500">参考值</th>
              <th className="px-2 py-1.5 text-left font-medium text-slate-500">日期</th>
            </tr>
          </thead>
          <tbody>
            {groupedResults
              ? Object.entries(groupedResults).map(([key, items]) => (
                  <Fragment key={key}>
                    <tr className="bg-slate-100">
                      <td colSpan={6} className="px-2 py-1.5 text-[10px] font-semibold text-slate-600">
                        {groupBy === 'status' ? STATUS_LABELS[key as keyof typeof STATUS_LABELS] : key}
                      </td>
                    </tr>
                    {items.map((item, idx) => renderRow(item, idx, key))}
                  </Fragment>
                ))
              : displayedResults.map((item, idx) => renderRow(item, idx))}
          </tbody>
        </table>
      </div>

      {results.length > 10 && (
        <div className="px-3 py-2 border-t border-slate-100">
          <button
            onClick={() => setShowAll(!showAll)}
            className="flex items-center gap-1 text-xs text-[#1677FF] hover:text-[#4096ff] transition-colors"
          >
            <ChevronDown className={`w-3 h-3 transition-transform ${showAll ? 'rotate-180' : ''}`} />
            {showAll ? '收起' : `展开全部 ${results.length} 项`}
          </button>
        </div>
      )}
    </div>
  );
}
