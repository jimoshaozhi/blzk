'use client';

import { Bot, FileSearch, Star, History, Sparkles } from 'lucide-react';

interface ActionBarProps {
  onChat?: () => void;
  onAnalysis?: () => void;
  onCollect?: () => void;
  onHistory?: () => void;
  isCollected?: boolean;
}

export default function ActionBar({
  onChat,
  onAnalysis,
  onCollect,
  onHistory,
  isCollected = false,
}: ActionBarProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {/* AI 功能按钮 - 统一紫蓝渐变发光风格 */}
      <button
        onClick={onChat}
        className="flex items-center gap-1.5 px-3.5 py-2 bg-gradient-to-r from-violet-500 to-blue-500 text-white rounded-lg text-xs font-medium shadow-[0_2px_12px_rgba(99,102,241,0.4)] hover:shadow-[0_4px_16px_rgba(99,102,241,0.5)] hover:from-violet-600 hover:to-blue-600 active:scale-[0.96] transition-all"
      >
        <Sparkles className="w-3.5 h-3.5" />
        <span>蚂蚁阿福</span>
      </button>

      <button
        onClick={onAnalysis}
        className="flex items-center gap-1.5 px-3.5 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg text-xs font-medium shadow-[0_2px_12px_rgba(59,130,246,0.4)] hover:shadow-[0_4px_16px_rgba(59,130,246,0.5)] hover:from-blue-600 hover:to-cyan-600 active:scale-[0.96] transition-all"
      >
        <FileSearch className="w-3.5 h-3.5" />
        <span>综合分析</span>
      </button>

      {/* 普通功能按钮 */}
      <button
        onClick={onCollect}
        className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border active:scale-[0.96] transition-all ${
          isCollected
            ? 'bg-amber-50 border-amber-200 text-amber-600 shadow-sm'
            : 'bg-white border-slate-200 text-slate-600 hover:border-amber-300 hover:text-amber-500'
        }`}
      >
        <Star className={`w-3.5 h-3.5 ${isCollected ? 'fill-amber-500' : ''}`} />
        <span>{isCollected ? '已收藏' : '收藏'}</span>
      </button>

      <button
        onClick={onHistory}
        className="flex items-center gap-1.5 px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs text-slate-600 hover:border-[#1677FF] hover:text-[#1677FF] active:scale-[0.96] transition-all"
      >
        <History className="w-3.5 h-3.5" />
        <span>院内历史诊断</span>
      </button>
    </div>
  );
}
