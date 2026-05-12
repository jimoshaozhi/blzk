'use client';

import React, { useState } from 'react';
import {
  Bot,
  AlertTriangle,
  AlertCircle,
  Info,
  FileText,
  ChevronDown,
  Eye,
  Brain,
  Sparkles,
  Loader2,
} from 'lucide-react';

interface MachineDefect {
  id: string;
  category: '形式质控' | '诊疗合理性';
  severity: '严重' | '一般' | '提示';
  description: string;
  deduction: number;
  location: string;
  locationLabel: string;
  rule: string;
}

const mockDefects: MachineDefect[] = [
  { id: 'MD001', category: '形式质控', severity: '严重', description: '过敏史未填写', deduction: 5, location: 'allergy_history', locationLabel: '过敏史', rule: 'QR003' },
  { id: 'MD002', category: '诊疗合理性', severity: '一般', description: '门急诊病历诊断未记录分级分期', deduction: 3, location: 'diagnosis', locationLabel: '诊断', rule: 'QR020' },
  { id: 'MD003', category: '形式质控', severity: '一般', description: '既往史过于简单', deduction: 2, location: 'past_history', locationLabel: '既往史', rule: 'QR002' },
  { id: 'MD004', category: '诊疗合理性', severity: '提示', description: '体格检查中脉搏与心率不一致', deduction: 1, location: 'physical_exam', locationLabel: '体格检查', rule: 'QR031' },
  { id: 'MD005', category: '形式质控', severity: '严重', description: '门急诊病历未在接诊后12小时内完成', deduction: 5, location: '', locationLabel: '时效性', rule: 'QR011' },
  { id: 'MD006', category: '诊疗合理性', severity: '一般', description: '肿瘤或诊断需鉴别者未记录相关区域淋巴结', deduction: 2, location: 'physical_exam', locationLabel: '体格检查', rule: 'QR033' },
];

const mockRecordContent: Record<string, { label: string; content: string }> = {
  chief_complaint: { label: '主诉', content: '胸闷心悸3天余' },
  present_illness: { label: '现病史', content: '患者3天前无明显诱因出现胸闷，伴有心悸，呈间歇性发作，每次持续约10-20分钟，休息后可缓解。无胸痛、呼吸困难。' },
  past_history: { label: '既往史', content: '既往体健' },
  allergy_history: { label: '过敏史', content: '' },
  physical_exam: { label: '体格检查', content: 'T36.5°C P78次/分 R18次/分 BP130/80mmHg。神志清，精神可。心率82次/分，律齐。' },
  auxiliary_exam: { label: '辅助检查', content: '心电图：窦性心律，ST-T段改变。' },
  diagnosis: { label: '诊断', content: '心悸待查' },
  treatment: { label: '处理意见', content: '完善检查，动态观察，不适随诊' },
};

