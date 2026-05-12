'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Sparkles,
  CheckCircle,
  MessageSquare,
  GitBranch,
  Globe,
  Shield,
  ArrowLeft,
} from 'lucide-react';
import {
  TABS,
  QUICK_TAGS,
  type Tab,
  type DecisionConfig,
  loadDecisionConfig,
  saveDecisionConfig,
  buildDefaultConfig,
} from '@/lib/ai-decision-config';

const TAB_META: Record<Tab, { icon: React.ReactNode; desc: string }> = {
  '会议纪要': { icon: <MessageSquare size={16} />, desc: '会议摘要 / 录音转写 / 标准纪要' },
  '决议提取': { icon: <CheckCircle size={16} />, desc: '决策提取 / 责任人 / 优先级' },
  '任务跟踪': { icon: <GitBranch size={16} />, desc: '行动项 / 进度 / 催办复盘' },
  '跨境会议': { icon: <Globe size={16} />, desc: '多语言 / 跨文化 / 跨境决策' },
  '合规记录': { icon: <Shield size={16} />, desc: '合规审计 / 数据脱敏 / 追溯' },
};

export default function AiDecisionConfigPage() {
  const router = useRouter();
  const [draftTabs, setDraftTabs] = useState<Tab[]>([...TABS]);
  const [draftTags, setDraftTags] = useState<Partial<Record<Tab, string[]>>>(() => {
    const init: Partial<Record<Tab, string[]>> = {};
    TABS.forEach(t => { init[t] = [...QUICK_TAGS[t]]; });
    return init;
  });
  const [hasExisting, setHasExisting] = useState(false);
  const [savedFlash, setSavedFlash] = useState(false);

  useEffect(() => {
    const cfg = loadDecisionConfig();
    if (cfg) {
      setHasExisting(true);
      setDraftTabs(cfg.tabs.length ? [...cfg.tabs] : [...TABS]);
      const tagsCopy: Partial<Record<Tab, string[]>> = {};
      TABS.forEach(t => {
        tagsCopy[t] = cfg.tagsByTab[t] ? [...cfg.tagsByTab[t]!] : [...QUICK_TAGS[t]];
      });
      setDraftTags(tagsCopy);
    }
  }, []);

  const toggleDraftTab = (t: Tab) => {
    setDraftTabs(prev => prev.includes(t) ? prev.filter(x => x !== t) : [...prev, t]);
  };

  const toggleDraftTag = (t: Tab, tag: string) => {
    setDraftTags(prev => {
      const list = prev[t] ?? [];
      const next = list.includes(tag) ? list.filter(x => x !== tag) : [...list, tag];
      return { ...prev, [t]: next };
    });
  };

  const saveAndGo = (gotoChat: boolean) => {
    const cfg: DecisionConfig = {
      tabs: draftTabs.length ? draftTabs : [...TABS],
      tagsByTab: {},
    };
    cfg.tabs.forEach(t => {
      const list = draftTags[t];
      cfg.tagsByTab[t] = list && list.length ? list : [...QUICK_TAGS[t]];
    });
    saveDecisionConfig(cfg);
    if (gotoChat) {
      router.push('/ai-decision');
    } else {
      setHasExisting(true);
      setSavedFlash(true);
      setTimeout(() => setSavedFlash(false), 2000);
    }
  };

  const useAllDefaults = () => {
    saveDecisionConfig(buildDefaultConfig());
    router.push('/ai-decision');
  };

  return (
    <div className="flex h-full flex-col bg-[#f5f7fb]">
      <div className="border-b border-slate-200 bg-white px-6 py-4">
        <div className="mx-auto flex w-full max-w-3xl items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#edf4ff]">
              <Sparkles size={20} className="text-[#1d67d9]" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-slate-900 tracking-tight">决策方向配置</h1>
              <p className="text-xs text-slate-500">选择你最关注的功能模块与核心场景，AI 决策 Agent 将聚焦相关能力</p>
            </div>
          </div>
          <Link
            href="/ai-decision"
            className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-600 hover:bg-slate-50"
          >
            <ArrowLeft size={13} /> 返回对话
          </Link>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="mx-auto w-full max-w-3xl px-6 py-6">
          <div className="space-y-5">
            <div>
              <div className="flex items-baseline justify-between mb-2">
                <h2 className="text-sm font-semibold text-slate-800">第一步 · 选择核心功能</h2>
                <span className="text-[11px] text-slate-400">已选 {draftTabs.length} / {TABS.length}</span>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {TABS.map(t => {
                  const checked = draftTabs.includes(t);
                  const m = TAB_META[t];
                  return (
                    <button
                      key={t}
                      onClick={() => toggleDraftTab(t)}
                      className={`flex items-start gap-2 rounded-xl border p-3 text-left transition-all ${
                        checked
                          ? 'border-[#1d67d9] bg-[#edf4ff] ring-2 ring-[#1d67d9]/15'
                          : 'border-slate-200 bg-white hover:border-[#b8d2fb]'
                      }`}
                    >
                      <div className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${checked ? 'bg-[#1d67d9] text-white' : 'bg-slate-100 text-slate-500'}`}>
                        {m.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className={`text-sm font-semibold ${checked ? 'text-[#1d67d9]' : 'text-slate-800'}`}>{t}</p>
                        <p className="mt-0.5 text-[11px] leading-snug text-slate-500">{m.desc}</p>
                      </div>
                      {checked && <CheckCircle size={14} className="text-[#1d67d9] shrink-0 mt-0.5" />}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="flex items-baseline justify-between mb-2">
                <h2 className="text-sm font-semibold text-slate-800">第二步 · 选择各功能下关注的场景标签</h2>
                <span className="text-[11px] text-slate-400">点击切换</span>
              </div>
              {draftTabs.length === 0 ? (
                <p className="rounded-lg border border-dashed border-slate-300 bg-slate-50 px-4 py-6 text-center text-xs text-slate-400">请先在第一步选择至少一个核心功能</p>
              ) : (
                <div className="space-y-3">
                  {draftTabs.map(t => {
                    const allTags = QUICK_TAGS[t];
                    const selected = draftTags[t] ?? [];
                    return (
                      <div key={t} className="rounded-xl border border-slate-200 bg-white p-3">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-semibold text-slate-700">{t}</span>
                          <div className="flex items-center gap-2 text-[11px]">
                            <span className="text-slate-400">{selected.length} / {allTags.length}</span>
                            <button
                              onClick={() => setDraftTags(prev => ({ ...prev, [t]: [...allTags] }))}
                              className="text-slate-500 hover:text-[#1d67d9]"
                            >全选</button>
                            <span className="text-slate-200">·</span>
                            <button
                              onClick={() => setDraftTags(prev => ({ ...prev, [t]: [] }))}
                              className="text-slate-500 hover:text-rose-500"
                            >清空</button>
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {allTags.map(tag => {
                            const on = selected.includes(tag);
                            return (
                              <button
                                key={tag}
                                onClick={() => toggleDraftTag(t, tag)}
                                className={`rounded-full border px-2.5 py-1 text-xs transition-colors ${
                                  on
                                    ? 'border-[#1d67d9] bg-[#1d67d9] text-white'
                                    : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-[#b8d2fb] hover:bg-[#edf4ff]'
                                }`}
                              >
                                {tag}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-200 bg-white px-6 py-3">
        <div className="mx-auto flex w-full max-w-3xl items-center justify-between">
          <button
            onClick={useAllDefaults}
            className="text-xs text-slate-500 hover:text-slate-700"
          >
            使用全部默认配置
          </button>
          <div className="flex items-center gap-2">
            {savedFlash && (
              <span className="flex items-center gap-1 text-xs text-emerald-600">
                <CheckCircle size={13} /> 已保存
              </span>
            )}
            {hasExisting && (
              <button
                onClick={() => saveAndGo(false)}
                disabled={draftTabs.length === 0}
                className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                保存
              </button>
            )}
            <button
              onClick={() => saveAndGo(true)}
              disabled={draftTabs.length === 0}
              className="rounded-lg bg-[#1d67d9] px-5 py-2 text-sm font-medium text-white hover:bg-[#1557ba] disabled:cursor-not-allowed disabled:opacity-40"
            >
              保存并进入工作台
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
