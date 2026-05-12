'use client';

import { useState } from 'react';
import {
  Users,
  Plus,
  Search,
  Edit2,
  Trash2,
  Shield,
  UserX,
  Key,
  MoreHorizontal,
  Home,
} from 'lucide-react';
import { mockUsers } from '@/lib/mock-data';

export default function SystemUsers() {
  const [searchKeyword, setSearchKeyword] = useState('');
  const [selectedRole, setSelectedRole] = useState('全部');
  const [selectedStatus, setSelectedStatus] = useState('全部');
  const [showAddModal, setShowAddModal] = useState(false);

  const filteredUsers = mockUsers.filter((user) => {
    if (searchKeyword && !user.name.includes(searchKeyword) && !user.email.includes(searchKeyword)) return false;
    if (selectedRole !== '全部' && user.role !== selectedRole) return false;
    if (selectedStatus !== '全部' && user.status !== selectedStatus) return false;
    return true;
  });

  const getRoleBadge = (role: string) => {
    const colors: Record<string, string> = {
      '系统管理员': 'bg-red-50 text-[#FF4D4F]',
      '质控科管理员': 'bg-blue-50 text-[#1677FF]',
      '质控科专员': 'bg-green-50 text-[#52C41A]',
      '门诊医生': 'bg-amber-50 text-[#FAAD14]',
      '住院医生': 'bg-amber-50 text-[#FAAD14]',
      '病案室人员': 'bg-gray-50 text-[var(--text-secondary)]',
    };
    return colors[role] || 'bg-[var(--background)] text-[var(--text-secondary)]';
  };

  return (
    <div className="h-screen bg-[var(--background)] flex flex-col overflow-hidden">
      {/* Header */}
      <header className="bg-[var(--surface)] border-b border-[var(--border)] px-4 py-2 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-[#722ED1] rounded-lg flex items-center justify-center">
            <Shield className="w-4 h-4 text-white" />
          </div>
          <a href="/" className="p-1.5 hover:bg-[var(--surface-hover)] rounded-lg">
            <Home size={18} className="text-[var(--text-secondary)]" />
          </a>
          <span className="text-base font-semibold text-[var(--text-primary)]">用户权限管理</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] bg-[var(--primary)] rounded-lg hover:bg-[var(--primary-dark)]"
          >
            <Plus size={14} /> 新增用户
          </button>
        </div>
      </header>

      {/* Content */}
      <div className="flex-1 overflow-hidden p-3">
        <div className="h-full flex flex-col gap-3">
          {/* Stats + Filters */}
          <div className="flex items-center gap-3 shrink-0">
            {/* Stats */}
            <div className="flex items-center gap-2 px-3 py-2 bg-[var(--surface)] rounded-lg border border-[var(--border)]">
              <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
                <Users size={16} className="text-[#1677FF]" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[var(--text-primary)]">{mockUsers.length}</p>
                <p className="text-[10px] text-[var(--text-secondary)]">总用户数</p>
              </div>
            </div>
            <div className="flex items-center gap-2 px-3 py-2 bg-[var(--surface)] rounded-lg border border-[var(--border)]">
              <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center">
                <Users size={16} className="text-[#52C41A]" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[var(--text-primary)]">
                  {mockUsers.filter((u) => u.status === '在职').length}
                </p>
                <p className="text-[10px] text-[var(--text-secondary)]">在职</p>
              </div>
            </div>
            <div className="flex items-center gap-2 px-3 py-2 bg-[var(--surface)] rounded-lg border border-[var(--border)]">
              <div className="w-8 h-8 rounded-lg bg-amber-50 flex items-center justify-center">
                <Shield size={16} className="text-[#FAAD14]" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[var(--text-primary)]">6</p>
                <p className="text-[10px] text-[var(--text-secondary)]">角色数量</p>
              </div>
            </div>
            <div className="flex items-center gap-2 px-3 py-2 bg-[var(--surface)] rounded-lg border border-[var(--border)]">
              <div className="w-8 h-8 rounded-lg bg-red-50 flex items-center justify-center">
                <UserX size={16} className="text-[#FF4D4F]" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[var(--text-primary)]">
                  {mockUsers.filter((u) => u.status === '离职').length}
                </p>
                <p className="text-[10px] text-[var(--text-secondary)]">离职</p>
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
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
                className="px-2 py-1.5 text-xs border border-[var(--border)] rounded bg-[var(--surface)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20"
              >
                <option value="全部">全部角色</option>
                <option value="系统管理员">系统管理员</option>
                <option value="质控科管理员">质控科管理员</option>
                <option value="质控科专员">质控科专员</option>
                <option value="门诊医生">门诊医生</option>
                <option value="住院医生">住院医生</option>
              </select>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="px-2 py-1.5 text-xs border border-[var(--border)] rounded bg-[var(--surface)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20"
              >
                <option value="全部">全部状态</option>
                <option value="在职">在职</option>
                <option value="离职">离职</option>
              </select>
            </div>
          </div>

          {/* Table */}
          <div className="flex-1 bg-[var(--surface)] rounded-lg border border-[var(--border)] overflow-hidden">
            <table className="w-full">
              <thead className="bg-[var(--background)]">
                <tr>
                  <th className="text-left px-3 py-2 text-[10px] font-medium text-[var(--text-secondary)]">用户</th>
                  <th className="text-left px-3 py-2 text-[10px] font-medium text-[var(--text-secondary)]">角色</th>
                  <th className="text-left px-3 py-2 text-[10px] font-medium text-[var(--text-secondary)]">科室</th>
                  <th className="text-left px-3 py-2 text-[10px] font-medium text-[var(--text-secondary)]">联系方式</th>
                  <th className="text-left px-3 py-2 text-[10px] font-medium text-[var(--text-secondary)]">状态</th>
                  <th className="text-left px-3 py-2 text-[10px] font-medium text-[var(--text-secondary)]">最后登录</th>
                  <th className="text-right px-3 py-2 text-[10px] font-medium text-[var(--text-secondary)]">操作</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((user) => (
                  <tr key={user.id} className="border-t border-[var(--border)] hover:bg-[var(--background)]/50">
                    <td className="px-3 py-2">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-[var(--primary)] flex items-center justify-center text-white text-xs font-medium">
                          {user.name.charAt(0)}
                        </div>
                        <div>
                          <p className="text-xs font-medium text-[var(--text-primary)]">{user.name}</p>
                          <p className="text-[10px] text-[var(--text-disabled)]">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-2">
                      <span className={`inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium ${getRoleBadge(user.role)}`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="px-3 py-2 text-xs text-[var(--text-primary)]">{user.department}</td>
                    <td className="px-3 py-2 text-xs text-[var(--text-secondary)]">{user.phone}</td>
                    <td className="px-3 py-2">
                      <span className={`inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium ${
                        user.status === '在职' ? 'bg-green-50 text-[#52C41A]' : 'bg-gray-50 text-[var(--text-disabled)]'
                      }`}>
                        {user.status}
                      </span>
                    </td>
                    <td className="px-3 py-2 text-xs text-[var(--text-secondary)]">{user.lastLogin || '-'}</td>
                    <td className="px-3 py-2">
                      <div className="flex items-center justify-end gap-0.5">
                        <button className="p-1 hover:bg-[var(--background)] rounded text-[var(--text-secondary)] hover:text-[#1677FF]">
                          <Edit2 size={12} />
                        </button>
                        <button className="p-1 hover:bg-[var(--background)] rounded text-[var(--text-secondary)] hover:text-[#1677FF]">
                          <Key size={12} />
                        </button>
                        <button className="p-1 hover:bg-[var(--background)] rounded text-[var(--text-secondary)] hover:text-[#FF4D4F]">
                          <Trash2 size={12} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Add User Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
          <div className="bg-[var(--surface)] rounded-xl w-full max-w-md shadow-xl">
            <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border)]">
              <h3 className="text-sm font-semibold text-[var(--text-primary)]">新增用户</h3>
              <button onClick={() => setShowAddModal(false)} className="text-[var(--text-secondary)] hover:text-[var(--text-primary)]">✕</button>
            </div>
            <div className="p-4 space-y-3">
              <div>
                <label className="block text-xs font-medium text-[var(--text-primary)] mb-1">
                  姓名 <span className="text-[#FF4D4F]">*</span>
                </label>
                <input type="text" placeholder="请输入姓名" className="w-full px-3 py-2 text-xs border border-[var(--border)] rounded-lg bg-[var(--surface)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 focus:border-[var(--primary)]" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-[var(--text-primary)] mb-1">
                    角色 <span className="text-[#FF4D4F]">*</span>
                  </label>
                  <select className="w-full px-3 py-2 text-xs border border-[var(--border)] rounded-lg bg-[var(--surface)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20">
                    <option value="">请选择角色</option>
                    <option value="门诊医生">门诊医生</option>
                    <option value="住院医生">住院医生</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-[var(--text-primary)] mb-1">
                    科室
                  </label>
                  <select className="w-full px-3 py-2 text-xs border border-[var(--border)] rounded-lg bg-[var(--surface)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20">
                    <option value="">请选择科室</option>
                    <option value="心内科">心内科</option>
                    <option value="呼吸内科">呼吸内科</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-[var(--text-primary)] mb-1">
                  手机号 <span className="text-[#FF4D4F]">*</span>
                </label>
                <input type="tel" placeholder="请输入手机号" className="w-full px-3 py-2 text-xs border border-[var(--border)] rounded-lg bg-[var(--surface)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 focus:border-[var(--primary)]" />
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
