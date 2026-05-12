'use client';

import { startTransition, useDeferredValue, useEffect, useState } from 'react';
import { CheckCircle2, Edit, Pause, Play, Plus, Search } from 'lucide-react';
import Modal from '@/components/smart-lab/report-detail/shared/Modal';

type IndicatorStatus = '已启用' | '已停用';

interface Indicator {
  id: number;
  name: string;
  specimen: string;
  unit: string;
  lowerLimit: string;
  lowerReminder: string;
  upperLimit: string;
  upperReminder: string;
  semiQuantResult: string;
  resultReminder: string;
  status: IndicatorStatus;
}

type IndicatorFormState = Omit<Indicator, 'id'>;

const initialIndicators: Indicator[] = [
  {
    id: 1,
    name: '丙氨酸氨基转移酶',
    specimen: '血',
    unit: 'U/L',
    lowerLimit: '',
    lowerReminder: '',
    upperLimit: '40.0',
    upperReminder: '您的转氨酶指标异常，请及时结合肝功能进一步评估。',
    semiQuantResult: '',
    resultReminder: '',
    status: '已启用',
  },
  {
    id: 2,
    name: '直接胆红素',
    specimen: '血',
    unit: 'μmol/L',
    lowerLimit: '',
    lowerReminder: '',
    upperLimit: '3.4',
    upperReminder: '总胆红素升高时，建议结合黄疸及肝胆影像进一步判断。',
    semiQuantResult: '',
    resultReminder: '',
    status: '已启用',
  },
  {
    id: 3,
    name: '皮质醇（上午8:00）',
    specimen: '血',
    unit: 'μg/dL',
    lowerLimit: '',
    lowerReminder: '',
    upperLimit: '6.7',
    upperReminder: '存在肾上腺皮质功能异常可能，建议结合临床进一步确认。',
    semiQuantResult: '',
    resultReminder: '',
    status: '已启用',
  },
  {
    id: 4,
    name: '降钙素原检测',
    specimen: '血清',
    unit: 'ng/mL',
    lowerLimit: '0.05',
    lowerReminder: '指标异常请重点关注。',
    upperLimit: '1.0',
    upperReminder: '指标异常请重点关注。',
    semiQuantResult: '',
    resultReminder: '',
    status: '已启用',
  },
  {
    id: 5,
    name: '前列腺特异性抗原',
    specimen: '血',
    unit: 'ng/mL',
    lowerLimit: '',
    lowerReminder: '',
    upperLimit: '4.0',
    upperReminder: '请及时结合年龄及临床症状进行风险评估。',
    semiQuantResult: '',
    resultReminder: '',
    status: '已启用',
  },
  {
    id: 6,
    name: '24h 尿量',
    specimen: '尿液',
    unit: 'L/24h',
    lowerLimit: '0.1',
    lowerReminder: '无尿，请重点关注。',
    upperLimit: '2.5',
    upperReminder: '多尿，请重点关注。',
    semiQuantResult: '',
    resultReminder: '',
    status: '已启用',
  },
  {
    id: 7,
    name: '空腹血糖',
    specimen: '血',
    unit: 'mmol/L',
    lowerLimit: '3.9',
    lowerReminder: '低血糖风险，请及时干预。',
    upperLimit: '6.1',
    upperReminder: '血糖偏高，请重点关注。',
    semiQuantResult: '',
    resultReminder: '',
    status: '已启用',
  },
  {
    id: 8,
    name: 'C 反应蛋白',
    specimen: '血',
    unit: 'mg/L',
    lowerLimit: '',
    lowerReminder: '',
    upperLimit: '10.0',
    upperReminder: '炎症指标升高，建议结合感染指标综合判断。',
    semiQuantResult: '',
    resultReminder: '',
    status: '已启用',
  },
];

const STORAGE_KEY = 'smart-lab-indicators';

function createEmptyFormState(): IndicatorFormState {
  return {
    name: '',
    specimen: '',
    unit: '',
    lowerLimit: '',
    lowerReminder: '',
    upperLimit: '',
    upperReminder: '',
    semiQuantResult: '',
    resultReminder: '',
    status: '已启用',
  };
}

