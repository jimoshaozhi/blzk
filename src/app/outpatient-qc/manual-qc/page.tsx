'use client';

import React, { useState } from 'react';
import {
  UserPen,
  Plus,
  Trash2,
  Edit3,
  Save,
  Send,
  AlertTriangle,
  AlertCircle,
  CheckCircle,
  Clock,
  FileText,
  History,
  X,
  MessageSquare,
  Brain,
  Sparkles,
  Loader2,
} from 'lucide-react';

interface ManualDefect {
  id: string;
  category: string;
  description: string;
  deduction: number;
  standardDeduction: number;
  location: string;
  source: '机器' | '人工';
  note?: string;
  responsible?: string;
  status: '待处理' | '已确认';
}

interface QCLog {
  id: string;
  time: string;
  operator: string;
  action: string;
  detail: string;
}

const mockDefects: ManualDefect[] = [
  { id: 'MQC001', category: '病历完整性', description: '过敏史未填写', deduction: 5, standardDeduction: 5, location: '过敏史', source: '机器', responsible: '李医生', status: '已确认' },
  { id: 'MQC002', category: '诊疗合理性', description: '诊断未记录分级分期', deduction: 3, standardDeduction: 3, location: '诊断', source: '机器', responsible: '李医生', status: '待处理' },
  { id: 'MQC003', category: '病历完整性', description: '既往史过于简单', deduction: 2, standardDeduction: 3, location: '既往史', source: '机器', note: '已部分补充，酌情减分', responsible: '李医生', status: '已确认' },
  { id: 'MQC004', category: '诊疗合理性', description: '处理意见缺少具体检查项目', deduction: 2, standardDeduction: 2, location: '处理意见', source: '人工', responsible: '李医生', status: '待处理' },
];

const mockLogs: QCLog[] = [
  { id: 'L001', time: '2026-04-15 14:30:22', operator: '王质控', action: '开始质控', detail: '开始对病历 MZ20260401001 进行人工质控' },
  { id: 'L002', time: '2026-04-15 14:32:15', operator: '王质控', action: '确认缺陷', detail: '确认机器缺陷：过敏史未填写，扣5分' },
  { id: 'L003', time: '2026-04-15 14:33:40', operator: '王质控', action: '修改扣分', detail: '缺陷"既往史过于简单"扣分由3分改为2分' },
  { id: 'L004', time: '2026-04-15 14:35:10', operator: '王质控', action: '新增缺陷', detail: '新增人工缺陷：处理意见缺少具体检查项目，扣2分' },
  { id: 'L005', time: '2026-04-15 14:36:00', operator: '王质控', action: '添加说明', detail: '为缺陷"既往史过于简单"添加质控说明' },
];

type BottomTab = '评分表' | '质控日志';

