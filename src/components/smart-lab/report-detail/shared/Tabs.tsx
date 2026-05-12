'use client';

interface TabsProps {
  tabs: string[];
  active: string;
  onChange: (tab: string) => void;
  className?: string;
}

export default function Tabs({ tabs, active, onChange, className = '' }: TabsProps) {
  return (
    <div className={`flex items-center gap-0.5 border-b border-slate-100 overflow-x-auto ${className}`}>
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => onChange(tab)}
          className={`px-2.5 py-1.5 text-[11px] font-medium border-b-2 transition-all whitespace-nowrap active:scale-[0.95] ${
            active === tab
              ? 'border-[#1677FF] text-[#1677FF] font-semibold'
              : 'border-transparent text-slate-500 hover:text-slate-700 hover:bg-slate-50 rounded-t'
          }`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}
