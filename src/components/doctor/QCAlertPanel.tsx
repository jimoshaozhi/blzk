'use client';

import React, { useState } from 'react';
import {
  AlertTriangle,
  AlertCircle,
  Info,
  CheckCircle,
  XCircle,
  ChevronDown,
  ChevronRight,
  Clock,
  FileText,
  History,
  Minimize2,
  Maximize2,
  X,
  Wrench,
  Send,
} from 'lucide-react';
import {
  mockQCIssues,
  mockQCSuggestions,
  mockRecordVersions,
  QCIssue,
  QCSuggestion,
  RecordVersion,
} from '@/lib/mock-data';

interface QCAlertPanelProps {
  isOpen: boolean;
  onClose: () => void;
  onLocateField: (fieldPath: string) => void;
  onAcceptSuggestion: (suggestionId: string) => void;
  onIgnoreSuggestion: (suggestionId: string) => void;
  onFixIssue: (issueId: string) => void;
  onFixAll: () => void;
  onVersionPreview: (versionId: string) => void;
  onVersionCompare: (versionId: string) => void;
  onVersionRollback: (versionId: string) => void;
}

type TabType = '质控提醒' | '历史版本';
type FilterType = '全部' | '形式' | '内涵' | '已修复';

const severityConfig = {
  阻断: { icon: XCircle, color: 'text-red-600 bg-red-50 border-red-200', label: '阻断' },
  警告: { icon: AlertTriangle, color: 'text-orange-600 bg-orange-50 border-orange-200', label: '警告' },
  提示: { icon: Info, color: 'text-blue-600 bg-blue-50 border-blue-200', label: '提示' },
};

const suggestionTypeConfig = {
  '诊断建议': { color: 'text-purple-600 bg-purple-50' },
  '用药建议': { color: 'text-orange-600 bg-orange-50' },
  '疑似漏诊': { color: 'text-red-600 bg-red-50' },
  '鉴别诊断': { color: 'text-blue-600 bg-blue-50' },
  '检查建议': { color: 'text-green-600 bg-green-50' },
};

