'use client';

import { useState } from 'react';
import { Search, RefreshCw, Eye, ChevronLeft, ChevronRight, Building2, Image } from 'lucide-react';

const mockDepts = [
  { id: 1, name: '儿科(练习场)', icon: '🌄', sort: 9, updated: '2024-12-09 11:53:24' },
  { id: 2, name: '全科(练习场)', icon: '🌤️', sort: 10, updated: '2022-08-10 16:28:14' },
  { id: 3, name: '妇科(练习场)', icon: '🌸', sort: 13, updated: '2022-08-10 16:28:29' },
  { id: 4, name: '五官科(练习场)', icon: '🏞️', sort: 15, updated: '2022-08-10 16:28:48' },
  { id: 5, name: '心血管内科', icon: '❤️', sort: 1, updated: '2024-01-15 10:00:00' },
  { id: 6, name: '神经内科', icon: '🧠', sort: 2, updated: '2024-01-15 10:05:00' },
  { id: 7, name: '外科', icon: '🏥', sort: 3, updated: '2024-01-15 10:10:00' },
  { id: 8, name: '妇产科', icon: '👶', sort: 4, updated: '2024-01-15 10:15:00' },
  { id: 9, name: '骨科', icon: '🦴', sort: 5, updated: '2024-03-20 09:00:00' },
  { id: 10, name: '内分泌科', icon: '💊', sort: 6, updated: '2024-03-20 09:10:00' },
];

export default function DepartmentsPage() {
  const [search, setSearch] = useState('');

  const filtered = mockDepts.filter((d) => !search || d.name.includes(search));

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-[var(--text-primary)] mb-1">科室库管理</h1>
        <p className="text-[var(--text-secondary)]">维护护理服务科室分类，配置科室图标与展示排序</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-lg border border-[var(--border)] p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-purple-50 flex items-center justify-center">
            <Building2 className="w-5 h-5 text-[#722ED1]" />
          </div>
          <div>
            <p className="text-2xl font-bold text-[var(--text-primary)]">73</p>
            <p className="text-xs text-[var(--text-secondary)]">科室总数</p>
          </div>
        </div>
        <div className="bg-white rounded-lg border border-[var(--border)] p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center">
            <Building2 className="w-5 h-5 text-emerald-500" />
          </div>
          <div>
            <p className="text-2xl font-bold text-[var(--text-primary)]">65</p>
            <p className="text-xs text-[var(--text-secondary)]">已配图科室</p>
          </div>
        </div>
        <div className="bg-white rounded-lg border border-[var(--border)] p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center">
            <Building2 className="w-5 h-5 text-[#1677FF]" />
          </div>
          <div>
            <p className="text-2xl font-bold text-[var(--text-primary)]">12</p>
            <p className="text-xs text-[var(--text-secondary)]">关联医院</p>
          </div>
        </div>
      </div>

      {/* Filter */}
      <div className="bg-white rounded-lg border border-[var(--border)] p-4 mb-4 flex items-center gap-3">
        <div className="relative flex-1 max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-secondary)]" />
          <input
            type="text"
            placeholder="科室名称"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 border border-[var(--border)] rounded-lg text-sm focus:outline-none focus:border-emerald-400"
          />
        </div>
        <button className="px-4 py-2 bg-emerald-500 text-white rounded-lg text-sm hover:bg-emerald-600 transition-colors">查询</button>
        <button onClick={() => setSearch('')} className="px-4 py-2 border border-[var(--border)] rounded-lg text-sm text-[var(--text-secondary)] hover:bg-gray-50 transition-colors">重置</button>
        <div className="ml-auto">
          <button className="flex items-center gap-1.5 px-3 py-2 border border-[var(--border)] rounded-lg text-sm text-[var(--text-secondary)] hover:bg-gray-50 transition-colors">
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg border border-[var(--border)] overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 border-b border-[var(--border)]">
              <th className="px-4 py-3 text-left text-xs font-medium text-[var(--text-secondary)]"><input type="checkbox" className="rounded" /></th>
              <th className="px-4 py-3 text-left text-xs font-medium text-[var(--text-secondary)]">科室名称</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-[var(--text-secondary)]">科室图标</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-[var(--text-secondary)]">排序</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-[var(--text-secondary)]">更新时间</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-[var(--text-secondary)]">操作</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((dept) => (
              <tr key={dept.id} className="border-b border-[var(--border)] last:border-0 hover:bg-emerald-50/30 transition-colors">
                <td className="px-4 py-3"><input type="checkbox" className="rounded" /></td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-purple-400" />
                    <span className="text-sm font-medium text-[var(--text-primary)]">{dept.name}</span>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-100 flex items-center justify-center text-xl">
                    {dept.icon}
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span className="text-sm font-medium text-orange-500">{dept.sort}</span>
                </td>
                <td className="px-4 py-3 text-sm text-[var(--text-secondary)]">{dept.updated}</td>
                <td className="px-4 py-3">
                  <button className="flex items-center gap-1 text-xs text-emerald-600 hover:text-emerald-700">
                    <Eye className="w-3.5 h-3.5" /> 查看
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="flex items-center justify-between px-4 py-3 border-t border-[var(--border)] bg-gray-50">
          <span className="text-sm text-[var(--text-secondary)]">共 73 条</span>
          <div className="flex items-center gap-1">
            <select className="px-2 py-1 border border-[var(--border)] rounded text-xs text-[var(--text-secondary)]">
              <option>10条/页</option>
            </select>
            <button className="p-1 rounded border border-[var(--border)] text-[var(--text-secondary)] disabled:opacity-40" disabled><ChevronLeft className="w-4 h-4" /></button>
            {[1, 2, 3, 4, 5].map((p) => (
              <button key={p} className={`w-7 h-7 rounded text-xs ${p === 1 ? 'bg-emerald-500 text-white' : 'border border-[var(--border)] text-[var(--text-secondary)] hover:bg-white'}`}>{p}</button>
            ))}
            <span className="text-xs text-[var(--text-secondary)] px-1">...</span>
            <button className="w-7 h-7 rounded text-xs border border-[var(--border)] text-[var(--text-secondary)] hover:bg-white">8</button>
            <button className="p-1 rounded border border-[var(--border)] text-[var(--text-secondary)] hover:bg-white"><ChevronRight className="w-4 h-4" /></button>
          </div>
        </div>
      </div>
    </div>
  );
}
