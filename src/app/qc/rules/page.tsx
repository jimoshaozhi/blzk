'use client';

import { useState } from 'react';
import {
  Settings,
  Plus,
  Search,
  Edit2,
  Trash2,
  ToggleLeft,
  ToggleRight,
  Cpu,
  FileText,
  Filter,
  Home,
  BarChart3,
  Play,
  CheckCircle,
  XCircle,
  Clock,
  TrendingUp,
  Zap,
} from 'lucide-react';
import { mockRules, QCRule } from '@/lib/mock-data';

export default function QCRules() {
  const [activeTab, setActiveTab] = useState<'formal' | 'clinical' | 'stats' | 'test'>('formal');
  const [searchKeyword, setSearchKeyword] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingRule, setEditingRule] = useState<QCRule | null>(null);
  const [rules, setRules] = useState(mockRules);
  const [testInput, setTestInput] = useState('');
  const [testResult, setTestResult] = useState<{passed: boolean; message: string} | null>(null);

  const totalHits = rules.reduce((sum, rule) => sum + (rule.triggerCount || 0), 0);
  const topRules = [...rules]
    .sort((a, b) => (b.triggerCount || 0) - (a.triggerCount || 0))
    .slice(0, 5)
    .map((rule) => ({
      name: rule.name,
      hits: rule.triggerCount || 0,
      trend: Math.random() > 0.5 ? Math.random() * 10 : -Math.random() * 5,
    }));

  const ruleStats = {
    totalHits,
    todayHits: Math.floor(totalHits * 0.02),
    weekTrend: 12.5,
    topRules,
  };

  const filteredRules = rules.filter((rule) => {
    if (activeTab === 'formal' && rule.type !== '形式质控') return false;
    if (activeTab === 'clinical' && rule.type !== '内涵质控') return false;
    if (searchKeyword && !rule.name.includes(searchKeyword)) return false;
    return true;
  });

  const toggleRule = (id: string) => {
    setRules((prev) =>
      prev.map((rule) =>
        rule.id === id ? { ...rule, enabled: !rule.enabled } : rule
      )
    );
  };

  const runRuleTest = () => {
    if (!testInput.trim()) {
      setTestResult({ passed: false, message: '请输入测试内容' });
      return;
    }
    const hasIssue = testInput.length < 10;
    setTestResult({
      passed: !hasIssue,
      message: hasIssue ? '检测到问题：内容过短，可能不完整' : '未检测到违规问题',
    });
  };

  return (
    <div className="h-screen bg-[var(--background)] flex flex-col overflow-hidden">
      {/* Header */}
      <header className="bg-[var(--surface)] border-b border-[var(--border)] px-4 py-2 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-[#1677FF] rounded-lg flex items-center justify-center">
            <Settings className="w-4 h-4 text-white" />
          </div>
          <a href="/" className="p-1.5 hover:bg-gray-50 rounded-lg">
            <Home size={18} className="text-[var(--text-secondary)]" />
          </a>
          <span className="text-base font-semibold text-[var(--text-primary)]">质控规则配置</span>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] bg-[var(--primary)] rounded-lg hover:bg-[var(--primary-dark)]"
        >
          <Plus size={14} /> 新增规则
        </button>
      </header>

      {/* Tabs */}
      <div className="bg-[var(--surface)] border-b border-[var(--border)] px-4 py-1.5 flex items-center gap-1 shrink-0">
        <button
          onClick={() => setActiveTab('formal')}
          className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
            activeTab === 'formal'
              ? 'bg-[var(--primary)] text-white'
              : 'text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)]'
          }`}
        >
          <FileText size={14} />
          形式质控规则
        </button>
        <button
          onClick={() => setActiveTab('clinical')}
          className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
            activeTab === 'clinical'
              ? 'bg-[var(--primary)] text-white'
              : 'text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)]'
          }`}
        >
          <Cpu size={14} />
          内涵质控规则
        </button>
        <button
          onClick={() => setActiveTab('stats')}
          className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
            activeTab === 'stats'
              ? 'bg-[var(--primary)] text-white'
              : 'text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)]'
          }`}
        >
          <BarChart3 size={14} />
          规则统计
        </button>
        <button
          onClick={() => setActiveTab('test')}
          className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
            activeTab === 'test'
              ? 'bg-[var(--primary)] text-white'
              : 'text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)]'
          }`}
        >
          <Play size={14} />
          规则测试
        </button>
      </div>

      {/* Toolbar - Only show for formal/clinical tabs */}
      {(activeTab === 'formal' || activeTab === 'clinical') && (
        <div className="bg-[var(--surface)] border-b border-[var(--border)] px-4 py-2 flex items-center gap-3 shrink-0">
          <div className="flex-1 relative">
            <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[var(--text-disabled)]" />
            <input
              type="text"
              placeholder="搜索规则名称..."
              value={searchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 text-xs border border-[var(--border)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 focus:border-[var(--primary)]"
            />
          </div>
          <button className="flex items-center gap-1 px-2.5 py-1.5 text-xs text-[var(--text-secondary)] border border-[var(--border)] rounded-lg hover:bg-[var(--background)]">
            <Filter size={12} /> 筛选
          </button>
        </div>
      )}

      {/* Content */}
      <div className="flex-1 overflow-hidden p-3">
        {/* Rules Table - formal/clinical tabs */}
        {(activeTab === 'formal' || activeTab === 'clinical') && (
          <div className="h-full bg-[var(--surface)] rounded-lg border border-[var(--border)] overflow-auto">
            <table className="w-full">
              <thead className="sticky top-0 bg-[var(--background)]">
                <tr>
                  <th className="text-left px-3 py-2 text-[10px] font-medium text-[var(--text-secondary)]">规则名称</th>
                  <th className="text-left px-3 py-2 text-[10px] font-medium text-[var(--text-secondary)]">分类</th>
                  <th className="text-left px-3 py-2 text-[10px] font-medium text-[var(--text-secondary)]">描述</th>
                  <th className="text-left px-3 py-2 text-[10px] font-medium text-[var(--text-secondary)]">适用科室</th>
                  <th className="text-left px-3 py-2 text-[10px] font-medium text-[var(--text-secondary)]">触发次数</th>
                  <th className="text-left px-3 py-2 text-[10px] font-medium text-[var(--text-secondary)]">AI辅助</th>
                  <th className="text-left px-3 py-2 text-[10px] font-medium text-[var(--text-secondary)]">状态</th>
                  <th className="text-right px-3 py-2 text-[10px] font-medium text-[var(--text-secondary)]">操作</th>
                </tr>
              </thead>
              <tbody>
                {filteredRules.map((rule) => (
                  <tr key={rule.id} className="border-t border-[var(--border)] hover:bg-[var(--background)]/50">
                    <td className="px-3 py-2">
                      <span className="text-xs font-medium text-[var(--text-primary)]">{rule.name}</span>
                    </td>
                    <td className="px-3 py-2">
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-[var(--background)] text-[var(--text-secondary)]">
                        {rule.category}
                      </span>
                    </td>
                    <td className="px-3 py-2">
                      <span className="text-xs text-[var(--text-secondary)] line-clamp-1">
                        {rule.description}
                      </span>
                    </td>
                    <td className="px-3 py-2">
                      <span className="text-xs text-[var(--text-secondary)]">
                        {rule.department || '全院'}
                      </span>
                    </td>
                    <td className="px-3 py-2">
                      <span className="text-xs font-medium text-[#1677FF]">
                        {rule.triggerCount || 0}
                      </span>
                    </td>
                    <td className="px-3 py-2">
                      {rule["ai-assisted"] ? (
                        <span className="inline-flex items-center gap-1 text-[10px] text-[var(--success)]">
                          <Cpu size={10} /> 是
                        </span>
                      ) : (
                        <span className="text-[10px] text-[var(--text-disabled)]">否</span>
                      )}
                    </td>
                    <td className="px-3 py-2">
                      <button
                        onClick={() => toggleRule(rule.id)}
                        className="flex items-center gap-1"
                      >
                        {rule.enabled ? (
                          <>
                            <ToggleRight size={16} className="text-[var(--success)]" />
                            <span className="text-[10px] text-[var(--success)]">启用</span>
                          </>
                        ) : (
                          <>
                            <ToggleLeft size={16} className="text-[var(--text-disabled)]" />
                            <span className="text-[10px] text-[var(--text-disabled)]">禁用</span>
                          </>
                        )}
                      </button>
                    </td>
                    <td className="px-3 py-2">
                      <div className="flex items-center justify-end gap-0.5">
                        <button
                          onClick={() => setEditingRule(rule)}
                          className="p-1 hover:bg-[var(--background)] rounded text-[var(--text-secondary)] hover:text-[var(--primary)]"
                        >
                          <Edit2 size={12} />
                        </button>
                        <button className="p-1 hover:bg-[var(--background)] rounded text-[var(--text-secondary)] hover:text-[var(--error)]">
                          <Trash2 size={12} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredRules.length === 0 && (
              <div className="flex flex-col items-center justify-center h-full text-[var(--text-secondary)]">
                <Settings size={32} className="mb-2 opacity-20" />
                <p className="text-xs">暂无规则</p>
              </div>
            )}
          </div>
        )}

        {/* Stats Tab Content */}
        {activeTab === 'stats' && (
          <div className="h-full flex flex-col gap-3">
            {/* Top Stats Cards */}
            <div className="grid grid-cols-4 gap-3">
              <div className="bg-white rounded-lg p-4 border border-blue-100">
                <div className="flex items-center gap-2 mb-2">
                  <Zap size={16} className="text-[#1677FF]" />
                  <span className="text-xs text-[#1677FF]">总触发次数</span>
                </div>
                <p className="text-2xl font-bold text-[var(--text-primary)]">{ruleStats.totalHits.toLocaleString()}</p>
                <p className="text-[10px] text-[var(--text-secondary)] mt-1">历史累计</p>
              </div>
              <div className="bg-white rounded-lg p-4 border border-green-100">
                <div className="flex items-center gap-2 mb-2">
                  <Clock size={16} className="text-[#52C41A]" />
                  <span className="text-xs text-[#52C41A]">今日触发</span>
                </div>
                <p className="text-2xl font-bold text-[var(--text-primary)]">{ruleStats.todayHits}</p>
                <p className="text-[10px] text-[var(--text-secondary)] mt-1">较昨日 +12%</p>
              </div>
              <div className="bg-white rounded-lg p-4 border border-amber-100">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp size={16} className="text-[#FAAD14]" />
                  <span className="text-xs text-[#D48806]">周环比</span>
                </div>
                <p className="text-2xl font-bold text-[var(--text-primary)]">+{ruleStats.weekTrend}%</p>
                <p className="text-[10px] text-[var(--text-secondary)] mt-1">本周 vs 上周</p>
              </div>
              <div className="bg-white rounded-lg p-4 border border-red-100">
                <div className="flex items-center gap-2 mb-2">
                  <XCircle size={16} className="text-[#FF4D4F]" />
                  <span className="text-xs text-[#FF4D4F]">平均合格率</span>
                </div>
                <p className="text-2xl font-bold text-[var(--text-primary)]">91.2%</p>
                <p className="text-[10px] text-[var(--text-secondary)] mt-1">近30天</p>
              </div>
            </div>

            {/* Top Rules */}
            <div className="flex-1 bg-[var(--surface)] rounded-lg border border-[var(--border)] p-4 overflow-auto">
              <h3 className="text-sm font-medium text-[var(--text-primary)] mb-3">高频触发规则 TOP5</h3>
              <div className="space-y-3">
                {ruleStats.topRules.map((rule, index) => (
                  <div key={rule.name} className="flex items-center gap-3">
                    <span className={`w-5 h-5 rounded flex items-center justify-center text-[10px] font-medium ${
                      index === 0 ? 'bg-red-50 text-[#FF4D4F]' :
                      index === 1 ? 'bg-amber-50 text-[#D48806]' :
                      'bg-gray-100 text-[var(--text-secondary)]'
                    }`}>
                      {index + 1}
                    </span>
                    <span className="flex-1 text-xs text-[var(--text-primary)]">{rule.name}</span>
                    <span className="text-xs font-medium text-[#1677FF]">{rule.hits.toLocaleString()}次</span>
                    <span className={`text-[10px] ${rule.trend > 0 ? 'text-[#FF4D4F]' : rule.trend < 0 ? 'text-[#52C41A]' : 'text-[var(--text-secondary)]'}`}>
                      {rule.trend > 0 ? '+' : ''}{rule.trend}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Test Tab Content */}
        {activeTab === 'test' && (
          <div className="h-full flex flex-col gap-3">
            <div className="grid grid-cols-2 gap-3 flex-1">
              {/* Test Input */}
              <div className="bg-[var(--surface)] rounded-lg border border-[var(--border)] p-4 flex flex-col">
                <h3 className="text-sm font-medium text-[var(--text-primary)] mb-3">输入测试内容</h3>
                <textarea
                  value={testInput}
                  onChange={(e) => setTestInput(e.target.value)}
                  placeholder="请输入病历内容进行规则测试..."
                  className="flex-1 w-full p-3 text-xs border border-[var(--border)] rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 focus:border-[var(--primary)] bg-[var(--surface)] text-[var(--text-primary)]"
                />
                <div className="mt-3 flex items-center gap-2">
                  <button
                    onClick={runRuleTest}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 text-xs font-medium text-[var(--text-primary)] bg-[var(--primary)] rounded-lg hover:bg-[var(--primary-dark)]"
                  >
                    <Play size={14} /> 执行测试
                  </button>
                  <button
                    onClick={() => { setTestInput(''); setTestResult(null); }}
                    className="px-4 py-2 text-xs font-medium text-[var(--text-secondary)] border border-[var(--border)] rounded-lg hover:bg-[var(--background)]"
                  >
                    清空
                  </button>
                </div>
              </div>

              {/* Test Result */}
              <div className="bg-[var(--surface)] rounded-lg border border-[var(--border)] p-4 flex flex-col">
                <h3 className="text-sm font-medium text-[var(--text-primary)] mb-3">测试结果</h3>
                {testResult ? (
                  <div className={`flex-1 p-4 rounded-lg border flex flex-col items-center justify-center ${
                    testResult.passed
                      ? 'bg-green-50 border-green-200'
                      : 'bg-red-50 border-red-200'
                  }`}>
                    {testResult.passed ? (
                      <CheckCircle size={48} className="text-[#52C41A] mb-3" />
                    ) : (
                      <XCircle size={48} className="text-[#FF4D4F] mb-3" />
                    )}
                    <p className={`text-lg font-medium ${testResult.passed ? 'text-[#52C41A]' : 'text-[#FF4D4F]'}`}>
                      {testResult.passed ? '通过' : '未通过'}
                    </p>
                    <p className="text-xs text-[var(--text-secondary)] mt-2">{testResult.message}</p>
                  </div>
                ) : (
                  <div className="flex-1 flex flex-col items-center justify-center text-[var(--text-disabled)]">
                    <Play size={48} className="opacity-20 mb-3" />
                    <p className="text-xs">请输入内容并点击执行测试</p>
                  </div>
                )}

                {/* Rule Selector */}
                <div className="mt-3">
                  <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1">选择规则</label>
                  <select className="w-full px-3 py-2 text-xs border border-[var(--border)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 bg-[var(--surface)] text-[var(--text-primary)]">
                    <option value="">全部规则</option>
                    {rules.slice(0, 10).map((rule) => (
                      <option key={rule.id} value={rule.id}>{rule.name}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Edit Rule Modal */}
      {editingRule && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-[var(--surface)] rounded-xl w-full max-w-lg shadow-xl">
            <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border)]">
              <h3 className="text-sm font-semibold text-[var(--text-primary)]">编辑质控规则</h3>
              <button
                onClick={() => setEditingRule(null)}
                className="text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                ✕
              </button>
            </div>
            <div className="p-4 space-y-3">
              <div>
                <label className="block text-xs font-medium text-[var(--text-primary)] mb-1">
                  规则名称 <span className="text-[var(--error)]">*</span>
                </label>
                <input
                  type="text"
                  defaultValue={editingRule.name}
                  id="edit-name"
                  className="w-full px-3 py-2 text-xs border border-[var(--border)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 focus:border-[var(--primary)]"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-[var(--text-primary)] mb-1">
                    规则类型 <span className="text-[var(--error)]">*</span>
                  </label>
                  <select
                    id="edit-type"
                    defaultValue={editingRule.type}
                    className="w-full px-3 py-2 text-xs border border-[var(--border)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 focus:border-[var(--primary)]"
                  >
                    <option value="形式质控">形式质控</option>
                    <option value="内涵质控">内涵质控</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-[var(--text-primary)] mb-1">
                    规则分类
                  </label>
                  <select
                    id="edit-category"
                    defaultValue={editingRule.category}
                    className="w-full px-3 py-2 text-xs border border-[var(--border)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 focus:border-[var(--primary)]"
                  >
                    <option value="病历完整性">病历完整性</option>
                    <option value="知情同意">知情同意</option>
                    <option value="时效性">时效性</option>
                    <option value="格式规范">格式规范</option>
                    <option value="诊断相关">诊断相关</option>
                    <option value="治疗相关">治疗相关</option>
                    <option value="检查检验">检查检验</option>
                    <option value="手术相关">手术相关</option>
                    <option value="病程记录">病程记录</option>
                    <option value="出院相关">出院相关</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-[var(--text-primary)] mb-1">
                  规则描述
                </label>
                <textarea
                  id="edit-description"
                  defaultValue={editingRule.description}
                  rows={2}
                  className="w-full px-3 py-2 text-xs border border-[var(--border)] rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 focus:border-[var(--primary)]"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-[var(--text-primary)] mb-1">
                    适用科室
                  </label>
                  <input
                    type="text"
                    id="edit-department"
                    defaultValue={editingRule.department || ''}
                    placeholder="留空为全院"
                    className="w-full px-3 py-2 text-xs border border-[var(--border)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 focus:border-[var(--primary)]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[var(--text-primary)] mb-1">
                    AI辅助
                  </label>
                  <select
                    id="edit-ai"
                    defaultValue={editingRule["ai-assisted"] ? 'true' : 'false'}
                    className="w-full px-3 py-2 text-xs border border-[var(--border)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 focus:border-[var(--primary)]"
                  >
                    <option value="true">是</option>
                    <option value="false">否</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-end gap-2 px-4 py-3 border-t border-[var(--border)]">
              <button
                onClick={() => setEditingRule(null)}
                className="px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] border border-[var(--border)] rounded-lg hover:bg-[var(--background)]"
              >
                取消
              </button>
              <button
                onClick={() => {
                  const name = (document.getElementById('edit-name') as HTMLInputElement).value;
                  const type = (document.getElementById('edit-type') as HTMLSelectElement).value as '形式质控' | '内涵质控';
                  const category = (document.getElementById('edit-category') as HTMLSelectElement).value;
                  const description = (document.getElementById('edit-description') as HTMLTextAreaElement).value;
                  const department = (document.getElementById('edit-department') as HTMLInputElement).value;
                  const aiAssisted = (document.getElementById('edit-ai') as HTMLSelectElement).value === 'true';

                  setRules((prev) =>
                    prev.map((rule) =>
                      rule.id === editingRule.id
                        ? { ...rule, name, type, category, description, department: department || undefined, "ai-assisted": aiAssisted }
                        : rule
                    )
                  );
                  setEditingRule(null);
                }}
                className="px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] bg-[var(--primary)] rounded-lg hover:bg-[var(--primary-dark)]"
              >
                保存
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Rule Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-[var(--surface)] rounded-xl w-full max-w-lg shadow-xl">
            <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border)]">
              <h3 className="text-sm font-semibold text-[var(--text-primary)]">新增质控规则</h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                ✕
              </button>
            </div>
            <div className="p-4 space-y-3">
              <div>
                <label className="block text-xs font-medium text-[var(--text-primary)] mb-1">
                  规则名称 <span className="text-[var(--error)]">*</span>
                </label>
                <input
                  type="text"
                  placeholder="请输入规则名称"
                  className="w-full px-3 py-2 text-xs border border-[var(--border)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 focus:border-[var(--primary)]"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-[var(--text-primary)] mb-1">
                    规则类型 <span className="text-[var(--error)]">*</span>
                  </label>
                  <select className="w-full px-3 py-2 text-xs border border-[var(--border)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 focus:border-[var(--primary)]">
                    <option value="formal">形式质控</option>
                    <option value="clinical">内涵质控</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-[var(--text-primary)] mb-1">
                    规则分类
                  </label>
                  <select className="w-full px-3 py-2 text-xs border border-[var(--border)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 focus:border-[var(--primary)]">
                    <option value="病历完整性">病历完整性</option>
                    <option value="知情同意">知情同意</option>
                    <option value="时效性">时效性</option>
                    <option value="格式规范">格式规范</option>
                    <option value="诊断相关">诊断相关</option>
                    <option value="治疗相关">治疗相关</option>
                    <option value="检查检验">检查检验</option>
                    <option value="手术相关">手术相关</option>
                    <option value="病程记录">病程记录</option>
                    <option value="出院相关">出院相关</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-[var(--text-primary)] mb-1">
                  规则描述
                </label>
                <textarea
                  placeholder="请输入规则描述..."
                  rows={2}
                  className="w-full px-3 py-2 text-xs border border-[var(--border)] rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 focus:border-[var(--primary)]"
                />
              </div>
            </div>
            <div className="flex items-center justify-end gap-2 px-4 py-3 border-t border-[var(--border)]">
              <button
                onClick={() => setShowAddModal(false)}
                className="px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] border border-[var(--border)] rounded-lg hover:bg-[var(--background)]"
              >
                取消
              </button>
              <button className="px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] bg-[var(--primary)] rounded-lg hover:bg-[var(--primary-dark)]">
                保存
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
