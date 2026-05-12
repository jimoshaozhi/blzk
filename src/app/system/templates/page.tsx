'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  FileText,
  Plus,
  Search,
  Edit2,
  Copy,
  Trash2,
  History,
  Eye,
  Home,
  CheckCircle,
  Clock,
  XCircle,
} from 'lucide-react';
import { mockTemplates } from '@/lib/mock-data';

export default function SystemTemplates() {
  const router = useRouter();
  const [searchKeyword, setSearchKeyword] = useState('');
  const [selectedType, setSelectedType] = useState('全部');

  const filteredTemplates = mockTemplates.filter((t) => {
    if (searchKeyword && !t.name.includes(searchKeyword)) return false;
    if (selectedType !== '全部' && t.type !== selectedType) return false;
    return true;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case '启用':
        return 'bg-green-50 text-[#52C41A] border-green-200';
      case '草稿':
        return 'bg-amber-50 text-[#FAAD14] border-amber-200';
      case '停用':
        return 'bg-red-50 text-[#FF4D4F] border-red-200';
      default:
        return 'bg-[var(--background)] text-[var(--text-secondary)]';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case '启用':
        return <CheckCircle size={10} />;
      case '草稿':
        return <Clock size={10} />;
      case '停用':
        return <XCircle size={10} />;
      default:
        return null;
    }
  };

  const stats = {
    total: mockTemplates.length,
    types: new Set(mockTemplates.map((t) => t.type)).size,
    versions: mockTemplates.filter((t) => t.status === '启用').length,
    usage: mockTemplates.reduce((sum, t) => sum + t.usageCount, 0),
  };

  return (
    <div className="h-screen bg-[var(--background)] flex flex-col overflow-hidden">
      {/* Header */}
      <header className="bg-[var(--surface)] border-b border-[var(--border)] px-4 py-2 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-[#722ED1] rounded-lg flex items-center justify-center">
            <FileText className="w-4 h-4 text-white" />
          </div>
          <a href="/" className="p-1.5 hover:bg-[var(--surface-hover)] rounded-lg">
            <Home size={18} className="text-[var(--text-secondary)]" />
          </a>
          <span className="text-base font-semibold text-[var(--text-primary)]">模板配置管理</span>
        </div>
        <button
          onClick={() => router.push('/system/templates/new')}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] bg-[var(--primary)] rounded-lg hover:bg-[var(--primary-dark)]"
        >
          <Plus size={14} /> 新增模板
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
                <FileText size={14} className="text-[#1677FF]" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[var(--text-primary)]">{stats.total}</p>
                <p className="text-[10px] text-[var(--text-secondary)]">模板</p>
              </div>
            </div>
            <div className="flex items-center gap-2 px-3 py-2 bg-[var(--surface)] rounded-lg border border-[var(--border)]">
              <div className="w-7 h-7 rounded bg-green-50 flex items-center justify-center">
                <FileText size={14} className="text-[#52C41A]" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[var(--text-primary)]">{stats.types}</p>
                <p className="text-[10px] text-[var(--text-secondary)]">类型</p>
              </div>
            </div>
            <div className="flex items-center gap-2 px-3 py-2 bg-[var(--surface)] rounded-lg border border-[var(--border)]">
              <div className="w-7 h-7 rounded bg-amber-50 flex items-center justify-center">
                <CheckCircle size={14} className="text-[#FAAD14]" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[var(--text-primary)]">{stats.versions}</p>
                <p className="text-[10px] text-[var(--text-secondary)]">启用</p>
              </div>
            </div>
            <div className="flex items-center gap-2 px-3 py-2 bg-[var(--surface)] rounded-lg border border-[var(--border)]">
              <div className="w-7 h-7 rounded bg-red-50 flex items-center justify-center">
                <History size={14} className="text-[#FF4D4F]" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[var(--text-primary)]">
                  {(stats.usage / 10000).toFixed(1)}万
                </p>
                <p className="text-[10px] text-[var(--text-secondary)]">累计使用</p>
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
                <option value="门诊病历">门诊病历</option>
                <option value="入院记录">入院记录</option>
                <option value="病程记录">病程记录</option>
                <option value="出院小结">出院小结</option>
              </select>
            </div>
          </div>

          {/* Table */}
          <div className="flex-1 bg-[var(--surface)] rounded-lg border border-[var(--border)] overflow-hidden">
            <table className="w-full">
              <thead className="bg-[var(--background)]">
                <tr>
                  <th className="text-left px-3 py-2 text-[10px] font-medium text-[var(--text-secondary)]">模板名称</th>
                  <th className="text-left px-3 py-2 text-[10px] font-medium text-[var(--text-secondary)]">类型</th>
                  <th className="text-left px-3 py-2 text-[10px] font-medium text-[var(--text-secondary)]">适用科室</th>
                  <th className="text-left px-3 py-2 text-[10px] font-medium text-[var(--text-secondary)]">状态</th>
                  <th className="text-left px-3 py-2 text-[10px] font-medium text-[var(--text-secondary)]">版本</th>
                  <th className="text-left px-3 py-2 text-[10px] font-medium text-[var(--text-secondary)]">更新人</th>
                  <th className="text-left px-3 py-2 text-[10px] font-medium text-[var(--text-secondary)]">更新日期</th>
                  <th className="text-right px-3 py-2 text-[10px] font-medium text-[var(--text-secondary)]">使用次数</th>
                  <th className="text-right px-3 py-2 text-[10px] font-medium text-[var(--text-secondary)]">操作</th>
                </tr>
              </thead>
              <tbody>
                {filteredTemplates.map((template) => (
                  <tr
                    key={template.id}
                    className="border-t border-[var(--border)] hover:bg-[var(--background)]/50 cursor-pointer"
                    onClick={() => router.push(`/system/templates/${template.id}`)}
                  >
                    <td className="px-3 py-2">
                      <div className="flex items-center gap-2">
                        <FileText size={14} className="text-[var(--text-disabled)]" />
                        <span className="text-xs font-medium text-[var(--text-primary)]">{template.name}</span>
                      </div>
                    </td>
                    <td className="px-3 py-2 text-xs text-[var(--text-secondary)]">{template.type}</td>
                    <td className="px-3 py-2 text-xs text-[var(--text-secondary)]">{template.department}</td>
                    <td className="px-3 py-2">
                      <span className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-medium border ${getStatusBadge(template.status)}`}>
                        {getStatusIcon(template.status)}
                        {template.status}
                      </span>
                    </td>
                    <td className="px-3 py-2">
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-blue-50 text-[#1677FF]">
                        v{template.version}
                      </span>
                    </td>
                    <td className="px-3 py-2 text-xs text-[var(--text-secondary)]">{template.updatedBy}</td>
                    <td className="px-3 py-2 text-xs text-[var(--text-secondary)]">{template.updatedAt}</td>
                    <td className="px-3 py-2 text-xs text-[var(--text-primary)] text-right">
                      {template.usageCount.toLocaleString()}
                    </td>
                    <td className="px-3 py-2" onClick={(e) => e.stopPropagation()}>
                      <div className="flex items-center justify-end gap-0.5">
                        <button className="p-1 hover:bg-[var(--background)] rounded text-[var(--text-secondary)] hover:text-[#1677FF]" title="预览">
                          <Eye size={12} />
                        </button>
                        <button
                          onClick={() => router.push(`/system/templates/${template.id}`)}
                          className="p-1 hover:bg-[var(--background)] rounded text-[var(--text-secondary)] hover:text-[#1677FF]" title="编辑"
                        >
                          <Edit2 size={12} />
                        </button>
                        <button className="p-1 hover:bg-[var(--background)] rounded text-[var(--text-secondary)] hover:text-[#1677FF]" title="复制">
                          <Copy size={12} />
                        </button>
                        <button className="p-1 hover:bg-[var(--background)] rounded text-[var(--text-secondary)] hover:text-[#1677FF]" title="历史">
                          <History size={12} />
                        </button>
                        <button className="p-1 hover:bg-[var(--background)] rounded text-[var(--text-secondary)] hover:text-[#FF4D4F]" title="删除">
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
    </div>
  );
}
