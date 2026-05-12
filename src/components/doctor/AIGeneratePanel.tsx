'use client';

import React, { useState } from 'react';
import {
  Sparkles,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Loader2,
  ChevronDown,
  FileText,
  Wand2,
  ListChecks,
  Clock,
  X,
  Minimize2,
  Maximize2,
} from 'lucide-react';
import { mockGenerateResults, GenerateResult, recordTypes, RecordType } from '@/lib/mock-data';

interface AIGeneratePanelProps {
  isOpen: boolean;
  onClose: () => void;
  onAcceptAll: (results: GenerateResult[]) => void;
  onAcceptItem: (fieldName: string, content: string) => void;
}

type TabType = '一键生成' | '术语纠错' | '智能补全';

const confidenceColors = {
  高: 'text-green-600 bg-green-50',
  中: 'text-yellow-600 bg-yellow-50',
  低: 'text-red-600 bg-red-50',
};

export default function AIGeneratePanel({
  isOpen,
  onClose,
  onAcceptAll,
  onAcceptItem,
}: AIGeneratePanelProps) {
  const [activeTab, setActiveTab] = useState<TabType>('一键生成');
  const [recordType, setRecordType] = useState<RecordType>('门诊病历');
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentGenerating, setCurrentGenerating] = useState('');
  const [results, setResults] = useState<GenerateResult[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);

  const generateFields = [
    { key: 'chief_complaint', label: '主诉', checked: true },
    { key: 'present_illness', label: '现病史', checked: true },
    { key: 'past_history', label: '既往史', checked: true },
    { key: 'allergy_history', label: '过敏史', checked: true },
    { key: 'physical_exam', label: '体格检查', checked: true },
    { key: 'auxiliary_exam', label: '辅助检查', checked: true },
    { key: 'diagnosis', label: '诊断', checked: true },
    { key: 'treatment', label: '处理意见', checked: true },
  ];

  const referenceSources = [
    { key: 'preconsultation', label: '引用预问诊综述', checked: true },
    { key: 'lab', label: '引用检验结果', checked: true },
    { key: 'imaging', label: '引用检查报告', checked: true },
  ];

  const [selectedFields, setSelectedFields] = useState<string[]>(
    generateFields.filter(f => f.checked).map(f => f.key)
  );
  const [selectedSources, setSelectedSources] = useState<string[]>(
    referenceSources.filter(s => s.checked).map(s => s.key)
  );

  const handleFieldToggle = (key: string) => {
    setSelectedFields(prev =>
      prev.includes(key) ? prev.filter(f => f !== key) : [...prev, key]
    );
  };

  const handleSourceToggle = (key: string) => {
    setSelectedSources(prev =>
      prev.includes(key) ? prev.filter(s => s !== key) : [...prev, key]
    );
  };

  const handleGenerate = () => {
    setIsGenerating(true);
    setProgress(0);
    setShowResults(false);
    setResults([]);

    const totalSteps = selectedFields.length;
    let currentStep = 0;

    const interval = setInterval(() => {
      currentStep++;
      setProgress(Math.round((currentStep / totalSteps) * 100));
      setCurrentGenerating(
        generateFields.find(f => f.key === selectedFields[currentStep - 1])?.label || ''
      );

      if (currentStep >= totalSteps) {
        clearInterval(interval);
        setIsGenerating(false);
        setShowResults(true);
        setResults(mockGenerateResults.filter(r => selectedFields.includes(r.field_name)));
      }
    }, 500);
  };

  const handleAcceptItem = (result: GenerateResult) => {
    setResults(prev =>
      prev.map(r =>
        r.field_name === result.field_name ? { ...r, status: '已接受' as const } : r
      )
    );
    onAcceptItem(result.field_name, result.content);
  };

  const handleRejectItem = (fieldName: string) => {
    setResults(prev =>
      prev.map(r =>
        r.field_name === fieldName ? { ...r, status: '已拒绝' as const } : r
      )
    );
  };

  const handleAcceptAll = () => {
    const acceptedResults = results.filter(r => r.status === '待处理');
    onAcceptAll(acceptedResults);
    setResults(prev =>
      prev.map(r => ({ ...r, status: '已接受' as const }))
    );
  };

  if (!isOpen) return null;

  return (
    <div className={`fixed right-0 top-0 h-full bg-white shadow-2xl z-50 flex flex-col transition-all duration-300 ${
      isMinimized ? 'w-12' : 'w-96'
    }`}>
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 bg-gray-50">
        {isMinimized ? (
          <button onClick={() => setIsMinimized(false)} className="p-2 text-gray-500 hover:text-gray-700">
            <Minimize2 className="w-4 h-4" />
          </button>
        ) : (
          <>
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#0066CC]" />
              <h2 className="font-semibold text-gray-900">AI助手</h2>
            </div>
            <div className="flex items-center gap-1">
              <button onClick={() => setIsMinimized(true)} className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded">
                <Minimize2 className="w-4 h-4" />
              </button>
              <button onClick={onClose} className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded">
                <X className="w-4 h-4" />
              </button>
            </div>
          </>
        )}
      </div>

      {!isMinimized && (
        <>
          {/* Tabs */}
          <div className="flex border-b border-gray-200">
            {(['一键生成', '术语纠错', '智能补全'] as TabType[]).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 px-4 py-2.5 text-sm font-medium transition-colors ${
                  activeTab === tab
                    ? 'text-[#0066CC] border-b-2 border-[#0066CC]'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Content */}
          <div className="flex-1 overflow-auto p-4">
            {activeTab === '一键生成' && (
              <div className="space-y-4">
                {!showResults ? (
                  <>
                    {/* Record Type */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">文书类型</label>
                      <div className="relative">
                        <select
                          value={recordType}
                          onChange={e => setRecordType(e.target.value as RecordType)}
                          className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0066CC] appearance-none bg-white"
                        >
                          {recordTypes.map(type => (
                            <option key={type} value={type}>{type}</option>
                          ))}
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                      </div>
                    </div>

                    {/* Generate Fields */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">生成范围</label>
                      <div className="grid grid-cols-2 gap-2">
                        {generateFields.map(field => (
                          <label
                            key={field.key}
                            className="flex items-center gap-2 px-3 py-2 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100"
                          >
                            <input
                              type="checkbox"
                              checked={selectedFields.includes(field.key)}
                              onChange={() => handleFieldToggle(field.key)}
                              className="w-4 h-4 text-[#0066CC] border-gray-300 rounded focus:ring-[#0066CC]"
                            />
                            <span className="text-sm text-gray-700">{field.label}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    {/* Reference Sources */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">参考信息</label>
                      <div className="space-y-2">
                        {referenceSources.map(source => (
                          <label
                            key={source.key}
                            className="flex items-center gap-2 px-3 py-2 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100"
                          >
                            <input
                              type="checkbox"
                              checked={selectedSources.includes(source.key)}
                              onChange={() => handleSourceToggle(source.key)}
                              className="w-4 h-4 text-[#0066CC] border-gray-300 rounded focus:ring-[#0066CC]"
                            />
                            <span className="text-sm text-gray-700">{source.label}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    {/* Generate Button */}
                    <button
                      onClick={handleGenerate}
                      disabled={isGenerating || selectedFields.length === 0}
                      className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-[#0066CC] text-white rounded-lg font-medium hover:bg-[#0055AA] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      {isGenerating ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          生成中...
                        </>
                      ) : (
                        <>
                          <Wand2 className="w-4 h-4" />
                          开始生成
                        </>
                      )}
                    </button>

                    {/* Progress */}
                    {isGenerating && (
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">生成进度:</span>
                          <span className="text-[#0066CC] font-medium">{progress}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-[#0066CC] h-2 rounded-full transition-all duration-300"
                            style={{ width: `${progress}%` }}
                          />
                        </div>
                        <p className="text-sm text-gray-500">正在生成：{currentGenerating}...</p>
                      </div>
                    )}
                  </>
                ) : (
                  /* Results */
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-medium text-gray-900">生成结果</h3>
                      <span className="text-sm text-gray-500">{results.length}项</span>
                    </div>

                    <div className="space-y-3">
                      {results.map(result => (
                        <div
                          key={result.field_name}
                          className={`p-3 border rounded-lg transition-colors ${
                            result.status === '已接受'
                              ? 'border-green-200 bg-green-50'
                              : result.status === '已拒绝'
                              ? 'border-red-200 bg-red-50'
                              : 'border-gray-200 bg-white'
                          }`}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-medium text-gray-900">{result.field_label}</span>
                            <div className="flex items-center gap-2">
                              <span className={`px-2 py-0.5 text-xs rounded-full ${confidenceColors[result.confidence]}`}>
                                置信度:{result.confidence}
                              </span>
                              {result.status === '已接受' && (
                                <CheckCircle className="w-4 h-4 text-green-600" />
                              )}
                              {result.status === '已拒绝' && (
                                <XCircle className="w-4 h-4 text-red-600" />
                              )}
                            </div>
                          </div>
                          <p className="text-sm text-gray-600 mb-2">{result.content}</p>
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-gray-400">{result.source}</span>
                            {result.status === '待处理' && (
                              <div className="flex items-center gap-2">
                                <button
                                  onClick={() => handleAcceptItem(result)}
                                  className="px-2 py-1 text-xs text-[#0066CC] hover:bg-blue-50 rounded"
                                >
                                  接受
                                </button>
                                <button
                                  onClick={() => handleRejectItem(result.field_name)}
                                  className="px-2 py-1 text-xs text-gray-500 hover:bg-gray-100 rounded"
                                >
                                  拒绝
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2 pt-2">
                      <button
                        onClick={handleAcceptAll}
                        className="flex-1 px-4 py-2 bg-[#0066CC] text-white rounded-lg font-medium hover:bg-[#0055AA] transition-colors"
                      >
                        接受全部
                      </button>
                      <button
                        onClick={() => setShowResults(false)}
                        className="px-4 py-2 border border-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
                      >
                        全部编辑
                      </button>
                      <button
                        onClick={() => {
                          setShowResults(false);
                          setResults([]);
                        }}
                        className="px-4 py-2 border border-gray-200 text-gray-500 rounded-lg font-medium hover:bg-gray-50 transition-colors"
                      >
                        取消
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeTab === '术语纠错' && (
              <div className="flex flex-col items-center justify-center h-64 text-gray-400">
                <ListChecks className="w-12 h-12 mb-3" />
                <p className="text-sm">术语纠错功能</p>
                <p className="text-xs mt-1">在病历编辑过程中自动检测</p>
              </div>
            )}

            {activeTab === '智能补全' && (
              <div className="flex flex-col items-center justify-center h-64 text-gray-400">
                <FileText className="w-12 h-12 mb-3" />
                <p className="text-sm">智能补全功能</p>
                <p className="text-xs mt-1">输入时自动提供补全建议</p>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
