'use client';

import React, { useState } from 'react';
import {
  Shield,
  AlertTriangle,
  AlertCircle,
  Info,
  CheckCircle,
  XCircle,
  RefreshCw,
  Wrench,
  Send,
  FileText,
  Eye,
  Home,
  Clock,
  Pill,
  Stethoscope,
  FileCheck,
  Activity,
  Syringe,
  Clipboard,
  TestTube,
  Heart,
  Brain,
  ShieldCheck,
} from 'lucide-react';

type TabType = '质控提醒' | '历史版本';
type IssueType = '形式质控' | '内涵质控';
type SeverityType = '阻断' | '警告' | '提示';
type IssueStatus = '待处理' | '已修复' | '已忽略';
type CategoryType = '病历完整性' | '诊断相关' | '治疗相关' | '检查相关' | '知情同意' | '病程记录' | '用药相关';

interface QCIssue {
  id: string;
  type: IssueType;
  severity: SeverityType;
  description: string;
  suggestion: string;
  field: string;
  status: IssueStatus;
  category: CategoryType;
  aiSuggest?: string;
}

interface Version {
  id: string;
  version: string;
  isCurrent: boolean;
  time: string;
  modifier: string;
  summary: string;
}

const categoryIcons: Record<CategoryType, React.ReactNode> = {
  '病历完整性': <FileCheck size={12} className="text-[#13C2C2]" />,
  '诊断相关': <Brain size={12} className="text-[#722ED1]" />,
  '治疗相关': <Stethoscope size={12} className="text-[#52C41A]" />,
  '检查相关': <TestTube size={12} className="text-[#1677FF]" />,
  '知情同意': <ShieldCheck size={12} className="text-[#FAAD14]" />,
  '病程记录': <Clipboard size={12} className="text-[#FA541C]" />,
  '用药相关': <Pill size={12} className="text-pink-400" />,
};

const categoryColors: Record<CategoryType, string> = {
  '病历完整性': 'bg-cyan-50 border-cyan-500/30',
  '诊断相关': 'bg-purple-50 border-purple-500/30',
  '治疗相关': 'bg-green-50 border-green-200',
  '检查相关': 'bg-blue-50 border-blue-200',
  '知情同意': 'bg-amber-50 border-amber-200',
  '病程记录': 'bg-orange-50 border-orange-500/30',
  '用药相关': 'bg-pink-500/10 border-pink-500/30',
};

