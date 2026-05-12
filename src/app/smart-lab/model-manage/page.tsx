'use client';

import { useState, useEffect } from 'react';
import {
  Bot,
  Key,
  Globe,
  Settings,
  Plus,
  Edit,
  Trash2,
  CheckCircle,
  AlertCircle,
  Play,
  Pause,
  Search,
  X,
  Copy,
} from 'lucide-react';

type ModelStatus = '已启用' | '已停用';

interface ModelConfig {
  id: number;
  name: string;
  modelId: string;
  apiBase: string;
  apiKey: string;
  modelType: string;
  temperature: string;
  maxTokens: string;
  topP: string;
  topK: string;
  stream: boolean;
  status: ModelStatus;
  description: string;
}

const STORAGE_KEY = 'smart-lab-models';

const defaultModels: ModelConfig[] = [
  {
    id: 1,
    name: 'QWEN3.5-72B',
    modelId: 'qwen3.5-72b-instruct',
    apiBase: 'https://your-vllm-endpoint.com/v1',
    apiKey: 'sk-xxxxxxxxxxxxxxxxxxxxxxxx',
    modelType: 'Qwen3.5',
    temperature: '0.7',
    maxTokens: '8192',
    topP: '0.9',
    topK: '50',
    stream: true,
    status: '已启用',
    description: '通义千问3.5 72B旗舰版，强大的推理和知识问答能力',
  },
  {
    id: 2,
    name: '安诊儿大模型',
    modelId: 'anzhen-er-v1',
    apiBase: 'https://your-anzhen-endpoint.com/v1',
    apiKey: 'sk-xxxxxxxxxxxxxxxxxxxxxxxx',
    modelType: '安诊儿大模型',
    temperature: '0.7',
    maxTokens: '4096',
    topP: '0.95',
    topK: '',
    stream: true,
    status: '已启用',
    description: '安诊儿医疗大模型，专注医疗健康领域问答',
  },
];

function createEmptyForm(): Omit<ModelConfig, 'id'> {
  return {
    name: '',
    modelId: '',
    apiBase: '',
    apiKey: '',
    modelType: 'Qwen',
    temperature: '0.7',
    maxTokens: '2048',
    topP: '0.9',
    topK: '',
    stream: true,
    status: '已启用',
    description: '',
  };
}

const modelTypes = ['Qwen3.5', '安诊儿大模型', 'Qwen2.5', 'DeepSeek', 'Llama', 'GLM', 'Baichuan', '其他'];
const modelTypeColors: Record<string, string> = {
  'Qwen3.5': 'bg-blue-50 text-blue-700 border-blue-200',
  安诊儿大模型: 'bg-rose-50 text-rose-700 border-rose-200',
  'Qwen2.5': 'bg-sky-50 text-sky-700 border-sky-200',
  DeepSeek: 'bg-purple-50 text-purple-700 border-purple-200',
  Llama: 'bg-orange-50 text-orange-700 border-orange-200',
  GLM: 'bg-green-50 text-green-700 border-green-200',
  Baichuan: 'bg-cyan-50 text-cyan-700 border-cyan-200',
  其他: 'bg-slate-50 text-slate-700 border-slate-200',
};

