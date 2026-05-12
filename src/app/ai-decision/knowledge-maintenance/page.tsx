'use client';

import { useMemo, useState } from 'react';
import { Database, Plus, Pencil, Trash2, RotateCcw, Search, X, Save, Tag as TagIcon, FileText, MessageSquare, AlertTriangle, Shield, GitBranch, Globe } from 'lucide-react';
import { useKnowledgeBases, type KnowledgeBase } from '@/lib/knowledge-bases';

function slugify(name: string) {
  return (
    name
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9\u4e00-\u9fa5]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 32) || `kb-${Date.now().toString(36)}`
  );
}

const KB_CATEGORIES = [
  { id: 'meeting', name: '会议记录', icon: MessageSquare, color: '#722ed1' },
  { id: 'risk', name: '风险案例', icon: AlertTriangle, color: '#e05a8c' },
  { id: 'decision', name: '决策案例', icon: GitBranch, color: '#4a90d9' },
  { id: 'compliance', name: '合规规则', icon: Shield, color: '#36b8a8' },
  { id: 'cross-border', name: '跨境资料', icon: Globe, color: '#e08030' },
];

export default function KnowledgeMaintenancePage() {
  const { list, upsert, remove, reset } = useKnowledgeBases();
  const [query, setQuery] = useState('');
  const [editing, setEditing] = useState<KnowledgeBase | null>(null);
  const [creating, setCreating] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const filtered = useMemo(() => {
    let result = list;
    if (selectedCategory) {
      result = result.filter(k => k.tags?.includes(selectedCategory));
    }
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      result = result.filter(
        (k) =>
          k.name.toLowerCase().includes(q) ||
          k.desc.toLowerCase().includes(q) ||
          (k.tags ?? []).some((t) => t.toLowerCase().includes(q)),
      );
    }
    return result;
  }, [list, query, selectedCategory]);

  const total = list.length;
  const totalDocs = list.reduce((a, b) => a + (b.docCount ?? 0), 0);

  const openCreate = () => {
    setEditing({ id: '', name: '', desc: '', docCount: 0, tags: selectedCategory ? [selectedCategory] : [], createdAt: new Date().toISOString().slice(0, 10) });
    setCreating(true);
  };

  const openEdit = (kb: KnowledgeBase) => {
    setEditing({ ...kb });
    setCreating(false);
  };

  const save = () => {
    if (!editing) return;
    const name = editing.name.trim();
    if (!name) return;
    const id = creating ? slugify(name) : editing.id;
    upsert({ ...editing, id, name });
    setEditing(null);
    setCreating(false);
  };

  return (
    <div className="min-h-screen bg-[#f5f7fb]">
      <div className="mx-auto w-full max-w-6xl px-6 py-8">
        {/* Header */}
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#edf4ff] text-[#1d67d9]">
                <Database size={18} />
              </div>
              <h1 className="text-2xl font-bold text-slate-900">会议知识库维护</h1>
            </div>
            <p className="mt-2 text-sm text-slate-500">
              管理会议内容决策分析的知识库。新增/修改/删除后，对话窗口的知识库选择列表会实时联动。
            </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={reset}
              className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600 shadow-sm hover:border-slate-300"
            >
              <RotateCcw size={14} /> 恢复默认
            </button>
            <button
              onClick={openCreate}
              className="flex items-center gap-1.5 rounded-lg bg-[#1d67d9] px-3 py-2 text-sm font-medium text-white shadow-sm hover:bg-[#1557ba]"
            >
              <Plus size={14} /> 新建知识库
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="mb-6 grid grid-cols-3 gap-3">
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <p className="text-xs text-slate-400">知识库总数</p>
            <p className="mt-1 text-2xl font-semibold text-slate-800">{total}</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <p className="text-xs text-slate-400">文档条目总数</p>
            <p className="mt-1 text-2xl font-semibold text-slate-800">{totalDocs}</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <p className="text-xs text-slate-400">关联知识库数</p>
            <p className="mt-1 text-2xl font-semibold text-slate-800">{selectedCategory ? filtered.length : total}</p>
          </div>
        </div>

        {/* Category Filter */}
        <div className="mb-4 flex gap-2 flex-wrap">
          <button
            onClick={() => setSelectedCategory(null)}
            className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs transition-colors ${
              selectedCategory === null
                ? 'border-[#1d67d9] bg-[#1d67d9] text-white'
                : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
            }`}
          >
            全部
          </button>
          {KB_CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(selectedCategory === cat.id ? null : cat.id)}
                className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs transition-colors ${
                  selectedCategory === cat.id
                    ? 'border-[#1d67d9] bg-[#1d67d9] text-white'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                }`}
              >
                <Icon size={12} style={{ color: selectedCategory === cat.id ? '#fff' : cat.color }} />
                {cat.name}
              </button>
            );
          })}
        </div>

        {/* Search */}
        <div className="mb-4 relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜索知识库名称、描述或标签..."
            className="w-full rounded-lg border border-slate-200 bg-white pl-9 pr-4 py-2.5 text-sm shadow-sm focus:border-[#1d67d9] focus:outline-none focus:ring-2 focus:ring-[#1d67d9]/20"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              <X size={14} />
            </button>
          )}
        </div>

        {/* List */}
        <div>
          {filtered.length === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-white py-12 text-center">
              <Database size={32} className="mx-auto text-slate-300" />
              <p className="mt-2 text-sm text-slate-500">暂无知识库</p>
              <button
                onClick={openCreate}
                className="mt-3 text-sm text-[#1d67d9] hover:underline"
              >
                新建第一个知识库
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-4">
              {filtered.map((kb) => (
                <div
                  key={kb.id}
                  className="group/card rounded-xl border border-slate-200 bg-white p-5 shadow-sm hover:shadow-md hover:border-[#1d67d9]/30 transition-all flex flex-col"
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="font-semibold text-slate-800 truncate text-sm">{kb.name}</h3>
                    <div className="flex gap-0.5 shrink-0 opacity-0 group-hover/card:opacity-100 transition-opacity">
                      <button
                        onClick={() => openEdit(kb)}
                        className="rounded-md p-1.5 text-slate-400 hover:bg-slate-50 hover:text-slate-600"
                      >
                        <Pencil size={13} />
                      </button>
                      <button
                        onClick={() => {
                          if (confirm(`确定删除知识库「${kb.name}」？`)) {
                            remove(kb.id);
                          }
                        }}
                        className="rounded-md p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-500"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1.5 mb-2">
                    {kb.tags?.map((tag) => {
                      const cat = KB_CATEGORIES.find(c => c.id === tag);
                      return cat ? (
                        <span
                          key={tag}
                          className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium"
                          style={{ backgroundColor: `${cat.color}15`, color: cat.color }}
                        >
                          <cat.icon size={10} />
                          {cat.name}
                        </span>
                      ) : null;
                    })}
                  </div>
                  <p className="text-xs text-slate-500 line-clamp-2 mb-3 flex-1">{kb.desc}</p>
                  <div className="flex items-center justify-between text-[11px] text-slate-400 border-t border-slate-100 pt-2.5">
                    <span className="flex items-center gap-1">
                      <FileText size={11} />
                      {kb.docCount ?? 0} 条文档
                    </span>
                    {kb.createdAt && (
                      <span>{kb.createdAt}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Modal */}
      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
              <h2 className="text-lg font-semibold text-slate-800">
                {creating ? '新建知识库' : '编辑知识库'}
              </h2>
              <button
                onClick={() => { setEditing(null); setCreating(false); }}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              >
                <X size={18} />
              </button>
            </div>
            <div className="space-y-4 px-6 py-5">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">知识库名称 <span className="text-red-500">*</span></label>
                <input
                  type="text"
                  value={editing.name}
                  onChange={(e) => setEditing((prev) => prev ? { ...prev, name: e.target.value } : null)}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#1d67d9] focus:outline-none focus:ring-2 focus:ring-[#1d67d9]/20"
                  placeholder="例如：会议风险案例库"
                  autoFocus
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">描述说明</label>
                <textarea
                  value={editing.desc}
                  onChange={(e) => setEditing((prev) => prev ? { ...prev, desc: e.target.value } : null)}
                  rows={3}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#1d67d9] focus:outline-none focus:ring-2 focus:ring-[#1d67d9]/20"
                  placeholder="描述知识库的用途和内容..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">分类标签</label>
                <div className="flex flex-wrap gap-2">
                  {KB_CATEGORIES.map((cat) => {
                    const Icon = cat.icon;
                    const isSelected = editing.tags?.includes(cat.id);
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => {
                          const tags = editing.tags ?? [];
                          const newTags = isSelected
                            ? tags.filter((t) => t !== cat.id)
                            : [...tags, cat.id];
                          setEditing((prev) => prev ? { ...prev, tags: newTags } : null);
                        }}
                        className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs transition-colors ${
                          isSelected
                            ? 'border-[#1d67d9] bg-[#edf4ff] text-[#1d67d9]'
                            : 'border-slate-200 text-slate-600 hover:border-slate-300'
                        }`}
                      >
                        <Icon size={11} style={{ color: isSelected ? '#1d67d9' : cat.color }} />
                        {cat.name}
                      </button>
                    );
                  })}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">文档数量</label>
                <input
                  type="number"
                  value={editing.docCount ?? 0}
                  onChange={(e) => setEditing((prev) => prev ? { ...prev, docCount: parseInt(e.target.value) || 0 } : null)}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#1d67d9] focus:outline-none focus:ring-2 focus:ring-[#1d67d9]/20"
                  placeholder="0"
                  min="0"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 border-t border-slate-100 px-6 py-4">
              <button
                onClick={() => { setEditing(null); setCreating(false); }}
                className="rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-600 hover:bg-slate-50"
              >
                取消
              </button>
              <button
                onClick={save}
                disabled={!editing.name.trim()}
                className="flex items-center gap-1.5 rounded-lg bg-[#1d67d9] px-4 py-2 text-sm font-medium text-white hover:bg-[#1557ba] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Save size={14} />
                保存
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
