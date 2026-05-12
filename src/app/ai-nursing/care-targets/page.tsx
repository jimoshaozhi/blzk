'use client';

import { useState } from 'react';
import { Search, Download, RefreshCw, Eye, Phone, User, AlertCircle, ChevronLeft, ChevronRight } from 'lucide-react';

const mockTargets = [
  { id: 1, user: '浩明9', name: '为', gender: '男', phone: '1323333333', emergency: '13266666666', updated: '2021-07-12 14:44:02' },
  { id: 2, user: '陈学提', name: '盖地虎', gender: '男', phone: '1882111111', emergency: '13312210011', updated: '2021-07-05 11:07:56' },
  { id: 3, user: '边芊', name: '谢霆锋', gender: '男', phone: '122', emergency: '111', updated: '2021-06-29 14:51:58' },
  { id: 4, user: '边芊', name: '刘老六', gender: '男', phone: '1333', emergency: '1444', updated: '2021-06-29 10:51:41' },
  { id: 5, user: '边芊', name: '张五', gender: '女', phone: '133', emergency: '144', updated: '2021-06-29 10:51:10' },
  { id: 6, user: '边芊', name: '张三', gender: '男', phone: '133', emergency: '144', updated: '2021-06-29 10:50:38' },
  { id: 7, user: '边芊', name: '王五', gender: '男', phone: '13922496341', emergency: '13922496327', updated: '2021-06-25 10:02:23' },
  { id: 8, user: '随风微笑', name: '李白', gender: '男', phone: '13922496341', emergency: '13922496327', updated: '2021-06-25 09:41:55' },
  { id: 9, user: '臻妙木雕', name: '潘秋娜', gender: '女', phone: '135', emergency: '152', updated: '2021-06-24 13:37:42' },
  { id: 10, user: '陈学提', name: '周慧敏', gender: '女', phone: '12200136644', emergency: '18699363366', updated: '2021-06-21 15:53:32' },
];

export default function CareTargetsPage() {
  const [selectedUser, setSelectedUser] = useState('');

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-[var(--text-primary)] mb-1">服务对象</h1>
        <p className="text-[var(--text-secondary)]">管理用户添加的被护理人信息，包含紧急联系人</p>
      </div>

      {/* Filter */}
      <div className="bg-white rounded-lg border border-[var(--border)] p-4 mb-4 flex items-center gap-3">
        <div className="relative flex-1 max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-secondary)]" />
          <input
            type="text"
            placeholder="请选择用户"
            value={selectedUser}
            onChange={(e) => setSelectedUser(e.target.value)}
            className="w-full pl-9 pr-3 py-2 border border-[var(--border)] rounded-lg text-sm focus:outline-none focus:border-emerald-400"
          />
        </div>
        <button className="px-4 py-2 bg-emerald-500 text-white rounded-lg text-sm hover:bg-emerald-600 transition-colors">查询</button>
        <button onClick={() => setSelectedUser('')} className="px-4 py-2 border border-[var(--border)] rounded-lg text-sm text-[var(--text-secondary)] hover:bg-gray-50 transition-colors">重置</button>
        <div className="ml-auto flex gap-2">
          <button className="flex items-center gap-1.5 px-3 py-2 border border-[var(--border)] rounded-lg text-sm text-[var(--text-secondary)] hover:bg-gray-50 transition-colors">
            <Download className="w-4 h-4" /> 导出
          </button>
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
              <th className="px-4 py-3 text-left text-xs font-medium text-[var(--text-secondary)]">用户</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-[var(--text-secondary)]">姓名</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-[var(--text-secondary)]">性别</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-[var(--text-secondary)]">手机号码</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-[var(--text-secondary)]">紧急联系人电话</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-[var(--text-secondary)]">更新时间</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-[var(--text-secondary)]">操作</th>
            </tr>
          </thead>
          <tbody>
            {mockTargets.map((t) => (
              <tr key={t.id} className="border-b border-[var(--border)] last:border-0 hover:bg-emerald-50/30 transition-colors">
                <td className="px-4 py-3"><input type="checkbox" className="rounded" /></td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 text-xs font-medium">
                      {t.user[0]}
                    </div>
                    <span className="text-sm text-[var(--text-primary)]">{t.user}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-sm font-medium text-[var(--text-primary)]">{t.name}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-0.5 text-xs rounded-full ${t.gender === '男' ? 'bg-blue-50 text-blue-600' : 'bg-pink-50 text-pink-600'}`}>
                    {t.gender}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1.5 text-sm text-[var(--text-primary)]">
                    <Phone className="w-3.5 h-3.5 text-emerald-500" />
                    {t.phone}
                  </div>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1.5 text-sm text-[var(--text-secondary)]">
                    <AlertCircle className="w-3.5 h-3.5 text-orange-400" />
                    {t.emergency}
                  </div>
                </td>
                <td className="px-4 py-3 text-sm text-[var(--text-secondary)]">{t.updated}</td>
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
          <span className="text-sm text-[var(--text-secondary)]">共 207 条</span>
          <div className="flex items-center gap-1">
            <select className="px-2 py-1 border border-[var(--border)] rounded text-xs text-[var(--text-secondary)]">
              <option>10条/页</option>
            </select>
            <button className="p-1 rounded border border-[var(--border)] text-[var(--text-secondary)] disabled:opacity-40" disabled>
              <ChevronLeft className="w-4 h-4" />
            </button>
            {[1, 2, 3, 4, 5].map((p) => (
              <button key={p} className={`w-7 h-7 rounded text-xs ${p === 1 ? 'bg-emerald-500 text-white' : 'border border-[var(--border)] text-[var(--text-secondary)] hover:bg-white'}`}>{p}</button>
            ))}
            <span className="text-xs text-[var(--text-secondary)] px-1">...</span>
            <button className="w-7 h-7 rounded text-xs border border-[var(--border)] text-[var(--text-secondary)] hover:bg-white">21</button>
            <button className="p-1 rounded border border-[var(--border)] text-[var(--text-secondary)] hover:bg-white">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
