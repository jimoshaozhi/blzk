'use client';

import React, { useState } from 'react';
import {
  Scan,
  AlertTriangle,
  AlertCircle,
  CheckCircle,
  MessageSquare,
  Send,
  Loader2,
  FileText,
  ChevronRight,
  X,
  Brain,
  Sparkles,
} from 'lucide-react';

interface Defect {
  id: string;
  category: string;
  description: string;
  deduction: number;
  location: string;
  status: '待处理' | '已修复' | '申诉中' | '申诉通过' | '申诉驳回';
  appealContent?: string;
  appealReply?: string;
}

const mockRecordContent = {
  chief_complaint: '胸闷心悸3天余',
  present_illness: '患者3天前无明显诱因出现胸闷，伴有心悸，呈间歇性发作，每次持续约10-20分钟，休息后可缓解。',
  past_history: '既往体健',
  allergy_history: '',
  physical_exam: 'T36.5°C P78次/分 R18次/分 BP130/80mmHg',
  diagnosis: '心悸待查',
  treatment: '完善检查，动态观察',
};

const mockDefects: Defect[] = [
  { id: 'D001', category: '病历完整性', description: '过敏史未填写，过敏史为必填项', deduction: 5, location: 'allergy_history', status: '待处理' },
  { id: 'D002', category: '诊疗合理性', description: '门急诊病历诊断未记录分级分期', deduction: 3, location: 'diagnosis', status: '待处理' },
  { id: 'D003', category: '时效性', description: '门急诊病历未在接诊后12小时内完成', deduction: 5, location: '', status: '申诉中', appealContent: '该患者为急诊转入，已在规定时间内完成' },
  { id: 'D004', category: '病历完整性', description: '既往史过于简单，应包含高血压、糖尿病等重要病史', deduction: 2, location: 'past_history', status: '待处理' },
  { id: 'D005', category: '诊疗合理性', description: '高血压糖尿病服药病人既往史缺血压、血糖控制情况', deduction: 3, location: 'past_history', status: '申诉通过', appealContent: '患者否认高血压糖尿病史', appealReply: '确认无误，缺陷取消' },
];