export default function ModelManagePage() {
  const [models, setModels] = useState<ModelConfig[]>(defaultModels);
  const [searchText, setSearchText] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState<Omit<ModelConfig, 'id'>>(createEmptyForm());
  const [formError, setFormError] = useState('');
  const [notice, setNotice] = useState<string | null>(null);
  const [showKey, setShowKey] = useState<Record<number, boolean>>({});

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (!raw) return;
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed) || parsed.length === 0) return;
        setModels(parsed);
      } catch {}
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(models));
  }, [models]);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(null), 2500);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const filteredModels = models.filter((m) => {
    if (!searchText.trim()) return true;
    const q = searchText.toLowerCase();
    return m.name.toLowerCase().includes(q) || m.modelId.toLowerCase().includes(q) || m.modelType.toLowerCase().includes(q);
  });

  const enabledCount = models.filter((m) => m.status === '已启用').length;

  function openCreateModal() {
    setEditingId(null);
    setForm(createEmptyForm());
    setFormError('');
    setModalOpen(true);
  }

  function openEditModal(model: ModelConfig) {
    setEditingId(model.id);
    setForm({ ...model });
    setFormError('');
    setModalOpen(true);
  }

  function closeModal() {
    setModalOpen(false);
    setEditingId(null);
    setFormError('');
  }

  function updateField<K extends keyof Omit<ModelConfig, 'id'>>(key: K, value: Omit<ModelConfig, 'id'>[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function handleSave() {
    if (!form.name.trim()) {
      setFormError('请填写模型名称');
      return;
    }
    if (!form.modelId.trim()) {
      setFormError('请填写模型标识');
      return;
    }
    if (!form.apiBase.trim()) {
      setFormError('请填写API地址');
      return;
    }

    if (editingId === null) {
      const nextId = Math.max(0, ...models.map((m) => m.id)) + 1;
      setModels((prev) => [...prev, { ...form, id: nextId }]);
      setNotice('模型配置已添加');
    } else {
      setModels((prev) => prev.map((m) => (m.id === editingId ? { ...form, id: editingId } : m)));
      setNotice('模型配置已保存');
    }
    closeModal();
  }

  function toggleStatus(id: number) {
    setModels((prev) =>
      prev.map((m) => (m.id === id ? { ...m, status: m.status === '已启用' ? '已停用' : '已启用' } : m))
    );
    setNotice('状态已更新');
  }

  function handleDelete(id: number) {
    setModels((prev) => prev.filter((m) => m.id !== id));
    setNotice('模型已删除');
  }

  function copyApiKey(key: string) {
    navigator.clipboard.writeText(key);
    setNotice('API Key 已复制');
  }

  return (
    <div className="p-6 space-y-4">
      {/* Header */}
      <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
        <div>
          <h1 className="text-xl font-semibold text-slate-900">模型管理</h1>
          <p className="mt-1 text-sm text-slate-500">配置和管理私有化部署的大语言模型，支持Qwen、DeepSeek等主流模型</p>
        </div>
        <button
          onClick={openCreateModal}
          className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#1677FF] px-4 py-2 text-sm text-white transition hover:bg-blue-600"
        >
          <Plus className="h-4 w-4" />
          添加模型
        </button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-3">
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="text-sm text-slate-500">模型总数</div>
          <div className="mt-1 text-2xl font-semibold text-slate-900">{models.length}</div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="text-sm text-slate-500">已启用</div>
          <div className="mt-1 text-2xl font-semibold text-[#52C41A]">{enabledCount}</div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="text-sm text-slate-500">已停用</div>
          <div className="mt-1 text-2xl font-semibold text-slate-400">{models.length - enabledCount}</div>
        </div>
      </div>

      {notice && (
        <div className="flex items-center gap-2 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
          <CheckCircle className="h-4 w-4 shrink-0" />
          <span>{notice}</span>
        </div>
      )}

      {/* Search */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-xs">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="搜索模型名称、标识或类型..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            className="w-full rounded-lg border border-slate-200 py-2 pl-9 pr-3 text-sm focus:border-[#1677FF] focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20"
          />
        </div>
        <div className="text-sm text-slate-500">
          当前显示 <span className="font-medium text-slate-800">{filteredModels.length}</span> 条
        </div>
      </div>

      {/* Table */}
      <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1100px] text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-500">
                <th className="px-4 py-3 text-left font-medium">模型名称</th>
                <th className="px-4 py-3 text-left font-medium">模型标识</th>
                <th className="px-4 py-3 text-left font-medium">类型</th>
                <th className="px-4 py-3 text-left font-medium w-64">API地址</th>
                <th className="px-4 py-3 text-left font-medium w-40">API Key</th>
                <th className="px-4 py-3 text-left font-medium">参数配置</th>
                <th className="px-4 py-3 text-left font-medium">状态</th>
                <th className="px-4 py-3 text-left font-medium">操作</th>
              </tr>
            </thead>
            <tbody>
              {filteredModels.map((model) => (
                <tr key={model.id} className="border-b border-slate-100 hover:bg-slate-50">
                  <td className="px-4 py-3">
                    <div className="font-medium text-slate-900">{model.name}</div>
                    <div className="text-xs text-slate-400 mt-0.5 line-clamp-1">{model.description}</div>
                  </td>
                  <td className="px-4 py-3 text-slate-600 font-mono text-xs">{model.modelId}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border ${modelTypeColors[model.modelType] || modelTypeColors.其他}`}>
                      {model.modelType}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5">
                      <Globe className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span className="text-xs text-slate-600 truncate max-w-[200px]" title={model.apiBase}>
                        {model.apiBase}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs text-slate-400 font-mono truncate max-w-[100px]">
                        {showKey[model.id] ? model.apiKey : '••••••••••••'}
                      </span>
                      <button
                        onClick={() => setShowKey((prev) => ({ ...prev, [model.id]: !prev[model.id] }))}
                        className="text-slate-400 hover:text-slate-600 shrink-0"
                        title={showKey[model.id] ? '隐藏' : '显示'}
                      >
                        <Key className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => copyApiKey(model.apiKey)}
                        className="text-slate-400 hover:text-slate-600 shrink-0"
                        title="复制"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-600">
                    <div className="space-y-0.5">
                      <div>temp: <span className="font-medium">{model.temperature}</span></div>
                      <div>max: <span className="font-medium">{model.maxTokens}</span></div>
                      <div>top_p: <span className="font-medium">{model.topP}</span>{model.topK ? <> / top_k: <span className="font-medium">{model.topK}</span></> : null}</div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center rounded px-2 py-0.5 text-xs font-medium ${
                      model.status === '已启用' ? 'bg-green-50 text-[#52C41A]' : 'bg-slate-100 text-slate-500'
                    }`}>
                      {model.status === '已启用' ? <CheckCircle className="w-3 h-3 mr-1" /> : <AlertCircle className="w-3 h-3 mr-1" />}
                      {model.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => openEditModal(model)}
                        className="inline-flex items-center gap-1 text-xs text-[#1677FF] hover:text-blue-700"
                      >
                        <Edit className="w-3.5 h-3.5" />
                        编辑
                      </button>
                      <button
                        onClick={() => toggleStatus(model.id)}
                        className={`inline-flex items-center gap-1 text-xs ${model.status === '已启用' ? 'text-[#FAAD14] hover:text-yellow-600' : 'text-[#52C41A] hover:text-green-600'}`}
                      >
                        {model.status === '已启用' ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                        {model.status === '已启用' ? '停用' : '启用'}
                      </button>
                      <button
                        onClick={() => handleDelete(model.id)}
                        className="inline-flex items-center gap-1 text-xs text-red-500 hover:text-red-700"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        删除
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredModels.length === 0 && (
          <div className="px-6 py-12 text-center text-sm text-slate-500">
            未找到匹配的模型配置
          </div>
        )}
      </div>

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 shrink-0">
              <h2 className="text-base font-semibold text-slate-800">
                {editingId === null ? '添加模型' : '编辑模型'}
              </h2>
              <button onClick={closeModal} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="px-6 py-5 space-y-4 overflow-auto flex-1">
              {/* Basic Info */}
              <div className="flex items-center gap-2 mb-2">
                <Bot className="w-4 h-4 text-[#1677FF]" />
                <span className="text-sm font-medium text-slate-700">基本信息</span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Field label="模型名称" required>
                  <input
                    value={form.name}
                    onChange={(e) => updateField('name', e.target.value)}
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#1677FF] focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20"
                    placeholder="例如：Qwen2.5-7B-Instruct"
                  />
                </Field>

                <Field label="模型类型">
                  <select
                    value={form.modelType}
                    onChange={(e) => updateField('modelType', e.target.value)}
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#1677FF] focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20"
                  >
                    {modelTypes.map((t) => <option key={t}>{t}</option>)}
                  </select>
                </Field>
              </div>

              <Field label="模型标识" required>
                <input
                  value={form.modelId}
                  onChange={(e) => updateField('modelId', e.target.value)}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#1677FF] focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20"
                  placeholder="例如：qwen2.5-7b-instruct"
                />
              </Field>

              <Field label="描述">
                <input
                  value={form.description}
                  onChange={(e) => updateField('description', e.target.value)}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#1677FF] focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20"
                  placeholder="简要描述此模型的用途和特点"
                />
              </Field>

              {/* API Config */}
              <div className="flex items-center gap-2 mb-2 mt-4 pt-4 border-t border-slate-100">
                <Key className="w-4 h-4 text-[#1677FF]" />
                <span className="text-sm font-medium text-slate-700">API 配置</span>
              </div>

              <Field label="API 地址" required>
                <input
                  value={form.apiBase}
                  onChange={(e) => updateField('apiBase', e.target.value)}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#1677FF] focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20"
                  placeholder="https://your-vllm-endpoint.com/v1"
                />
              </Field>

              <Field label="API Key" required>
                <input
                  value={form.apiKey}
                  onChange={(e) => updateField('apiKey', e.target.value)}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#1677FF] focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20"
                  placeholder="sk-xxxxxxxxxxxxxxxxxxxxxxxx"
                  type="password"
                />
              </Field>

              {/* Parameters */}
              <div className="flex items-center gap-2 mb-2 mt-4 pt-4 border-t border-slate-100">
                <Settings className="w-4 h-4 text-[#1677FF]" />
                <span className="text-sm font-medium text-slate-700">模型参数</span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Field label="Temperature">
                  <input
                    value={form.temperature}
                    onChange={(e) => updateField('temperature', e.target.value)}
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#1677FF] focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20"
                    placeholder="0.7"
                  />
                </Field>

                <Field label="Max Tokens">
                  <input
                    value={form.maxTokens}
                    onChange={(e) => updateField('maxTokens', e.target.value)}
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#1677FF] focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20"
                    placeholder="2048"
                  />
                </Field>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Field label="Top P">
                  <input
                    value={form.topP}
                    onChange={(e) => updateField('topP', e.target.value)}
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#1677FF] focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20"
                    placeholder="0.9"
                  />
                </Field>

                <Field label="Top K">
                  <input
                    value={form.topK}
                    onChange={(e) => updateField('topK', e.target.value)}
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#1677FF] focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20"
                    placeholder="留空则不设置"
                  />
                </Field>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="stream"
                  checked={form.stream}
                  onChange={(e) => updateField('stream', e.target.checked)}
                  className="w-4 h-4 rounded border-slate-300 text-[#1677FF] focus:ring-[#1677FF]"
                />
                <label htmlFor="stream" className="text-sm text-slate-600">启用 Stream Mode（流式输出）</label>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="status"
                  checked={form.status === '已启用'}
                  onChange={(e) => updateField('status', e.target.checked ? '已启用' : '已停用')}
                  className="w-4 h-4 rounded border-slate-300 text-[#1677FF] focus:ring-[#1677FF]"
                />
                <label htmlFor="status" className="text-sm text-slate-600">默认启用此模型</label>
              </div>

              {formError && (
                <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-600">
                  {formError}
                </div>
              )}
            </div>

            <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-slate-200 shrink-0">
              <button
                onClick={closeModal}
                className="rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-600 transition hover:bg-slate-50"
              >
                取消
              </button>
              <button
                onClick={handleSave}
                className="rounded-lg bg-[#1677FF] px-4 py-2 text-sm text-white transition hover:bg-blue-600"
              >
                保存
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Field({
  label,
  children,
  required = false,
}: {
  label: string;
  children: React.ReactNode;
  required?: boolean;
}) {
  return (
    <label className="block">
      <div className="mb-1.5 text-sm font-medium text-slate-700">
        {label}
        {required && <span className="ml-1 text-red-500">*</span>}
      </div>
      {children}
    </label>
  );
}