'use client';

import { Loader2, RefreshCw } from 'lucide-react';
import Modal from '../shared/Modal';

interface ComprehensiveAnalysisModalProps {
  open: boolean;
  onClose: () => void;
  content: string;
  loading: boolean;
  error: string;
  onRegenerate: () => void;
}

export default function ComprehensiveAnalysisModal({
  open,
  onClose,
  content,
  loading,
  error,
  onRegenerate,
}: ComprehensiveAnalysisModalProps) {
  return (
    <Modal open={open} onClose={onClose} title="检验检查综合分析" maxWidth="max-w-2xl">
      <div className="space-y-3">
        {error ? (
          <div className="rounded-lg border border-red-100 bg-red-50 px-3 py-2 text-xs text-red-600">
            {error}
          </div>
        ) : null}

        {content ? (
          <div className="max-h-[28rem] overflow-y-auto rounded-lg bg-slate-50/70 p-3">
            <div className="prose prose-sm max-w-none whitespace-pre-wrap text-sm leading-6 text-slate-700">
              {content}
              {loading ? (
                <span className="ml-1 inline-block h-4 w-1.5 animate-pulse rounded-sm bg-blue-400 align-middle" />
              ) : null}
            </div>
          </div>
        ) : loading ? (
          <div className="flex items-center justify-center gap-2 py-12 text-sm text-slate-500">
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>AI 正在生成综合分析...</span>
          </div>
        ) : (
          <p className="py-8 text-center text-sm text-slate-500">暂无综合分析结果</p>
        )}

        <div className="flex items-center justify-between border-t border-slate-100 pt-2">
          <p className="text-[11px] text-slate-400">
            以上分析由 AI 生成，仅供临床参考，不作为最终诊断依据。
          </p>
          <button
            onClick={onRegenerate}
            disabled={loading}
            className="flex items-center gap-1 text-[11px] text-[#1677FF] transition-colors hover:text-[#4096ff] disabled:cursor-not-allowed disabled:text-slate-300"
          >
            <RefreshCw className={`h-3 w-3 ${loading ? 'animate-spin' : ''}`} />
            <span>{loading ? '生成中' : '重新生成'}</span>
          </button>
        </div>
      </div>
    </Modal>
  );
}
