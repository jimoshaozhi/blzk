'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Search,
  RotateCcw,
  Eye,
  FileText,
  X,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Building2,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  Clock,
} from 'lucide-react';

import { aiInterpretDepartments, aiInterpretPatients, type AiInterpretPatient } from '@/lib/ai-interpret-data';

const mockData: AiInterpretPatient[] = aiInterpretPatients;

const departments = aiInterpretDepartments;

const mockInterpretation = {
  summary: '该患者多项检验指标存在异常，需结合临床综合判断。',
  items: [
    { name: '白细胞计数 (WBC)', value: '12.5×10⁹/L', ref: '3.5-9.5×10⁹/L', status: 'high' as const, hint: '白细胞升高，提示可能存在感染或炎症反应。' },
    { name: '血红蛋白 (HGB)', value: '98g/L', ref: '130-175g/L', status: 'low' as const, hint: '血红蛋白偏低，提示贫血，建议进一步检查贫血原因。' },
    { name: 'C反应蛋白 (CRP)', value: '48mg/L', ref: '0-10mg/L', status: 'high' as const, hint: 'CRP显著升高，提示急性炎症反应或感染。' },
    { name: '血小板计数 (PLT)', value: '220×10⁹/L', ref: '125-350×10⁹/L', status: 'normal' as const, hint: '血小板计数正常。' },
    { name: '肌酐 (Cr)', value: '156μmol/L', ref: '57-111μmol/L', status: 'high' as const, hint: '肌酐升高，提示肾功能减退，建议评估肾小球滤过率。' },
  ],
  suggestion: '建议：1. 完善感染相关检查（血培养、降钙素原）；2. 排查贫血原因；3. 评估肾功能，必要时肾内科会诊。',
};

type ViewMode = 'patient' | 'department';
type TabType = 'overview' | 'detail';