export default function QCAlertPanel({
  isOpen,
  onClose,
  onLocateField,
  onAcceptSuggestion,
  onIgnoreSuggestion,
  onFixIssue,
  onFixAll,
  onVersionPreview,
  onVersionCompare,
  onVersionRollback,
}: QCAlertPanelProps) {
  const [activeTab, setActiveTab] = useState<TabType>('质控提醒');
  const [filterType, setFilterType] = useState<FilterType>('全部');
  const [isMinimized, setIsMinimized] = useState(false);
  const [expandedSections, setExpandedSections] = useState({
    formal: true,
    connotation: true,
  });

  const [issues] = useState<QCIssue[]>(mockQCIssues);
  const [suggestions] = useState<QCSuggestion[]>(mockQCSuggestions);
  const [versions] = useState<RecordVersion[]>(mockRecordVersions);

  const filteredIssues = issues.filter(issue => {
    if (filterType === '全部') return issue.status !== '已修复';
    if (filterType === '形式') return issue.issue_type === '形式质控' && issue.status !== '已修复';
    if (filterType === '内涵') return issue.issue_type === '内涵质控' && issue.status !== '已修复';
    if (filterType === '已修复') return issue.status === '已修复';
    return true;
  });

  const formalIssues = filteredIssues.filter(i => i.issue_type === '形式质控');
  const connotationIssues = filteredIssues.filter(i => i.issue_type === '内涵质控');

  const hasBlockingIssues = issues.some(i => i.severity === '阻断' && i.status === '待处理');
  const fixableCount = issues.filter(i => i.status === '待处理' && ['格式', '必填项'].includes(i.category)).length;

  const toggleSection = (section: 'formal' | 'connotation') => {
    setExpandedSections(prev => ({ ...prev, [section]: !prev[section] }));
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
              <CheckCircle className="w-5 h-5 text-[#0066CC]" />
              <h2 className="font-semibold text-gray-900">质控与版本</h2>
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
            <button
              onClick={() => setActiveTab('质控提醒')}
              className={`flex-1 px-4 py-2.5 text-sm font-medium transition-colors flex items-center justify-center gap-2 ${
                activeTab === '质控提醒'
                  ? 'text-[#0066CC] border-b-2 border-[#0066CC]'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <AlertCircle className="w-4 h-4" />
              质控提醒
              {(formalIssues.length + connotationIssues.length) > 0 && (
                <span className="px-1.5 py-0.5 text-xs bg-red-100 text-red-600 rounded-full">
                  {formalIssues.length + connotationIssues.length}
                </span>
              )}
            </button>
            <button
              onClick={() => setActiveTab('历史版本')}
              className={`flex-1 px-4 py-2.5 text-sm font-medium transition-colors flex items-center justify-center gap-2 ${
                activeTab === '历史版本'
                  ? 'text-[#0066CC] border-b-2 border-[#0066CC]'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <History className="w-4 h-4" />
              历史版本
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-auto">
            {activeTab === '质控提醒' && (
              <div className="p-4 space-y-4">
                {/* Blocking Alert */}
                {hasBlockingIssues && (
                  <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                    <div className="flex items-start gap-2">
                      <XCircle className="w-5 h-5 text-red-600 mt-0.5" />
                      <div>
                        <p className="font-medium text-red-800">存在阻断性问题</p>
                        <p className="text-sm text-red-600 mt-1">请修复后再提交病历</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Filter */}
                <div className="flex gap-2">
                  {(['全部', '形式', '内涵', '已修复'] as FilterType[]).map(filter => (
                    <button
                      key={filter}
                      onClick={() => setFilterType(filter)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-full transition-colors ${
                        filterType === filter
                          ? 'bg-[#0066CC] text-white'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {filter}
                    </button>
                  ))}
                </div>

                {/* Formal QC Issues */}
                {formalIssues.length > 0 && (
                  <div>
                    <button
                      onClick={() => toggleSection('formal')}
                      className="flex items-center gap-2 w-full text-left"
                    >
                      {expandedSections.formal ? (
                        <ChevronDown className="w-4 h-4 text-gray-400" />
                      ) : (
                        <ChevronRight className="w-4 h-4 text-gray-400" />
                      )}
                      <span className="font-medium text-gray-900">形式质控 ({formalIssues.length})</span>
                    </button>

                    {expandedSections.formal && (
                      <div className="mt-2 space-y-2">
                        {formalIssues.map(issue => {
                          const config = severityConfig[issue.severity];
                          const Icon = config.icon;
                          return (
                            <div
                              key={issue.issue_id}
                              className="p-3 border border-gray-200 rounded-lg hover:border-gray-300 transition-colors"
                            >
                              <div className="flex items-start gap-2">
                                <Icon className={`w-4 h-4 mt-0.5 ${config.color.split(' ')[0]}`} />
                                <div className="flex-1">
                                  <div className="flex items-center gap-2 mb-1">
                                    <span className={`px-1.5 py-0.5 text-xs rounded ${config.color}`}>
                                      {config.label}
                                    </span>
                                    <span className="text-sm font-medium text-gray-900">{issue.description}</span>
                                  </div>
                                  <p className="text-sm text-gray-500">{issue.suggestion}</p>
                                  <div className="flex items-center justify-between mt-2">
                                    <span className="text-xs text-gray-400">位置：{issue.field_name}</span>
                                    <button
                                      onClick={() => onLocateField(issue.field_path)}
                                      className="px-2 py-1 text-xs text-[#0066CC] hover:bg-blue-50 rounded"
                                    >
                                      去修改
                                    </button>
                                  </div>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}

                {/* Connotation QC Suggestions */}
                {connotationIssues.length > 0 && (
                  <div>
                    <button
                      onClick={() => toggleSection('connotation')}
                      className="flex items-center gap-2 w-full text-left"
                    >
                      {expandedSections.connotation ? (
                        <ChevronDown className="w-4 h-4 text-gray-400" />
                      ) : (
                        <ChevronRight className="w-4 h-4 text-gray-400" />
                      )}
                      <span className="font-medium text-gray-900">内涵质控 ({connotationIssues.length})</span>
                    </button>

                    {expandedSections.connotation && (
                      <div className="mt-2 space-y-2">
                        {connotationIssues.map(issue => {
                          const config = severityConfig[issue.severity];
                          const Icon = config.icon;
                          return (
                            <div
                              key={issue.issue_id}
                              className="p-3 border border-gray-200 rounded-lg hover:border-gray-300 transition-colors"
                            >
                              <div className="flex items-start gap-2">
                                <Icon className={`w-4 h-4 mt-0.5 ${config.color.split(' ')[0]}`} />
                                <div className="flex-1">
                                  <div className="flex items-center gap-2 mb-1">
                                    <span className={`px-1.5 py-0.5 text-xs rounded ${config.color}`}>
                                      {config.label}
                                    </span>
                                    <span className="text-sm font-medium text-gray-900">{issue.description}</span>
                                  </div>
                                  <p className="text-sm text-gray-500">{issue.suggestion}</p>
                                  <div className="flex items-center justify-between mt-2">
                                    <span className="text-xs text-gray-400">位置：{issue.field_name}</span>
                                    <button
                                      onClick={() => onLocateField(issue.field_path)}
                                      className="px-2 py-1 text-xs text-[#0066CC] hover:bg-blue-50 rounded"
                                    >
                                      去修改
                                    </button>
                                  </div>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}

                {filteredIssues.length === 0 && (
                  <div className="flex flex-col items-center justify-center py-8 text-gray-400">
                    <CheckCircle className="w-12 h-12 mb-3" />
                    <p className="text-sm">暂无质控问题</p>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex gap-2 pt-4 border-t border-gray-200">
                  <button
                    onClick={onFixAll}
                    disabled={fixableCount === 0}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-[#0066CC] text-white rounded-lg font-medium hover:bg-[#0055AA] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <Wrench className="w-4 h-4" />
                    一键修复{fixableCount > 0 && `(${fixableCount})`}
                  </button>
                  <button
                    disabled={hasBlockingIssues}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <Send className="w-4 h-4" />
                    申请提交
                  </button>
                </div>
              </div>
            )}

            {activeTab === '历史版本' && (
              <div className="p-4 space-y-4">
                <div className="space-y-3">
                  {versions.map(version => (
                    <div
                      key={version.version_id}
                      className={`p-3 border rounded-lg transition-colors ${
                        version.is_current
                          ? 'border-[#0066CC] bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-gray-900">{version.version_number}</span>
                          {version.is_current && (
                            <span className="px-1.5 py-0.5 text-xs bg-[#0066CC] text-white rounded">
                              当前版本
                            </span>
                          )}
                        </div>
                        <span className="text-xs text-gray-400">{version.modify_time}</span>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{version.summary}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-400">
                          {version.modifier_name} | {version.source}
                        </span>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => onVersionPreview(version.version_id)}
                            className="px-2 py-1 text-xs text-[#0066CC] hover:bg-blue-50 rounded"
                          >
                            预览
                          </button>
                          {!version.is_current && (
                            <>
                              <button
                                onClick={() => onVersionCompare(version.version_id)}
                                className="px-2 py-1 text-xs text-gray-600 hover:bg-gray-100 rounded"
                              >
                                对比
                              </button>
                              <button
                                onClick={() => onVersionRollback(version.version_id)}
                                className="px-2 py-1 text-xs text-orange-600 hover:bg-orange-50 rounded"
                              >
                                回退
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
