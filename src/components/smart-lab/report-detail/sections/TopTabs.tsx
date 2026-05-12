'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { ChevronDown } from 'lucide-react';

const MAIN_TABS = [
  { id: 'interpret', label: '解读' },
  { id: 'report', label: '报告单' },
  { id: 'knowledge', label: '知识' },
  { id: 'grace', label: 'Grace评分' },
  { id: 'adrenal', label: '肾上腺皮质' },
  { id: 'bloodgas', label: '血气分析' },
  { id: 'ckd', label: 'CKD分期' },
];

const MORE_TABS = [
  { id: 'gastric', label: '胃功能综合分析' },
  { id: 'light', label: 'Light鉴别' },
  { id: 'thyroid-med', label: '甲状腺用药随访' },
  { id: 'aldosterone', label: '原发性醛固酮' },
  { id: 'covid', label: '新冠分型诊治辅助' },
  { id: 'thyroid-func', label: '甲状腺功能辅助' },
];

const ALL_TAB_IDS = [...MAIN_TABS, ...MORE_TABS].map((t) => t.id);

export default function TopTabs() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const rawTab = searchParams.get('tab') || 'interpret';
  const activeTab = ALL_TAB_IDS.includes(rawTab) ? rawTab : 'interpret';

  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const navigate = (tabId: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('tab', tabId);
    router.replace(`?${params.toString()}`);
    setMoreOpen(false);
  };

  const isMoreActive = MORE_TABS.some((t) => t.id === activeTab);
  const moreActiveLabel = isMoreActive ? MORE_TABS.find((t) => t.id === activeTab)?.label : '更多';

  return (
    <div className="bg-white border-b border-slate-200 sticky top-0 z-10">
      {/* flex row: scrollable main tabs + pinned "更多" button */}
      <div className="flex items-stretch px-4">
        {/* scrollable tabs area */}
        <div className="overflow-x-auto flex-1">
          <div className="flex items-center min-w-max">
            {MAIN_TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => navigate(tab.id)}
                className={`px-3 py-2.5 text-xs font-medium border-b-2 transition-all whitespace-nowrap active:scale-[0.96] ${
                  activeTab === tab.id
                    ? 'border-[#1677FF] text-[#1677FF] font-semibold'
                    : 'border-transparent text-slate-500 hover:text-slate-700 hover:bg-slate-50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* pinned "更多" — outside overflow container so dropdown is never clipped */}
        <div ref={moreRef} className="relative shrink-0">
          <button
            onClick={() => setMoreOpen((v) => !v)}
            className={`flex items-center gap-0.5 px-3 py-2.5 text-xs font-medium border-b-2 transition-colors whitespace-nowrap h-full ${
              isMoreActive
                ? 'border-[#1677FF] text-[#1677FF]'
                : 'border-transparent text-slate-500 hover:text-slate-700'
            }`}
          >
            {moreActiveLabel}
            <ChevronDown className={`w-3 h-3 transition-transform ${moreOpen ? 'rotate-180' : ''}`} />
          </button>

          {moreOpen && (
            <div className="absolute top-full right-0 mt-0.5 bg-white border border-slate-200 rounded-lg shadow-lg py-1 min-w-40 z-20">
              {MORE_TABS.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => navigate(tab.id)}
                  className={`block w-full text-left px-3 py-2 text-xs transition-colors ${
                    activeTab === tab.id
                      ? 'bg-blue-50 text-[#1677FF]'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
