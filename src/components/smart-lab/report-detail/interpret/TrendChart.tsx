'use client';

import { useState } from 'react';
import { ChevronDown, Check } from 'lucide-react';

interface TrendItem {
  name: string;
  category: string;
  history: { date: string; value: number }[];
}

interface TrendChartProps {
  items: TrendItem[];
  selectedItemNames?: string[];
  onSelectionChange?: (names: string[]) => void;
}

const COLORS = ['#1677FF', '#52C41A', '#FAAD14', '#FF4D4F', '#722ED1'];

export default function TrendChart({ items, selectedItemNames, onSelectionChange }: TrendChartProps) {
  const [internalSelected, setInternalSelected] = useState<string[]>([items[0]?.name || '']);
  const [selectOpen, setSelectOpen] = useState(false);

  // Use external selection if provided, otherwise internal
  const selectedItems = selectedItemNames || internalSelected;
  const setSelectedItems = (names: string[]) => {
    if (onSelectionChange) {
      onSelectionChange(names);
    } else {
      setInternalSelected(names);
    }
  };

  const toggleItem = (name: string) => {
    const next = selectedItems.includes(name)
      ? selectedItems.filter((n) => n !== name)
      : [...selectedItems, name];
    setSelectedItems(next);
  };

  const selectedData = items.filter((item) => selectedItems.includes(item.name));
  const rawMax = Math.max(...selectedData.flatMap((d) => d.history.map((h) => h.value)), 0);
  // Use a ceiling that makes small values more visible (max of actual max or min 10, with some headroom)
  const maxValue = rawMax === 0 ? 10 : Math.max(rawMax * 1.3, rawMax + 2);
  const allDates = [...new Set(selectedData.flatMap((d) => d.history.map((h) => h.date)))].sort();

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="px-3 py-2 bg-slate-50 border-b border-slate-200">
        <h3 className="text-xs font-semibold text-slate-800">检验项目趋势图</h3>
      </div>

      <div className="p-3">
        {/* Item Selector */}
        <div className="relative mb-3">
          <button
            onClick={() => setSelectOpen(!selectOpen)}
            className="flex items-center justify-between w-full px-2.5 py-1.5 border border-slate-200 rounded-lg text-xs hover:border-[#1677FF] transition-colors"
          >
            <span className="text-slate-600">已选择 {selectedItems.length} 项</span>
            <ChevronDown
              className={`w-3 h-3 text-slate-400 transition-transform ${selectOpen ? 'rotate-180' : ''}`}
            />
          </button>

          {selectOpen && (
            <div className="absolute z-10 top-full left-0 right-0 mt-1 bg-white border border-slate-200 rounded-lg shadow-lg">
              <div className="p-1.5 border-b border-slate-100">
                <button
                  onClick={() => setSelectedItems(items.map((i) => i.name))}
                  className="flex items-center gap-1.5 w-full px-2 py-1 text-xs text-slate-600 hover:bg-slate-50 rounded"
                >
                  <Check className="w-3 h-3" />
                  <span>全选</span>
                </button>
              </div>
              <div className="p-1.5 max-h-40 overflow-y-auto space-y-0.5">
                {items.map((item, idx) => (
                  <button
                    key={item.name}
                    onClick={() => toggleItem(item.name)}
                    className={`flex items-center gap-1.5 w-full px-2 py-1 text-xs rounded transition-colors ${
                      selectedItems.includes(item.name)
                        ? 'bg-blue-50 text-blue-600'
                        : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <div
                      className="w-2.5 h-2.5 rounded-sm border"
                      style={{
                        borderColor: selectedItems.includes(item.name)
                          ? COLORS[idx % COLORS.length]
                          : '#ccc',
                        backgroundColor: selectedItems.includes(item.name)
                          ? COLORS[idx % COLORS.length]
                          : 'transparent',
                      }}
                    />
                    <span>{item.name}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Chart */}
        {selectedData.length > 0 ? (
          <div className="border border-slate-200 rounded-lg p-3">
            <div className="flex">
              <div
                className="flex flex-col justify-between text-[10px] text-slate-400 pr-2 text-right"
                style={{ height: '80px' }}
              >
                <span>{maxValue.toFixed(1)}</span>
                <span>{(maxValue * 0.67).toFixed(1)}</span>
                <span>{(maxValue * 0.33).toFixed(1)}</span>
                <span>0</span>
              </div>
              <div className="flex-1">
                <div className="relative h-20 border-l border-b border-slate-200">
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="absolute left-0 right-0 border-t border-slate-100"
                      style={{ bottom: `${(i / 4) * 100}%` }}
                    />
                  ))}
                  <div className="absolute inset-0 flex items-end">
                    {allDates.map((date, dateIdx) => (
                      <div key={dateIdx} className="flex-1 flex items-end justify-center gap-0.5">
                        {selectedData.map((item, itemIdx) => {
                          const point = item.history.find((h) => h.date === date);
                          if (!point) return null;
                          const height = (point.value / maxValue) * 100;
                          return (
                            <div
                              key={item.name}
                              className="w-3 rounded-t"
                              style={{
                                height: `${height}%`,
                                backgroundColor: COLORS[itemIdx % COLORS.length],
                                minHeight: '3px',
                              }}
                              title={`${item.name}: ${point.value}`}
                            />
                          );
                        })}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex pt-1.5">
                  {allDates.map((date, idx) => (
                    <div key={idx} className="flex-1 text-center text-[10px] text-slate-400">
                      {date.slice(5)}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mt-2 pt-2 border-t border-slate-100">
              {selectedData.map((item, idx) => (
                <div key={item.name} className="flex items-center gap-1">
                  <div
                    className="w-2 h-2 rounded-sm"
                    style={{ backgroundColor: COLORS[idx % COLORS.length] }}
                  />
                  <span className="text-[10px] text-slate-600">{item.name}</span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center py-6 text-slate-400 text-xs">请选择要查看趋势的检验项目</div>
        )}
      </div>

      <div className="px-3 py-2 border-t border-slate-100 flex items-center justify-between">
        <span className="text-[10px] text-slate-400">看趋势</span>
        <button className="text-[10px] text-[#1677FF] hover:text-[#4096ff] transition-colors">
          反馈
        </button>
      </div>
    </div>
  );
}
