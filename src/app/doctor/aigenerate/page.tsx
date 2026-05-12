'use client';

import React, { useState } from 'react';
import {
  Sparkles,
  CheckCircle,
  XCircle,
  AlertCircle,
  ChevronDown,
  Loader2,
  Edit3,
  History,
  BookOpen,
  Search,
  ArrowRight,
  Copy,
  Lightbulb,
  Home,
  FileText,
  Clipboard,
  Stethoscope,
  Syringe,
  UserCheck,
  Activity,
} from 'lucide-react';

type DocumentType = '门诊病历' | '入院记录' | '首次病程' | '日常病程' | '手术记录' | '出院小结';
type GenerateField = '主诉' | '现病史' | '既往史' | '过敏史' | '体格检查' | '辅助检查' | '诊断' | '处理意见' | '手术名称' | '手术经过' | '出院情况' | '随访建议';
type ReferenceSource = '预问诊综述' | '检验结果' | '检查报告' | '历史病历';
type TabType = '一键生成' | '术语纠错' | '智能补全';

interface GeneratedField {
  name: string;
  content: string;
  source: string;
  confidence: '高' | '中' | '低';
  status: '待处理' | '已接受' | '已拒绝';
}

interface TermError {
  id: string;
  wrongTerm: string;
  correctTerm: string;
  field: string;
  reason: string;
  status: '待处理' | '已修正' | '已忽略';
}

interface CompletionItem {
  id: string;
  field: string;
  prefix: string;
  suggestion: string;
  usageCount: number;
}

interface DocumentTemplate {
  type: DocumentType;
  name: string;
  icon: React.ReactNode;
  fields: GenerateField[];
  required: GenerateField[];
}

const documentTemplates: DocumentTemplate[] = [
  {
    type: '门诊病历',
    name: '门诊病历',
    icon: <FileText size={14} />,
    fields: ['主诉', '现病史', '既往史', '过敏史', '体格检查', '辅助检查', '诊断', '处理意见'],
    required: ['主诉', '现病史', '诊断'],
  },
  {
    type: '入院记录',
    name: '入院记录',
    icon: <Clipboard size={14} />,
    fields: ['主诉', '现病史', '既往史', '过敏史', '体格检查', '辅助检查', '诊断'],
    required: ['主诉', '现病史', '既往史', '过敏史', '体格检查', '诊断'],
  },
  {
    type: '首次病程',
    name: '首次病程',
    icon: <Activity size={14} />,
    fields: ['主诉', '现病史', '体格检查', '辅助检查', '诊断'],
    required: ['主诉', '现病史', '诊断'],
  },
  {
    type: '日常病程',
    name: '日常病程',
    icon: <Edit3 size={14} />,
    fields: ['主诉', '现病史', '体格检查', '辅助检查'],
    required: ['主诉'],
  },
  {
    type: '手术记录',
    name: '手术记录',
    icon: <Syringe size={14} />,
    fields: ['主诉', '现病史', '体格检查', '辅助检查', '手术名称', '手术经过', '诊断'],
    required: ['手术名称', '手术经过', '诊断'],
  },
  {
    type: '出院小结',
    name: '出院小结',
    icon: <UserCheck size={14} />,
    fields: ['主诉', '现病史', '体格检查', '辅助检查', '诊断', '处理意见', '出院情况', '随访建议'],
    required: ['出院情况', '随访建议'],
  },
];

const mockContents: Record<string, string> = {
  '主诉': '反复胸闷、心悸3天余',
  '现病史': '患者3天前无明显诱因出现胸闷，伴心悸，休息后缓解...',
  '既往史': '既往体健。否认高血压、糖尿病史。',
  '过敏史': '否认食物及药物过敏史。',
  '体格检查': 'T36.5°C P78次/分 R18次/分 BP130/80mmHg...',
  '辅助检查': '心电图：窦性心律，ST-T段改变。',
  '诊断': '心悸待查：冠心病待排？',
  '处理意见': '1.完善检查 2.动态观察 3.不适随诊',
  '手术名称': '经皮冠状动脉介入治疗（PCI）',
  '手术经过': '患者取仰卧位，常规消毒铺巾...',
  '出院情况': '患者一般情况良好，生命体征平稳...',
  '随访建议': '1.定期复查 2.规范用药 3.不适随诊',
};