export default function MachineQCPage() {
  const [defects] = useState<MachineDefect[]>(mockDefects);
  const [highlightField, setHighlightField] = useState<string | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<'全部' | '形式质控' | '诊疗合理性'>('全部');
  const [isAILoading, setIsAILoading] = useState(false);
  const [aiFindings, setAiFindings] = useState<{ content: string; confidence: number }[]>([]);

  const handleAIAssist = () => {
    setIsAILoading(true);
    setTimeout(() => {
      setAiFindings([
        { content: '主诉与诊断逻辑链不完整，"心悸待查"缺少鉴别诊断思路', confidence: 91 },
        { content: '现病史未描述症状的诱因、缓解因素和伴随症状阴性记录', confidence: 85 },
        { content: '处理意见"完善检查"应明确具体检查项目（心脏彩超、动态心电图等）', confidence: 88 },
      ]);
      setIsAILoading(false);
    }, 1200);
  };

  const filteredDefects = categoryFilter === '全部' ? defects : defects.filter(d => d.category === categoryFilter);
  const severityCounts = {
    severe: defects.filter(d => d.severity === '严重').length,
    normal: defects.filter(d => d.severity === '一般').length,
    info: defects.filter(d => d.severity === '提示').length,
  };
  const totalDeduction = defects.reduce((sum, d) => sum + d.deduction, 0);

  const severityIcon = (severity: string) => {
    switch (severity) {
      case '严重': return <AlertTriangle size={10} className="text-[#FF4D4F]" />;
      case '一般': return <AlertCircle size={10} className="text-[#FAAD14]" />;
      default: return <Info size={10} className="text-[#1677FF]" />;
    }
  };

  const severityColor = (severity: string) => {
    switch (severity) {
      case '严重': return 'bg-red-50 text-[#FF4D4F]';
      case '一般': return 'bg-amber-50 text-[#FAAD14]';
      default: return 'bg-blue-50 text-[#1677FF]';
    }
  };

  return (
    <div className="h-screen bg-[var(--background)] flex flex-col overflow-hidden">
      <header className="bg-[var(--surface)] border-b border-[var(--border)] px-4 py-2 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-[#EB2F96] rounded-lg flex items-center justify-center">
            <Bot className="w-4 h-4 text-white" />
          </div>
          <span className="text-base font-semibold text-[var(--text-primary)]">机器质控</span>
        </div>
        <div className="flex items-center gap-3 text-[10px]">
          <span className="px-1.5 py-0.5 bg-red-50 text-[#FF4D4F] rounded">严重 {severityCounts.severe}</span>
          <span className="px-1.5 py-0.5 bg-amber-50 text-[#FAAD14] rounded">一般 {severityCounts.normal}</span>
          <span className="px-1.5 py-0.5 bg-blue-50 text-[#1677FF] rounded">提示 {severityCounts.info}</span>
          <span className="text-xs font-medium text-[var(--text-primary)]">总扣分: <span className="text-[#FF4D4F]">{totalDeduction}</span></span>
        </div>
      </header>

      <div className="flex-1 overflow-hidden flex">
        {/* Left: Record Content */}
        <div className="flex-1 overflow-auto p-4">
          <div className="max-w-2xl space-y-3">
            <div className="bg-[var(--surface)] rounded-lg border border-[var(--border)] p-3">
              <div className="flex items-center gap-2">
                <FileText size={14} className="text-[#EB2F96]" />
                <span className="text-xs font-medium text-[var(--text-primary)]">张三 / 男 / 45岁 / 心内科</span>
                <span className="text-[10px] text-[var(--text-disabled)]">MZ20260401001</span>
                <span className="ml-auto text-xs font-bold text-[var(--text-primary)]">{100 - totalDeduction}分</span>
              </div>
            </div>
            {Object.entries(mockRecordContent).map(([field, info]) => {
              const fieldDefects = defects.filter(d => d.location === field);
              return (
                <div
                  key={field}
                  className={`bg-[var(--surface)] rounded-lg border p-3 transition-all ${
                    highlightField === field ? 'border-[#EB2F96] ring-2 ring-[#EB2F96]/20' :
                    fieldDefects.length > 0 ? 'border-amber-200' : 'border-[var(--border)]'
                  }`}
                  onClick={() => setHighlightField(field)}
                >
                  <div className="flex items-center gap-1.5 mb-1">
                    <label className="text-xs font-medium text-[var(--text-primary)]">{info.label}</label>
                    {fieldDefects.length > 0 && (
                      <span className="px-1 py-0.5 text-[9px] bg-red-50 text-[#FF4D4F] rounded">{fieldDefects.length}项缺陷</span>
                    )}
                  </div>
                  <p className={`text-xs leading-relaxed ${info.content ? 'text-[var(--text-secondary)]' : 'text-[#FF4D4F] italic'}`}>
                    {info.content || '（未填写）'}
                  </p>
                  {fieldDefects.length > 0 && (
                    <div className="mt-2 space-y-1">
                      {fieldDefects.map(d => (
                        <div key={d.id} className="flex items-center gap-1.5 p-1.5 bg-red-50/50 rounded text-[10px]">
                          {severityIcon(d.severity)}
                          <span className="text-[var(--text-primary)]">{d.description}</span>
                          <span className="ml-auto text-[#FF4D4F]">-{d.deduction}分</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Defect List */}
        <div className="w-80 border-l border-[var(--border)] bg-[var(--surface)] flex flex-col shrink-0">
          {/* AI Assist Card */}
          <div className="px-3 py-2 border-b border-[var(--border)] shrink-0">
            {aiFindings.length === 0 ? (
              <button
                onClick={handleAIAssist}
                disabled={isAILoading}
                className="w-full flex items-center justify-center gap-1.5 py-2 text-[10px] font-medium text-white bg-gradient-to-r from-[#722ED1] to-[#EB2F96] rounded-lg hover:opacity-90 disabled:opacity-50"
              >
                {isAILoading ? <><Loader2 size={10} className="animate-spin" /> AI分析中...</> : <><Brain size={10} /> AI辅助分析（发现规则未覆盖的问题）</>}
              </button>
            ) : (
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-200 p-2">
                <div className="flex items-center gap-1 mb-1.5">
                  <Brain size={10} className="text-[#722ED1]" />
                  <span className="text-[10px] font-medium text-[#722ED1]">AI补充发现</span>
                  <span className="ml-auto text-[9px] text-[var(--text-disabled)]">{aiFindings.length}项</span>
                </div>
                <div className="space-y-1">
                  {aiFindings.map((f, i) => (
                    <div key={i} className="flex items-start gap-1 text-[9px]">
                      <Sparkles size={8} className="text-[#722ED1] mt-0.5 shrink-0" />
                      <span className="text-[var(--text-primary)]">{f.content}</span>
                      <span className="text-[var(--text-disabled)] shrink-0">{f.confidence}%</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="px-3 py-2 border-b border-[var(--border)] shrink-0">
            <div className="flex items-center gap-1 mb-2">
              <Bot size={14} className="text-[#EB2F96]" />
              <span className="text-xs font-medium text-[var(--text-primary)]">缺陷列表 ({filteredDefects.length})</span>
            </div>
            <div className="flex gap-1">
              {(['全部', '形式质控', '诊疗合理性'] as const).map(cat => (
                <button
                  key={cat}
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-2 py-1 text-[10px] rounded ${categoryFilter === cat ? 'bg-[#EB2F96] text-white' : 'bg-[var(--background)] text-[var(--text-secondary)] hover:bg-gray-100'}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
          <div className="flex-1 overflow-auto p-2 space-y-2">
            {filteredDefects.map(defect => (
              <div
                key={defect.id}
                className={`p-2 rounded border cursor-pointer transition-all hover:border-[#EB2F96] ${
                  highlightField === defect.location ? 'border-[#EB2F96] bg-pink-50' : 'border-[var(--border)] bg-[var(--background)]'
                }`}
                onClick={() => defect.location && setHighlightField(defect.location)}
              >
                <div className="flex items-center gap-1.5 mb-1">
                  {severityIcon(defect.severity)}
                  <span className={`px-1 py-0.5 text-[9px] rounded ${severityColor(defect.severity)}`}>{defect.severity}</span>
                  <span className="px-1 py-0.5 text-[9px] bg-pink-50 text-[#EB2F96] rounded">{defect.category}</span>
                  <span className="ml-auto text-[10px] text-[#FF4D4F] font-medium">-{defect.deduction}分</span>
                </div>
                <p className="text-xs text-[var(--text-primary)]">{defect.description}</p>
                <div className="flex items-center gap-2 mt-1 text-[9px] text-[var(--text-disabled)]">
                  <span>位置: {defect.locationLabel}</span>
                  <span>规则: {defect.rule}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
