'use client';

import { Loader2, RefreshCw, Sparkles } from 'lucide-react';

interface LatestAnalysisCardProps {
  content: string;
  loading: boolean;
  error: string;
  updatedAt: number | null;
  onRefresh: () => void;
}

function formatUpdatedAt(updatedAt: number | null) {
  if (!updatedAt) return '当前显示默认分析结果';

  return `最近刷新于 ${new Intl.DateTimeFormat('zh-CN', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(updatedAt)}`;
}

export default function LatestAnalysisCard({
  content,
  loading,
  error,
  updatedAt,
  onRefresh,
}: LatestAnalysisCardProps) {
  return (
    <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50 px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1677FF]/10 text-[#1677FF]">
            <Sparkles className="h-4 w-4" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-slate-800">AI 最新综合分析</h2>
            <p className="text-[11px] text-slate-500">{formatUpdatedAt(updatedAt)}</p>
          </div>
        </div>

        <button
          onClick={onRefresh}
          disabled={loading}
          className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 transition-all hover:border-[#1677FF] hover:text-[#1677FF] disabled:cursor-not-allowed disabled:border-slate-100 disabled:text-slate-300"
        >
          {loading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <RefreshCw className="h-3.5 w-3.5" />}
          <span>{loading ? '刷新中' : '刷新分析'}</span>
        </button>
      </div>

      <div className="space-y-3 p-4">
        {error ? (
          <div className="rounded-lg border border-red-100 bg-red-50 px-3 py-2 text-xs text-red-600">
            {error}
          </div>
        ) : null}

        {content ? (
          <div className="max-h-[18rem] overflow-y-auto rounded-lg bg-slate-50/70 p-3">
            <div className="prose prose-sm max-w-none whitespace-pre-wrap text-sm leading-6 text-slate-700">
              {content}
              {loading ? (
                <span className="ml-1 inline-block h-4 w-1.5 animate-pulse rounded-sm bg-blue-400 align-middle" />
              ) : null}
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center gap-2 rounded-lg bg-slate-50 py-10 text-sm text-slate-500">
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>AI 正在同步刷新页面分析内容...</span>
          </div>
        )}
      </div>
    </section>
  );
}