export default function AIGeneratePage() {
  const [activeTab, setActiveTab] = useState<TabType>('一键生成');
  const [documentType, setDocumentType] = useState<DocumentType>('门诊病历');
  const [selectedFields, setSelectedFields] = useState<GenerateField[]>(documentTemplates[0].fields);
  const [selectedSources, setSelectedSources] = useState<ReferenceSource[]>(['预问诊综述', '检验结果', '检查报告']);
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [generatedResults, setGeneratedResults] = useState<GeneratedField[]>([]);
  const [showResults, setShowResults] = useState(false);

  const currentTemplate = documentTemplates.find(t => t.type === documentType) || documentTemplates[0];

  // 术语纠错
  const [termErrors] = useState<TermError[]>([
    { id: '1', wrongTerm: '心脏骤停', correctTerm: '心跳骤停', field: '现病史', reason: '不规范表述', status: '待处理' },
    { id: '2', wrongTerm: 'APC', correctTerm: '空气干燥法', field: '辅助检查', reason: '缩写需注明全称', status: '待处理' },
  ]);

  // 智能补全
  const [completionInput, setCompletionInput] = useState('');
  const [completions] = useState<CompletionItem[]>([
    { id: '1', field: '主诉', prefix: '胸闷', suggestion: '胸闷、心悸3天，加重伴头晕2小时', usageCount: 156 },
    { id: '2', field: '主诉', prefix: '胸闷', suggestion: '胸闷2周余，加重伴气促1周', usageCount: 98 },
    { id: '3', field: '现病史', prefix: '患者3天前', suggestion: '患者3天前无明显诱因出现胸闷...', usageCount: 234 },
    { id: '4', field: '诊断', prefix: '冠心病', suggestion: '冠心病 急性冠脉综合征', usageCount: 145 },
  ]);

  const filteredCompletions = completionInput
    ? completions.filter(c => c.prefix.includes(completionInput) || c.suggestion.includes(completionInput))
    : completions;

  const handleGenerate = () => {
    if (selectedFields.length === 0) return;
    setIsGenerating(true);
    setProgress(0);
    setShowResults(false);
    setGeneratedResults([]);

    const results: GeneratedField[] = selectedFields.map(field => ({
      name: field,
      content: mockContents[field] || '',
      source: ['主诉', '现病史'].includes(field) ? '来自预问诊' : 'AI生成',
      confidence: (['高', '中', '低'] as const)[Math.floor(Math.random() * 3)],
      status: '待处理' as const,
    }));

    let p = 0;
    const interval = setInterval(() => {
      p += 20;
      setProgress(Math.min(p, 100));
      if (p >= 100) {
        clearInterval(interval);
        setIsGenerating(false);
        setGeneratedResults(results);
        setShowResults(true);
      }
    }, 200);
  };

  const handleAccept = (index: number) => {
    setGeneratedResults(prev => prev.map((item, i) => i === index ? { ...item, status: '已接受' as const } : item));
  };

  const handleReject = (index: number) => {
    setGeneratedResults(prev => prev.map((item, i) => i === index ? { ...item, status: '已拒绝' as const } : item));
  };

  const handleFixTerm = (id: string) => {
    // 简化处理
  };

  return (
    <div className="h-screen bg-[var(--background)] flex flex-col overflow-hidden">
      {/* Header */}
      <header className="bg-[var(--surface)] border-b border-[var(--border)] px-4 py-2 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-[var(--text-primary)]" />
          </div>
          <a href="/" className="p-1.5 hover:bg-[var(--surface-hover)] rounded-lg">
            <Home size={18} className="text-[var(--text-secondary)]" />
          </a>
          <span className="text-base font-semibold text-[var(--text-primary)]">AI辅助生成</span>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-1 px-2 py-1 text-xs text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] rounded">
            <History className="w-3.5 h-3.5" />
            历史
          </button>
          <button className="flex items-center gap-1 px-2 py-1 text-xs text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] rounded">
            <BookOpen className="w-3.5 h-3.5" />
            词典
          </button>
        </div>
      </header>

      {/* Tab Navigation */}
      <div className="bg-[var(--surface)] border-b border-[var(--border)] px-4 py-1.5 flex items-center gap-1 shrink-0">
        {(['一键生成', '术语纠错', '智能补全'] as TabType[]).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-1.5 text-xs font-medium rounded ${
              activeTab === tab
                ? 'bg-[var(--primary)] text-white'
                : 'text-[var(--text-secondary)] hover:bg-[var(--surface-hover)]'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden p-3">
        {activeTab === '一键生成' && (
          <div className="h-full flex flex-col">
            {!showResults ? (
              <div className="flex-1 grid grid-cols-3 gap-3 overflow-hidden">
                {/* Left - Config */}
                <div className="col-span-2 space-y-3 overflow-auto">
                  {/* Document Type Tabs */}
                  <div className="bg-[var(--surface)] rounded-lg border border-[var(--border)] p-3">
                    <label className="text-xs text-[var(--text-secondary)] mb-2 block">选择文书类型</label>
                    <div className="flex gap-1 flex-wrap">
                      {documentTemplates.map(template => (
                        <button
                          key={template.type}
                          onClick={() => {
                            setDocumentType(template.type);
                            setSelectedFields(template.fields);
                          }}
                          className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                            documentType === template.type
                              ? 'bg-blue-500 text-white'
                              : 'bg-[var(--surface-hover)] text-[var(--text-secondary)] hover:bg-[var(--surface-active)] hover:text-white'
                          }`}
                        >
                          {template.icon}
                          {template.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Fields Selection */}
                  <div className="bg-[var(--surface)] rounded-lg border border-[var(--border)] p-3">
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-xs text-[var(--text-secondary)]">生成范围</label>
                      <button
                        onClick={() => setSelectedFields(currentTemplate.fields)}
                        className="text-[10px] text-[#1677FF] hover:text-blue-300"
                      >
                        全选
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {currentTemplate.fields.map(field => (
                        <label
                          key={field}
                          className={`flex items-center gap-1.5 px-2 py-1.5 rounded cursor-pointer transition-colors ${
                            selectedFields.includes(field)
                              ? 'bg-blue-50 border border-blue-200'
                              : 'bg-[var(--surface-hover)] border border-transparent hover:border-[var(--border)]'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={selectedFields.includes(field)}
                            onChange={() => {
                              setSelectedFields(prev =>
                                prev.includes(field) ? prev.filter(f => f !== field) : [...prev, field]
                              );
                            }}
                            className="w-3 h-3 rounded"
                          />
                          <span className={`text-xs ${selectedFields.includes(field) ? 'text-[#1677FF]' : 'text-[var(--text-primary)]'}`}>
                            {field}
                            {currentTemplate.required.includes(field) && <span className="text-[#FF4D4F] ml-0.5">*</span>}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Reference Info */}
                  <div className="bg-[var(--surface)] rounded-lg border border-[var(--border)] p-3">
                    <label className="text-xs text-[var(--text-secondary)] mb-2 block">参考信息</label>
                    <div className="flex flex-wrap gap-2">
                      {(['预问诊综述', '检验结果', '检查报告', '历史病历'] as ReferenceSource[]).map(source => (
                        <label key={source} className="flex items-center gap-1.5 px-2 py-1 bg-[var(--surface-hover)] rounded cursor-pointer">
                          <input
                            type="checkbox"
                            checked={selectedSources.includes(source)}
                            onChange={() => {
                              setSelectedSources(prev =>
                                prev.includes(source) ? prev.filter(s => s !== source) : [...prev, source]
                              );
                            }}
                            className="w-3.5 h-3.5 rounded"
                          />
                          <span className="text-xs text-[var(--text-primary)]">{source}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right - Patient & Action */}
                <div className="space-y-3">
                  <div className="bg-[var(--surface)] rounded-lg border border-[var(--border)] p-3">
                    <h4 className="text-xs font-medium text-[var(--text-primary)] mb-2">当前患者</h4>
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-[var(--text-primary)] text-xs font-medium">张</div>
                      <div>
                        <p className="text-xs font-medium text-[var(--text-primary)]">张三</p>
                        <p className="text-[10px] text-[var(--text-secondary)]">男 / 45岁 / 心内科</p>
                      </div>
                    </div>
                    <p className="text-[10px] text-[var(--text-disabled)]">就诊时间: 2024-01-15 09:30</p>
                  </div>

                  <div className="bg-[var(--surface)] rounded-lg border border-[var(--border)] p-3">
                    <h4 className="text-xs font-medium text-[var(--text-primary)] mb-2">生成配置</h4>
                    <div className="space-y-1 text-xs">
                      <div className="flex justify-between">
                        <span className="text-[var(--text-secondary)]">文书类型</span>
                        <span className="text-[var(--text-primary)]">{documentType}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[var(--text-secondary)]">生成章节</span>
                        <span className="text-[var(--text-primary)]">{selectedFields.length}项</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[var(--text-secondary)]">参考来源</span>
                        <span className="text-[var(--text-primary)]">{selectedSources.length}项</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={handleGenerate}
                    disabled={selectedFields.length === 0 || isGenerating}
                    className="w-full py-2 px-3 bg-gradient-to-r from-blue-500 to-purple-500 text-[var(--text-primary)] rounded-lg text-xs font-medium disabled:opacity-50 flex items-center justify-center gap-1"
                  >
                    {isGenerating ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        生成中 {progress}%
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-3.5 h-3.5" />
                        开始生成
                      </>
                    )}
                  </button>

                  {isGenerating && (
                    <div className="bg-[var(--surface)] rounded-lg border border-[var(--border)] p-3">
                      <div className="h-1.5 bg-[var(--surface-hover)] rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all" style={{ width: `${progress}%` }} />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              /* Results */
              <div className="h-full flex flex-col">
                <div className="flex items-center justify-between mb-3 shrink-0">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-1 bg-blue-50 text-[#1677FF] text-xs font-medium rounded">
                      {documentType}
                    </span>
                    <h3 className="text-sm font-semibold text-[var(--text-primary)]">生成结果 ({generatedResults.length})</h3>
                  </div>
                  <div className="flex gap-2">
                    <button className="px-2 py-1 text-xs bg-green-500 text-[var(--text-primary)] rounded hover:bg-green-600">接受全部</button>
                    <button onClick={() => setShowResults(false)} className="px-2 py-1 text-xs bg-[var(--surface)] text-[var(--text-secondary)] border border-[var(--border)] rounded hover:bg-[var(--surface-hover)]">重新生成</button>
                  </div>
                </div>
                <div className="flex-1 overflow-auto space-y-2">
                  {generatedResults.map((result, index) => (
                    <div key={index} className={`bg-[var(--surface)] rounded-lg border p-3 ${result.status === '已接受' ? 'border-green-200' : result.status === '已拒绝' ? 'border-red-200' : 'border-[var(--border)]'}`}>
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-medium text-[var(--text-primary)]">{result.name}</span>
                          <span className={`px-1.5 py-0.5 text-[10px] rounded ${
                            result.confidence === '高' ? 'bg-green-50 text-[#52C41A]' :
                            result.confidence === '中' ? 'bg-yellow-500/20 text-yellow-400' :
                            'bg-red-50 text-[#FF4D4F]'
                          }`}>{result.confidence}</span>
                        </div>
                        <div className="flex gap-1">
                          {result.status === '待处理' && (
                            <>
                              <button onClick={() => handleAccept(index)} className="px-2 py-1 text-[10px] bg-green-50 text-[#52C41A] rounded hover:bg-green-50">接受</button>
                              <button onClick={() => handleReject(index)} className="px-2 py-1 text-[10px] bg-red-50 text-[#FF4D4F] rounded hover:bg-red-50">拒绝</button>
                            </>
                          )}
                          {result.status === '已接受' && <span className="px-2 py-1 text-[10px] bg-green-50 text-[#52C41A] rounded">已接受</span>}
                          {result.status === '已拒绝' && <span className="px-2 py-1 text-[10px] bg-red-50 text-[#FF4D4F] rounded">已拒绝</span>}
                        </div>
                      </div>
                      <p className="text-xs text-[var(--text-secondary)] line-clamp-2">{result.content}</p>
                      <p className="text-[10px] text-[var(--text-disabled)] mt-1">来源: {result.source}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === '术语纠错' && (
          <div className="h-full grid grid-cols-2 gap-3 overflow-hidden">
            {/* Error List */}
            <div className="bg-[var(--surface)] rounded-lg border border-[var(--border)] flex flex-col">
              <div className="px-3 py-2 border-b border-[var(--border)] flex items-center gap-2 shrink-0">
                <AlertCircle className="w-4 h-4 text-amber-500" />
                <span className="text-xs font-medium text-[var(--text-primary)]">术语问题 ({termErrors.length})</span>
                <button className="ml-auto px-2 py-0.5 text-[10px] bg-[var(--primary)] text-[var(--text-primary)] rounded">全部修正</button>
              </div>
              <div className="flex-1 overflow-auto p-2 space-y-2">
                {termErrors.map(error => (
                  <div key={error.id} className="p-2 bg-[var(--background)] rounded border border-[var(--border)]">
                    <div className="flex items-center gap-1.5 mb-1">
                      <span className="px-1.5 py-0.5 text-[10px] bg-amber-50 text-amber-500 rounded">{error.field}</span>
                      <span className={`px-1.5 py-0.5 text-[10px] rounded ${
                        error.status === '待处理' ? 'bg-yellow-500/10 text-yellow-500' :
                        error.status === '已修正' ? 'bg-green-50 text-green-500' : 'bg-gray-500/10 text-gray-500'
                      }`}>{error.status}</span>
                    </div>
                    <div className="flex items-center gap-1.5 mb-1">
                      <span className="text-xs text-[#FF4D4F] line-through">{error.wrongTerm}</span>
                      <ArrowRight className="w-3 h-3 text-[var(--text-disabled)]" />
                      <span className="text-xs text-[#52C41A]">{error.correctTerm}</span>
                    </div>
                    <p className="text-[10px] text-[var(--text-disabled)]">{error.reason}</p>
                    {error.status === '待处理' && (
                      <div className="flex gap-1 mt-2">
                        <button onClick={() => handleFixTerm(error.id)} className="px-2 py-0.5 text-[10px] bg-green-50 text-[#52C41A] rounded hover:bg-green-50">修正</button>
                        <button className="px-2 py-0.5 text-[10px] bg-[var(--surface-hover)] text-[var(--text-disabled)] rounded hover:bg-[var(--surface-active)]">忽略</button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Term Dictionary Stats */}
            <div className="bg-[var(--surface)] rounded-lg border border-[var(--border)] flex flex-col">
              <div className="px-3 py-2 border-b border-[var(--border)] flex items-center gap-2 shrink-0">
                <BookOpen className="w-4 h-4 text-[#1677FF]" />
                <span className="text-xs font-medium text-[var(--text-primary)]">术语词典</span>
                <button className="ml-auto text-[10px] text-[#1677FF] hover:text-blue-300">管理</button>
              </div>
              <div className="flex-1 p-3">
                <div className="grid grid-cols-2 gap-2">
                  <div className="p-2 bg-[var(--background)] rounded text-center">
                    <p className="text-sm font-semibold text-[var(--text-primary)]">1,286</p>
                    <p className="text-[10px] text-[var(--text-secondary)]">标准术语</p>
                  </div>
                  <div className="p-2 bg-[var(--background)] rounded text-center">
                    <p className="text-sm font-semibold text-[var(--text-primary)]">456</p>
                    <p className="text-[10px] text-[var(--text-secondary)]">缩写规范</p>
                  </div>
                  <div className="p-2 bg-[var(--background)] rounded text-center">
                    <p className="text-sm font-semibold text-[var(--text-primary)]">128</p>
                    <p className="text-[10px] text-[var(--text-secondary)]">同义词</p>
                  </div>
                  <div className="p-2 bg-[var(--background)] rounded text-center">
                    <p className="text-sm font-semibold text-[var(--text-primary)]">89</p>
                    <p className="text-[10px] text-[var(--text-secondary)]">专业名词</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === '智能补全' && (
          <div className="h-full grid grid-cols-3 gap-3 overflow-hidden">
            {/* Editor */}
            <div className="col-span-2 bg-[var(--surface)] rounded-lg border border-[var(--border)] flex flex-col">
              <div className="px-3 py-2 border-b border-[var(--border)] flex items-center gap-2 shrink-0">
                <Lightbulb className="w-4 h-4 text-[#722ED1]" />
                <span className="text-xs font-medium text-[var(--text-primary)]">病历编辑</span>
                <div className="ml-auto flex items-center gap-2">
                  <span className="text-[10px] text-[var(--text-disabled)]">
                    {completionInput.length} 字符
                  </span>
                  <button
                    onClick={() => setCompletionInput('')}
                    className="text-[10px] text-[#722ED1] hover:text-purple-300"
                  >
                    清空
                  </button>
                </div>
              </div>

              {/* Field Selector */}
              <div className="px-3 py-2 border-b border-[var(--border)] flex items-center gap-2 shrink-0">
                <span className="text-[10px] text-[var(--text-secondary)]">当前字段:</span>
                <select className="px-2 py-1 text-[10px] bg-[var(--surface-hover)] border border-[var(--border)] rounded text-[var(--text-primary)]">
                  <option value="现病史">现病史</option>
                  <option value="主诉">主诉</option>
                  <option value="既往史">既往史</option>
                  <option value="体格检查">体格检查</option>
                  <option value="辅助检查">辅助检查</option>
                  <option value="诊断">诊断</option>
                  <option value="处理意见">处理意见</option>
                </select>
              </div>

              {/* Text Editor */}
              <div className="p-3 shrink-0">
                <textarea
                  value={completionInput}
                  onChange={(e) => setCompletionInput(e.target.value)}
                  placeholder="开始输入病历内容，AI将实时提供补全建议..."
                  className="w-full h-40 p-3 text-xs bg-[var(--background)] border border-[var(--border)] rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 text-[var(--text-primary)] leading-relaxed"
                />
              </div>

              {/* Inline Suggestions Popup */}
              {filteredCompletions.length > 0 && (
                <div className="mx-3 mb-3 p-2 bg-[var(--background)] rounded-lg border border-purple-500/30">
                  <div className="flex items-center gap-2 mb-2">
                    <Lightbulb size={12} className="text-[#722ED1]" />
                    <span className="text-[10px] text-[#722ED1] font-medium">AI补全建议</span>
                    <span className="text-[9px] text-[var(--text-disabled)]">按Tab接受</span>
                  </div>
                  <div className="space-y-1">
                    {filteredCompletions.slice(0, 3).map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center gap-2 p-2 bg-[var(--surface)] rounded border border-[var(--border)] hover:border-purple-500/30 cursor-pointer"
                      >
                        <span className="text-[10px] px-1.5 py-0.5 bg-purple-50 text-[#722ED1] rounded">{item.field}</span>
                        <span className="text-xs text-[var(--text-primary)] flex-1 truncate">{item.suggestion}</span>
                        <button
                          onClick={() => setCompletionInput(prev => prev + item.suggestion)}
                          className="px-2 py-0.5 text-[10px] bg-purple-500/20 text-[#722ED1] rounded hover:bg-purple-500/30"
                        >
                          插入
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Quick Templates */}
              <div className="px-3 py-2 border-t border-[var(--border)] shrink-0">
                <span className="text-[10px] text-[var(--text-disabled)] mr-2">快捷模板:</span>
                {['胸闷', '心悸', '既往史模板', '体格检查模板'].map((kw) => (
                  <button
                    key={kw}
                    onClick={() => setCompletionInput(prev => prev + (kw === '胸闷' ? '反复胸闷' : kw === '心悸' ? '伴心悸' : ''))}
                    className="mr-1 px-2 py-0.5 text-[10px] bg-[var(--surface-hover)] text-[var(--text-secondary)] rounded hover:bg-purple-50 hover:text-[#722ED1]"
                  >
                    {kw}
                  </button>
                ))}
              </div>
            </div>

            {/* Suggestions Panel */}
            <div className="bg-[var(--surface)] rounded-lg border border-[var(--border)] flex flex-col">
              <div className="px-3 py-2 border-b border-[var(--border)] flex items-center gap-2 shrink-0">
                <Sparkles size={14} className="text-[#722ED1]" />
                <span className="text-xs font-medium text-[var(--text-primary)]">补全历史</span>
              </div>
              <div className="flex-1 overflow-auto p-2 space-y-2">
                {completions.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => setCompletionInput(prev => prev + item.suggestion)}
                    className="p-2 bg-[var(--background)] rounded border border-[var(--border)] hover:border-purple-500/30 cursor-pointer"
                  >
                    <div className="flex items-center gap-1.5 mb-1">
                      <span className="px-1.5 py-0.5 text-[10px] bg-purple-50 text-[#722ED1] rounded">{item.field}</span>
                      <span className="text-[9px] text-[var(--text-disabled)]">{item.prefix}</span>
                    </div>
                    <p className="text-[11px] text-[var(--text-primary)] line-clamp-2 leading-relaxed">{item.suggestion}</p>
                    <div className="flex items-center justify-between mt-1.5">
                      <span className="text-[9px] text-[var(--text-disabled)]">使用 {item.usageCount} 次</span>
                      <span className="text-[9px] text-[#722ED1]">点击插入</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Stats */}
              <div className="p-3 border-t border-[var(--border)] shrink-0">
                <div className="grid grid-cols-2 gap-2">
                  <div className="p-2 bg-[var(--background)] rounded text-center">
                    <p className="text-sm font-semibold text-[#722ED1]">1,286</p>
                    <p className="text-[9px] text-[var(--text-secondary)]">补全次数</p>
                  </div>
                  <div className="p-2 bg-[var(--background)] rounded text-center">
                    <p className="text-sm font-semibold text-[#52C41A]">94.2%</p>
                    <p className="text-[9px] text-[var(--text-secondary)]">采纳率</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
