'use client';

import React, { useState } from 'react';
import {
  Bell,
  Send,
  CheckCircle,
  Clock,
  AlertTriangle,
  User,
  MessageSquare,
  Mail,
  Smartphone,
  Monitor,
  Filter,
  Brain,
  Sparkles,
  Loader2,
} from 'lucide-react';

interface RectificationRecord {
  id: string;
  patientName: string;
  serialNo: string;
  department: string;
  doctor: string;
  visitDate: string;
  totalDefects: number;
  rectifiedDefects: number;
  status: '待下发' | '已下发' | '整改中' | '已完成';
  notifyMethod?: string;
  notifyTime?: string;
  defects: { description: string; rectified: boolean }[];
}

const mockRecords: RectificationRecord[] = [
  { id: 'R001', patientName: '李四', serialNo: 'MZ20260401002', department: '呼吸内科', doctor: '王医生', visitDate: '2026-04-15', totalDefects: 5, rectifiedDefects: 2, status: '整改中', notifyMethod: '系统消息', notifyTime: '2026-04-15 15:00', defects: [
    { description: '过敏史未填写', rectified: true },
    { description: '诊断未记录分级分期', rectified: false },
    { description: '既往史过于简单', rectified: true },
    { description: '处理意见缺少具体检查项目', rectified: false },
    { description: '体格检查脉搏与心率不一致', rectified: false },
  ]},
  { id: 'R002', patientName: '赵六', serialNo: 'MZ20260401004', department: '内分泌科', doctor: '陈医生', visitDate: '2026-04-14', totalDefects: 8, rectifiedDefects: 0, status: '待下发', defects: [
    { description: '过敏史未填写', rectified: false },
    { description: '门急诊病历未在12小时内完成', rectified: false },
    { description: '诊断未记录分级分期', rectified: false },
    { description: '既往史过于简单', rectified: false },
    { description: '体格检查不完整', rectified: false },
    { description: '辅助检查结果未分析', rectified: false },
    { description: '处理意见不具体', rectified: false },
    { description: '主诉缺少时间要素', rectified: false },
  ]},
  { id: 'R003', patientName: '卫十二', serialNo: 'MZ20260401010', department: '皮肤科', doctor: '郑医生', visitDate: '2026-04-11', totalDefects: 6, rectifiedDefects: 6, status: '已完成', notifyMethod: '企业微信', notifyTime: '2026-04-11 16:30', defects: [
    { description: '过敏史未填写', rectified: true },
    { description: '既往史过于简单', rectified: true },
    { description: '诊断未记录分级分期', rectified: true },
    { description: '体格检查不完整', rectified: true },
    { description: '处理意见不具体', rectified: true },
    { description: '主诉缺少时间要素', rectified: true },
  ]},
  { id: 'R004', patientName: '吴九', serialNo: 'MZ20260401007', department: '骨科', doctor: '周医生', visitDate: '2026-04-12', totalDefects: 3, rectifiedDefects: 3, status: '已完成', notifyMethod: '短信', notifyTime: '2026-04-12 14:00', defects: [
    { description: '既往史过于简单', rectified: true },
    { description: '诊断未记录分级分期', rectified: true },
    { description: '处理意见不具体', rectified: true },
  ]},
];

const notifyMethods = [
  { label: '系统消息', icon: <Monitor size={12} /> },
  { label: '短信', icon: <Mail size={12} /> },
  { label: '企业微信', icon: <Smartphone size={12} /> },
  { label: '钉钉', icon: <MessageSquare size={12} /> },
];

