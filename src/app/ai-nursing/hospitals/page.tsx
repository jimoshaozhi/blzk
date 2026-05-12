'use client';

import { useState } from 'react';
import { Search, Upload, RefreshCw, Eye, ChevronRight, ChevronLeft, Hospital, MapPin, QrCode, CheckCircle, XCircle } from 'lucide-react';

const mockHospitals = [
  {
    id: 1,
    name: '测试项目...（河南省郑州市第三人民医院）',
    type: '三级乙等',
    logo: '🏥',
    bg: '🌆',
    qr: '📱',
    address: '河南省郑...（示例地址）',
    intro: '婴儿（测试项目服务介绍）',
    guide: '中山大学...',
    tipping: true,
    available: false,
    updated: '2025-12-...',
  },
];

export default function HospitalsPage() {
  const [search, setSearch] = useState('');
  const [type, setType] = useState('');
  const [tipping, setTipping] = useState('');
  const [available, setAvailable] = useState('');

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-[var(--text-primary)] mb-1">医院管理</h1>
        <p className="text-[var(--text-secondary)]">管理合作医院信息，配置服务介绍、住院攻略及小程序参数</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        {[
          { label: '合作医院', value: '1', color: 'text-[#1677FF]', bg: 'bg-blue-50', icon: <Hospital className="w-5 h-5" /> },
          { label: '已启用打赏', value: '1', color: 'text-[#00B96B]', bg: 'bg-emerald-50', icon: <CheckCircle className="w-5 h-5" /> },
          { label: '科室总数', value: '73', color: 'text-[#722ED1]', bg: 'bg-purple-50', icon: <Hospital className="w-5 h-5" /> },
          { label: '服务城市', value: '12', color: 'text-[#FA8C16]', bg: 'bg-orange-50', icon: <MapPin className="w-5 h-5" /> },
        ].map((s, i) => (
          <div key={i} className="bg-white rounded-lg border border-[var(--border)] p-4 flex items-center gap-3">
            <div className={`w-10 h-10 rounded-lg ${s.bg} flex items-center justify-center ${s.color}`}>{s.icon}</div>
            <div>
              <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
              <p className="text-xs text-[var(--text-secondary)]">{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Filter */}
      <div className="bg-white rounded-lg border border-[var(--border)] p-4 mb-4 flex flex-wrap items-center gap-3">
        <input placeholder="名称" value={search} onChange={(e) => setSearch(e.target.value)}
          className="px-3 py-2 border border-[var(--border)] rounded-lg text-sm focus:outline-none focus:border-emerald-400 w-40" />
        <select value={type} onChange={(e) => setType(e.target.value)}
          className="px-3 py-2 border border-[var(--border)] rounded-lg text-sm focus:outline-none focus:border-emerald-400 text-[var(--text-secondary)]">
          <option value="">请选择医院类型</option>
          <option value="三级甲等">三级甲等</option>
          <option value="三级乙等">三级乙等</option>
          <option value="二级甲等">二级甲等</option>
        </select>
        <select value={tipping} onChange={(e) => setTipping(e.target.value)}
          className="px-3 py-2 border border-[var(--border)] rounded-lg text-sm focus:outline-none focus:border-emerald-400 text-[var(--text-secondary)]">
          <option value="">请选择是否启用打赏</option>
          <option value="1">是</option>
          <option value="0">否</option>
        </select>
        <select value={available} onChange={(e) => setAvailable(e.target.value)}
          className="px-3 py-2 border border-[var(--border)] rounded-lg text-sm focus:outline-none focus:border-emerald-400 text-[var(--text-secondary)]">
          <option value="">请选择是否可用</option>
          <option value="1">是</option>
          <option value="0">否</option>
        </select>
        <button className="px-4 py-2 bg-emerald-500 text-white rounded-lg text-sm hover:bg-emerald-600 transition-colors">查询</button>
        <button onClick={() => { setSearch(''); setType(''); setTipping(''); setAvailable(''); }}
          className="px-4 py-2 border border-[var(--border)] rounded-lg text-sm text-[var(--text-secondary)] hover:bg-gray-50 transition-colors">重置</button>
        <div className="ml-auto flex gap-2">
          <button className="flex items-center gap-1.5 px-3 py-2 bg-emerald-500 text-white rounded-lg text-sm hover:bg-emerald-600 transition-colors">
            <Upload className="w-4 h-4" /> 导入
          </button>
          <button className="p-2 border border-[var(--border)] rounded-lg text-[var(--text-secondary)] hover:bg-gray-50 transition-colors">
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg border border-[var(--border)] overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 border-b border-[var(--border)]">
              <th className="px-3 py-3 text-left text-xs font-medium text-[var(--text-secondary)]"><input type="checkbox" className="rounded" /></th>
              {['医院名称', '医院类型', '医院logo', '医院背景图', '小程序码', '医院地址', '服务介绍', '住院攻略', '是否启用打赏', '是否可用', '更新时间', '操作'].map(h => (
                <th key={h} className="px-3 py-3 text-left text-xs font-medium text-[var(--text-secondary)]">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {mockHospitals.map((h) => (
              <tr key={h.id} className="border-b border-[var(--border)] last:border-0 hover:bg-emerald-50/30 transition-colors">
                <td className="px-3 py-4"><input type="checkbox" className="rounded" /></td>
                <td className="px-3 py-4">
                  <button className="flex items-center gap-1.5 text-sm text-emerald-600 hover:text-emerald-700 font-medium">
                    <ChevronRight className="w-3.5 h-3.5" /> {h.name}
                  </button>
                </td>
                <td className="px-3 py-4 text-sm text-[var(--text-secondary)]">{h.type}</td>
                <td className="px-3 py-4">
                  <div className="w-10 h-10 rounded-lg bg-red-50 border border-red-100 flex items-center justify-center text-xl">{h.logo}</div>
                </td>
                <td className="px-3 py-4">
                  <div className="w-12 h-10 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center">{h.bg}</div>
                </td>
                <td className="px-3 py-4">
                  <div className="w-10 h-10 rounded-lg bg-gray-50 border border-gray-100 flex items-center justify-center">{h.qr}</div>
                </td>
                <td className="px-3 py-4 text-sm text-[var(--text-secondary)] max-w-[120px] truncate">{h.address}</td>
                <td className="px-3 py-4 text-sm text-[var(--text-secondary)] max-w-[120px] truncate">{h.intro}</td>
                <td className="px-3 py-4 text-sm text-[var(--text-secondary)] max-w-[100px] truncate">{h.guide}</td>
                <td className="px-3 py-4">
                  {h.tipping ? <span className="flex items-center gap-1 text-xs text-emerald-600"><CheckCircle className="w-3.5 h-3.5" />是</span> : <span className="flex items-center gap-1 text-xs text-gray-400"><XCircle className="w-3.5 h-3.5" />否</span>}
                </td>
                <td className="px-3 py-4">
                  {h.available ? <span className="flex items-center gap-1 text-xs text-emerald-600"><CheckCircle className="w-3.5 h-3.5" />是</span> : <span className="flex items-center gap-1 text-xs text-gray-400"><XCircle className="w-3.5 h-3.5" />否</span>}
                </td>
                <td className="px-3 py-4 text-sm text-[var(--text-secondary)]">{h.updated}</td>
                <td className="px-3 py-4">
                  <button className="flex items-center gap-1 text-xs text-emerald-600 hover:text-emerald-700">
                    <Eye className="w-3.5 h-3.5" /> 查看
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="flex items-center justify-between px-4 py-3 border-t border-[var(--border)] bg-gray-50">
          <span className="text-sm text-[var(--text-secondary)]">共 1 条</span>
          <div className="flex items-center gap-1">
            <select className="px-2 py-1 border border-[var(--border)] rounded text-xs text-[var(--text-secondary)]"><option>10条/页</option></select>
            <button className="p-1 rounded border border-[var(--border)] text-[var(--text-secondary)] disabled:opacity-40" disabled><ChevronLeft className="w-4 h-4" /></button>
            <button className="w-7 h-7 rounded text-xs bg-emerald-500 text-white">1</button>
            <button className="p-1 rounded border border-[var(--border)] text-[var(--text-secondary)] disabled:opacity-40" disabled><ChevronRight className="w-4 h-4" /></button>
          </div>
        </div>
      </div>
    </div>
  );
}
