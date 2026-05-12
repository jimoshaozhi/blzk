'use client';

import { ArrowLeft } from 'lucide-react';

export default function PageHeader() {
  return (
    <div className="bg-white border-b border-slate-200">
      <div className="px-4 py-2">
        <button
          onClick={() => window.history.back()}
          className="flex items-center gap-1 text-xs text-slate-500 hover:text-[#1677FF] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>返回</span>
        </button>
      </div>
    </div>
  );
}