export default function IndicatorsPage() {
  const [indicators, setIndicators] = useState<Indicator[]>(initialIndicators);
  const [searchText, setSearchText] = useState('');
  const deferredSearchText = useDeferredValue(searchText);
  const [hasLoadedStorage, setHasLoadedStorage] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formState, setFormState] = useState<IndicatorFormState>(createEmptyFormState());
  const [formError, setFormError] = useState('');
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (!raw) {
          setHasLoadedStorage(true);
          return;
        }

        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed)) {
          setHasLoadedStorage(true);
          return;
        }

        const restored: Indicator[] = parsed
          .filter((item): item is Partial<Indicator> & { id: number } => typeof item?.id === 'number')
          .map((item) => ({
            id: item.id,
            name: typeof item.name === 'string' ? item.name : '',
            specimen: typeof item.specimen === 'string' ? item.specimen : '',
            unit: typeof item.unit === 'string' ? item.unit : '',
            lowerLimit: typeof item.lowerLimit === 'string' ? item.lowerLimit : '',
            lowerReminder: typeof item.lowerReminder === 'string' ? item.lowerReminder : '',
            upperLimit: typeof item.upperLimit === 'string' ? item.upperLimit : '',
            upperReminder: typeof item.upperReminder === 'string' ? item.upperReminder : '',
            semiQuantResult: typeof item.semiQuantResult === 'string' ? item.semiQuantResult : '',
            resultReminder: typeof item.resultReminder === 'string' ? item.resultReminder : '',
            status: item.status === '已停用' ? '已停用' : '已启用',
          }));

        if (restored.length > 0) {
          setIndicators(restored);
        }
      } catch {
      } finally {
        setHasLoadedStorage(true);
      }
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!hasLoadedStorage) {
      return;
    }

    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(indicators));
  }, [hasLoadedStorage, indicators]);

  useEffect(() => {
    if (!notice) {
      return;
    }

    const timer = window.setTimeout(() => setNotice(null), 2500);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const keyword = deferredSearchText.trim().toLowerCase();
  const filteredIndicators = indicators.filter((indicator) => {
    if (!keyword) {
      return true;
    }

    return [indicator.name, indicator.specimen, indicator.unit]
      .join(' ')
      .toLowerCase()
      .includes(keyword);
  });

  const enabledCount = indicators.filter((item) => item.status === '已启用').length;
  const disabledCount = indicators.length - enabledCount;
  const isEditing = editingId !== null;

  function openCreateModal() {
    setEditingId(null);
    setFormState(createEmptyFormState());
    setFormError('');
    setModalOpen(true);
  }

  function openEditModal(indicator: Indicator) {
    setEditingId(indicator.id);
    setFormState({
      name: indicator.name,
      specimen: indicator.specimen,
      unit: indicator.unit,
      lowerLimit: indicator.lowerLimit,
      lowerReminder: indicator.lowerReminder,
      upperLimit: indicator.upperLimit,
      upperReminder: indicator.upperReminder,
      semiQuantResult: indicator.semiQuantResult,
      resultReminder: indicator.resultReminder,
      status: indicator.status,
    });
    setFormError('');
    setModalOpen(true);
  }

  function closeModal() {
    setModalOpen(false);
    setEditingId(null);
    setFormError('');
  }

  function updateForm<K extends keyof IndicatorFormState>(field: K, value: IndicatorFormState[K]) {
    setFormState((current) => ({
      ...current,
      [field]: value,
    }));
  }

  function handleSave() {
    if (!formState.name.trim()) {
      setFormError('请填写指标名称。');
      return;
    }

    if (!formState.specimen.trim()) {
      setFormError('请填写标本类型。');
      return;
    }

    if (!formState.unit.trim()) {
      setFormError('请填写单位。');
      return;
    }

    const nextIndicator: Indicator = {
      id: editingId ?? Math.max(0, ...indicators.map((item) => item.id)) + 1,
      ...formState,
      name: formState.name.trim(),
      specimen: formState.specimen.trim(),
      unit: formState.unit.trim(),
      lowerLimit: formState.lowerLimit.trim(),
      lowerReminder: formState.lowerReminder.trim(),
      upperLimit: formState.upperLimit.trim(),
      upperReminder: formState.upperReminder.trim(),
      semiQuantResult: formState.semiQuantResult.trim(),
      resultReminder: formState.resultReminder.trim(),
    };

    startTransition(() => {
      setIndicators((current) => {
        if (editingId === null) {
          return [nextIndicator, ...current];
        }

        return current.map((item) => (item.id === editingId ? nextIndicator : item));
      });
      setNotice(editingId === null ? '指标已新增。' : '指标修改已保存。');
    });

    closeModal();
  }

  function toggleStatus(id: number) {
    startTransition(() => {
      setIndicators((current) =>
        current.map((item) =>
          item.id === id
            ? {
                ...item,
                status: item.status === '已启用' ? '已停用' : '已启用',
              }
            : item
        )
      );
      setNotice('指标状态已更新。');
    });
  }

  return (
    <div className="p-6 space-y-4">
      <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
        <div>
          <h1 className="text-xl font-semibold text-slate-900">重要指标管理</h1>
          <p className="mt-1 text-sm text-slate-500">
            支持维护预警阈值、提示文案和启停状态，保存后会立即反映在当前列表中。
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#1677FF] px-4 py-2 text-sm text-white transition hover:bg-blue-600"
        >
          <Plus className="h-4 w-4" />
          新建指标
        </button>
      </div>

      <div className="grid gap-3 md:grid-cols-3">
        <SummaryCard label="指标总数" value={String(indicators.length)} accent="text-[#1677FF]" />
        <SummaryCard label="已启用" value={String(enabledCount)} accent="text-[#52C41A]" />
        <SummaryCard label="已停用" value={String(disabledCount)} accent="text-slate-500" />
      </div>

      {notice ? (
        <div className="flex items-center gap-2 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{notice}</span>
        </div>
      ) : null}

      <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col gap-3 border-b border-slate-200 p-4 md:flex-row md:items-center md:justify-between">
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="搜索检验项目、标本或单位"
              value={searchText}
              onChange={(event) => setSearchText(event.target.value)}
              className="w-full rounded-lg border border-slate-200 py-2 pl-9 pr-3 text-sm focus:border-[#1677FF] focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20"
            />
          </div>

          <div className="text-sm text-slate-500">
            当前显示 <span className="font-medium text-slate-800">{filteredIndicators.length}</span> 条记录
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1320px] text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-500">
                <th className="px-4 py-3 text-left font-medium">检验项目名称</th>
                <th className="px-4 py-3 text-left font-medium">标本</th>
                <th className="px-4 py-3 text-left font-medium">单位</th>
                <th className="px-4 py-3 text-left font-medium">警戒值下限</th>
                <th className="px-4 py-3 text-left font-medium">下限提醒</th>
                <th className="px-4 py-3 text-left font-medium">警戒值上限</th>
                <th className="px-4 py-3 text-left font-medium">上限提醒</th>
                <th className="px-4 py-3 text-left font-medium">半定量结果</th>
                <th className="px-4 py-3 text-left font-medium">结果提醒</th>
                <th className="px-4 py-3 text-left font-medium">状态</th>
                <th className="px-4 py-3 text-left font-medium">操作</th>
              </tr>
            </thead>
            <tbody>
              {filteredIndicators.map((row) => (
                <tr key={row.id} className="border-b border-slate-100 hover:bg-slate-50">
                  <td className="whitespace-nowrap px-4 py-3 font-medium text-slate-900">{row.name}</td>
                  <td className="px-4 py-3 text-slate-600">{row.specimen}</td>
                  <td className="px-4 py-3 text-slate-600">{row.unit}</td>
                  <td className="px-4 py-3 text-slate-600">{row.lowerLimit || '-'}</td>
                  <td className="max-w-[180px] truncate px-4 py-3 text-slate-500" title={row.lowerReminder || '-'}>
                    {row.lowerReminder || '-'}
                  </td>
                  <td className="px-4 py-3 text-slate-600">{row.upperLimit || '-'}</td>
                  <td className="max-w-[180px] truncate px-4 py-3 text-slate-500" title={row.upperReminder || '-'}>
                    {row.upperReminder || '-'}
                  </td>
                  <td className="px-4 py-3 text-slate-600">{row.semiQuantResult || '-'}</td>
                  <td className="max-w-[180px] truncate px-4 py-3 text-slate-500" title={row.resultReminder || '-'}>
                    {row.resultReminder || '-'}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex rounded px-2 py-0.5 text-xs font-medium ${
                        row.status === '已启用' ? 'bg-green-50 text-[#52C41A]' : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      {row.status}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3">
                    <button
                      onClick={() => openEditModal(row)}
                      className="mr-3 inline-flex items-center gap-1 text-sm text-[#1677FF] hover:text-blue-700"
                    >
                      <Edit className="h-3.5 w-3.5" />
                      编辑
                    </button>
                    <button
                      onClick={() => toggleStatus(row.id)}
                      className={`inline-flex items-center gap-1 text-sm ${
                        row.status === '已启用'
                          ? 'text-[#FAAD14] hover:text-yellow-600'
                          : 'text-[#52C41A] hover:text-green-600'
                      }`}
                    >
                      {row.status === '已启用' ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                      {row.status === '已启用' ? '停用' : '启用'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredIndicators.length === 0 ? (
          <div className="px-6 py-12 text-center text-sm text-slate-500">
            未找到匹配的指标，请尝试调整搜索关键词。
          </div>
        ) : null}
      </div>

      <Modal
        open={modalOpen}
        onClose={closeModal}
        title={isEditing ? '编辑指标' : '新建指标'}
        maxWidth="max-w-4xl"
      >
        <div className="space-y-4">
          <div className="grid gap-4 md:grid-cols-3">
            <Field label="指标名称" required>
              <input
                value={formState.name}
                onChange={(event) => updateForm('name', event.target.value)}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#1677FF] focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20"
                placeholder="例如：空腹血糖"
              />
            </Field>

            <Field label="标本" required>
              <input
                value={formState.specimen}
                onChange={(event) => updateForm('specimen', event.target.value)}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#1677FF] focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20"
                placeholder="例如：血清"
              />
            </Field>

            <Field label="单位" required>
              <input
                value={formState.unit}
                onChange={(event) => updateForm('unit', event.target.value)}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#1677FF] focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20"
                placeholder="例如：mmol/L"
              />
            </Field>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <Field label="警戒值下限">
              <input
                value={formState.lowerLimit}
                onChange={(event) => updateForm('lowerLimit', event.target.value)}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#1677FF] focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20"
                placeholder="留空表示不限制"
              />
            </Field>

            <Field label="警戒值上限">
              <input
                value={formState.upperLimit}
                onChange={(event) => updateForm('upperLimit', event.target.value)}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#1677FF] focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20"
                placeholder="留空表示不限制"
              />
            </Field>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <Field label="下限提醒">
              <textarea
                rows={3}
                value={formState.lowerReminder}
                onChange={(event) => updateForm('lowerReminder', event.target.value)}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#1677FF] focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20"
                placeholder="填写低于下限时的提示文案"
              />
            </Field>

            <Field label="上限提醒">
              <textarea
                rows={3}
                value={formState.upperReminder}
                onChange={(event) => updateForm('upperReminder', event.target.value)}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#1677FF] focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20"
                placeholder="填写高于上限时的提示文案"
              />
            </Field>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <Field label="半定量结果">
              <input
                value={formState.semiQuantResult}
                onChange={(event) => updateForm('semiQuantResult', event.target.value)}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#1677FF] focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20"
                placeholder="例如：阳性(++)"
              />
            </Field>

            <Field label="状态">
              <select
                value={formState.status}
                onChange={(event) => updateForm('status', event.target.value as IndicatorStatus)}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#1677FF] focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20"
              >
                <option value="已启用">已启用</option>
                <option value="已停用">已停用</option>
              </select>
            </Field>
          </div>

          <Field label="结果提醒">
            <textarea
              rows={3}
              value={formState.resultReminder}
              onChange={(event) => updateForm('resultReminder', event.target.value)}
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#1677FF] focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20"
              placeholder="填写半定量或其他特殊结果对应的提醒文案"
            />
          </Field>

          {formError ? (
            <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-600">{formError}</div>
          ) : null}

          <div className="flex items-center justify-end gap-3 border-t border-slate-100 pt-4">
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
              保存修改
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

function SummaryCard({ label, value, accent }: { label: string; value: string; accent: string }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="text-sm text-slate-500">{label}</div>
      <div className={`mt-2 text-2xl font-semibold ${accent}`}>{value}</div>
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
        {required ? <span className="ml-1 text-red-500">*</span> : null}
      </div>
      {children}
    </label>
  );
}
