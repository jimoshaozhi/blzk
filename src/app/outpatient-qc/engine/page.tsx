'use client';

import React, { useState } from 'react';
import {
  Cpu,
  Search,
  Play,
  CheckCircle,
  XCircle,
  AlertTriangle,
  ToggleLeft,
  ToggleRight,
  Loader2,
  FileText,
  Filter,
  Brain,
  Sparkles,
  Target,
  Pill,
  Microscope,
  PenLine,
  ChevronRight,
  Clock,
  Zap,
  Settings2,
  ArrowRightLeft,
  Plus,
  Trash2,
  Edit3,
  Download,
  Upload,
  GitBranch,
  ListChecks,
} from 'lucide-react';

type TabType = '诊疗合理性' | '文书规范' | '规则测试' | 'AI质控分析' | 'AI规则梳理';

interface QCRule {
  id: string;
  name: string;
  category: string;
  type: '诊疗合理性' | '文书规范';
  description: string;
  enabled: boolean;
  triggerCount: number;
  severity: '严重' | '一般' | '提示';
}

const mockRules: QCRule[] = [
  { id: 'OQR001', name: '门急诊病历12小时时限', category: '时效性', type: '文书规范', description: '门急诊病历未在接诊后12小时内完成', enabled: true, triggerCount: 198, severity: '严重' },
  { id: 'OQR002', name: '急诊病历漏填诊断', category: '病历完整性', type: '文书规范', description: '急诊病历诊断字段为空', enabled: true, triggerCount: 156, severity: '严重' },
  { id: 'OQR003', name: '诊断分级分期', category: '诊断相关', type: '诊疗合理性', description: '门急诊病历诊断未记录分级分期', enabled: true, triggerCount: 287, severity: '一般' },
  { id: 'OQR004', name: '淋巴结检查记录', category: '体格检查', type: '诊疗合理性', description: '肿瘤或诊断需鉴别者未记录相关区域淋巴结', enabled: true, triggerCount: 134, severity: '一般' },
  { id: 'OQR005', name: '脉搏心率一致性', category: '体格检查', type: '诊疗合理性', description: '体格检查中脉搏与心率不一致', enabled: true, triggerCount: 167, severity: '提示' },
  { id: 'OQR006', name: '高血压糖尿病既往史', category: '既往史', type: '诊疗合理性', description: '高血压糖尿病服药病人既往史缺血压、血糖控制情况', enabled: true, triggerCount: 145, severity: '一般' },
  { id: 'OQR007', name: '过敏史必填', category: '病历完整性', type: '文书规范', description: '过敏史为必填项，不得为空', enabled: true, triggerCount: 342, severity: '严重' },
  { id: 'OQR008', name: '主诉完整性', category: '病历完整性', type: '文书规范', description: '主诉应包含症状、部位、性质、持续时间', enabled: true, triggerCount: 256, severity: '一般' },
  { id: 'OQR009', name: '现病史发病诱因', category: '病历完整性', type: '文书规范', description: '现病史应描述发病诱因', enabled: true, triggerCount: 189, severity: '提示' },
  { id: 'OQR010', name: '处理意见具体性', category: '治疗相关', type: '诊疗合理性', description: '处理意见应包含具体检查项目和用药方案', enabled: true, triggerCount: 145, severity: '一般' },
  { id: 'OQR011', name: '生命体征完整', category: '体格检查', type: '文书规范', description: '体格检查应包含体温、脉搏、呼吸、血压', enabled: true, triggerCount: 178, severity: '一般' },
  { id: 'OQR012', name: '用药合理性', category: '治疗相关', type: '诊疗合理性', description: '用药应符合诊疗规范，无禁忌症', enabled: true, triggerCount: 98, severity: '严重' },
];

type AnalysisMode = '快速' | '标准' | '深度';

interface AIAnalysisResult {
  overallScore: number;
  dimensions: {
    name: string;
    score: number;
    icon: React.ReactNode;
    findings: { content: string; severity: '高' | '中' | '低'; confidence: number; basis: string; adopted?: boolean }[];
  }[];
  summary: string;
}