export default function QCPanelPage() {
  const [activeTab, setActiveTab] = useState<TabType>('质控提醒');
  const [filterType, setFilterType] = useState<'全部' | IssueType>('全部');
  const [filterCategory, setFilterCategory] = useState<'全部' | CategoryType>('全部');
  const [issues, setIssues] = useState<QCIssue[]>([
    // 病历完整性
    { id: '1', type: '形式质控', severity: '阻断', description: '主诉不能为空', suggestion: '请填写患者主要症状和持续时间', field: '主诉', status: '待处理', category: '病历完整性' },
    { id: '2', type: '形式质控', severity: '警告', description: '过敏史未填写', suggestion: '请选择或填写过敏史信息', field: '过敏史', status: '待处理', category: '病历完整性' },
    { id: '3', type: '形式质控', severity: '提示', description: '个人信息：联系电话缺失', suggestion: '请补充患者联系方式', field: '基本信息', status: '待处理', category: '病历完整性' },
    // 诊断相关
    { id: '4', type: '内涵质控', severity: '警告', description: '诊断依据不足', suggestion: '建议补充：心电图、心肌酶检查结果', field: '诊断', status: '待处理', category: '诊断相关', aiSuggest: '根据胸闷症状和ST段改变，建议补充冠脉CTA或冠脉造影检查' },
    { id: '5', type: '内涵质控', severity: '提示', description: '鉴别诊断考虑不全面', suggestion: '建议排除：肺栓塞、主动脉夹层', field: '鉴别诊断', status: '待处理', category: '诊断相关' },
    { id: '6', type: '内涵质控', severity: '阻断', description: '诊断与检查结果矛盾', suggestion: '心电图显示ST段压低，诊断急性心梗存疑', field: '诊断', status: '待处理', category: '诊断相关' },
    // 治疗相关
    { id: '7', type: '内涵质控', severity: '提示', description: '治疗方案过于简单', suggestion: '建议增加：心电监护、吸氧', field: '治疗方案', status: '待处理', category: '治疗相关' },
    { id: '8', type: '形式质控', severity: '警告', description: '手术名称不规范', suggestion: '应填写标准手术名称，如"经皮冠状动脉介入治疗"', field: '手术记录', status: '待处理', category: '治疗相关' },
    // 用药相关
    { id: '9', type: '内涵质控', severity: '阻断', description: '用药禁忌：肾功能不全患者禁用造影剂', suggestion: '请先评估肾功能，或选择其他检查方式', field: '用药', status: '待处理', category: '用药相关', aiSuggest: '患者肌酐清除率偏低，建议暂缓造影检查' },
    { id: '10', type: '内涵质控', severity: '警告', description: '药物相互作用：阿司匹林联用华法林', suggestion: '两药联用增加出血风险，需密切监测INR', field: '用药', status: '待处理', category: '用药相关' },
    { id: '11', type: '内涵质控', severity: '提示', description: '用药提醒：他汀类药物晚上服用效果更佳', suggestion: '建议调整阿托伐他汀服用时间', field: '用药', status: '已修复', category: '用药相关' },
    // 检查相关
    { id: '12', type: '形式质控', severity: '警告', description: '检查报告未上传', suggestion: '请上传心电图报告附件', field: '辅助检查', status: '待处理', category: '检查相关' },
    { id: '13', type: '内涵质控', severity: '提示', description: '检查项目建议：疑似心梗应查心肌酶谱', suggestion: '建议补充肌钙蛋白、CK-MB检查', field: '辅助检查', status: '待处理', category: '检查相关' },
    // 知情同意
    { id: '14', type: '形式质控', severity: '阻断', description: '手术知情同意书缺失', suggestion: '请上传已签署的手术知情同意书', field: '知情同意', status: '待处理', category: '知情同意' },
    { id: '15', type: '形式质控', severity: '警告', description: '特殊检查知情同意过期', suggestion: '冠脉造影知情同意书已超过7天', field: '知情同意', status: '待处理', category: '知情同意' },
    // 病程记录
    { id: '16', type: '形式质控', severity: '警告', description: '病程记录不及时', suggestion: '患者入院48小时无病程记录', field: '病程记录', status: '待处理', category: '病程记录' },
    { id: '17', type: '内涵质控', severity: '提示', description: '病程记录建议增加：用药后反应', suggestion: '建议记录患者对当前治疗的反应', field: '病程记录', status: '待处理', category: '病程记录' },
  ]);

  const [versions] = useState<Version[]>([
    { id: '3', version: 'v3.0', isCurrent: true, time: '14:30', modifier: '张医生', summary: '修改现病史，补充发病诱因' },
    { id: '2', version: 'v2.0', isCurrent: false, time: '11:45', modifier: '张医生', summary: 'AI生成后首次编辑' },
    { id: '1', version: 'v1.0', isCurrent: false, time: '10:00', modifier: '系统', summary: 'AI一键生成入院记录' },
  ]);

  const [selectedVersionId, setSelectedVersionId] = useState<string | null>(null);
  const [compareFrom, setCompareFrom] = useState('v3.0');
  const [compareTo, setCompareTo] = useState('v2.0');
  const [showDiff, setShowDiff] = useState(false);
  const [showRollbackConfirm, setShowRollbackConfirm] = useState(false);

  const filteredIssues = issues.filter(i => {
    if (filterType !== '全部' && i.type !== filterType) return false;
    if (filterCategory !== '全部' && i.category !== filterCategory) return false;
    return true;
  });

  const formalIssues = issues.filter(i => i.type === '形式质控' && i.status === '待处理');
  const contentIssues = issues.filter(i => i.type === '内涵质控' && i.status === '待处理');
  const blockingCount = issues.filter(i => i.severity === '阻断' && i.status === '待处理').length;
  const pendingCount = issues.filter(i => i.status === '待处理').length;

  const categoryCounts = issues.reduce((acc, issue) => {
    if (issue.status === '待处理') {
      acc[issue.category] = (acc[issue.category] || 0) + 1;
    }
    return acc;
  }, {} as Record<CategoryType, number>);

  const handleFix = (id: string) => {
    setIssues(prev => prev.map(issue => issue.id === id ? { ...issue, status: '已修复' as const } : issue));
  };

  const handleIgnore = (id: string) => {
    setIssues(prev => prev.map(issue => issue.id === id ? { ...issue, status: '已忽略' as const } : issue));
  };

  return (
    <div className="h-screen bg-[var(--background)] flex flex-col overflow-hidden">
      {/* Header */}
      <header className="bg-[var(--surface)] border-b border-[var(--border)] px-4 py-2 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-emerald-500 rounded-lg flex items-center justify-center">
            <Shield className="w-4 h-4 text-[var(--text-primary)]" />
          </div>
          <a href="/" className="p-1.5 hover:bg-[var(--surface-hover)] rounded-lg">
            <Home size={18} className="text-[var(--text-secondary)]" />
          </a>
          <span className="text-base font-semibold text-[var(--text-primary)]">质控与版本</span>
        </div>
        {blockingCount > 0 && (
          <div className="flex items-center gap-2 px-3 py-1 bg-red-50 border border-red-200 rounded-lg">
            <AlertCircle className="w-3.5 h-3.5 text-red-500" />
            <span className="text-xs text-red-500">存在{blockingCount}个阻断性问题</span>
          </div>
        )}
      </header>

      {/* Tab Navigation */}
      <div className="bg-[var(--surface)] border-b border-[var(--border)] px-4 py-1.5 flex items-center gap-1 shrink-0">
        {(['质控提醒', '历史版本'] as TabType[]).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-1.5 text-xs font-medium rounded ${
              activeTab === tab
                ? 'bg-green-500 text-white'
                : 'text-[var(--text-secondary)] hover:bg-[var(--surface-hover)]'
            }`}
          >
            {tab}
            {tab === '质控提醒' && pendingCount > 0 && (
              <span className="ml-1.5 px-1.5 py-0.5 text-[10px] bg-red-500 text-[var(--text-primary)] rounded-full">{pendingCount}</span>
            )}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden p-3">
        {activeTab === '质控提醒' && (
          <div className="h-full flex flex-col gap-3">
            {/* Summary & Filter Row */}
            <div className="flex items-center gap-3 shrink-0">
              {/* Summary Cards */}
              <div className="flex gap-2">
                <div className="flex items-center gap-2 px-3 py-2 bg-[var(--surface)] rounded-lg border border-[var(--border)]">
                  <AlertCircle className="w-4 h-4 text-red-500" />
                  <span className="text-xs text-[var(--text-secondary)]">形式</span>
                  <span className="text-sm font-semibold text-[var(--text-primary)]">{formalIssues.length}</span>
                </div>
                <div className="flex items-center gap-2 px-3 py-2 bg-[var(--surface)] rounded-lg border border-[var(--border)]">
                  <Info className="w-4 h-4 text-blue-500" />
                  <span className="text-xs text-[var(--text-secondary)]">内涵</span>
                  <span className="text-sm font-semibold text-[var(--text-primary)]">{contentIssues.length}</span>
                </div>
                <div className="flex items-center gap-2 px-3 py-2 bg-[var(--surface)] rounded-lg border border-[var(--border)]">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span className="text-xs text-[var(--text-secondary)]">已修复</span>
                  <span className="text-sm font-semibold text-[var(--text-primary)]">{issues.filter(i => i.status === '已修复').length}</span>
                </div>
              </div>

              {/* Type Filter */}
              <div className="flex gap-1">
                {(['全部', '形式质控', '内涵质控'] as const).map(filter => (
                  <button
                    key={filter}
                    onClick={() => setFilterType(filter as typeof filterType)}
                    className={`px-3 py-1 text-xs rounded ${
                      filterType === filter
                        ? 'bg-green-500 text-white'
                        : 'bg-[var(--surface)] text-[var(--text-secondary)] border border-[var(--border)] hover:bg-[var(--surface-hover)]'
                    }`}
                  >
                    {filter}
                  </button>
                ))}
              </div>

              {/* Actions */}
              <div className="ml-auto flex gap-2">
                <button className="flex items-center gap-1 px-3 py-1.5 text-xs bg-[var(--surface)] text-[var(--text-secondary)] border border-[var(--border)] rounded hover:bg-[var(--surface-hover)]">
                  <Wrench className="w-3.5 h-3.5" />
                  一键修复
                </button>
                <button disabled={blockingCount > 0} className="flex items-center gap-1 px-3 py-1.5 text-xs bg-green-500 text-[var(--text-primary)] rounded hover:bg-green-600 disabled:opacity-50">
                  <Send className="w-3.5 h-3.5" />
                  申请提交
                </button>
              </div>
            </div>

            {/* Category Filter */}
            <div className="flex items-center gap-2 shrink-0">
              <span className="text-[10px] text-[var(--text-disabled)]">分类筛选:</span>
              <div className="flex gap-1 flex-wrap">
                {(['全部', '病历完整性', '诊断相关', '治疗相关', '用药相关', '检查相关', '知情同意', '病程记录'] as const).map(cat => (
                  <button
                    key={cat}
                    onClick={() => setFilterCategory(cat as typeof filterCategory)}
                    className={`px-2 py-1 text-[10px] rounded flex items-center gap-1 ${
                      filterCategory === cat
                        ? 'bg-green-50 text-[#52C41A] border border-green-200'
                        : 'bg-[var(--surface)] text-[var(--text-secondary)] border border-[var(--border)] hover:bg-[var(--surface-hover)]'
                    }`}
                  >
                    {cat !== '全部' && categoryIcons[cat as CategoryType]}
                    {cat}
                    {cat !== '全部' && categoryCounts[cat as CategoryType] > 0 && (
                      <span className="px-1 py-0.5 bg-red-50 text-[#FF4D4F] rounded-full text-[9px]">{categoryCounts[cat as CategoryType]}</span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Issues List */}
            <div className="flex-1 overflow-auto bg-[var(--surface)] rounded-lg border border-[var(--border)]">
              <div className="divide-y divide-[var(--border)]">
                {filteredIssues.map(issue => (
                  <div key={issue.id} className={`p-3 hover:bg-[var(--background)]/50 ${issue.status !== '待处理' ? 'opacity-60' : ''}`}>
                    <div className="flex items-start gap-3">
                      {/* Icon & Severity */}
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                        issue.severity === '阻断' ? 'bg-red-50' :
                        issue.severity === '警告' ? 'bg-orange-50' : 'bg-blue-50'
                      }`}>
                        {issue.severity === '阻断' ? <AlertCircle className="w-4 h-4 text-red-500" /> :
                         issue.severity === '警告' ? <AlertTriangle className="w-4 h-4 text-orange-500" /> :
                         <Info className="w-4 h-4 text-blue-500" />}
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <span className={`px-1.5 py-0.5 text-[10px] rounded ${
                            issue.severity === '阻断' ? 'bg-red-50 text-[#FF4D4F]' :
                            issue.severity === '警告' ? 'bg-orange-500/20 text-[#FA541C]' : 'bg-blue-50 text-[#1677FF]'
                          }`}>{issue.severity}</span>
                          <span className="px-1.5 py-0.5 text-[10px] bg-[var(--surface-hover)] text-[var(--text-secondary)] rounded">{issue.type}</span>
                          <span className={`px-1.5 py-0.5 text-[10px] rounded border ${categoryColors[issue.category]}`}>
                            {categoryIcons[issue.category]}
                            <span className="ml-1">{issue.category}</span>
                          </span>
                          <span className="text-xs font-medium text-[var(--text-primary)]">{issue.description}</span>
                        </div>
                        <div className="flex items-center gap-4 text-[10px] text-[var(--text-disabled)]">
                          <span className="flex items-center gap-1">
                            <Clock size={10} /> 建议: {issue.suggestion}
                          </span>
                          <span>位置: {issue.field}</span>
                        </div>
                        {issue.aiSuggest && issue.status === '待处理' && (
                          <div className="mt-2 p-2 bg-purple-500/5 border border-purple-100 rounded">
                            <div className="flex items-center gap-1.5 mb-1">
                              <Brain size={10} className="text-[#722ED1]" />
                              <span className="text-[10px] text-[#722ED1] font-medium">AI分析</span>
                            </div>
                            <p className="text-[10px] text-[var(--text-secondary)]">{issue.aiSuggest}</p>
                          </div>
                        )}
                      </div>

                      {/* Actions */}
                      <div className="flex items-center gap-1 shrink-0">
                        {issue.status === '待处理' && (
                          <>
                            <button
                              onClick={() => handleFix(issue.id)}
                              className="flex items-center gap-1 px-2 py-1 text-[10px] bg-green-50 text-[#52C41A] rounded hover:bg-green-50"
                            >
                              <CheckCircle className="w-3 h-3" />
                              {issue.type === '形式质控' ? '修改' : '采纳'}
                            </button>
                            {issue.type === '内涵质控' && (
                              <button
                                onClick={() => handleIgnore(issue.id)}
                                className="flex items-center gap-1 px-2 py-1 text-[10px] bg-[var(--surface-hover)] text-[var(--text-disabled)] rounded hover:bg-[var(--surface-active)]"
                              >
                                <XCircle className="w-3 h-3" />
                                忽略
                              </button>
                            )}
                          </>
                        )}
                        {issue.status === '已修复' && (
                          <span className="flex items-center gap-1 px-2 py-1 text-[10px] bg-green-50 text-[#52C41A] rounded">
                            <CheckCircle className="w-3 h-3" />已修复
                          </span>
                        )}
                        {issue.status === '已忽略' && (
                          <span className="px-2 py-1 text-[10px] text-[var(--text-disabled)]">已忽略</span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {filteredIssues.length === 0 && (
                <div className="flex flex-col items-center justify-center h-full">
                  <CheckCircle className="w-8 h-8 text-green-500 mb-2" />
                  <p className="text-sm text-[var(--text-primary)]">暂无问题</p>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === '历史版本' && (
          <div className="h-full grid grid-cols-2 gap-3">
            {/* Version List */}
            <div className="bg-[var(--surface)] rounded-lg border border-[var(--border)] flex flex-col">
              <div className="px-3 py-2 border-b border-[var(--border)] shrink-0">
                <span className="text-xs font-medium text-[var(--text-primary)]">版本历史</span>
              </div>
              <div className="flex-1 overflow-auto divide-y divide-[var(--border)]">
                {versions.map(version => (
                  <div
                    key={version.id}
                    onClick={() => setSelectedVersionId(version.id)}
                    className={`p-3 cursor-pointer transition-colors ${
                      selectedVersionId === version.id ? 'bg-green-50 border-l-2 border-l-green-500' : 'hover:bg-[var(--background)]/50'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        <span className={`text-sm font-medium ${selectedVersionId === version.id ? 'text-[#52C41A]' : 'text-white'}`}>
                          {version.version}
                        </span>
                        {version.isCurrent && (
                          <span className="px-1.5 py-0.5 text-[10px] bg-green-50 text-[#52C41A] rounded">当前</span>
                        )}
                      </div>
                      <div className="flex gap-1">
                        <button
                          onClick={(e) => { e.stopPropagation(); setCompareFrom('v3.0'); setCompareTo(version.version); setShowDiff(true); }}
                          className="p-1 text-[var(--text-disabled)] hover:text-[#1677FF] transition-colors"
                          title="预览此版本"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={(e) => { e.stopPropagation(); }}
                          className="p-1 text-[var(--text-disabled)] hover:text-[#52C41A] transition-colors"
                          title="查看详情"
                        >
                          <FileText className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                    <p className="text-[10px] text-[var(--text-secondary)]">{version.time} · {version.modifier}</p>
                    <p className="text-[10px] text-[var(--text-disabled)] mt-0.5">{version.summary}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Compare Section */}
            <div className="bg-[var(--surface)] rounded-lg border border-[var(--border)] flex flex-col">
              <div className="px-3 py-2 border-b border-[var(--border)] shrink-0 flex items-center justify-between">
                <span className="text-xs font-medium text-[var(--text-primary)]">版本对比</span>
                {!showDiff && (
                  <span className="text-[10px] text-[var(--text-disabled)]">请选择版本进行对比</span>
                )}
              </div>
              <div className="flex-1 p-3 overflow-auto">
                {/* Version Selectors */}
                <div className="flex items-center gap-2 mb-3">
                  <select
                    value={compareFrom}
                    onChange={(e) => setCompareFrom(e.target.value)}
                    className="flex-1 px-2 py-1.5 text-xs bg-[var(--surface-hover)] border border-[var(--border)] rounded text-[var(--text-primary)]"
                  >
                    <option value="v3.0">v3.0 当前版本</option>
                    <option value="v2.0">v2.0</option>
                    <option value="v1.0">v1.0</option>
                  </select>
                  <span className="text-[var(--text-disabled)]">→</span>
                  <select
                    value={compareTo}
                    onChange={(e) => setCompareTo(e.target.value)}
                    className="flex-1 px-2 py-1.5 text-xs bg-[var(--surface-hover)] border border-[var(--border)] rounded text-[var(--text-primary)]"
                  >
                    <option value="v2.0">v2.0</option>
                    <option value="v3.0">v3.0 当前版本</option>
                    <option value="v1.0">v1.0</option>
                  </select>
                  <button
                    onClick={() => setShowDiff(true)}
                    className="px-3 py-1.5 text-xs bg-blue-500 text-[var(--text-primary)] border border-blue-500 rounded hover:bg-blue-600 transition-colors"
                  >
                    对比
                  </button>
                </div>

                {/* Diff View */}
                {showDiff ? (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-2 bg-[var(--background)] rounded border border-[var(--border)]">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] px-2 py-1 bg-green-50 text-[#52C41A] rounded">{compareFrom}</span>
                        <span className="text-[var(--text-disabled)]">vs</span>
                        <span className="text-[10px] px-2 py-1 bg-red-50 text-[#FF4D4F] rounded">{compareTo}</span>
                      </div>
                      <button
                        onClick={() => setShowDiff(false)}
                        className="text-[10px] text-[var(--text-disabled)] hover:text-white"
                      >
                        关闭
                      </button>
                    </div>

                    <div className="space-y-2">
                      <div className="p-2 bg-red-500/5 border border-red-100 rounded">
                        <div className="flex items-center gap-1.5 mb-1">
                          <span className="text-[10px] px-1.5 py-0.5 bg-red-50 text-[#FF4D4F] rounded">删除</span>
                          <span className="text-xs text-[var(--text-primary)]">现病史</span>
                        </div>
                        <p className="text-[10px] text-[#FF4D4F] line-through">患者3天前出现胸闷...</p>
                      </div>
                      <div className="p-2 bg-green-500/5 border border-green-100 rounded">
                        <div className="flex items-center gap-1.5 mb-1">
                          <span className="text-[10px] px-1.5 py-0.5 bg-green-50 text-[#52C41A] rounded">新增</span>
                          <span className="text-xs text-[var(--text-primary)]">现病史</span>
                        </div>
                        <p className="text-[10px] text-[#52C41A]">患者3天前受凉后出现胸闷，心悸...</p>
                        <p className="text-[10px] text-[var(--text-disabled)] mt-0.5">补充"受凉后"和"心悸"</p>
                      </div>
                      <div className="p-2 bg-amber-500/5 border border-amber-100 rounded">
                        <div className="flex items-center gap-1.5 mb-1">
                          <span className="text-[10px] px-1.5 py-0.5 bg-amber-50 text-[#FAAD14] rounded">修改</span>
                          <span className="text-xs text-[var(--text-primary)]">入院诊断</span>
                        </div>
                        <p className="text-[10px] text-[#FAAD14]">"冠心病？" → "急性冠脉综合征"</p>
                      </div>
                    </div>

                    {/* Rollback */}
                    {compareTo !== 'v3.0' && (
                      <div className="mt-3 flex justify-between items-center p-2 bg-[var(--background)] rounded border border-[var(--border)]">
                        <span className="text-[10px] text-[var(--text-secondary)]">
                          回退将丢失当前版本的修改
                        </span>
                        <button
                          onClick={() => setShowRollbackConfirm(true)}
                          className="flex items-center gap-1 px-3 py-1.5 text-xs bg-amber-500 text-[var(--text-primary)] rounded hover:bg-amber-600 transition-colors"
                        >
                          <RefreshCw className="w-3.5 h-3.5" />
                          回退到{compareTo}
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center h-full text-[var(--text-disabled)]">
                    <FileText className="w-12 h-12 opacity-20 mb-2" />
                    <p className="text-xs">选择版本后点击对比按钮</p>
                    <p className="text-[10px] mt-1">查看不同版本间的变化</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Rollback Confirmation Modal */}
        {showRollbackConfirm && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
            <div className="bg-[var(--surface)] rounded-xl w-full max-w-sm shadow-xl">
              <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border)]">
                <h3 className="text-sm font-semibold text-[var(--text-primary)]">确认回退</h3>
                <button
                  onClick={() => setShowRollbackConfirm(false)}
                  className="text-[var(--text-secondary)] hover:text-white"
                >
                  ✕
                </button>
              </div>
              <div className="p-4">
                <p className="text-xs text-[var(--text-secondary)]">
                  确定要回退到 <span className="text-[#FAAD14] font-medium">{compareTo}</span> 版本吗？
                </p>
                <p className="text-xs text-[var(--text-disabled)] mt-2">
                  当前版本（v3.0）的修改内容将丢失，请谨慎操作。
                </p>
              </div>
              <div className="flex items-center justify-end gap-2 px-4 py-3 border-t border-[var(--border)]">
                <button
                  onClick={() => setShowRollbackConfirm(false)}
                  className="px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] border border-[var(--border)] rounded-lg hover:bg-[var(--background)]"
                >
                  取消
                </button>
                <button
                  onClick={() => {
                    setShowRollbackConfirm(false);
                    setShowDiff(false);
                  }}
                  className="px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] bg-amber-500 rounded-lg hover:bg-amber-600"
                >
                  确认回退
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