export default function RectificationPage() {
  const [records] = useState<RectificationRecord[]>(mockRecords);
  const [statusFilter, setStatusFilter] = useState<string>('全部');
  const [selectedRecord, setSelectedRecord] = useState<RectificationRecord | null>(null);
  const [showNotifyModal, setShowNotifyModal] = useState(false);
  const [notifyTarget, setNotifyTarget] = useState<RectificationRecord | null>(null);
  const [selectedMethod, setSelectedMethod] = useState('系统消息');
  const [aiAdviceFor, setAiAdviceFor] = useState<string | null>(null);
  const [aiAdvice, setAiAdvice] = useState<Record<string, string>>({});

  const handleGenerateAdvice = (recordId: string) => {
    setAiAdviceFor(recordId);
    setTimeout(() => {
      setAiAdvice(prev => ({
        ...prev,
        [recordId]: '建议整改要点：1）补充完善过敏史记录；2）诊断增加分级分期描述，如"心悸待查——功能性心悸？器质性心脏病？"；3）既往史需详细记录慢性病史的阴性情况；4）处理意见明确为"完善心脏彩超、24小时动态心电图、甲功三项检查，必要时心内科专科会诊"。',
      }));
      setAiAdviceFor(null);
    }, 1200);
  };

  const filtered = statusFilter === '全部' ? records : records.filter(r => r.status === statusFilter);

  const statusColor = (status: string) => {
    switch (status) {
      case '已完成': return 'bg-green-50 text-[#52C41A]';
      case '整改中': return 'bg-blue-50 text-[#1677FF]';
      case '已下发': return 'bg-amber-50 text-[#FAAD14]';
      case '待下发': return 'bg-gray-50 text-[var(--text-secondary)]';
      default: return '';
    }
  };

  const handleNotify = () => {
    setShowNotifyModal(false);
    setNotifyTarget(null);
  };

  return (
    <div className="h-screen bg-[var(--background)] flex flex-col overflow-hidden">
      <header className="bg-[var(--surface)] border-b border-[var(--border)] px-4 py-2 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-[#EB2F96] rounded-lg flex items-center justify-center">
            <Bell className="w-4 h-4 text-white" />
          </div>
          <span className="text-base font-semibold text-[var(--text-primary)]">整改通知</span>
        </div>
        <div className="flex items-center gap-2 text-[10px]">
          <span className="px-1.5 py-0.5 bg-gray-50 text-[var(--text-secondary)] rounded">待下发 {records.filter(r => r.status === '待下发').length}</span>
          <span className="px-1.5 py-0.5 bg-blue-50 text-[#1677FF] rounded">整改中 {records.filter(r => r.status === '整改中').length}</span>
          <span className="px-1.5 py-0.5 bg-green-50 text-[#52C41A] rounded">已完成 {records.filter(r => r.status === '已完成').length}</span>
        </div>
      </header>

      <div className="bg-[var(--surface)] border-b border-[var(--border)] px-4 py-2 flex items-center gap-2 shrink-0">
        {['全部', '待下发', '已下发', '整改中', '已完成'].map(s => (
          <button
            key={s}
            onClick={() => setStatusFilter(s)}
            className={`px-3 py-1 text-xs rounded ${statusFilter === s ? 'bg-[#EB2F96] text-white' : 'text-[var(--text-secondary)] hover:bg-gray-50'}`}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-auto p-4">
        <div className="max-w-4xl space-y-3">
          {filtered.map(record => (
            <div key={record.id} className="bg-[var(--surface)] rounded-lg border border-[var(--border)] p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-pink-50 flex items-center justify-center text-[#EB2F96] text-sm font-medium">
                    {record.patientName[0]}
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[var(--text-primary)]">{record.patientName} <span className="text-[var(--text-disabled)] font-normal">{record.serialNo}</span></p>
                    <p className="text-[10px] text-[var(--text-secondary)]">{record.department} / {record.doctor} / {record.visitDate}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`px-1.5 py-0.5 text-[10px] rounded ${statusColor(record.status)}`}>{record.status}</span>
                  {record.status === '待下发' && (
                    <button
                      onClick={() => { setNotifyTarget(record); setShowNotifyModal(true); }}
                      className="flex items-center gap-1 px-2.5 py-1 text-[10px] text-white bg-[#EB2F96] rounded hover:bg-[#c41d7f]"
                    >
                      <Send size={10} /> 下发通知
                    </button>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-4 mb-2 text-[10px]">
                <span className="text-[var(--text-secondary)]">缺陷总数: <span className="text-[#FF4D4F] font-medium">{record.totalDefects}</span></span>
                <span className="text-[var(--text-secondary)]">已整改: <span className="text-[#52C41A] font-medium">{record.rectifiedDefects}</span></span>
                {record.notifyMethod && <span className="text-[var(--text-disabled)]">通知方式: {record.notifyMethod}</span>}
                {record.notifyTime && <span className="text-[var(--text-disabled)]">通知时间: {record.notifyTime}</span>}
              </div>

              {/* Progress bar */}
              <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden mb-2">
                <div
                  className="h-full bg-[#52C41A] rounded-full transition-all"
                  style={{ width: `${record.totalDefects > 0 ? (record.rectifiedDefects / record.totalDefects) * 100 : 0}%` }}
                />
              </div>

              {/* Defect list */}
              <div className="flex flex-wrap gap-1.5 mb-2">
                {record.defects.map((d, i) => (
                  <span
                    key={i}
                    className={`px-2 py-0.5 text-[10px] rounded border ${
                      d.rectified
                        ? 'bg-green-50 text-[#52C41A] border-green-200 line-through'
                        : 'bg-red-50 text-[#FF4D4F] border-red-200'
                    }`}
                  >
                    {d.rectified && <CheckCircle size={8} className="inline mr-0.5" />}
                    {d.description}
                  </span>
                ))}
              </div>

              {/* AI Advice */}
              {aiAdvice[record.id] ? (
                <div className="p-2 bg-gradient-to-r from-purple-50 to-pink-50 rounded border border-purple-200 mt-1">
                  <div className="flex items-center gap-1 mb-1">
                    <Brain size={10} className="text-[#722ED1]" />
                    <span className="text-[10px] font-medium text-[#722ED1]">AI整改建议</span>
                  </div>
                  <p className="text-[10px] text-[var(--text-primary)] leading-relaxed">{aiAdvice[record.id]}</p>
                </div>
              ) : (
                <button
                  onClick={() => handleGenerateAdvice(record.id)}
                  disabled={aiAdviceFor === record.id}
                  className="flex items-center gap-1 mt-1 px-2 py-1 text-[10px] text-[#722ED1] bg-purple-50 rounded hover:bg-purple-100 disabled:opacity-50"
                >
                  {aiAdviceFor === record.id ? <><Loader2 size={8} className="animate-spin" /> 生成中...</> : <><Sparkles size={8} /> AI生成整改建议</>}
                </button>
              )}
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="flex flex-col items-center justify-center py-12 text-[var(--text-disabled)]">
              <Bell size={32} className="mb-2 opacity-20" />
              <p className="text-xs">暂无整改记录</p>
            </div>
          )}
        </div>
      </div>

      {/* Notify Modal */}
      {showNotifyModal && notifyTarget && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50" onClick={() => setShowNotifyModal(false)}>
          <div className="bg-[var(--surface)] rounded-xl w-full max-w-sm shadow-xl" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border)]">
              <h3 className="text-sm font-semibold text-[var(--text-primary)]">下发整改通知</h3>
              <button onClick={() => setShowNotifyModal(false)} className="text-[var(--text-secondary)]"><span className="text-lg">✕</span></button>
            </div>
            <div className="p-4 space-y-3">
              <div className="text-xs text-[var(--text-secondary)]">
                患者: <span className="text-[var(--text-primary)] font-medium">{notifyTarget.patientName}</span> / 责任医师: <span className="text-[var(--text-primary)] font-medium">{notifyTarget.doctor}</span>
              </div>
              <div>
                <label className="text-xs text-[var(--text-secondary)] mb-2 block">选择通知方式</label>
                <div className="grid grid-cols-2 gap-2">
                  {notifyMethods.map(m => (
                    <button
                      key={m.label}
                      onClick={() => setSelectedMethod(m.label)}
                      className={`flex items-center gap-1.5 px-3 py-2 text-xs rounded-lg border transition-colors ${
                        selectedMethod === m.label ? 'border-[#EB2F96] bg-pink-50 text-[#EB2F96]' : 'border-[var(--border)] text-[var(--text-secondary)] hover:bg-gray-50'
                      }`}
                    >
                      {m.icon} {m.label}
                    </button>
                  ))}
                </div>
              </div>
              <button onClick={handleNotify} className="w-full py-2 text-xs font-medium text-white bg-[#EB2F96] rounded-lg hover:bg-[#c41d7f]">
                <Send size={12} className="inline mr-1" /> 确认下发
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
