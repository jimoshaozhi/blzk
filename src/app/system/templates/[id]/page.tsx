'use client';

import { useState, use } from 'react';
import { useRouter } from 'next/navigation';
import {
  FileText,
  Save,
  ArrowLeft,
  Clock,
  User,
  Building2,
  Eye,
  Edit2,
  History,
  CheckCircle,
  XCircle,
} from 'lucide-react';
import { mockTemplates } from '@/lib/mock-data';

export default function TemplateDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const template = mockTemplates.find((t) => t.id === id);

  const [isEditing, setIsEditing] = useState(false);
  const [editedTemplate, setEditedTemplate] = useState(template ? { ...template } : null);

  if (!template || !editedTemplate) {
    return (
      <div className="h-screen bg-[var(--background)] flex items-center justify-center">
        <div className="text-center">
          <FileText size={48} className="text-[var(--text-disabled)] mx-auto mb-4" />
          <p className="text-[var(--text-secondary)]">模板不存在</p>
          <button
            onClick={() => router.back()}
            className="mt-4 px-4 py-2 text-sm text-[var(--text-primary)] bg-[var(--primary)] rounded-lg hover:bg-[var(--primary-dark)]"
          >
            返回
          </button>
        </div>
      </div>
    );
  }

  const handleSave = () => {
    // In real app, would save to backend
    setIsEditing(false);
  };

  const statusOptions = ['启用', '草稿', '停用'];
  const typeOptions = ['门诊病历', '入院记录', '病程记录', '出院小结'];

  return (
    <div className="h-screen bg-[var(--background)] flex flex-col overflow-hidden">
      {/* Header */}
      <header className="bg-[var(--surface)] border-b border-[var(--border)] px-4 py-2 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <button
            onClick={() => router.push('/system/templates')}
            className="p-1.5 hover:bg-[var(--surface-hover)] rounded-lg"
          >
            <ArrowLeft size={18} className="text-[var(--text-secondary)]" />
          </button>
          <div className="w-8 h-8 bg-[#722ED1] rounded-lg flex items-center justify-center">
            <FileText className="w-4 h-4 text-white" />
          </div>
          <span className="text-base font-semibold text-[var(--text-primary)]">
            {isEditing ? '编辑模板' : '模板详情'}
          </span>
        </div>
        <div className="flex items-center gap-2">
          {!isEditing ? (
            <button
              onClick={() => setIsEditing(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] bg-[var(--primary)] rounded-lg hover:bg-[var(--primary-dark)]"
            >
              <Edit2 size={14} /> 编辑
            </button>
          ) : (
            <>
              <button
                onClick={() => setIsEditing(false)}
                className="px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] border border-[var(--border)] rounded-lg hover:bg-[var(--background)]"
              >
                取消
              </button>
              <button
                onClick={handleSave}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] bg-[var(--primary)] rounded-lg hover:bg-[var(--primary-dark)]"
              >
                <Save size={14} /> 保存
              </button>
            </>
          )}
        </div>
      </header>

      {/* Content */}
      <div className="flex-1 overflow-hidden p-4">
        <div className="h-full flex gap-4">
          {/* Left Panel - Template Info */}
          <div className="w-80 bg-[var(--surface)] rounded-lg border border-[var(--border)] flex flex-col overflow-hidden">
            <div className="p-3 border-b border-[var(--border)]">
              <h2 className="text-sm font-medium text-[var(--text-primary)]">模板信息</h2>
            </div>
            <div className="flex-1 overflow-auto p-3 space-y-3">
              <div>
                <label className="block text-[10px] font-medium text-[var(--text-secondary)] mb-1">
                  模板名称
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    value={editedTemplate.name}
                    onChange={(e) => setEditedTemplate({ ...editedTemplate, name: e.target.value })}
                    className="w-full px-2 py-1.5 text-xs border border-[var(--border)] rounded bg-[var(--surface)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20"
                  />
                ) : (
                  <p className="text-xs text-[var(--text-primary)] font-medium">{template.name}</p>
                )}
              </div>

              <div>
                <label className="block text-[10px] font-medium text-[var(--text-secondary)] mb-1">
                  模板类型
                </label>
                {isEditing ? (
                  <select
                    value={editedTemplate.type}
                    onChange={(e) => setEditedTemplate({ ...editedTemplate, type: e.target.value as typeof template.type })}
                    className="w-full px-2 py-1.5 text-xs border border-[var(--border)] rounded bg-[var(--surface)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20"
                  >
                    {typeOptions.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                ) : (
                  <p className="text-xs text-[var(--text-primary)]">{template.type}</p>
                )}
              </div>

              <div>
                <label className="block text-[10px] font-medium text-[var(--text-secondary)] mb-1">
                  适用科室
                </label>
                <div className="flex items-center gap-1.5">
                  <Building2 size={12} className="text-[var(--text-disabled)]" />
                  {isEditing ? (
                    <input
                      type="text"
                      value={editedTemplate.department}
                      onChange={(e) => setEditedTemplate({ ...editedTemplate, department: e.target.value })}
                      className="flex-1 px-2 py-1.5 text-xs border border-[var(--border)] rounded bg-[var(--surface)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20"
                    />
                  ) : (
                    <p className="text-xs text-[var(--text-primary)]">{template.department}</p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-medium text-[var(--text-secondary)] mb-1">
                  状态
                </label>
                {isEditing ? (
                  <select
                    value={editedTemplate.status}
                    onChange={(e) => setEditedTemplate({ ...editedTemplate, status: e.target.value as typeof template.status })}
                    className="w-full px-2 py-1.5 text-xs border border-[var(--border)] rounded bg-[var(--surface)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20"
                  >
                    {statusOptions.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                ) : (
                  <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-medium ${
                    template.status === '启用' ? 'bg-green-50 text-[#52C41A]' :
                    template.status === '草稿' ? 'bg-amber-50 text-[#FAAD14]' :
                    'bg-red-50 text-[#FF4D4F]'
                  }`}>
                    {template.status === '启用' ? <CheckCircle size={10} /> : template.status === '草稿' ? <Clock size={10} /> : <XCircle size={10} />}
                    {template.status}
                  </span>
                )}
              </div>

              <div>
                <label className="block text-[10px] font-medium text-[var(--text-secondary)] mb-1">
                  版本
                </label>
                <p className="text-xs text-[var(--text-primary)]">v{template.version}</p>
              </div>

              <div>
                <label className="block text-[10px] font-medium text-[var(--text-secondary)] mb-1">
                  更新人
                </label>
                <div className="flex items-center gap-1.5">
                  <User size={12} className="text-[var(--text-disabled)]" />
                  <p className="text-xs text-[var(--text-primary)]">{template.updatedBy}</p>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-medium text-[var(--text-secondary)] mb-1">
                  更新日期
                </label>
                <div className="flex items-center gap-1.5">
                  <Clock size={12} className="text-[var(--text-disabled)]" />
                  <p className="text-xs text-[var(--text-primary)]">{template.updatedAt}</p>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-medium text-[var(--text-secondary)] mb-1">
                  使用次数
                </label>
                <p className="text-xs text-[var(--text-primary)]">{template.usageCount.toLocaleString()}</p>
              </div>

              <div className="pt-2 border-t border-[var(--border)]">
                <label className="block text-[10px] font-medium text-[var(--text-secondary)] mb-1">
                  模板描述
                </label>
                {isEditing ? (
                  <textarea
                    value={editedTemplate.description}
                    onChange={(e) => setEditedTemplate({ ...editedTemplate, description: e.target.value })}
                    rows={3}
                    className="w-full px-2 py-1.5 text-xs border border-[var(--border)] rounded bg-[var(--surface)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 resize-none"
                  />
                ) : (
                  <p className="text-[10px] text-[var(--text-secondary)] leading-relaxed">
                    {template.description}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Right Panel - Template Content */}
          <div className="flex-1 bg-[var(--surface)] rounded-lg border border-[var(--border)] flex flex-col overflow-hidden">
            <div className="p-3 border-b border-[var(--border)] flex items-center justify-between">
              <h2 className="text-sm font-medium text-[var(--text-primary)]">模板内容</h2>
              <div className="flex items-center gap-1">
                <button className="p-1.5 hover:bg-[var(--background)] rounded text-[var(--text-secondary)] hover:text-[var(--text-primary)]" title="预览">
                  <Eye size={14} />
                </button>
                <button className="p-1.5 hover:bg-[var(--background)] rounded text-[var(--text-secondary)] hover:text-[var(--text-primary)]" title="历史版本">
                  <History size={14} />
                </button>
              </div>
            </div>
            <div className="flex-1 overflow-auto p-4">
              {isEditing ? (
                <textarea
                  value={editedTemplate.content}
                  onChange={(e) => setEditedTemplate({ ...editedTemplate, content: e.target.value })}
                  className="w-full h-full px-4 py-3 text-xs font-mono text-[var(--text-primary)] bg-[var(--background)] border border-[var(--border)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 resize-none leading-relaxed"
                  style={{ minHeight: '400px' }}
                />
              ) : (
                <pre className="text-xs font-mono text-[var(--text-secondary)] whitespace-pre-wrap leading-relaxed bg-[var(--background)] p-4 rounded-lg border border-[var(--border)]">
                  {template.content}
                </pre>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
