'use client';

import React, { useState, useRef } from 'react';
import {
  ChevronLeft,
  Save,
  Send,
  MoreHorizontal,
  Sparkles,
  AlertCircle,
  AlertTriangle,
  User,
  Stethoscope,
  Bed,
  MapPin,
  Plus,
  Trash2,
  Wand2,
  Eye,
  Edit3,
  History,
  X,
  CheckCircle,
  Clock,
  FileText,
  ChevronRight,
  Home,
  Loader2,
  Lightbulb,
  Copy,
  Check,
} from 'lucide-react';
import {
  mockPatients,
  mockPreconsultation,
  Patient,
  RecordType,
} from '@/lib/mock-data';

type TabType = 'form' | 'preview' | 'versions';

interface AISuggestion {
  id: string;
  field: string;
  content: string;
  reason?: string;
  confidence: 'high' | 'medium' | 'low';
  applied?: boolean;
}

export default function RecordPage() {
  const [patient] = useState<Patient>(mockPatients[0]);
  const [recordType, setRecordType] = useState<RecordType>('门诊病历');
  const [activeTab, setActiveTab] = useState<TabType>('form');
  const [isSaving, setIsSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const [isAIProcessing, setIsAIProcessing] = useState(false);
  const [aiField, setAiField] = useState<string | null>(null);
  const [aiSuggestions, setAiSuggestions] = useState<AISuggestion[]>([]);
  const [showAIPanel, setShowAIPanel] = useState(false);

  const [formData, setFormData] = useState({
    chief_complaint: '',
    present_illness: '',
    past_history: '',
    allergy_history: '',
    physical_exam: '',
    auxiliary_exam: '',
    diagnosis: [''],
    treatment: '',
  });

  const updateField = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const addDiagnosis = () => {
    setFormData(prev => ({ ...prev, diagnosis: [...prev.diagnosis, ''] }));
  };

  const removeDiagnosis = (index: number) => {
    setFormData(prev => ({
      ...prev,
      diagnosis: prev.diagnosis.filter((_, i) => i !== index),
    }));
  };

  const updateDiagnosis = (index: number, value: string) => {
    setFormData(prev => ({
      ...prev,
      diagnosis: prev.diagnosis.map((d, i) => (i === index ? value : d)),
    }));
  };

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      setLastSaved(new Date());
    }, 800);
  };

  const handleAIGenerate = (field: string) => {
    setIsAIProcessing(true);
    setAiField(field);
    setTimeout(() => {
      const suggestions: Record<string, string> = {
        chief_complaint: mockPreconsultation.chief_complaint,
        present_illness: mockPreconsultation.present_illness,
        past_history: mockPreconsultation.past_history,
        allergy_history: mockPreconsultation.allergy_history,
        physical_exam: 'T36.5°C P78次/分 R18次/分 BP130/80mmHg。神志清，精神可。',
        auxiliary_exam: '心电图：窦性心律，ST-T段改变。',
      };
      if (suggestions[field]) {
        updateField(field, suggestions[field]);
      }
      setIsAIProcessing(false);
      setAiField(null);
    }, 1000);
  };

  const handleAISuggest = () => {
    setShowAIPanel(true);
    setIsAIProcessing(true);
    setTimeout(() => {
      setAiSuggestions([
        { id: '1', field: '主诉', content: '建议补充症状持续时间', reason: '主诉应包含时间要素', confidence: 'high' },
        { id: '2', field: '现病史', content: '建议补充发病诱因描述', reason: '现病史应描述发病经过', confidence: 'medium' },
        { id: '3', field: '诊断', content: '考虑增加鉴别诊断', reason: '胸闷心悸需排除多种疾病', confidence: 'medium' },
      ]);
      setIsAIProcessing(false);
    }, 1200);
  };

  const fieldLabels: Record<string, string> = {
    chief_complaint: '主诉',
    present_illness: '现病史',
    past_history: '既往史',
    allergy_history: '过敏史',
    physical_exam: '体格检查',
    auxiliary_exam: '辅助检查',
    treatment: '处理意见',
  };

  const renderFormField = (field: string, label: string, rows: number = 3, required: boolean = false) => (
    <div key={field} className="bg-[var(--surface)] rounded-lg border border-[var(--border)] p-3">
      <div className="flex items-center justify-between mb-2">
        <label className="text-xs font-medium text-[var(--text-primary)]">
          {label}
          {required && <span className="text-[#FF4D4F] ml-0.5">*</span>}
        </label>
        <button
          onClick={() => handleAIGenerate(field)}
          disabled={isAIProcessing && aiField === field}
          className="flex items-center gap-1 px-2 py-0.5 text-[10px] text-[#722ED1] bg-purple-50 rounded hover:bg-purple-100 disabled:opacity-50"
        >
          {isAIProcessing && aiField === field ? (
            <><Loader2 size={10} className="animate-spin" /> 生成中</>
          ) : (
            <><Wand2 size={10} /> AI填充</>
          )}
        </button>
      </div>
      <textarea
        value={(formData as Record<string, unknown>)[field] as string}
        onChange={(e) => updateField(field, e.target.value)}
        rows={rows}
        placeholder={`请输入${label}...`}
        className="w-full p-2 text-xs bg-[var(--background)] border border-[var(--border)] rounded resize-none focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 focus:border-[var(--primary)] text-[var(--text-primary)]"
      />
    </div>
  );

  return (
    <div className="h-screen bg-[var(--background)] flex flex-col overflow-hidden">
      {/* Header */}
      <header className="bg-[var(--surface)] border-b border-[var(--border)] px-4 py-2 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-[#1677FF] rounded-lg flex items-center justify-center">
            <FileText className="w-4 h-4 text-white" />
          </div>
          <a href="/doctor/patient-list" className="p-1.5 hover:bg-gray-50 rounded-lg">
            <ChevronLeft size={18} className="text-[var(--text-secondary)]" />
          </a>
          <span className="text-base font-semibold text-[var(--text-primary)]">病历编辑</span>
        </div>
        <div className="flex items-center gap-2">
          {lastSaved && (
            <span className="text-[10px] text-[var(--text-disabled)] flex items-center gap-1">
              <CheckCircle size={10} className="text-[#52C41A]" />
              已保存 {lastSaved.toLocaleTimeString()}
            </span>
          )}
          <button
            onClick={handleSave}
            disabled={isSaving}
            className="flex items-center gap-1 px-2.5 py-1.5 text-xs text-[var(--text-secondary)] bg-gray-50 border border-[var(--border)] rounded-lg hover:bg-gray-100 disabled:opacity-50"
          >
            {isSaving ? <Loader2 size={12} className="animate-spin" /> : <Save size={12} />}
            保存
          </button>
          <button className="flex items-center gap-1 px-2.5 py-1.5 text-xs text-white bg-[var(--primary)] rounded-lg hover:bg-[var(--primary-dark)]">
            <Send size={12} /> 提交
          </button>
        </div>
      </header>

      {/* Patient Info Bar */}
      <div className="bg-[var(--surface)] border-b border-[var(--border)] px-4 py-2 flex items-center gap-4 shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-blue-50 flex items-center justify-center">
            <User size={14} className="text-[#1677FF]" />
          </div>
          <div>
            <span className="text-xs font-medium text-[var(--text-primary)]">{patient.patient_name}</span>
            <span className="text-[10px] text-[var(--text-secondary)] ml-2">{patient.gender} / {patient.age}岁</span>
          </div>
        </div>
        <span className="text-[10px] text-[var(--text-secondary)] flex items-center gap-1">
          <Stethoscope size={10} /> {patient.department}
        </span>
        <span className="text-[10px] text-[var(--text-secondary)] flex items-center gap-1">
          <Clock size={10} /> {patient.visit_date}
        </span>
        {patient.chief_complaint && (
          <span className="text-[10px] text-[var(--text-secondary)]">
            主诉: {patient.chief_complaint}
          </span>
        )}
        <div className="ml-auto">
          <select
            value={recordType}
            onChange={(e) => setRecordType(e.target.value as RecordType)}
            className="px-2 py-1 text-[10px] border border-[var(--border)] rounded text-[var(--text-primary)] bg-white"
          >
            <option value="门诊病历">门诊病历</option>
            <option value="入院记录">入院记录</option>
            <option value="首次病程">首次病程</option>
            <option value="日常病程">日常病程</option>
            <option value="手术记录">手术记录</option>
            <option value="出院小结">出院小结</option>
          </select>
        </div>
      </div>

      {/* Tab Bar */}
      <div className="bg-[var(--surface)] border-b border-[var(--border)] px-4 py-1.5 flex items-center gap-1 shrink-0">
        {([
          { key: 'form' as TabType, label: '表单编辑', icon: <Edit3 size={12} /> },
          { key: 'preview' as TabType, label: '预览', icon: <Eye size={12} /> },
          { key: 'versions' as TabType, label: '版本历史', icon: <History size={12} /> },
        ]).map(tab => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded ${
              activeTab === tab.key
                ? 'bg-[var(--primary)] text-white'
                : 'text-[var(--text-secondary)] hover:bg-[var(--surface-hover)]'
            }`}
          >
            {tab.icon} {tab.label}
          </button>
        ))}
        <div className="ml-auto">
          <button
            onClick={handleAISuggest}
            className="flex items-center gap-1 px-2.5 py-1.5 text-xs text-[#722ED1] bg-purple-50 rounded-lg hover:bg-purple-100"
          >
            <Sparkles size={12} /> AI建议
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden flex">
        {/* Main Editor */}
        <div className="flex-1 overflow-auto p-4">
          {activeTab === 'form' && (
            <div className="space-y-3 max-w-3xl">
              {renderFormField('chief_complaint', '主诉', 2, true)}
              {renderFormField('present_illness', '现病史', 5, true)}
              {renderFormField('past_history', '既往史', 3)}
              {renderFormField('allergy_history', '过敏史', 2)}
              {renderFormField('physical_exam', '体格检查', 4)}
              {renderFormField('auxiliary_exam', '辅助检查', 3)}

              {/* Diagnosis */}
              <div className="bg-[var(--surface)] rounded-lg border border-[var(--border)] p-3">
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-medium text-[var(--text-primary)]">
                    诊断<span className="text-[#FF4D4F] ml-0.5">*</span>
                  </label>
                  <button
                    onClick={addDiagnosis}
                    className="flex items-center gap-1 px-2 py-0.5 text-[10px] text-[#1677FF] bg-blue-50 rounded hover:bg-blue-100"
                  >
                    <Plus size={10} /> 添加诊断
                  </button>
                </div>
                <div className="space-y-2">
                  {formData.diagnosis.map((d, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <span className="text-[10px] text-[var(--text-disabled)] w-4">{i + 1}.</span>
                      <input
                        value={d}
                        onChange={(e) => updateDiagnosis(i, e.target.value)}
                        placeholder="请输入诊断..."
                        className="flex-1 px-2 py-1.5 text-xs bg-[var(--background)] border border-[var(--border)] rounded focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 focus:border-[var(--primary)] text-[var(--text-primary)]"
                      />
                      {formData.diagnosis.length > 1 && (
                        <button onClick={() => removeDiagnosis(i)} className="p-1 text-[var(--text-disabled)] hover:text-[#FF4D4F]">
                          <Trash2 size={12} />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {renderFormField('treatment', '处理意见', 3)}
            </div>
          )}

          {activeTab === 'preview' && (
            <div className="max-w-3xl bg-[var(--surface)] rounded-lg border border-[var(--border)] p-6">
              <h2 className="text-base font-semibold text-[var(--text-primary)] text-center mb-4">{recordType}</h2>
              <div className="space-y-4">
                {Object.entries(fieldLabels).map(([field, label]) => {
                  const value = (formData as Record<string, unknown>)[field] as string;
                  if (!value) return null;
                  return (
                    <div key={field}>
                      <h4 className="text-xs font-medium text-[var(--text-primary)] mb-1">{label}</h4>
                      <p className="text-xs text-[var(--text-secondary)] whitespace-pre-wrap leading-relaxed">{value}</p>
                    </div>
                  );
                })}
                {formData.diagnosis.some(d => d) && (
                  <div>
                    <h4 className="text-xs font-medium text-[var(--text-primary)] mb-1">诊断</h4>
                    <ol className="list-decimal list-inside space-y-0.5">
                      {formData.diagnosis.filter(d => d).map((d, i) => (
                        <li key={i} className="text-xs text-[var(--text-secondary)]">{d}</li>
                      ))}
                    </ol>
                  </div>
                )}
              </div>
              {!Object.values(formData).some(v => Array.isArray(v) ? v.some(d => d) : v) && (
                <div className="flex flex-col items-center justify-center py-12 text-[var(--text-disabled)]">
                  <FileText size={32} className="mb-2 opacity-20" />
                  <p className="text-xs">暂无病历内容，请先在表单中填写</p>
                </div>
              )}
            </div>
          )}

          {activeTab === 'versions' && (
            <div className="max-w-3xl space-y-2">
              {[
                { version: 'v3.0', summary: '修改现病史内容，补充发病诱因', author: '张医生', time: '2024-01-15 14:30', source: '手动保存', current: true },
                { version: 'v2.0', summary: 'AI生成后首次编辑', author: '张医生', time: '2024-01-15 11:45', source: '手动保存', current: false },
                { version: 'v1.0', summary: 'AI一键生成入院记录', author: '张医生', time: '2024-01-15 10:00', source: 'AI生成', current: false },
              ].map((v, i) => (
                <div key={i} className={`bg-[var(--surface)] rounded-lg border p-3 ${v.current ? 'border-[#1677FF]' : 'border-[var(--border)]'}`}>
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-medium text-[var(--text-primary)]">{v.version}</span>
                      {v.current && <span className="px-1.5 py-0.5 text-[10px] bg-blue-50 text-[#1677FF] rounded">当前</span>}
                      <span className="px-1.5 py-0.5 text-[10px] bg-[var(--surface-hover)] text-[var(--text-secondary)] rounded">{v.source}</span>
                    </div>
                    <button className="text-[10px] text-[#1677FF] hover:underline">查看</button>
                  </div>
                  <p className="text-xs text-[var(--text-secondary)]">{v.summary}</p>
                  <p className="text-[10px] text-[var(--text-disabled)] mt-1">{v.author} · {v.time}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* AI Suggestions Panel */}
        {showAIPanel && (
          <div className="w-72 border-l border-[var(--border)] bg-[var(--surface)] flex flex-col shrink-0">
            <div className="px-3 py-2 border-b border-[var(--border)] flex items-center justify-between shrink-0">
              <div className="flex items-center gap-1.5">
                <Sparkles size={14} className="text-[#722ED1]" />
                <span className="text-xs font-medium text-[var(--text-primary)]">AI建议</span>
              </div>
              <button onClick={() => setShowAIPanel(false)} className="p-1 hover:bg-[var(--surface-hover)] rounded">
                <X size={14} className="text-[var(--text-secondary)]" />
              </button>
            </div>
            <div className="flex-1 overflow-auto p-2 space-y-2">
              {isAIProcessing ? (
                <div className="flex flex-col items-center justify-center py-8 text-[var(--text-disabled)]">
                  <Loader2 size={20} className="animate-spin mb-2" />
                  <p className="text-xs">AI分析中...</p>
                </div>
              ) : (
                aiSuggestions.map(s => (
                  <div key={s.id} className={`p-2 rounded border ${
                    s.applied ? 'bg-green-50 border-green-200' : 'bg-[var(--background)] border-[var(--border)]'
                  }`}>
                    <div className="flex items-center gap-1.5 mb-1">
                      <span className="px-1.5 py-0.5 text-[10px] bg-purple-50 text-[#722ED1] rounded">{s.field}</span>
                      <span className={`px-1.5 py-0.5 text-[10px] rounded ${
                        s.confidence === 'high' ? 'bg-green-50 text-[#52C41A]' :
                        s.confidence === 'medium' ? 'bg-amber-50 text-[#FAAD14]' :
                        'bg-red-50 text-[#FF4D4F]'
                      }`}>
                        {s.confidence === 'high' ? '高' : s.confidence === 'medium' ? '中' : '低'}
                      </span>
                    </div>
                    <p className="text-xs text-[var(--text-primary)] mb-1">{s.content}</p>
                    {s.reason && <p className="text-[10px] text-[var(--text-disabled)]">{s.reason}</p>}
                    {!s.applied && (
                      <button
                        onClick={() => setAiSuggestions(prev => prev.map(item => item.id === s.id ? { ...item, applied: true } : item))}
                        className="mt-1.5 px-2 py-0.5 text-[10px] text-[#722ED1] bg-purple-50 rounded hover:bg-purple-100"
                      >
                        采纳建议
                      </button>
                    )}
                    {s.applied && (
                      <span className="mt-1.5 inline-flex items-center gap-1 text-[10px] text-[#52C41A]">
                        <CheckCircle size={10} /> 已采纳
                      </span>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
