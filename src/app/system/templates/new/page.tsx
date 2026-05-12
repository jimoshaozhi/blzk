'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  FileText,
  Save,
  ArrowLeft,
  Building2,
  Plus,
  Trash2,
} from 'lucide-react';

export default function NewTemplatePage() {
  const router = useRouter();
  const [template, setTemplate] = useState({
    name: '',
    type: '门诊病历',
    department: '全院',
    status: '草稿',
    version: '1.0',
    description: '',
    content: `门诊病历
一、主诉：
二、现病史：
三、既往史：
四、体格检查：
   体温：    脉搏：    呼吸：    血压：
五、辅助检查：
六、诊断：
七、处置：`,
  });

  const typeOptions = ['门诊病历', '入院记录', '病程记录', '出院小结'];

  const handleSave = () => {
    // In real app, would save to backend
    router.push('/system/templates');
  };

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
            <Plus className="w-4 h-4 text-white" />
          </div>
          <span className="text-base font-semibold text-[var(--text-primary)]">新建模板</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => router.push('/system/templates')}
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
        </div>
      </header>

      {/* Content */}
      <div className="flex-1 overflow-hidden p-4">
        <div className="h-full flex gap-4">
          {/* Left Panel - Template Info */}
          <div className="w-80 bg-[var(--surface)] rounded-lg border border-[var(--border)] flex flex-col overflow-hidden">
            <div className="p-3 border-b border-[var(--border)]">
              <h2 className="text-sm font-medium text-[var(--text-primary)]">基本信息</h2>
            </div>
            <div className="flex-1 overflow-auto p-3 space-y-3">
              <div>
                <label className="block text-[10px] font-medium text-[var(--text-secondary)] mb-1">
                  模板名称 <span className="text-[#FF4D4F]">*</span>
                </label>
                <input
                  type="text"
                  value={template.name}
                  onChange={(e) => setTemplate({ ...template, name: e.target.value })}
                  placeholder="请输入模板名称"
                  className="w-full px-2 py-1.5 text-xs border border-[var(--border)] rounded bg-[var(--surface)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20"
                />
              </div>

              <div>
                <label className="block text-[10px] font-medium text-[var(--text-secondary)] mb-1">
                  模板类型 <span className="text-[#FF4D4F]">*</span>
                </label>
                <select
                  value={template.type}
                  onChange={(e) => setTemplate({ ...template, type: e.target.value })}
                  className="w-full px-2 py-1.5 text-xs border border-[var(--border)] rounded bg-[var(--surface)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20"
                >
                  {typeOptions.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-medium text-[var(--text-secondary)] mb-1">
                  适用科室
                </label>
                <div className="relative">
                  <Building2 size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[var(--text-disabled)]" />
                  <input
                    type="text"
                    value={template.department}
                    onChange={(e) => setTemplate({ ...template, department: e.target.value })}
                    className="w-full pl-8 pr-2 py-1.5 text-xs border border-[var(--border)] rounded bg-[var(--surface)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-medium text-[var(--text-secondary)] mb-1">
                  初始版本
                </label>
                <input
                  type="text"
                  value={template.version}
                  onChange={(e) => setTemplate({ ...template, version: e.target.value })}
                  className="w-full px-2 py-1.5 text-xs border border-[var(--border)] rounded bg-[var(--surface)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20"
                />
              </div>

              <div>
                <label className="block text-[10px] font-medium text-[var(--text-secondary)] mb-1">
                  模板描述
                </label>
                <textarea
                  value={template.description}
                  onChange={(e) => setTemplate({ ...template, description: e.target.value })}
                  rows={3}
                  placeholder="请输入模板描述..."
                  className="w-full px-2 py-1.5 text-xs border border-[var(--border)] rounded bg-[var(--surface)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 resize-none"
                />
              </div>
            </div>
          </div>

          {/* Right Panel - Template Content */}
          <div className="flex-1 bg-[var(--surface)] rounded-lg border border-[var(--border)] flex flex-col overflow-hidden">
            <div className="p-3 border-b border-[var(--border)] flex items-center justify-between">
              <h2 className="text-sm font-medium text-[var(--text-primary)]">模板内容</h2>
              <p className="text-[10px] text-[var(--text-secondary)]">
                使用 {"{字段名}"} 语法定义可替换变量
              </p>
            </div>
            <div className="flex-1 overflow-auto p-4">
              <textarea
                value={template.content}
                onChange={(e) => setTemplate({ ...template, content: e.target.value })}
                className="w-full h-full px-4 py-3 text-xs font-mono text-[var(--text-primary)] bg-[var(--background)] border border-[var(--border)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 resize-none leading-relaxed"
                style={{ minHeight: '400px' }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
