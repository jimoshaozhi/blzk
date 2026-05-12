'use client';

import { useMemo, useState } from 'react';
import { Database, Plus, Pencil, Trash2, RotateCcw, Search, X, Save, Tag as TagIcon, FileText } from 'lucide-react';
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

export default function KnowledgeBasePage() {
  const { list, upsert, remove, reset } = useKnowledgeBases();
  const [query, setQuery] = useState('');
  const [editing, setEditing] = useState<KnowledgeBase | null>(null);
  const [creating, setCreating] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return list;
    return list.filter(
      (k) =>
        k.name.toLowerCase().includes(q) ||
        k.desc.toLowerCase().includes(q) ||
        (k.tags ?? []).some((t) => t.toLowerCase().includes(q)),
    );
  }, [list, query]);

  const total = list.length;
  const totalDocs = list.reduce((a, b) => a + (b.docCount ?? 0), 0);

  const openCreate = () => {
    setEditing({ id: '', name: '', desc: '', docCount: 0, tags: [], createdAt: new Date().toISOString().slice(0, 10) });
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
              <h1 className="text-2xl font-bold text-slate-900">知识库维护</h1>
            </div>
            <p className="mt-2 text-sm text-slate-500">
              管理"AI课程资源开发"页面下拉使用的知识库。新增/修改/删除后，对话窗口的知识库选择列表会实时联动。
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
            <p className="text-xs text-slate-400">已过滤结果</p>
            <p className="mt-1 text-2xl font-semibold text-slate-800">{filtered.length}</p>
          </div>
        </div>

        {/* Search */}
        <div className="mb-4 flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 shadow-sm">
          <Search size={15} className="text-slate-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜索知识库名称、描述或标签..."
            className="flex-1 bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
          />
          {query && (
            <button onClick={() => setQuery('')} className="text-slate-400 hover:text-slate-600">
              <X size={14} />
            </button>
          )}
        </div>

        {/* Table */}
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="px-4 py-2.5 text-left font-medium">名称 / ID</th>
                <th className="px-4 py-2.5 text-left font-medium">描述</th>
                <th className="px-4 py-2.5 text-left font-medium">标签</th>
                <th className="px-4 py-2.5 text-right font-medium">文档数</th>
                <th className="px-4 py-2.5 text-left font-medium">创建时间</th>
                <th className="px-4 py-2.5 text-right font-medium">操作</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-10 text-center text-sm text-slate-400">
                    暂无数据
                  </td>
                </tr>
              )}
              {filtered.map((kb) => (
                <tr key={kb.id} className="border-t border-slate-100 hover:bg-slate-50/50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#edf4ff] text-[#1d67d9]">
                        <Database size={14} />
                      </div>
                      <div>
                        <p className="font-medium text-slate-800">{kb.name}</p>
                        <p className="font-mono text-[11px] text-slate-400">{kb.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-slate-600">{kb.desc}</td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1">
                      {(kb.tags ?? []).map((t) => (
                        <span key={t} className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-[11px] text-slate-600">
                          <TagIcon size={9} />
                          {t}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-right text-slate-700">
                    <span className="inline-flex items-center gap-1">
                      <FileText size={12} className="text-slate-400" />
                      {kb.docCount ?? 0}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-slate-500">{kb.createdAt ?? '-'}</td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex justify-end gap-1">
                      <button
                        onClick={() => openEdit(kb)}
                        className="inline-flex items-center gap-1 rounded-md border border-slate-200 px-2 py-1 text-xs text-slate-600 hover:border-[#1d67d9] hover:text-[#1d67d9]"
                      >
                        <Pencil size={11} /> 编辑
                      </button>
                      <button
                        onClick={() => {
                          if (confirm(`确定删除知识库"${kb.name}"？`)) remove(kb.id);
                        }}
                        className="inline-flex items-center gap-1 rounded-md border border-slate-200 px-2 py-1 text-xs text-slate-500 hover:border-red-400 hover:text-red-600"
                      >
                        <Trash2 size={11} /> 删除
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-4 text-xs text-slate-400">
          数据保存在本地浏览器 localStorage（demo 环境）。在
          <code className="mx-1 rounded bg-slate-100 px-1.5 py-0.5 text-[11px] text-slate-600">/education/course-dev</code>
          页面的"知识库"下拉中可以直接看到这里配置的条目。
        </p>
      </div>

      {/* Edit modal */}
      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4" onClick={() => setEditing(null)}>
          <div className="w-full max-w-md rounded-2xl bg-white shadow-xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3">
              <h2 className="text-base font-semibold text-slate-800">{creating ? '新建知识库' : '编辑知识库'}</h2>
              <button onClick={() => setEditing(null)} className="text-slate-400 hover:text-slate-600">
                <X size={16} />
              </button>
            </div>
            <div className="space-y-3 px-5 py-4">
              <Field label="名称" required>
                <input
                  value={editing.name}
                  onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-[#1d67d9]"
                  placeholder="如：汽车维修工艺知识库"
                />
              </Field>
              {!creating && (
                <Field label="ID">
                  <input
                    value={editing.id}
                    disabled
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-xs text-slate-500"
                  />
                </Field>
              )}
              <Field label="描述">
                <input
                  value={editing.desc}
                  onChange={(e) => setEditing({ ...editing, desc: e.target.value })}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-[#1d67d9]"
                  placeholder="一句话说明用途"
                />
              </Field>
              <div className="grid grid-cols-2 gap-3">
                <Field label="文档数">
                  <input
                    type="number"
                    min={0}
                    value={editing.docCount ?? 0}
                    onChange={(e) => setEditing({ ...editing, docCount: Number(e.target.value) })}
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-[#1d67d9]"
                  />
                </Field>
                <Field label="创建时间">
                  <input
                    type="date"
                    value={editing.createdAt ?? ''}
                    onChange={(e) => setEditing({ ...editing, createdAt: e.target.value })}
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-[#1d67d9]"
                  />
                </Field>
              </div>
              <Field label="标签（逗号分隔）">
                <input
                  value={(editing.tags ?? []).join(', ')}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      tags: e.target.value.split(/[,，]/).map((s) => s.trim()).filter(Boolean),
                    })
                  }
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-[#1d67d9]"
                  placeholder="如：标准, 国家"
                />
              </Field>
            </div>
            <div className="flex justify-end gap-2 border-t border-slate-100 px-5 py-3">
              <button
                onClick={() => setEditing(null)}
                className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-50"
              >
                取消
              </button>
              <button
                onClick={save}
                disabled={!editing.name.trim()}
                className="flex items-center gap-1 rounded-lg bg-[#1d67d9] px-3 py-1.5 text-sm font-medium text-white shadow-sm hover:bg-[#1557ba] disabled:opacity-40"
              >
                <Save size={13} /> 保存
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs text-slate-500">
        {label}
        {required && <span className="ml-0.5 text-red-500">*</span>}
      </span>
      {children}
    </label>
  );
}