const mockAIResult: AIAnalysisResult = {
  overallScore: 72,
  summary: '该病历存在诊疗逻辑不完整、鉴别诊断缺失等问题。主诉与诊断之间缺乏充分的检查支撑，处理意见过于笼统，建议补充具体检查项目和随访计划。',
  dimensions: [
    {
      name: '诊疗逻辑',
      score: 68,
      icon: <Target size={14} />,
      findings: [
        { content: '主诉"胸闷心悸"与诊断"心悸待查"逻辑链不完整，缺少从症状到诊断的推理过程', severity: '高', confidence: 92, basis: '现病史未描述症状演变规律，缺少诱因、缓解因素等关键信息' },
        { content: '处理意见"完善检查"过于笼统，未明确具体检查项目', severity: '中', confidence: 88, basis: '根据胸闷心悸症状，应至少包含心电图、心脏彩超、甲功等检查' },
      ],
    },
    {
      name: '鉴别诊断',
      score: 55,
      icon: <Microscope size={14} />,
      findings: [
        { content: '胸闷心悸应考虑冠心病、心律失常、甲亢、贫血等鉴别诊断', severity: '高', confidence: 95, basis: '45岁男性胸闷心悸，需排除冠心病等器质性心脏病' },
        { content: '未记录心理因素评估，焦虑症也可表现为胸闷心悸', severity: '低', confidence: 72, basis: '功能性心悸在门诊中占比较高' },
      ],
    },
    {
      name: '用药合理性',
      score: 80,
      icon: <Pill size={14} />,
      findings: [
        { content: '处理意见中未提及任何对症用药方案', severity: '中', confidence: 85, basis: '心悸症状明显时可考虑β受体阻滞剂等对症处理' },
      ],
    },
    {
      name: '检查完整性',
      score: 60,
      icon: <Microscope size={14} />,
      findings: [
        { content: '仅有心电图检查，建议补充心脏彩超、24小时动态心电图', severity: '高', confidence: 93, basis: '间歇性心悸需动态心电图捕捉发作时心律' },
        { content: '建议完善甲状腺功能、血常规检查排除甲亢和贫血', severity: '中', confidence: 87, basis: '甲亢和贫血是心悸常见病因' },
        { content: '可考虑心肌酶谱检查排除心肌损伤', severity: '低', confidence: 68, basis: '胸闷症状需排除心肌炎等' },
      ],
    },
    {
      name: '书写质量',
      score: 75,
      icon: <PenLine size={14} />,
      findings: [
        { content: '既往史"既往体健"过于简略，应详细询问并记录', severity: '中', confidence: 90, basis: '应包含高血压、糖尿病、心脏病等慢性病史的阴性记录' },
        { content: '现病史缺少伴随症状的阴性描述', severity: '低', confidence: 78, basis: '应记录无胸痛、无呼吸困难、无晕厥等重要阴性症状' },
      ],
    },
  ],
};

const mockAITestText = `主诉：胸闷心悸3天余
现病史：患者3天前无明显诱因出现胸闷，伴有心悸，呈间歇性发作，每次持续约10-20分钟，休息后可缓解。
既往史：既往体健
过敏史：否认食物及药物过敏史
体格检查：T36.5°C P78次/分 R18次/分 BP130/80mmHg。心率82次/分，律齐。
辅助检查：心电图：窦性心律，ST-T段改变。
诊断：心悸待查
处理意见：完善检查，动态观察`;

// ========== AI规则梳理迁移 ==========
interface RuleMigrationSource {
  id: string;
  content: string;
  source: '文档' | '制度' | '指南' | '经验';
  status: '待梳理' | '已梳理' | '已导入';
}

interface ParsedRule {
  id: string;
  name: string;
  category: string;
  type: '诊疗合理性' | '文书规范';
  description: string;
  severity: '严重' | '一般' | '提示';
  checkLogic: string;
  confidence: number;
  sourceRef: string;
  accepted?: boolean;
}

const mockMigrationSources: RuleMigrationSource[] = [
  { id: 'MS001', content: '门（急）诊病历应在患者就诊后24小时内完成。急诊抢救病历应于抢救结束后6小时内据实补记。', source: '制度', status: '已梳理' },
  { id: 'MS002', content: '门诊病历首页应包含：患者姓名、性别、年龄、就诊科室、就诊日期、主诉、诊断、处置等必填项。', source: '制度', status: '已梳理' },
  { id: 'MS003', content: '处方药品应注明通用名、剂量、用法、用量和天数。特殊管理药品的处方应单独开具。', source: '指南', status: '待梳理' },
  { id: 'MS004', content: '门诊手术患者术前应完成知情同意书签署。局部麻醉手术需记录麻醉方式及手术经过。', source: '制度', status: '待梳理' },
  { id: 'MS005', content: '14岁以下儿童门诊病历应记录监护人信息及联系方式。新生儿病历应记录出生体重和Apgar评分。', source: '指南', status: '待梳理' },
];

const mockParsedRules: ParsedRule[] = [
  { id: 'PR001', name: '门诊病历24小时时限', category: '时效性', type: '文书规范', description: '门诊病历应在患者就诊后24小时内完成', severity: '严重', checkLogic: '检查病历创建时间与就诊时间差，超过24小时则报出', confidence: 95, sourceRef: 'MS001' },
  { id: 'PR002', name: '急诊抢救病历6小时补记', category: '时效性', type: '文书规范', description: '急诊抢救病历应于抢救结束后6小时内据实补记', severity: '严重', checkLogic: '检查急诊抢救标记的病历，补记时间与抢救结束时间差超过6小时则报出', confidence: 92, sourceRef: 'MS001' },
  { id: 'PR003', name: '门诊首页必填项', category: '病历完整性', type: '文书规范', description: '门诊病历首页应包含患者姓名、性别、年龄、科室、日期、主诉、诊断、处置', severity: '严重', checkLogic: '逐一检查首页必填字段是否为空', confidence: 98, sourceRef: 'MS002' },
  { id: 'PR004', name: '门诊首页主诉必填', category: '病历完整性', type: '文书规范', description: '门诊病历首页主诉不能为空', severity: '严重', checkLogic: '检查主诉字段是否为空或仅含空白字符', confidence: 97, sourceRef: 'MS002' },
  { id: 'PR005', name: '门诊首页诊断必填', category: '病历完整性', type: '文书规范', description: '门诊病历首页诊断不能为空', severity: '严重', checkLogic: '检查诊断字段是否为空', confidence: 97, sourceRef: 'MS002' },
];