export default function DoctorCheckPage() {
  const [defects, setDefects] = useState<Defect[]>(mockDefects);
  const [isChecking, setIsChecking] = useState(false);
  const [hasChecked, setHasChecked] = useState(true);
  const [highlightField, setHighlightField] = useState<string | null>(null);
  const [appealingId, setAppealingId] = useState<string | null>(null);
  const [appealText, setAppealText] = useState('');
  const [isAIAnalyzing, setIsAIAnalyzing] = useState(false);
  const [aiInsights, setAiInsights] = useState<{ score: number; issues: { content: string; severity: string }[]; differentials: string[] } | null>(null);

  const handleAIAnalyze = () => {
    setIsAIAnalyzing(true);
    setTimeout(() => {
      setAiInsights({
        score: 72,
        issues: [
          { content: '主诉与诊断逻辑链不完整，缺少推理过程', severity: '高' },
          { content: '现病史缺少伴随症状阴性描述', severity: '中' },
          { content: '处理意见过于笼统，未明确具体检查项目', severity: '中' },
        ],
        differentials: ['冠心病', '心律失常', '甲状腺功能亢进', '贫血', '焦虑症'],
      });
      setIsAIAnalyzing(false);
    }, 1500);
  };

  const score = 100 - defects.filter(d => d.status !== '申诉通过').reduce((sum, d) => sum + d.deduction, 0);
  const activeDefects = defects.filter(d => d.status !== '申诉通过');

  const handleCheck = () => {
    setIsChecking(true);
    setTimeout(() => {
      setIsChecking(false);
      setHasChecked(true);
    }, 1500);
  };

  const handleAppeal = (id: string) => {
    if (!appealText.trim()) return;
    setDefects(prev => prev.map(d => d.id === id ? { ...d, status: '申诉中', appealContent: appealText } : d));
    setAppealText('');
    setAppealingId(null);
  };

  const fieldLabels: Record<string, string> = {
    chief_complaint: '主诉', present_illness: '现病史', past_history: '既往史',
    allergy_history: '过敏史', physical_exam: '体格检查', diagnosis: '诊断', treatment: '处理意见',
  };

  return (
    <div className="h-screen bg-[var(--background)] flex flex-col overflow-hidden">
      <header className="bg-[var(--surface)] border-b border-[var(--border)] px-4 py-2 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-[#EB2F96] rounded-lg flex items-center justify-center">
            <Scan className="w-4 h-4 text-white" />
          </div>
          <span className="text-base font-semibold text-[var(--text-primary)]">医生自查</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleAIAnalyze}
            disabled={isAIAnalyzing}
            className="flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-gradient-to-r from-[#722ED1] to-[#EB2F96] rounded-lg hover:opacity-90 disabled:opacity-50"
          >
            {isAIAnalyzing ? <><Loader2 size={14} className="animate-spin" /> AI分析中...</> : <><Brain size={14} /> AI智能分析</>}
          </button>
          <button
            onClick={handleCheck}
            disabled={isChecking}
            className="flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-[#EB2F96] rounded-lg hover:bg-[#c41d7f] disabled:opacity-50"
          >
            {isChecking ? <><Loader2 size={14} className="animate-spin" /> 质控中...</> : <><Scan size={14} /> 发起质控</>}
          </button>
        </div>
      </header>

      <div className="flex-1 overflow-hidden flex">
        {/* Left: Record Content */}
        <div className="flex-1 overflow-auto p-4">
          <div className="max-w-2xl space-y-3">
            <div className="bg-[var(--surface)] rounded-lg border border-[var(--border)] p-3">
              <div className="flex items-center gap-2 mb-2">
                <FileText size={14} className="text-[#EB2F96]" />
                <span className="text-xs font-medium text-[var(--text-primary)]">张三 / 男 / 45岁 / 心内科</span>
                <span className="text-[10px] text-[var(--text-disabled)]">MZ20260401001</span>
              </div>
            </div>
            {Object.entries(mockRecordContent).map(([field, content]) => (
              <div
                key={field}
                className={`bg-[var(--surface)] rounded-lg border p-3 transition-all cursor-pointer ${
                  highlightField === field ? 'border-[#EB2F96] ring-2 ring-[#EB2F96]/20' : 'border-[var(--border)]'
                }`}
                onClick={() => setHighlightField(field)}
              >
                <label className="text-xs font-medium text-[var(--text-primary)] mb-1 block">
                  {fieldLabels[field]}
                  {activeDefects.some(d => d.location === field) && (
                    <AlertTriangle size={12} className="inline ml-1.5 text-[#FF4D4F]" />
                  )}
                </label>
                <p className={`text-xs leading-relaxed ${content ? 'text-[var(--text-secondary)]' : 'text-[#FF4D4F] italic'}`}>
                  {content || '（未填写）'}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right: QC Results */}
        <div className="w-80 border-l border-[var(--border)] bg-[var(--surface)] flex flex-col shrink-0">
          {/* AI Insights Card */}
          {aiInsights && (
            <div className="px-3 py-2 border-b border-[var(--border)] shrink-0">
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-200 p-2.5">
                <div className="flex items-center gap-1.5 mb-1.5">
                  <Brain size={12} className="text-[#722ED1]" />
                  <span className="text-[10px] font-medium text-[#722ED1]">AI智能分析</span>
                  <span className={`ml-auto text-sm font-bold ${aiInsights.score >= 80 ? 'text-[#52C41A]' : aiInsights.score >= 60 ? 'text-[#FAAD14]' : 'text-[#FF4D4F]'}`}>{aiInsights.score}分</span>
                </div>
                <div className="space-y-1 mb-2">
                  {aiInsights.issues.map((issue, i) => (
                    <div key={i} className="flex items-start gap-1 text-[10px]">
                      <span className={`px-1 py-0.5 rounded shrink-0 ${issue.severity === '高' ? 'bg-red-50 text-[#FF4D4F]' : 'bg-amber-50 text-[#FAAD14]'}`}>{issue.severity}</span>
                      <span className="text-[var(--text-primary)]">{issue.content}</span>
                    </div>
                  ))}
                </div>
                <div>
                  <span className="text-[9px] text-[#722ED1] font-medium">鉴别诊断提醒：</span>
                  <div className="flex flex-wrap gap-1 mt-0.5">
                    {aiInsights.differentials.map(d => (
                      <span key={d} className="px-1.5 py-0.5 text-[9px] bg-white border border-purple-200 text-[#722ED1] rounded">{d}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="px-3 py-2 border-b border-[var(--border)] shrink-0">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium text-[var(--text-primary)]">质控结果</span>
              <span className={`text-lg font-bold ${score >= 90 ? 'text-[#52C41A]' : score >= 70 ? 'text-[#FAAD14]' : 'text-[#FF4D4F]'}`}>{score}分</span>
            </div>
            <div className="flex gap-2 text-[10px]">
              <span className="px-1.5 py-0.5 bg-red-50 text-[#FF4D4F] rounded">缺陷 {activeDefects.length}</span>
              <span className="px-1.5 py-0.5 bg-amber-50 text-[#FAAD14] rounded">扣分 {activeDefects.reduce((s, d) => s + d.deduction, 0)}</span>
              <span className="px-1.5 py-0.5 bg-blue-50 text-[#1677FF] rounded">申诉 {defects.filter(d => d.status === '申诉中').length}</span>
            </div>
          </div>

          <div className="flex-1 overflow-auto p-2 space-y-2">
            {defects.map(defect => (
              <div
                key={defect.id}
                className={`p-2 rounded border cursor-pointer transition-all ${
                  defect.status === '申诉通过' ? 'bg-green-50 border-green-200 opacity-60' :
                  highlightField === defect.location ? 'border-[#EB2F96] bg-pink-50' : 'bg-[var(--background)] border-[var(--border)]'
                }`}
                onClick={() => defect.location && setHighlightField(defect.location)}
              >
                <div className="flex items-center gap-1.5 mb-1">
                  <span className="px-1.5 py-0.5 text-[10px] bg-pink-50 text-[#EB2F96] rounded">{defect.category}</span>
                  <span className="text-[10px] text-[#FF4D4F] font-medium">-{defect.deduction}分</span>
                  <span className={`ml-auto px-1.5 py-0.5 text-[10px] rounded ${
                    defect.status === '待处理' ? 'bg-amber-50 text-[#FAAD14]' :
                    defect.status === '已修复' ? 'bg-green-50 text-[#52C41A]' :
                    defect.status === '申诉中' ? 'bg-blue-50 text-[#1677FF]' :
                    defect.status === '申诉通过' ? 'bg-green-50 text-[#52C41A]' :
                    'bg-red-50 text-[#FF4D4F]'
                  }`}>{defect.status}</span>
                </div>
                <p className="text-xs text-[var(--text-primary)] mb-1">{defect.description}</p>

                {defect.appealContent && (
                  <div className="mt-1.5 p-1.5 bg-blue-50 rounded text-[10px]">
                    <p className="text-[#1677FF]">申诉: {defect.appealContent}</p>
                    {defect.appealReply && <p className="text-[#52C41A] mt-1">回复: {defect.appealReply}</p>}
                  </div>
                )}

                {defect.status === '待处理' && (
                  <>
                    {appealingId === defect.id ? (
                      <div className="mt-1.5 space-y-1">
                        <textarea
                          value={appealText}
                          onChange={e => setAppealText(e.target.value)}
                          placeholder="请输入申诉理由..."
                          rows={2}
                          className="w-full p-1.5 text-[10px] bg-white border border-[var(--border)] rounded resize-none focus:outline-none focus:border-[#EB2F96]"
                        />
                        <div className="flex gap-1">
                          <button onClick={() => handleAppeal(defect.id)} className="px-2 py-0.5 text-[10px] bg-[#EB2F96] text-white rounded">
                            <Send size={8} className="inline mr-0.5" /> 提交
                          </button>
                          <button onClick={() => setAppealingId(null)} className="px-2 py-0.5 text-[10px] bg-gray-100 text-[var(--text-secondary)] rounded">取消</button>
                        </div>
                      </div>
                    ) : (
                      <button
                        onClick={(e) => { e.stopPropagation(); setAppealingId(defect.id); }}
                        className="mt-1 flex items-center gap-0.5 text-[10px] text-[#1677FF] hover:underline"
                      >
                        <MessageSquare size={10} /> 申诉
                      </button>
                    )}
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
