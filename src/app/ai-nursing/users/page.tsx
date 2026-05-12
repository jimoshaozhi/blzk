'use client';

import { useState } from 'react';
import { Search, Download, RefreshCw, Eye, Lock, Unlock, Filter, User, Phone, ChevronLeft, ChevronRight } from 'lucide-react';

const mockUsers = [
  { id: 1, phone: '17702031276', nickname: '微信用户', avatar: null, gender: '-', birthday: '-', balance: 0.00, status: '正常', regTime: '2021-06-01 10:20:00' },
  { id: 2, phone: '15502733151', nickname: '微信用户', avatar: null, gender: '-', birthday: '-', balance: 0.00, status: '正常', regTime: '2021-06-02 11:30:00' },
  { id: 3, phone: '13433281390', nickname: '微信用户', avatar: null, gender: '-', birthday: '-', balance: 0.00, status: '正常', regTime: '2021-06-03 14:10:00' },
  { id: 4, phone: '13537139744', nickname: '李梅', avatar: null, gender: '女', birthday: '1985-03-12', balance: 120.50, status: '正常', regTime: '2021-06-04 09:00:00' },
  { id: 5, phone: '18644221100', nickname: '张大勇', avatar: null, gender: '男', birthday: '1978-07-20', balance: 0.00, status: '冻结', regTime: '2021-06-05 16:00:00' },
  { id: 6, phone: '13912345678', nickname: '王芳', avatar: null, gender: '女', birthday: '1990-11-05', balance: 55.00, status: '正常', regTime: '2021-06-06 08:30:00' },
  { id: 7, phone: '15888990011', nickname: '赵强', avatar: null, gender: '男', birthday: '1965-02-28', balance: 0.00, status: '正常', regTime: '2021-06-07 17:20:00' },
  { id: 8, phone: '13700220033', nickname: '孙洁', avatar: null, gender: '女', birthday: '2000-06-15', balance: 200.00, status: '正常', regTime: '2021-06-08 12:45:00' },
];

export default function UsersPage() {
  const [search, setSearch] = useState('');
  const [gender, setGender] = useState('');
  const [status, setStatus] = useState('');

  const filtered = mockUsers.filter((u) => {
    const matchSearch = !search || u.phone.includes(search) || u.nickname.includes(search);
    const matchGender = !gender || u.gender === gender;
    const matchStatus = !status || u.status === status;
    return matchSearch && matchGender && matchStatus;
  });

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-[var(--text-primary)] mb-1">用户管理</h1>
        <p className="text-[var(--text-secondary)]">管理平台注册用户，支持查询、查看详情及账号冻结操作</p>
      </div>

      {/* Filter Bar */}
      <div className="bg-white rounded-lg border border-[var(--border)] p-4 mb-4 flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[180px]">
          <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-secondary)]" />
          <input
            type="text"
            placeholder="手机号"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 border border-[var(--border)] rounded-lg text-sm focus:outline-none focus:border-emerald-400"
          />
        </div>
        <div className="relative min-w-[130px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-secondary)]" />
          <input
            type="text"
            placeholder="昵称"
            className="w-full pl-9 pr-3 py-2 border border-[var(--border)] rounded-lg text-sm focus:outline-none focus:border-emerald-400"
          />
        </div>
        <select
          value={gender}
          onChange={(e) => setGender(e.target.value)}
          className="px-3 py-2 border border-[var(--border)] rounded-lg text-sm focus:outline-none focus:border-emerald-400 text-[var(--text-secondary)]"
        >
          <option value="">请选择性别</option>
          <option value="男">男</option>
          <option value="女">女</option>
        </select>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="px-3 py-2 border border-[var(--border)] rounded-lg text-sm focus:outline-none focus:border-emerald-400 text-[var(--text-secondary)]"
        >
          <option value="">请选择状态</option>
          <option value="正常">正常</option>
          <option value="冻结">冻结</option>
        </select>
        <button className="px-4 py-2 bg-emerald-500 text-white rounded-lg text-sm hover:bg-emerald-600 transition-colors">查询</button>
        <button onClick={() => { setSearch(''); setGender(''); setStatus(''); }} className="px-4 py-2 border border-[var(--border)] rounded-lg text-sm text-[var(--text-secondary)] hover:bg-gray-50 transition-colors">重置</button>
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
              <th className="px-4 py-3 text-left text-xs font-medium text-[var(--text-secondary)]">手机号</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-[var(--text-secondary)]">昵称</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-[var(--text-secondary)]">头像</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-[var(--text-secondary)]">性别</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-[var(--text-secondary)]">生日</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-[var(--text-secondary)]">余额</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-[var(--text-secondary)]">状态</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-[var(--text-secondary)]">注册时间</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-[var(--text-secondary)]">操作</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((user) => (
              <tr key={user.id} className="border-b border-[var(--border)] last:border-0 hover:bg-emerald-50/30 transition-colors">
                <td className="px-4 py-3"><input type="checkbox" className="rounded" /></td>
                <td className="px-4 py-3 text-sm text-[var(--text-primary)]">{user.phone}</td>
                <td className="px-4 py-3 text-sm text-[var(--text-primary)]">{user.nickname}</td>
                <td className="px-4 py-3">
                  <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">
                    <User className="w-4 h-4 text-gray-400" />
                  </div>
                </td>
                <td className="px-4 py-3 text-sm text-[var(--text-secondary)]">{user.gender}</td>
                <td className="px-4 py-3 text-sm text-[var(--text-secondary)]">{user.birthday}</td>
                <td className="px-4 py-3 text-sm text-[var(--text-primary)]">{user.balance.toFixed(2)}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-0.5 text-xs rounded-full ${user.status === '正常' ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-500'}`}>
                    {user.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-sm text-[var(--text-secondary)]">{user.regTime}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <button className="flex items-center gap-1 text-xs text-emerald-600 hover:text-emerald-700">
                      <Eye className="w-3.5 h-3.5" /> 查看
                    </button>
                    <button className="flex items-center gap-1 text-xs text-orange-500 hover:text-orange-600">
                      {user.status === '正常' ? <><Lock className="w-3.5 h-3.5" /> 冻结</> : <><Unlock className="w-3.5 h-3.5" /> 解冻</>}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {/* Pagination */}
        <div className="flex items-center justify-between px-4 py-3 border-t border-[var(--border)] bg-gray-50">
          <span className="text-sm text-[var(--text-secondary)]">共 4754 条</span>
          <div className="flex items-center gap-1">
            <select className="px-2 py-1 border border-[var(--border)] rounded text-xs text-[var(--text-secondary)]">
              <option>10条/页</option>
              <option>20条/页</option>
            </select>
            <button className="p-1 rounded border border-[var(--border)] text-[var(--text-secondary)] hover:bg-white disabled:opacity-40" disabled>
              <ChevronLeft className="w-4 h-4" />
            </button>
            {[1, 2, 3, 4, 5].map((p) => (
              <button key={p} className={`w-7 h-7 rounded text-xs ${p === 1 ? 'bg-emerald-500 text-white' : 'border border-[var(--border)] text-[var(--text-secondary)] hover:bg-white'}`}>{p}</button>
            ))}
            <span className="text-xs text-[var(--text-secondary)] px-1">...</span>
            <button className="w-7 h-7 rounded text-xs border border-[var(--border)] text-[var(--text-secondary)] hover:bg-white">476</button>
            <button className="p-1 rounded border border-[var(--border)] text-[var(--text-secondary)] hover:bg-white">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