export default function AiInterpretPage() {
  const [filters, setFilters] = useState({ id: '', name: '', department: '全部', dateFrom: '', dateTo: '' });
  const [data, setData] = useState(mockData);
  const [modalPatient, setModalPatient] = useState<AiInterpretPatient | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>('patient');
  const [selectedDept, setSelectedDept] = useState<string | null>(null);
  const [deptTab, setDeptTab] = useState<TabType>('overview');

  // Department stats
  const deptStats = departments.slice(1).map((dept) => {
    const patients = mockData.filter((p) => p.department === dept);
    const abnormalCount = Math.floor(patients.length * 0.6);
    return {
      name: dept,
      total: patients.length,
      abnormal: abnormalCount,
      normal: patients.length - abnormalCount,
      pending: Math.floor(patients.length * 0.1),
    };
  });

  const handleSearch = () => {
    setData(
      mockData.filter((p) => {
        if (filters.id && !p.id.includes(filters.id)) return false;
        if (filters.name && !p.name.includes(filters.name)) return false;
        if (filters.department !== '全部' && p.department !== filters.department) return false;
        if (filters.dateFrom && p.reportDate < filters.dateFrom) return false;
        if (filters.dateTo && p.reportDate > filters.dateTo) return false;
        return true;
      }),
    );
  };

  const handleReset = () => {
    setFilters({ id: '', name: '', department: '全部', dateFrom: '', dateTo: '' });
    setData(mockData);
  };

  const statusColor = (s: string) =>
    s === 'high' ? 'text-[#FF4D4F]' : s === 'low' ? 'text-[#FAAD14]' : 'text-[#52C41A]';
  const statusLabel = (s: string) =>
    s === 'high' ? '↑ 偏高' : s === 'low' ? '↓ 偏低' : '正常';

  const selectedDeptPatients = selectedDept ? mockData.filter((p) => p.department === selectedDept) : [];

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Link href="/smart-lab" className="text-slate-400 hover:text-[#1677FF] transition-colors">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <h1 className="text-2xl font-bold text-slate-900">报告解读</h1>
          </div>
          {/* View Mode Toggle */}
          <div className="flex items-center bg-slate-100 rounded-lg p-1">
            <button
              onClick={() => setViewMode('patient')}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition ${
                viewMode === 'patient' ? 'bg-white text-[#1677FF] shadow-sm' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              患者列表
            </button>
            <button
              onClick={() => setViewMode('department')}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition flex items-center gap-1.5 ${
                viewMode === 'department' ? 'bg-white text-[#1677FF] shadow-sm' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <Building2 className="w-4 h-4" /> 分科室解读
            </button>
          </div>
        </div>

        {viewMode === 'department' ? (
          /* Department View */
          <div className="space-y-6">
            {/* Dept Tab */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4">
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center gap-1 bg-slate-100 rounded-lg p-1">
                  <button
                    onClick={() => { setDeptTab('overview'); setSelectedDept(null); }}
                    className={`px-4 py-1.5 rounded-md text-sm font-medium transition ${
                      deptTab === 'overview' ? 'bg-white text-[#1677FF] shadow-sm' : 'text-slate-500'
                    }`}
                  >
                    科室总览
                  </button>
                  <button
                    onClick={() => setDeptTab('detail')}
                    className={`px-4 py-1.5 rounded-md text-sm font-medium transition ${
                      deptTab === 'detail' ? 'bg-white text-[#1677FF] shadow-sm' : 'text-slate-500'
                    }`}
                    disabled={!selectedDept}
                  >
                    科室详情
                  </button>
                </div>
                {selectedDept && (
                  <span className="text-sm text-slate-600">
                    当前科室：<span className="font-medium text-[#1677FF]">{selectedDept}</span>
                    <button onClick={() => { setSelectedDept(null); setDeptTab('overview'); }} className="ml-2 text-slate-400 hover:text-slate-600">
                      <X className="w-4 h-4" />
                    </button>
                  </span>
                )}
              </div>

              {deptTab === 'overview' ? (
                /* Dept Overview Cards */
                <div className="grid grid-cols-3 gap-4">
                  {deptStats.map((dept) => (
                    <div
                      key={dept.name}
                      onClick={() => { setSelectedDept(dept.name); setDeptTab('detail'); }}
                      className="bg-slate-50 rounded-xl border border-slate-200 p-4 hover:border-[#1677FF] hover:shadow-md transition cursor-pointer"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="text-sm font-semibold text-slate-800">{dept.name}</h3>
                        <span className="text-xs text-slate-400">{dept.total} 份报告</span>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1.5">
                          <AlertCircle className="w-4 h-4 text-[#FF4D4F]" />
                          <span className="text-sm text-slate-700">{dept.abnormal} 异常</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <CheckCircle className="w-4 h-4 text-[#52C41A]" />
                          <span className="text-sm text-slate-700">{dept.normal} 正常</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Clock className="w-4 h-4 text-[#FAAD14]" />
                          <span className="text-sm text-slate-700">{dept.pending} 待解读</span>
                        </div>
                      </div>
                      <div className="mt-3 h-2 bg-slate-200 rounded-full overflow-hidden flex">
                        <div className="bg-[#FF4D4F] h-full" style={{ width: `${(dept.abnormal / dept.total) * 100}%` }} />
                        <div className="bg-[#52C41A] h-full" style={{ width: `${(dept.normal / dept.total) * 100}%` }} />
                        <div className="bg-[#FAAD14] h-full" style={{ width: `${(dept.pending / dept.total) * 100}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                /* Dept Detail - Patient List */
                <div className="overflow-hidden rounded-xl border border-slate-200">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200">
                        {['患者编号', '患者姓名', '性别', '年龄', '报告数', '报告日期', '状态', '操作'].map((h) => (
                          <th key={h} className="px-4 py-3 text-left font-medium text-slate-600">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {selectedDeptPatients.map((p) => (
                        <tr key={p.id} className="border-b border-slate-100 hover:bg-slate-50/50">
                          <td className="px-4 py-3 text-slate-700">{p.id}</td>
                          <td className="px-4 py-3 text-slate-900 font-medium">{p.name}</td>
                          <td className="px-4 py-3 text-slate-600">{p.gender}</td>
                          <td className="px-4 py-3 text-slate-600">{p.age}</td>
                          <td className="px-4 py-3">
                            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-[#1677FF]/10 text-[#1677FF]">
                              {p.reportCount}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-slate-500">{p.reportDate}</td>
                          <td className="px-4 py-3">
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium bg-[#FF4D4F]/10 text-[#FF4D4F]">
                              <AlertCircle className="w-3 h-3" /> 异常
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-3">
                              <button
                                onClick={() => setModalPatient(p)}
                                className="text-[#1677FF] hover:text-[#4096ff] inline-flex items-center gap-1 text-sm"
                              >
                                <Eye className="w-4 h-4" /> 解读
                              </button>
                              <Link
                                href={`/smart-lab/ai-interpret/${p.id}`}
                                className="text-[#52C41A] hover:text-[#73d13d] inline-flex items-center gap-1 text-sm"
                              >
                                <FileText className="w-4 h-4" /> 详情
                              </Link>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Dept Summary Stats */}
            <div className="grid grid-cols-4 gap-4">
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center">
                  <Building2 className="w-5 h-5 text-[#1677FF]" />
                </div>
                <div>
                  <div className="text-xl font-semibold text-slate-900">{departments.length - 1}</div>
                  <div className="text-xs text-slate-500">送检科室数</div>
                </div>
              </div>
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-green-50 flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-[#52C41A]" />
                </div>
                <div>
                  <div className="text-xl font-semibold text-slate-900">{deptStats.reduce((sum, d) => sum + d.normal, 0)}</div>
                  <div className="text-xs text-slate-500">正常报告数</div>
                </div>
              </div>
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-red-50 flex items-center justify-center">
                  <AlertCircle className="w-5 h-5 text-[#FF4D4F]" />
                </div>
                <div>
                  <div className="text-xl font-semibold text-slate-900">{deptStats.reduce((sum, d) => sum + d.abnormal, 0)}</div>
                  <div className="text-xs text-slate-500">异常报告数</div>
                </div>
              </div>
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-amber-50 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-[#FAAD14]" />
                </div>
                <div>
                  <div className="text-xl font-semibold text-slate-900">68%</div>
                  <div className="text-xs text-slate-500">科室异常率</div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Patient List View (original) */
          <>
            {/* Filters */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 mb-6">
              <div className="flex flex-wrap items-end gap-4">
                <div>
                  <label className="block text-sm text-slate-500 mb-1">患者编号</label>
                  <input
                    className="h-9 px-3 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-[#1677FF]"
                    placeholder="请输入患者编号"
                    value={filters.id}
                    onChange={(e) => setFilters({ ...filters, id: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm text-slate-500 mb-1">患者姓名</label>
                  <input
                    className="h-9 px-3 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-[#1677FF]"
                    placeholder="请输入患者姓名"
                    value={filters.name}
                    onChange={(e) => setFilters({ ...filters, name: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm text-slate-500 mb-1">送检科室</label>
                  <select
                    className="h-9 px-3 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-[#1677FF] bg-white"
                    value={filters.department}
                    onChange={(e) => setFilters({ ...filters, department: e.target.value })}
                  >
                    {departments.map((d) => (
                      <option key={d}>{d}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-slate-500 mb-1">报告日期</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="date"
                      className="h-9 px-3 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-[#1677FF]"
                      value={filters.dateFrom}
                      onChange={(e) => setFilters({ ...filters, dateFrom: e.target.value })}
                    />
                    <span className="text-slate-400">~</span>
                    <input
                      type="date"
                      className="h-9 px-3 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-[#1677FF]"
                      value={filters.dateTo}
                      onChange={(e) => setFilters({ ...filters, dateTo: e.target.value })}
                    />
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={handleSearch}
                    className="h-9 px-4 bg-[#1677FF] text-white rounded-lg text-sm font-medium hover:bg-[#4096ff] transition-colors inline-flex items-center gap-1"
                  >
                    <Search className="w-4 h-4" /> 搜索
                  </button>
                  <button
                    onClick={handleReset}
                    className="h-9 px-4 border border-slate-300 rounded-lg text-sm text-slate-600 hover:bg-slate-50 transition-colors inline-flex items-center gap-1"
                  >
                    <RotateCcw className="w-4 h-4" /> 重置
                  </button>
                </div>
              </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    {['患者编号', '患者姓名', '性别', '年龄', '送检科室', '智能检验报告数', '报告日期', '操作'].map((h) => (
                      <th key={h} className="px-4 py-3 text-left font-medium text-slate-600">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {data.map((p) => (
                    <tr key={p.id} className="border-b border-slate-100 hover:bg-slate-50/50">
                      <td className="px-4 py-3 text-slate-700">{p.id}</td>
                      <td className="px-4 py-3 text-slate-900 font-medium">{p.name}</td>
                      <td className="px-4 py-3 text-slate-600">{p.gender}</td>
                      <td className="px-4 py-3 text-slate-600">{p.age}</td>
                      <td className="px-4 py-3 text-slate-600">{p.department}</td>
                      <td className="px-4 py-3">
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-[#1677FF]/10 text-[#1677FF]">
                          {p.reportCount}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-slate-500">{p.reportDate}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => setModalPatient(p)}
                            className="text-[#1677FF] hover:text-[#4096ff] inline-flex items-center gap-1 text-sm"
                          >
                            <Eye className="w-4 h-4" /> 查看
                          </button>
                          <Link
                            href={`/smart-lab/ai-interpret/${p.id}`}
                            className="text-[#52C41A] hover:text-[#73d13d] inline-flex items-center gap-1 text-sm"
                          >
                            <FileText className="w-4 h-4" /> 查看详情
                          </Link>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {data.length === 0 && (
                    <tr>
                      <td colSpan={8} className="px-4 py-16 text-center text-slate-400">
                        暂无匹配数据
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
              {/* Pagination hint */}
              <div className="flex items-center justify-between px-4 py-3 border-t border-slate-100 text-sm text-slate-500">
                <span>共 {data.length} 条记录</span>
                <div className="flex items-center gap-1">
                  <button className="p-1 rounded hover:bg-slate-100"><ChevronLeft className="w-4 h-4" /></button>
                  <button className="w-8 h-8 rounded bg-[#1677FF] text-white text-sm">1</button>
                  <button className="p-1 rounded hover:bg-slate-100"><ChevronRight className="w-4 h-4" /></button>
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Modal */}
      {modalPatient && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl max-h-[85vh] overflow-y-auto m-4">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
              <h2 className="text-lg font-semibold text-slate-900">
                AI智能解读 - {modalPatient.name}
              </h2>
              <button onClick={() => setModalPatient(null)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="px-6 py-5 space-y-5">
              {/* Patient info */}
              <div className="flex gap-6 text-sm text-slate-600">
                <span>编号：{modalPatient.id}</span>
                <span>{modalPatient.gender} · {modalPatient.age}岁</span>
                <span>科室：{modalPatient.department}</span>
              </div>

              {/* Summary */}
              <div className="p-4 rounded-lg bg-[#1677FF]/5 border border-[#1677FF]/20">
                <p className="text-sm text-[#1677FF] font-medium">{mockInterpretation.summary}</p>
              </div>

              {/* Items */}
              <div className="space-y-3">
                {mockInterpretation.items.map((item) => (
                  <div key={item.name} className="p-4 rounded-lg border border-slate-200">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-medium text-slate-900 text-sm">{item.name}</span>
                      <span className={`text-sm font-medium ${statusColor(item.status)}`}>
                        {statusLabel(item.status)}
                      </span>
                    </div>
                    <div className="flex gap-4 text-xs text-slate-500 mb-2">
                      <span>结果：{item.value}</span>
                      <span>参考范围：{item.ref}</span>
                    </div>
                    <p className="text-sm text-slate-600">{item.hint}</p>
                  </div>
                ))}
              </div>

              {/* Suggestion */}
              <div className="p-4 rounded-lg bg-[#FAAD14]/5 border border-[#FAAD14]/20">
                <p className="text-sm text-slate-700">{mockInterpretation.suggestion}</p>
              </div>
            </div>
            <div className="px-6 py-4 border-t border-slate-200 flex justify-end">
              <button
                onClick={() => setModalPatient(null)}
                className="h-9 px-6 bg-[#1677FF] text-white rounded-lg text-sm font-medium hover:bg-[#4096ff] transition-colors"
              >
                关闭
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
