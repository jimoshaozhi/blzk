'use client';

import { useState } from 'react';
import {
  Building2,
  Plus,
  Search,
  Edit2,
  Users,
  FileText,
  TrendingUp,
  MoreHorizontal,
  Home,
} from 'lucide-react';
import { mockDepartments } from '@/lib/mock-data';

export default function SystemDepartments() {
  const [searchKeyword, setSearchKeyword] = useState('');
  const [selectedType, setSelectedType] = useState('全部');
  const [showAddModal, setShowAddModal] = useState(false);

  const filteredDepts = mockDepartments.filter((dept) => {
    if (searchKeyword && !dept.name.includes(searchKeyword)) return false;
    if (selectedType !== '全部' && dept.type !== selectedType) return false;
    return true;
  });

  const getTypeBadge = (type: string) => {
    const colors: Record<string, string> = {
      '门诊': 'bg-blue-50 text-[#1677FF]',
      '住院': 'bg-green-50 text-[#52C41A]',
      '医技': 'bg-amber-50 text-[#FAAD14]',
      '行政': 'bg-gray-50 text-[var(--text-secondary)]',
    };
    return colors[type] || 'bg-[var(--background)] text-[var(--text-secondary)]';
  };

  return (
    <div className="h-screen bg-[var(--background)] flex flex-col overflow-hidden">
      {/* Header */}
      <header className="bg-[var(--surface)] border-b border-[var(--border)] px-4 py-2 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-[#722ED1] rounded-lg flex items-center justify-center">
            <Building2 className="w-4 h-4 text-white" />
          </div>
          <a href="/" className="p-1.5 hover:bg-[var(--surface-hover)] rounded-lg">
            <Home size={18} className="text-[var(--text-secondary)]" />
          </a>
          <span className="text-base font-semibold text-[var(--text-primary)]">科室与人员管理</span>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] bg-[var(--primary)] rounded-lg hover:bg-[var(--primary-dark)]"
        >
          <Plus size={14} /> 新增科室
        </button>
      </header>

      {/* Content */}
      <div className="flex-1 overflow-hidden p-3">
        <div className="h-full flex flex-col gap-3">
          {/* Stats + Filters */}
          <div className="flex items-center gap-3 shrink-0">
            {/* Stats */}
            <div className="flex items-center gap-2 px-3 py-2 bg-[var(--surface)] rounded-lg border border-[var(--border)]">
              <div className="w-7 h-7 rounded bg-blue-50 flex items-center justify-center">
                <Building2 size={14} className="text-[#1677FF]" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[var(--text-primary)]">{mockDepartments.length}</p>
                <p className="text-[10px] text-[var(--text-secondary)]">科室</p>
              </div>
            </div>
            <div className="flex items-center gap-2 px-3 py-2 bg-[var(--surface)] rounded-lg border border-[var(--border)]">
              <div className="w-7 h-7 rounded bg-green-50 flex items-center justify-center">
                <Users size={14} className="text-[#52C41A]" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[var(--text-primary)]">
                  {mockDepartments.reduce((sum, d) => sum + d.staffCount, 0)}
                </p>
                <p className="text-[10px] text-[var(--text-secondary)]">人员</p>
              </div>
            </div>
            <div className="flex items-center gap-2 px-3 py-2 bg-[var(--surface)] rounded-lg border border-[var(--border)]">
              <div className="w-7 h-7 rounded bg-amber-50 flex items-center justify-center">
                <FileText size={14} className="text-[#FAAD14]" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[var(--text-primary)]">
                  {mockDepartments.reduce((sum, d) => sum + d.todayRecords, 0)}
                </p>
                <p className="text-[10px] text-[var(--text-secondary)]">今日病历</p>
              </div>
            </div>
            <div className="flex items-center gap-2 px-3 py-2 bg-[var(--surface)] rounded-lg border border-[var(--border)]">
              <div className="w-7 h-7 rounded bg-red-50 flex items-center justify-center">
                <TrendingUp size={14} className="text-[#FF4D4F]" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[var(--text-primary)]">
                  {(mockDepartments.reduce((sum, d) => sum + d.qcPassRate, 0) / mockDepartments.length).toFixed(1)}%
                </p>
                <p className="text-[10px] text-[var(--text-secondary)]">平均合格率</p>
              </div>
            </div>

            {/* Divider */}
            <div className="w-px h-8 bg-[var(--border)]" />

            {/* Filters */}
            <div className="flex items-center gap-2">
              <div className="relative w-40">
                <Search size={12} className="absolute left-2 top-1/2 -translate-y-1/2 text-[var(--text-disabled)]" />
                <input
                  type="text"
                  placeholder="搜索..."
                  value={searchKeyword}
                  onChange={(e) => setSearchKeyword(e.target.value)}
                  className="w-full pl-8 pr-2 py-1.5 text-xs border border-[var(--border)] rounded bg-[var(--surface)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 focus:border-[var(--primary)]"
                />
              </div>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="px-2 py-1.5 text-xs border border-[var(--border)] rounded bg-[var(--surface)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20"
              >
                <option value="全部">全部</option>
                <option value="门诊">门诊</option>
                <option value="住院">住院</option>
                <option value="医技">医技</option>
                <option value="行政">行政</option>
              </select>
            </div>
          </div>

          {/* Departments Grid */}
          <div className="flex-1 overflow-auto">
            <div className="grid grid-cols-3 gap-2">
              {filteredDepts.map((dept) => (
                <div key={dept.id} className="bg-[var(--surface)] rounded-lg p-3 border border-[var(--border)]">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded bg-blue-50 flex items-center justify-center">
                        <Building2 size={14} className="text-[#1677FF]" />
                      </div>
                      <div>
                        <h3 className="text-sm font-medium text-[var(--text-primary)]">{dept.name}</h3>
                        <span className={`inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium ${getTypeBadge(dept.type)}`}>
                          {dept.type}
                        </span>
                      </div>
                    </div>
                    <button className="p-1 hover:bg-[var(--background)] rounded text-[var(--text-secondary)]">
                      <MoreHorizontal size={14} />
                    </button>
                  </div>

                  <div className="flex gap-2 mb-2">
                    <div className="flex-1 text-center py-2 bg-[var(--background)] rounded">
                      <p className="text-sm font-semibold text-[var(--text-primary)]">{dept.staffCount}</p>
                      <p className="text-[10px] text-[var(--text-secondary)]">人员</p>
                    </div>
                    <div className="flex-1 text-center py-2 bg-[var(--background)] rounded">
                      <p className="text-sm font-semibold text-[var(--text-primary)]">{dept.todayRecords}</p>
                      <p className="text-[10px] text-[var(--text-secondary)]">病历</p>
                    </div>
                    <div className="flex-1 text-center py-2 bg-[var(--background)] rounded">
                      <p className={`text-sm font-semibold ${dept.qcPassRate >= 90 ? 'text-[#52C41A]' : dept.qcPassRate >= 80 ? 'text-[#FAAD14]' : 'text-[#FF4D4F]'}`}>
                        {dept.qcPassRate}%
                      </p>
                      <p className="text-[10px] text-[var(--text-secondary)]">合格</p>
                    </div>
                  </div>

                  <div className="flex gap-1">
                    <button className="flex-1 px-2 py-1.5 text-[11px] font-medium text-[#1677FF] border border-blue-200 rounded hover:bg-blue-50">
                      人员
                    </button>
                    <button className="flex-1 px-2 py-1.5 text-[11px] font-medium text-[var(--text-secondary)] border border-[var(--border)] rounded hover:bg-[var(--background)]">
                      编辑
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Add Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
          <div className="bg-[var(--surface)] rounded-xl w-full max-w-md shadow-xl">
            <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border)]">
              <h3 className="text-sm font-semibold text-[var(--text-primary)]">新增科室</h3>
              <button onClick={() => setShowAddModal(false)} className="text-[var(--text-secondary)] hover:text-[var(--text-primary)]">✕</button>
            </div>
            <div className="p-4 space-y-3">
              <div>
                <label className="block text-xs font-medium text-[var(--text-primary)] mb-1">
                  科室名称 <span className="text-[#FF4D4F]">*</span>
                </label>
                <input type="text" placeholder="请输入科室名称" className="w-full px-3 py-2 text-xs border border-[var(--border)] rounded-lg bg-[var(--surface)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 focus:border-[var(--primary)]" />
              </div>
              <div>
                <label className="block text-xs font-medium text-[var(--text-primary)] mb-1">
                  科室类型 <span className="text-[#FF4D4F]">*</span>
                </label>
                <select className="w-full px-3 py-2 text-xs border border-[var(--border)] rounded-lg bg-[var(--surface)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20">
                  <option value="">请选择类型</option>
                  <option value="门诊">门诊</option>
                  <option value="住院">住院</option>
                  <option value="医技">医技</option>
                  <option value="行政">行政</option>
                </select>
              </div>
            </div>
            <div className="flex items-center justify-end gap-2 px-4 py-3 border-t border-[var(--border)]">
              <button onClick={() => setShowAddModal(false)} className="px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] border border-[var(--border)] rounded-lg hover:bg-[var(--background)]">
                取消
              </button>
              <button className="px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] bg-[var(--primary)] rounded-lg hover:bg-[var(--primary-dark)]">
                保存
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