export default function EnginePage() {
  const [activeTab, setActiveTab] = useState<TabType>('诊疗合理性');
  const [rules, setRules] = useState<QCRule[]>(mockRules);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [testText, setTestText] = useState(mockAITestText);
  const [testResults, setTestResults] = useState<{ rule: string; description: string; severity: string }[]>([]);
  const [isTesting, setIsTesting] = useState(false);

  // AI Analysis state
  const [aiText, setAiText] = useState(mockAITestText);
  const [aiMode, setAiMode] = useState<AnalysisMode>('标准');
  const [aiDimensions, setAiDimensions] = useState(['诊疗逻辑', '鉴别诊断', '用药合理性', '检查完整性', '书写质量']);
  const [isAIAnalyzing, setIsAIAnalyzing] = useState(false);
  const [aiResult, setAiResult] = useState<AIAnalysisResult | null>(null);

  const allDimensions = ['诊疗逻辑', '鉴别诊断', '用药合理性', '检查完整性', '书写质量'];

  const handleAIAnalyze = () => {
    setIsAIAnalyzing(true);
    setAiResult(null);
    const delay = aiMode === '快速' ? 1000 : aiMode === '标准' ? 2000 : 3000;
    setTimeout(() => {
      setAiResult(mockAIResult);
      setIsAIAnalyzing(false);
    }, delay);
  };

  const handleAdopt = (dimIdx: number, findIdx: number) => {
    if (!aiResult) return;
    setAiResult(prev => {
      if (!prev) return prev;
      const dims = [...prev.dimensions];
      const findings = [...dims[dimIdx].findings];
      findings[findIdx] = { ...findings[findIdx], adopted: true };
      dims[dimIdx] = { ...dims[dimIdx], findings };
      return { ...prev, dimensions: dims };
    });
  };

  // Rule Migration state
  const [migrationSources, setMigrationSources] = useState<RuleMigrationSource[]>(mockMigrationSources);
  const [parsedRules, setParsedRules] = useState<ParsedRule[]>(mockParsedRules);
  const [isParsing, setIsParsing] = useState(false);
  const [newSourceText, setNewSourceText] = useState('');
  const [newSourceType, setNewSourceType] = useState<'文档' | '制度' | '指南' | '经验'>('制度');
  const [parseProgress, setParseProgress] = useState(0);

  const handleAddSource = () => {
    if (!newSourceText.trim()) return;
    const newSource: RuleMigrationSource = {
      id: `MS${String(migrationSources.length + 1).padStart(3, '0')}`,
      content: newSourceText.trim(),
      source: newSourceType,
      status: '待梳理',
    };
    setMigrationSources(prev => [...prev, newSource]);
    setNewSourceText('');
  };

  const handleParseAll = () => {
    const pending = migrationSources.filter(s => s.status === '待梳理');
    if (pending.length === 0) return;
    setIsParsing(true);
    setParseProgress(0);
    let p = 0;
    const interval = setInterval(() => {
      p += Math.floor(100 / (pending.length + 1));
      setParseProgress(Math.min(p, 100));
      if (p >= 100) {
        clearInterval(interval);
        // Generate new parsed rules from pending sources
        const newRules: ParsedRule[] = [];
        pending.forEach((s, i) => {
          newRules.push({
            id: `PR${String(parsedRules.length + newRules.length + 1).padStart(3, '0')}`,
            name: `AI解析规则-${s.content.substring(0, 8)}`,
            category: s.source === '指南' ? '诊疗合理性' : '病历完整性',
            type: s.source === '指南' ? '诊疗合理性' : '文书规范',
            description: s.content.length > 50 ? s.content.substring(0, 50) + '...' : s.content,
            severity: '一般',
            checkLogic: `AI自动生成：检查病历内容是否符合"${s.content.substring(0, 20)}..."的要求`,
            confidence: 75 + Math.floor(Math.random() * 20),
            sourceRef: s.id,
          });
        });
        setParsedRules(prev => [...prev, ...newRules]);
        setMigrationSources(prev => prev.map(s => s.status === '待梳理' ? { ...s, status: '已梳理' } : s));
        setIsParsing(false);
      }
    }, 300);
  };

  const handleAcceptRule = (id: string) => {
    setParsedRules(prev => prev.map(r => r.id === id ? { ...r, accepted: true } : r));
  };

  const handleAcceptAllRules = () => {
    setParsedRules(prev => prev.map(r => ({ ...r, accepted: true })));
  };

  const filteredRules = rules.filter(r => {
    const matchTab = activeTab === '规则测试' || r.type === activeTab;
    const matchKeyword = !searchKeyword || r.name.includes(searchKeyword) || r.description.includes(searchKeyword);
    return matchTab && matchKeyword;
  });

  const toggleRule = (id: string) => {
    setRules(prev => prev.map(r => r.id === id ? { ...r, enabled: !r.enabled } : r));
  };

  const handleTest = () => {
    setIsTesting(true);
    setTestResults([]);
    setTimeout(() => {
      setTestResults([
        { rule: '过敏史必填', description: '过敏史为空', severity: '严重' },
        { rule: '脉搏心率一致性', description: '脉搏78次/分与心率82次/分不一致', severity: '提示' },
        { rule: '诊断分级分期', description: '诊断未记录分级分期', severity: '一般' },
        { rule: '既往史过于简单', description: '既往史应包含重要病史', severity: '一般' },
        { rule: '处理意见具体性', description: '处理意见缺少具体检查项目', severity: '一般' },
      ]);
      setIsTesting(false);
    }, 1200);
  };

  const severityColor = (s: string) => {
    switch (s) { case '严重': return 'bg-red-50 text-[#FF4D4F]'; case '一般': return 'bg-amber-50 text-[#FAAD14]'; default: return 'bg-blue-50 text-[#1677FF]'; }
  };

  const enabledCount = rules.filter(r => r.enabled).length;

  return (
    <div className="h-screen bg-[var(--background)] flex flex-col overflow-hidden">
      <header className="bg-[var(--surface)] border-b border-[var(--border)] px-4 py-2 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-[#EB2F96] rounded-lg flex items-center justify-center">
            <Cpu className="w-4 h-4 text-white" />
          </div>
          <span className="text-base font-semibold text-[var(--text-primary)]">质控引擎</span>
          <span className="text-[10px] text-[var(--text-disabled)]">可用规则 {rules.length} 项 · 已启用 {enabledCount} 项</span>
        </div>
      </header>

      {/* Tabs */}
      <div className="bg-[var(--surface)] border-b border-[var(--border)] px-4 py-1.5 flex items-center gap-1 shrink-0">
        {(['诊疗合理性', '文书规范', '规则测试', 'AI质控分析', 'AI规则梳理'] as TabType[]).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-1.5 text-xs font-medium rounded ${activeTab === tab ? 'bg-[#EB2F96] text-white' : 'text-[var(--text-secondary)] hover:bg-gray-50'}`}
          >
            {tab}
          </button>
        ))}
        {(activeTab === '诊疗合理性' || activeTab === '文书规范') && (
          <div className="ml-auto relative">
            <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[var(--text-disabled)]" />
            <input
              value={searchKeyword}
              onChange={e => setSearchKeyword(e.target.value)}
              placeholder="搜索规则..."
              className="pl-8 pr-3 py-1.5 text-xs border border-[var(--border)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#EB2F96]/20 focus:border-[#EB2F96] w-48"
            />
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-4">
        {(activeTab === '诊疗合理性' || activeTab === '文书规范') ? (
          <div className="bg-[var(--surface)] rounded-lg border border-[var(--border)] overflow-hidden">
            <table className="w-full">
              <thead className="bg-[var(--background)]">
                <tr>
                  <th className="text-left px-3 py-2.5 text-[10px] font-medium text-[var(--text-secondary)]">规则名称</th>
                  <th className="text-left px-3 py-2.5 text-[10px] font-medium text-[var(--text-secondary)]">分类</th>
                  <th className="text-left px-3 py-2.5 text-[10px] font-medium text-[var(--text-secondary)]">严重程度</th>
                  <th className="text-left px-3 py-2.5 text-[10px] font-medium text-[var(--text-secondary)]">描述</th>
                  <th className="text-left px-3 py-2.5 text-[10px] font-medium text-[var(--text-secondary)]">触发次数</th>
                  <th className="text-right px-3 py-2.5 text-[10px] font-medium text-[var(--text-secondary)]">状态</th>
                </tr>
              </thead>
              <tbody>
                {filteredRules.map(rule => (
                  <tr key={rule.id} className="border-t border-[var(--border)] hover:bg-gray-50">
                    <td className="px-3 py-2.5 text-xs font-medium text-[var(--text-primary)]">{rule.name}</td>
                    <td className="px-3 py-2.5"><span className="px-1.5 py-0.5 text-[10px] bg-pink-50 text-[#EB2F96] rounded">{rule.category}</span></td>
                    <td className="px-3 py-2.5"><span className={`px-1.5 py-0.5 text-[10px] rounded ${severityColor(rule.severity)}`}>{rule.severity}</span></td>
                    <td className="px-3 py-2.5 text-xs text-[var(--text-secondary)] max-w-xs truncate">{rule.description}</td>
                    <td className="px-3 py-2.5 text-xs text-[var(--text-secondary)]">{rule.triggerCount}</td>
                    <td className="px-3 py-2.5 text-right">
                      <button onClick={() => toggleRule(rule.id)} className="text-lg">
                        {rule.enabled ? <ToggleRight className="text-[#52C41A]" size={20} /> : <ToggleLeft className="text-[var(--text-disabled)]" size={20} />}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : activeTab === '规则测试' ? (
          <div className="max-w-4xl grid grid-cols-2 gap-4 h-full">
            {/* Test Input */}
            <div className="bg-[var(--surface)] rounded-lg border border-[var(--border)] flex flex-col">
              <div className="px-3 py-2 border-b border-[var(--border)] flex items-center justify-between shrink-0">
                <span className="text-xs font-medium text-[var(--text-primary)]">病历文本</span>
                <button
                  onClick={handleTest}
                  disabled={isTesting || !testText.trim()}
                  className="flex items-center gap-1 px-2.5 py-1 text-[10px] text-white bg-[#EB2F96] rounded hover:bg-[#c41d7f] disabled:opacity-50"
                >
                  {isTesting ? <><Loader2 size={10} className="animate-spin" /> 检测中</> : <><Play size={10} /> 运行检测</>}
                </button>
              </div>
              <textarea
                value={testText}
                onChange={e => setTestText(e.target.value)}
                className="flex-1 p-3 text-xs text-[var(--text-primary)] leading-relaxed resize-none focus:outline-none"
                placeholder="请输入病历文本..."
              />
            </div>

            {/* Test Results */}
            <div className="bg-[var(--surface)] rounded-lg border border-[var(--border)] flex flex-col">
              <div className="px-3 py-2 border-b border-[var(--border)] flex items-center gap-2 shrink-0">
                <span className="text-xs font-medium text-[var(--text-primary)]">检测结果</span>
                {testResults.length > 0 && <span className="px-1.5 py-0.5 text-[10px] bg-red-50 text-[#FF4D4F] rounded">{testResults.length} 项缺陷</span>}
              </div>
              <div className="flex-1 overflow-auto p-2 space-y-2">
                {testResults.length === 0 && !isTesting && (
                  <div className="flex flex-col items-center justify-center h-full text-[var(--text-disabled)]">
                    <FileText size={24} className="mb-2 opacity-20" />
                    <p className="text-xs">点击"运行检测"查看结果</p>
                  </div>
                )}
                {isTesting && (
                  <div className="flex flex-col items-center justify-center h-full text-[var(--text-disabled)]">
                    <Loader2 size={20} className="animate-spin mb-2" />
                    <p className="text-xs">规则检测中...</p>
                  </div>
                )}
                {testResults.map((result, i) => (
                  <div key={i} className="p-2 bg-[var(--background)] rounded border border-[var(--border)]">
                    <div className="flex items-center gap-1.5 mb-1">
                      {result.severity === '严重' ? <XCircle size={12} className="text-[#FF4D4F]" /> : result.severity === '一般' ? <AlertTriangle size={12} className="text-[#FAAD14]" /> : <CheckCircle size={12} className="text-[#1677FF]" />}
                      <span className="text-xs font-medium text-[var(--text-primary)]">{result.rule}</span>
                      <span className={`px-1 py-0.5 text-[9px] rounded ${severityColor(result.severity)}`}>{result.severity}</span>
                    </div>
                    <p className="text-[10px] text-[var(--text-secondary)]">{result.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : activeTab === 'AI质控分析' ? (
          /* AI质控分析 Tab */
          <div className="h-full flex gap-4">
            {/* Left: Input & Config */}
            <div className="w-96 flex flex-col gap-3 shrink-0">
              {/* Config */}
              <div className="bg-[var(--surface)] rounded-lg border border-[var(--border)] p-3">
                <div className="flex items-center gap-1.5 mb-2">
                  <Settings2 size={12} className="text-[#722ED1]" />
                  <span className="text-xs font-medium text-[var(--text-primary)]">分析配置</span>
                </div>
                <div className="mb-2">
                  <label className="text-[10px] text-[var(--text-secondary)] mb-1 block">分析模式</label>
                  <div className="flex gap-1">
                    {(['快速', '标准', '深度'] as AnalysisMode[]).map(mode => (
                      <button
                        key={mode}
                        onClick={() => setAiMode(mode)}
                        className={`flex items-center gap-1 px-2.5 py-1 text-[10px] rounded ${aiMode === mode ? 'bg-[#722ED1] text-white' : 'bg-[var(--background)] text-[var(--text-secondary)] hover:bg-gray-100'}`}
                      >
                        {mode === '快速' && <Zap size={10} />}
                        {mode === '标准' && <Brain size={10} />}
                        {mode === '深度' && <Sparkles size={10} />}
                        {mode}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-[10px] text-[var(--text-secondary)] mb-1 block">分析维度</label>
                  <div className="flex flex-wrap gap-1">
                    {allDimensions.map(dim => (
                      <label key={dim} className={`flex items-center gap-1 px-2 py-1 text-[10px] rounded cursor-pointer ${aiDimensions.includes(dim) ? 'bg-purple-50 border border-purple-200 text-[#722ED1]' : 'bg-[var(--background)] border border-transparent text-[var(--text-secondary)]'}`}>
                        <input type="checkbox" checked={aiDimensions.includes(dim)} onChange={() => setAiDimensions(prev => prev.includes(dim) ? prev.filter(d => d !== dim) : [...prev, dim])} className="w-2.5 h-2.5" />
                        {dim}
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              {/* Text Input */}
              <div className="bg-[var(--surface)] rounded-lg border border-[var(--border)] flex-1 flex flex-col">
                <div className="px-3 py-2 border-b border-[var(--border)] flex items-center justify-between shrink-0">
                  <span className="text-xs font-medium text-[var(--text-primary)]">病历文本</span>
                  <span className="text-[9px] text-[var(--text-disabled)]">{aiText.length} 字</span>
                </div>
                <textarea
                  value={aiText}
                  onChange={e => setAiText(e.target.value)}
                  className="flex-1 p-3 text-xs text-[var(--text-primary)] leading-relaxed resize-none focus:outline-none"
                  placeholder="请输入完整病历文本..."
                />
              </div>

              <button
                onClick={handleAIAnalyze}
                disabled={isAIAnalyzing || !aiText.trim()}
                className="w-full py-2.5 text-xs font-medium text-white bg-gradient-to-r from-[#722ED1] to-[#EB2F96] rounded-lg hover:opacity-90 disabled:opacity-50 flex items-center justify-center gap-1.5"
              >
                {isAIAnalyzing ? (
                  <><Loader2 size={14} className="animate-spin" /> AI分析中（{aiMode}模式）...</>
                ) : (
                  <><Brain size={14} /> 开始AI深度分析</>
                )}
              </button>
            </div>

            {/* Right: Results */}
            <div className="flex-1 overflow-auto">
              {!aiResult && !isAIAnalyzing && (
                <div className="flex flex-col items-center justify-center h-full text-[var(--text-disabled)]">
                  <Brain size={48} className="mb-3 opacity-10" />
                  <p className="text-sm mb-1">AI大模型质控分析</p>
                  <p className="text-xs">输入病历文本，AI将从诊疗逻辑、鉴别诊断、用药合理性等多维度进行深度语义分析</p>
                </div>
              )}

              {isAIAnalyzing && (
                <div className="flex flex-col items-center justify-center h-full">
                  <div className="relative mb-4">
                    <Brain size={40} className="text-[#722ED1] animate-pulse" />
                    <Sparkles size={16} className="text-[#EB2F96] absolute -top-1 -right-1 animate-bounce" />
                  </div>
                  <p className="text-sm font-medium text-[var(--text-primary)] mb-1">AI大模型深度分析中</p>
                  <p className="text-xs text-[var(--text-secondary)]">正在进行{aiMode}模式分析，分析 {aiDimensions.length} 个维度...</p>
                  <div className="mt-3 flex gap-2">
                    {aiDimensions.map((d, i) => (
                      <span key={d} className="px-2 py-0.5 text-[9px] bg-purple-50 text-[#722ED1] rounded animate-pulse" style={{ animationDelay: `${i * 200}ms` }}>{d}</span>
                    ))}
                  </div>
                </div>
              )}

              {aiResult && (
                <div className="space-y-3">
                  {/* Overall Score */}
                  <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-200 p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Brain size={18} className="text-[#722ED1]" />
                        <span className="text-sm font-semibold text-[var(--text-primary)]">AI综合评估</span>
                        <span className="px-1.5 py-0.5 text-[9px] bg-purple-100 text-[#722ED1] rounded">{aiMode}模式</span>
                      </div>
                      <div className="text-right">
                        <span className={`text-2xl font-bold ${aiResult.overallScore >= 80 ? 'text-[#52C41A]' : aiResult.overallScore >= 60 ? 'text-[#FAAD14]' : 'text-[#FF4D4F]'}`}>
                          {aiResult.overallScore}
                        </span>
                        <span className="text-xs text-[var(--text-disabled)]">/100</span>
                      </div>
                    </div>
                    <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{aiResult.summary}</p>

                    {/* Dimension Scores Bar */}
                    <div className="mt-3 grid grid-cols-5 gap-2">
                      {aiResult.dimensions.map(dim => (
                        <div key={dim.name} className="text-center">
                          <div className="relative h-16 bg-white/50 rounded flex items-end justify-center pb-1">
                            <div
                              className={`w-6 rounded-t transition-all ${dim.score >= 80 ? 'bg-[#52C41A]' : dim.score >= 60 ? 'bg-[#FAAD14]' : 'bg-[#FF4D4F]'}`}
                              style={{ height: `${dim.score * 0.6}px` }}
                            />
                            <span className="absolute top-1 text-[10px] font-bold text-[var(--text-primary)]">{dim.score}</span>
                          </div>
                          <p className="text-[9px] text-[var(--text-secondary)] mt-1">{dim.name}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Dimension Details */}
                  {aiResult.dimensions.map((dim, dimIdx) => (
                    <div key={dim.name} className="bg-[var(--surface)] rounded-lg border border-[var(--border)]">
                      <div className="px-3 py-2 border-b border-[var(--border)] flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-[#722ED1]">{dim.icon}</span>
                          <span className="text-xs font-medium text-[var(--text-primary)]">{dim.name}</span>
                          <span className={`text-xs font-bold ${dim.score >= 80 ? 'text-[#52C41A]' : dim.score >= 60 ? 'text-[#FAAD14]' : 'text-[#FF4D4F]'}`}>{dim.score}分</span>
                        </div>
                        <span className="text-[10px] text-[var(--text-disabled)]">{dim.findings.length} 项发现</span>
                      </div>
                      <div className="p-2 space-y-2">
                        {dim.findings.map((finding, findIdx) => (
                          <div key={findIdx} className={`p-2.5 rounded border ${finding.adopted ? 'bg-green-50 border-green-200' : 'bg-[var(--background)] border-[var(--border)]'}`}>
                            <div className="flex items-start justify-between mb-1">
                              <div className="flex items-center gap-1.5">
                                <span className={`px-1 py-0.5 text-[9px] rounded ${finding.severity === '高' ? 'bg-red-50 text-[#FF4D4F]' : finding.severity === '中' ? 'bg-amber-50 text-[#FAAD14]' : 'bg-blue-50 text-[#1677FF]'}`}>
                                  {finding.severity}
                                </span>
                                <span className="text-[9px] text-[var(--text-disabled)]">置信度 {finding.confidence}%</span>
                              </div>
                              {!finding.adopted ? (
                                <button
                                  onClick={() => handleAdopt(dimIdx, findIdx)}
                                  className="px-2 py-0.5 text-[9px] text-[#722ED1] bg-purple-50 rounded hover:bg-purple-100"
                                >
                                  采纳建议
                                </button>
                              ) : (
                                <span className="px-2 py-0.5 text-[9px] text-[#52C41A] bg-green-50 rounded flex items-center gap-0.5">
                                  <CheckCircle size={8} /> 已采纳
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-[var(--text-primary)] mb-1">{finding.content}</p>
                            <p className="text-[10px] text-[var(--text-disabled)]">依据：{finding.basis}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}

                  {/* History */}
                  <div className="bg-[var(--surface)] rounded-lg border border-[var(--border)] p-3">
                    <div className="flex items-center gap-1.5 mb-2">
                      <Clock size={12} className="text-[var(--text-disabled)]" />
                      <span className="text-xs font-medium text-[var(--text-primary)]">历史分析记录</span>
                    </div>
                    <div className="space-y-1">
                      {[
                        { time: '2026-04-16 14:32', patient: '张三', score: 72, mode: '标准' },
                        { time: '2026-04-16 11:15', patient: '李四', score: 58, mode: '深度' },
                        { time: '2026-04-15 16:40', patient: '王五', score: 85, mode: '快速' },
                      ].map((h, i) => (
                        <div key={i} className="flex items-center gap-3 p-1.5 rounded hover:bg-[var(--background)] text-[10px] cursor-pointer">
                          <span className="text-[var(--text-disabled)]">{h.time}</span>
                          <span className="text-[var(--text-primary)]">{h.patient}</span>
                          <span className="px-1 py-0.5 bg-purple-50 text-[#722ED1] rounded">{h.mode}</span>
                          <span className={`ml-auto font-medium ${h.score >= 80 ? 'text-[#52C41A]' : h.score >= 60 ? 'text-[#FAAD14]' : 'text-[#FF4D4F]'}`}>{h.score}分</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : (
          /* AI规则梳理 Tab */
          <div className="h-full flex gap-4">
            {/* Left: Source Input */}
            <div className="w-[420px] flex flex-col gap-3 shrink-0">
              {/* Add Source */}
              <div className="bg-[var(--surface)] rounded-lg border border-[var(--border)] p-3">
                <div className="flex items-center gap-1.5 mb-2">
                  <Upload size={12} className="text-[#722ED1]" />
                  <span className="text-xs font-medium text-[var(--text-primary)]">录入规则来源</span>
                </div>
                <textarea
                  value={newSourceText}
                  onChange={e => setNewSourceText(e.target.value)}
                  rows={3}
                  placeholder="粘贴医院质控制度、管理规范、临床指南等文本内容，AI将自动梳理并提取质控规则..."
                  className="w-full p-2 text-xs bg-[var(--background)] border border-[var(--border)] rounded resize-none focus:outline-none focus:ring-2 focus:ring-[#722ED1]/20 focus:border-[#722ED1] text-[var(--text-primary)] mb-2"
                />
                <div className="flex items-center gap-2">
                  <select value={newSourceType} onChange={e => setNewSourceType(e.target.value as typeof newSourceType)} className="px-2 py-1 text-[10px] border border-[var(--border)] rounded text-[var(--text-primary)]">
                    <option value="制度">院内制度</option>
                    <option value="指南">临床指南</option>
                    <option value="文档">文档规范</option>
                    <option value="经验">经验规则</option>
                  </select>
                  <button onClick={handleAddSource} disabled={!newSourceText.trim()} className="flex items-center gap-1 px-3 py-1 text-[10px] text-white bg-[#722ED1] rounded hover:bg-[#531dab] disabled:opacity-50">
                    <Plus size={10} /> 添加
                  </button>
                </div>
              </div>

              {/* Source List */}
              <div className="bg-[var(--surface)] rounded-lg border border-[var(--border)] flex-1 flex flex-col">
                <div className="px-3 py-2 border-b border-[var(--border)] flex items-center justify-between shrink-0">
                  <div className="flex items-center gap-1.5">
                    <ListChecks size={12} className="text-[#722ED1]" />
                    <span className="text-xs font-medium text-[var(--text-primary)]">规则来源 ({migrationSources.length})</span>
                  </div>
                  <div className="flex items-center gap-2 text-[9px]">
                    <span className="px-1.5 py-0.5 bg-gray-50 text-[var(--text-secondary)] rounded">待梳理 {migrationSources.filter(s => s.status === '待梳理').length}</span>
                    <span className="px-1.5 py-0.5 bg-green-50 text-[#52C41A] rounded">已梳理 {migrationSources.filter(s => s.status === '已梳理').length}</span>
                  </div>
                </div>
                <div className="flex-1 overflow-auto p-2 space-y-1.5">
                  {migrationSources.map(source => (
                    <div key={source.id} className={`p-2 rounded border text-xs ${source.status === '已梳理' ? 'bg-green-50/50 border-green-200' : 'bg-[var(--background)] border-[var(--border)]'}`}>
                      <div className="flex items-center gap-1.5 mb-1">
                        <span className="px-1 py-0.5 text-[9px] bg-purple-50 text-[#722ED1] rounded">{source.source}</span>
                        <span className={`px-1 py-0.5 text-[9px] rounded ${source.status === '已梳理' ? 'bg-green-50 text-[#52C41A]' : 'bg-gray-50 text-[var(--text-secondary)]'}`}>{source.status}</span>
                        <span className="ml-auto text-[9px] text-[var(--text-disabled)]">{source.id}</span>
                      </div>
                      <p className="text-[var(--text-primary)] leading-relaxed line-clamp-2">{source.content}</p>
                    </div>
                  ))}
                </div>
                <div className="p-2 border-t border-[var(--border)] shrink-0">
                  <button
                    onClick={handleParseAll}
                    disabled={isParsing || migrationSources.filter(s => s.status === '待梳理').length === 0}
                    className="w-full py-2 text-xs font-medium text-white bg-gradient-to-r from-[#722ED1] to-[#EB2F96] rounded-lg hover:opacity-90 disabled:opacity-50 flex items-center justify-center gap-1.5"
                  >
                    {isParsing ? (
                      <><Loader2 size={12} className="animate-spin" /> AI梳理中 {parseProgress}%</>
                    ) : (
                      <><Brain size={12} /> AI一键梳理待处理规则 ({migrationSources.filter(s => s.status === '待梳理').length}条)</>
                    )}
                  </button>
                  {isParsing && (
                    <div className="mt-1.5 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-[#722ED1] to-[#EB2F96] rounded-full transition-all" style={{ width: `${parseProgress}%` }} />
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Right: Parsed Rules */}
            <div className="flex-1 flex flex-col overflow-hidden">
              <div className="flex items-center justify-between mb-3 shrink-0">
                <div className="flex items-center gap-2">
                  <GitBranch size={14} className="text-[#722ED1]" />
                  <span className="text-sm font-medium text-[var(--text-primary)]">AI解析结果</span>
                  <span className="text-[10px] text-[var(--text-disabled)]">{parsedRules.length} 条规则</span>
                  <span className="px-1.5 py-0.5 text-[9px] bg-green-50 text-[#52C41A] rounded">已导入 {parsedRules.filter(r => r.accepted).length}</span>
                </div>
                <div className="flex gap-2">
                  <button onClick={handleAcceptAllRules} className="px-2.5 py-1 text-[10px] text-white bg-[#52C41A] rounded hover:bg-[#389e0d]">全部导入</button>
                  <button className="px-2.5 py-1 text-[10px] text-[var(--text-secondary)] bg-gray-50 border border-[var(--border)] rounded hover:bg-gray-100 flex items-center gap-1">
                    <Download size={10} /> 导出规则
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-auto space-y-2">
                {parsedRules.map(rule => (
                  <div key={rule.id} className={`bg-[var(--surface)] rounded-lg border p-3 ${rule.accepted ? 'border-green-200 bg-green-50/30' : 'border-[var(--border)]'}`}>
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-medium text-[var(--text-primary)]">{rule.name}</span>
                        <span className="px-1.5 py-0.5 text-[9px] bg-purple-50 text-[#722ED1] rounded">{rule.category}</span>
                        <span className={`px-1.5 py-0.5 text-[9px] rounded ${rule.severity === '严重' ? 'bg-red-50 text-[#FF4D4F]' : rule.severity === '一般' ? 'bg-amber-50 text-[#FAAD14]' : 'bg-blue-50 text-[#1677FF]'}`}>{rule.severity}</span>
                        <span className="px-1.5 py-0.5 text-[9px] bg-gray-50 text-[var(--text-secondary)] rounded">{rule.type}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-[9px] text-[var(--text-disabled)]">置信度 {rule.confidence}%</span>
                        {rule.accepted ? (
                          <span className="px-2 py-0.5 text-[9px] bg-green-50 text-[#52C41A] rounded flex items-center gap-0.5"><CheckCircle size={8} /> 已导入</span>
                        ) : (
                          <button onClick={() => handleAcceptRule(rule.id)} className="px-2 py-0.5 text-[9px] text-[#722ED1] bg-purple-50 rounded hover:bg-purple-100">
                            导入规则库
                          </button>
                        )}
                      </div>
                    </div>
                    <p className="text-xs text-[var(--text-secondary)] mb-1">{rule.description}</p>
                    <div className="p-1.5 bg-[var(--background)] rounded text-[10px] text-[var(--text-disabled)]">
                      <span className="text-[#722ED1] font-medium">检查逻辑：</span>{rule.checkLogic}
                    </div>
                    <div className="mt-1 text-[9px] text-[var(--text-disabled)]">来源：{rule.sourceRef}</div>
                  </div>
                ))}
                {parsedRules.length === 0 && (
                  <div className="flex flex-col items-center justify-center h-full text-[var(--text-disabled)]">
                    <ArrowRightLeft size={32} className="mb-2 opacity-10" />
                    <p className="text-xs">录入规则来源文本后，AI将自动梳理并生成结构化质控规则</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