export default function ManualQCPage() {
  const [defects, setDefects] = useState<ManualDefect[]>(mockDefects);
  const [logs] = useState<QCLog[]>(mockLogs);
  const [bottomTab, setBottomTab] = useState<BottomTab>('评分表');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showAIPanel, setShowAIPanel] = useState(false);
  const [isAILoading, setIsAILoading] = useState(false);
  const [aiSuggestions, setAiSuggestions] = useState<{ description: string; category: string; deduction: number; note: string }[]>([]);
  const [newDefect, setNewDefect] = useState({ category: '病历完整性', description: '', deduction: 0, location: '', note: '' });

  const handleAIAssist = () => {
    setShowAIPanel(true);
    setIsAILoading(true);
    setTimeout(() => {
      setAiSuggestions([
        { description: '现病史缺少伴随症状阴性描述（无胸痛、无呼吸困难等）', category: '病历完整性', deduction: 2, note: '现病史应记录重要阴性症状以辅助鉴别诊断' },
        { description: '应增加鉴别诊断分析，排除冠心病、甲亢等', category: '诊疗合理性', deduction: 3, note: '胸闷心悸症状需系统鉴别，当前仅诊断"心悸待查"' },
        { description: '辅助检查仅有心电图，建议补充心脏彩超、动态心电图', category: '诊疗合理性', deduction: 2, note: '间歇性心悸需动态监测才能捕捉异常心律' },
      ]);
      setIsAILoading(false);
    }, 1200);
  };

  const totalDeduction = defects.reduce((sum, d) => sum + d.deduction, 0);
  const score = 100 - totalDeduction;
  const grade = score >= 90 ? '甲' : score >= 70 ? '乙' : score >= 50 ? '丙' : '丁';

  const handleAddDefect = () => {
    if (!newDefect.description) return;
    const d: ManualDefect = {
      id: `MQC${String(defects.length + 1).padStart(3, '0')}`,
      category: newDefect.category,
      description: newDefect.description,
      deduction: newDefect.deduction,
      standardDeduction: newDefect.deduction,
      location: newDefect.location,
      source: '人工',
      note: newDefect.note || undefined,
      responsible: '李医生',
      status: '待处理',
    };
    setDefects(prev => [...prev, d]);
    setNewDefect({ category: '病历完整性', description: '', deduction: 0, location: '', note: '' });
    setShowAddModal(false);
  };

  const handleDeleteDefect = (id: string) => {
    setDefects(prev => prev.filter(d => d.id !== id));
  };

  const handleConfirmDefect = (id: string) => {
    setDefects(prev => prev.map(d => d.id === id ? { ...d, status: '已确认' } : d));
  };

  const categories = [...new Set(defects.map(d => d.category))];

  return (
    <div className="h-screen bg-[var(--background)] flex flex-col overflow-hidden">
      <header className="bg-[var(--surface)] border-b border-[var(--border)] px-4 py-2 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-[#EB2F96] rounded-lg flex items-center justify-center">
            <UserPen className="w-4 h-4 text-white" />
          </div>
          <span className="text-base font-semibold text-[var(--text-primary)]">人工质控</span>
          <div className="flex items-center gap-2 ml-4 text-[10px]">
            <span className={`text-lg font-bold ${score >= 90 ? 'text-[#52C41A]' : score >= 70 ? 'text-[#FAAD14]' : 'text-[#FF4D4F]'}`}>{score}分</span>
            <span className={`px-1.5 py-0.5 rounded ${score >= 90 ? 'bg-green-50 text-[#52C41A]' : score >= 70 ? 'bg-amber-50 text-[#FAAD14]' : 'bg-red-50 text-[#FF4D4F]'}`}>{grade}级</span>
            <span className="px-1.5 py-0.5 bg-red-50 text-[#FF4D4F] rounded">缺陷 {defects.length}</span>
            <span className="px-1.5 py-0.5 bg-amber-50 text-[#FAAD14] rounded">扣分 {totalDeduction}</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleAIAssist}
            className="flex items-center gap-1 px-2.5 py-1.5 text-xs text-white bg-gradient-to-r from-[#722ED1] to-[#EB2F96] rounded-lg hover:opacity-90"
          >
            <Brain size={12} /> AI辅助
          </button>
          <button onClick={() => setShowAddModal(true)} className="flex items-center gap-1 px-2.5 py-1.5 text-xs text-[#EB2F96] bg-pink-50 border border-pink-200 rounded-lg hover:bg-pink-100">
            <Plus size={12} /> 新增缺陷
          </button>
          <button className="flex items-center gap-1 px-2.5 py-1.5 text-xs text-white bg-[#EB2F96] rounded-lg hover:bg-[#c41d7f]">
            <Send size={12} /> 提交质控
          </button>
        </div>
      </header>

      {/* Defect List */}
      <div className="flex-1 overflow-auto p-4">
        <div className="max-w-4xl space-y-2">
          {/* AI Suggestions Panel */}
          {showAIPanel && (
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-200 p-3 mb-3">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-1.5">
                  <Brain size={14} className="text-[#722ED1]" />
                  <span className="text-xs font-medium text-[#722ED1]">AI建议新增缺陷</span>
                </div>
                <button onClick={() => setShowAIPanel(false)} className="text-[var(--text-disabled)] hover:text-[var(--text-secondary)]"><X size={14} /></button>
              </div>
              {isAILoading ? (
                <div className="flex items-center justify-center py-4 text-[var(--text-disabled)]">
                  <Loader2 size={16} className="animate-spin mr-2" /> <span className="text-xs">AI分析中...</span>
                </div>
              ) : (
                <div className="space-y-2">
                  {aiSuggestions.map((s, i) => (
                    <div key={i} className="p-2 bg-white rounded border border-purple-100">
                      <div className="flex items-center gap-1.5 mb-1">
                        <Sparkles size={10} className="text-[#722ED1]" />
                        <span className="px-1 py-0.5 text-[9px] bg-purple-50 text-[#722ED1] rounded">{s.category}</span>
                        <span className="text-[10px] text-[#FF4D4F]">建议扣{s.deduction}分</span>
                      </div>
                      <p className="text-xs text-[var(--text-primary)] mb-1">{s.description}</p>
                      <p className="text-[10px] text-[var(--text-disabled)] italic mb-1.5">说明：{s.note}</p>
                      <button
                        onClick={() => {
                          const d: ManualDefect = { id: `MQC${String(defects.length + i + 1).padStart(3, '0')}`, category: s.category, description: s.description, deduction: s.deduction, standardDeduction: s.deduction, location: '', source: '人工', note: `[AI建议] ${s.note}`, responsible: '李医生', status: '待处理' };
                          setDefects(prev => [...prev, d]);
                          setAiSuggestions(prev => prev.filter((_, idx) => idx !== i));
                        }}
                        className="px-2 py-0.5 text-[10px] text-[#722ED1] bg-purple-50 rounded hover:bg-purple-100"
                      >
                        采纳并添加
                      </button>
                    </div>
                  ))}
                  {aiSuggestions.length === 0 && <p className="text-xs text-[#52C41A] text-center py-2">所有AI建议已采纳</p>}
                </div>
              )}
            </div>
          )}
          {defects.map(defect => (
            <div key={defect.id} className={`bg-[var(--surface)] rounded-lg border p-3 ${defect.status === '已确认' ? 'border-green-200' : 'border-[var(--border)]'}`}>
              <div className="flex items-center gap-2 mb-1.5">
                <span className="px-1.5 py-0.5 text-[10px] bg-pink-50 text-[#EB2F96] rounded">{defect.category}</span>
                <span className={`px-1.5 py-0.5 text-[10px] rounded ${defect.source === '机器' ? 'bg-blue-50 text-[#1677FF]' : 'bg-purple-50 text-[#722ED1]'}`}>{defect.source}</span>
                <span className="text-[10px] text-[var(--text-disabled)]">位置: {defect.location}</span>
                <span className="text-[10px] text-[var(--text-disabled)]">责任: {defect.responsible}</span>
                <div className="ml-auto flex items-center gap-2">
                  <span className="text-[10px] text-[var(--text-disabled)]">标准: -{defect.standardDeduction}分</span>
                  <span className="text-xs font-medium text-[#FF4D4F]">实扣: -{defect.deduction}分</span>
                </div>
              </div>
              <p className="text-xs text-[var(--text-primary)] mb-1">{defect.description}</p>
              {defect.note && <p className="text-[10px] text-[var(--text-secondary)] italic mb-1">说明: {defect.note}</p>}
              <div className="flex items-center gap-1 mt-1.5">
                {defect.status === '待处理' && (
                  <button onClick={() => handleConfirmDefect(defect.id)} className="px-2 py-0.5 text-[10px] bg-green-50 text-[#52C41A] rounded hover:bg-green-100">
                    <CheckCircle size={8} className="inline mr-0.5" /> 确认
                  </button>
                )}
                {defect.status === '已确认' && (
                  <span className="px-2 py-0.5 text-[10px] bg-green-50 text-[#52C41A] rounded flex items-center gap-0.5">
                    <CheckCircle size={8} /> 已确认
                  </span>
                )}
                <button className="px-2 py-0.5 text-[10px] bg-gray-50 text-[var(--text-secondary)] rounded hover:bg-gray-100">
                  <Edit3 size={8} className="inline mr-0.5" /> 编辑
                </button>
                <button className="px-2 py-0.5 text-[10px] bg-blue-50 text-[#1677FF] rounded hover:bg-blue-100">
                  <MessageSquare size={8} className="inline mr-0.5" /> 说明
                </button>
                {defect.source === '人工' && (
                  <button onClick={() => handleDeleteDefect(defect.id)} className="px-2 py-0.5 text-[10px] bg-red-50 text-[#FF4D4F] rounded hover:bg-red-100">
                    <Trash2 size={8} className="inline mr-0.5" /> 删除
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Panel: Scoring Sheet / Log */}
      <div className="h-64 border-t border-[var(--border)] bg-[var(--surface)] flex flex-col shrink-0">
        <div className="px-4 py-1.5 border-b border-[var(--border)] flex items-center gap-1 shrink-0">
          {(['评分表', '质控日志'] as BottomTab[]).map(tab => (
            <button
              key={tab}
              onClick={() => setBottomTab(tab)}
              className={`px-3 py-1 text-xs font-medium rounded ${bottomTab === tab ? 'bg-[#EB2F96] text-white' : 'text-[var(--text-secondary)] hover:bg-gray-50'}`}
            >
              {tab}
            </button>
          ))}
          {bottomTab === '评分表' && (
            <div className="ml-auto flex gap-1">
              <button className="px-2 py-0.5 text-[10px] text-[var(--text-secondary)] bg-gray-50 rounded hover:bg-gray-100">导出</button>
              <button className="px-2 py-0.5 text-[10px] text-[var(--text-secondary)] bg-gray-50 rounded hover:bg-gray-100">打印</button>
            </div>
          )}
        </div>
        <div className="flex-1 overflow-auto p-3">
          {bottomTab === '评分表' && (
            <table className="w-full max-w-4xl">
              <thead>
                <tr className="text-[10px] text-[var(--text-secondary)]">
                  <th className="text-left px-2 py-1.5 bg-[var(--background)]">缺陷分类</th>
                  <th className="text-left px-2 py-1.5 bg-[var(--background)]">缺陷数</th>
                  <th className="text-left px-2 py-1.5 bg-[var(--background)]">标准扣分</th>
                  <th className="text-left px-2 py-1.5 bg-[var(--background)]">实际扣分</th>
                  <th className="text-left px-2 py-1.5 bg-[var(--background)]">责任医师</th>
                </tr>
              </thead>
              <tbody>
                {categories.map(cat => {
                  const catDefects = defects.filter(d => d.category === cat);
                  return (
                    <tr key={cat} className="border-t border-[var(--border)] text-xs">
                      <td className="px-2 py-1.5 text-[var(--text-primary)]">{cat}</td>
                      <td className="px-2 py-1.5 text-[var(--text-secondary)]">{catDefects.length}</td>
                      <td className="px-2 py-1.5 text-[var(--text-secondary)]">{catDefects.reduce((s, d) => s + d.standardDeduction, 0)}</td>
                      <td className="px-2 py-1.5 text-[#FF4D4F] font-medium">{catDefects.reduce((s, d) => s + d.deduction, 0)}</td>
                      <td className="px-2 py-1.5 text-[var(--text-secondary)]">{[...new Set(catDefects.map(d => d.responsible))].join(', ')}</td>
                    </tr>
                  );
                })}
                <tr className="border-t-2 border-[var(--border)] text-xs font-medium">
                  <td className="px-2 py-1.5 text-[var(--text-primary)]">合计</td>
                  <td className="px-2 py-1.5">{defects.length}</td>
                  <td className="px-2 py-1.5">{defects.reduce((s, d) => s + d.standardDeduction, 0)}</td>
                  <td className="px-2 py-1.5 text-[#FF4D4F]">{totalDeduction}</td>
                  <td className="px-2 py-1.5">评分: {score}分 ({grade}级)</td>
                </tr>
              </tbody>
            </table>
          )}
          {bottomTab === '质控日志' && (
            <div className="space-y-1.5 max-w-4xl">
              {logs.map(log => (
                <div key={log.id} className="flex items-start gap-3 p-2 bg-[var(--background)] rounded text-xs">
                  <span className="text-[10px] text-[var(--text-disabled)] whitespace-nowrap">{log.time}</span>
                  <span className="text-[10px] text-[#EB2F96] whitespace-nowrap">{log.operator}</span>
                  <span className="px-1.5 py-0.5 text-[9px] bg-pink-50 text-[#EB2F96] rounded whitespace-nowrap">{log.action}</span>
                  <span className="text-[var(--text-secondary)]">{log.detail}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Add Defect Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50" onClick={() => setShowAddModal(false)}>
          <div className="bg-[var(--surface)] rounded-xl w-full max-w-md shadow-xl" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border)]">
              <h3 className="text-sm font-semibold text-[var(--text-primary)]">新增缺陷</h3>
              <button onClick={() => setShowAddModal(false)}><X size={16} className="text-[var(--text-secondary)]" /></button>
            </div>
            <div className="p-4 space-y-3">
              <div>
                <label className="text-xs text-[var(--text-secondary)] mb-1 block">缺陷分类</label>
                <select value={newDefect.category} onChange={e => setNewDefect(p => ({ ...p, category: e.target.value }))} className="w-full px-2 py-1.5 text-xs border border-[var(--border)] rounded">
                  <option>病历完整性</option><option>诊疗合理性</option><option>时效性</option><option>格式规范</option>
                </select>
              </div>
              <div>
                <label className="text-xs text-[var(--text-secondary)] mb-1 block">缺陷描述</label>
                <textarea value={newDefect.description} onChange={e => setNewDefect(p => ({ ...p, description: e.target.value }))} rows={2} className="w-full px-2 py-1.5 text-xs border border-[var(--border)] rounded resize-none" placeholder="请输入缺陷描述..." />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-[var(--text-secondary)] mb-1 block">扣分</label>
                  <input type="number" value={newDefect.deduction} onChange={e => setNewDefect(p => ({ ...p, deduction: Number(e.target.value) }))} className="w-full px-2 py-1.5 text-xs border border-[var(--border)] rounded" />
                </div>
                <div>
                  <label className="text-xs text-[var(--text-secondary)] mb-1 block">位置</label>
                  <input value={newDefect.location} onChange={e => setNewDefect(p => ({ ...p, location: e.target.value }))} className="w-full px-2 py-1.5 text-xs border border-[var(--border)] rounded" placeholder="如：主诉" />
                </div>
              </div>
              <div>
                <label className="text-xs text-[var(--text-secondary)] mb-1 block">质控说明（可选）</label>
                <input value={newDefect.note} onChange={e => setNewDefect(p => ({ ...p, note: e.target.value }))} className="w-full px-2 py-1.5 text-xs border border-[var(--border)] rounded" placeholder="补充说明..." />
              </div>
              <button onClick={handleAddDefect} className="w-full py-2 text-xs font-medium text-white bg-[#EB2F96] rounded-lg hover:bg-[#c41d7f]">确认添加</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
