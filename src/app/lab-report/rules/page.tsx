'use client';

import React, { useState, useRef, useMemo } from 'react';
import {
  FileText,
  Activity,
  ArrowRightLeft,
  Bell,
  Search,
  Plus,
  ChevronUp,
  ChevronDown,
  Check,
  X,
  Pencil,
  Trash2,
  Bold,
  Eye,
  LayoutGrid,
} from 'lucide-react';

interface AnnotationRule {
  id: string;
  name: string;
  category: string;
  priority: number;
  riskLevel: '高' | '中' | '低';
  indicator: string;
  operator: '>' | '<' | '>=' | '<=' | '范围';
  threshold: string;
  unit: string;
  message: string;
  reportType: '门诊' | '住院' | '全部';
  referralEnabled: boolean;
  referralCampuses: string[];
  referralDepts: string[];
  wechatPushEnabled: boolean;
  wechatPushReportType: '门诊' | '住院' | '全部';
  enabled: boolean;
}

const CAMPUSES = ['总院', '东院区', '南院区', '西院区'];
const DEPTS = ['内分泌科', '心内科', '肾内科', '血液科', '肿瘤科', '消化内科'];
const CATEGORIES = ['全部', '血糖类', '血常规类', '肾功能类', '血脂类', '肿瘤标志物类', '肝功能类', '甲状腺类', '凝血功能类'];

const categoryColorMap: Record<string, { bg: string; text: string; border: string }> = {
  '血糖类':     { bg: 'bg-amber-50',   text: 'text-amber-700',  border: 'border-amber-200' },
  '血常规类':   { bg: 'bg-red-50',     text: 'text-red-700',    border: 'border-red-200' },
  '肾功能类':   { bg: 'bg-blue-50',    text: 'text-blue-700',   border: 'border-blue-200' },
  '血脂类':     { bg: 'bg-purple-50',  text: 'text-purple-700', border: 'border-purple-200' },
  '肿瘤标志物类': { bg: 'bg-pink-50',  text: 'text-pink-700',   border: 'border-pink-200' },
  '肝功能类':   { bg: 'bg-green-50',   text: 'text-green-700',  border: 'border-green-200' },
  '甲状腺类':   { bg: 'bg-cyan-50',    text: 'text-cyan-700',   border: 'border-cyan-200' },
  '凝血功能类': { bg: 'bg-orange-50',  text: 'text-orange-700', border: 'border-orange-200' },
};

const initialRules: AnnotationRule[] = [
  {
    id: '1',
    name: '空腹血糖偏高',
    category: '血糖类',
    priority: 1,
    riskLevel: '高',
    indicator: '空腹血糖',
    operator: '>=',
    threshold: '7.0',
    unit: 'mmol/L',
    message: '空腹血糖 <b>≥7.0 mmol/L</b>，已达糖尿病诊断标准，建议尽快至<b>内分泌科</b>就诊。',
    reportType: '全部',
    referralEnabled: true,
    referralCampuses: ['总院', '东院区'],
    referralDepts: ['内分泌科'],
    wechatPushEnabled: true,
    wechatPushReportType: '全部',
    enabled: true,
  },
  {
    id: '2',
    name: '糖化血红蛋白异常',
    category: '血糖类',
    priority: 2,
    riskLevel: '中',
    indicator: '糖化血红蛋白',
    operator: '>',
    threshold: '6.5',
    unit: '%',
    message: '糖化血红蛋白 <b>>6.5%</b>，提示近3个月血糖控制不佳，建议调整治疗方案。',
    reportType: '全部',
    referralEnabled: true,
    referralCampuses: ['总院'],
    referralDepts: ['内分泌科'],
    wechatPushEnabled: true,
    wechatPushReportType: '门诊',
    enabled: true,
  },
  {
    id: '3',
    name: '白细胞计数偏高',
    category: '血常规类',
    priority: 3,
    riskLevel: '高',
    indicator: '白细胞计数',
    operator: '>',
    threshold: '10.0',
    unit: '×10⁹/L',
    message: '白细胞计数 <b>明显升高</b>，提示可能存在感染或炎症反应，请结合临床进一步评估。',
    reportType: '全部',
    referralEnabled: true,
    referralCampuses: ['总院', '东院区', '南院区'],
    referralDepts: ['血液科'],
    wechatPushEnabled: true,
    wechatPushReportType: '全部',
    enabled: true,
  },
  {
    id: '4',
    name: '血小板计数偏低',
    category: '血常规类',
    priority: 4,
    riskLevel: '高',
    indicator: '血小板计数',
    operator: '<',
    threshold: '100',
    unit: '×10⁹/L',
    message: '血小板计数 <b><100×10⁹/L</b>，存在出血风险，建议至<b>血液科</b>进一步检查。',
    reportType: '全部',
    referralEnabled: true,
    referralCampuses: ['总院'],
    referralDepts: ['血液科'],
    wechatPushEnabled: true,
    wechatPushReportType: '住院',
    enabled: true,
  },
  {
    id: '5',
    name: '肌酐升高',
    category: '肾功能类',
    priority: 5,
    riskLevel: '中',
    indicator: '肌酐',
    operator: '>',
    threshold: '133',
    unit: 'μmol/L',
    message: '肌酐 <b>>133 μmol/L</b>，提示肾功能可能受损，建议至<b>肾内科</b>就诊评估。',
    reportType: '门诊',
    referralEnabled: true,
    referralCampuses: ['总院', '西院区'],
    referralDepts: ['肾内科'],
    wechatPushEnabled: false,
    wechatPushReportType: '全部',
    enabled: true,
  },
  {
    id: '6',
    name: '总胆固醇偏高',
    category: '血脂类',
    priority: 6,
    riskLevel: '中',
    indicator: '总胆固醇',
    operator: '>=',
    threshold: '6.2',
    unit: 'mmol/L',
    message: '总胆固醇 <b>≥6.2 mmol/L</b>，属于高胆固醇血症，建议调整饮食并至<b>心内科</b>随访。',
    reportType: '全部',
    referralEnabled: false,
    referralCampuses: [],
    referralDepts: [],
    wechatPushEnabled: true,
    wechatPushReportType: '门诊',
    enabled: true,
  },
  {
    id: '7',
    name: '甲胎蛋白异常',
    category: '肿瘤标志物类',
    priority: 7,
    riskLevel: '高',
    indicator: '甲胎蛋白',
    operator: '>',
    threshold: '20',
    unit: 'ng/mL',
    message: '甲胎蛋白 <b>>20 ng/mL</b>，需警惕肝脏病变可能，建议至<b>肿瘤科</b>或<b>消化内科</b>进一步检查。',
    reportType: '住院',
    referralEnabled: true,
    referralCampuses: ['总院', '东院区'],
    referralDepts: ['肿瘤科', '消化内科'],
    wechatPushEnabled: true,
    wechatPushReportType: '全部',
    enabled: false,
  },
  {
    id: '8',
    name: '尿酸偏高',
    category: '肾功能类',
    priority: 8,
    riskLevel: '低',
    indicator: '尿酸',
    operator: '>',
    threshold: '420',
    unit: 'μmol/L',
    message: '尿酸 <b>>420 μmol/L</b>，存在高尿酸血症，建议低嘌呤饮食，必要时药物干预。',
    reportType: '全部',
    referralEnabled: false,
    referralCampuses: [],
    referralDepts: [],
    wechatPushEnabled: false,
    wechatPushReportType: '全部',
    enabled: true,
  },
  {
    id: '9',
    name: '血红蛋白偏低',
    category: '血常规类',
    priority: 9,
    riskLevel: '中',
    indicator: '血红蛋白',
    operator: '<',
    threshold: '110',
    unit: 'g/L',
    message: '血红蛋白 <b><110 g/L</b>，提示贫血，建议至<b>血液科</b>进一步查明原因并治疗。',
    reportType: '全部',
    referralEnabled: true,
    referralCampuses: ['总院', '东院区'],
    referralDepts: ['血液科'],
    wechatPushEnabled: true,
    wechatPushReportType: '全部',
    enabled: true,
  },
  {
    id: '10',
    name: '谷丙转氨酶升高',
    category: '肝功能类',
    priority: 10,
    riskLevel: '中',
    indicator: '谷丙转氨酶',
    operator: '>',
    threshold: '40',
    unit: 'U/L',
    message: '谷丙转氨酶(ALT) <b>>40 U/L</b>，提示肝细胞损伤可能，建议至<b>消化内科</b>就诊排查病因。',
    reportType: '全部',
    referralEnabled: true,
    referralCampuses: ['总院'],
    referralDepts: ['消化内科'],
    wechatPushEnabled: true,
    wechatPushReportType: '门诊',
    enabled: true,
  },
  {
    id: '11',
    name: '谷草转氨酶升高',
    category: '肝功能类',
    priority: 11,
    riskLevel: '中',
    indicator: '谷草转氨酶',
    operator: '>',
    threshold: '35',
    unit: 'U/L',
    message: '谷草转氨酶(AST) <b>>35 U/L</b>，提示肝脏或心肌细胞损伤，建议进一步检查<b>肝功能全项</b>。',
    reportType: '全部',
    referralEnabled: false,
    referralCampuses: [],
    referralDepts: [],
    wechatPushEnabled: true,
    wechatPushReportType: '全部',
    enabled: true,
  },
  {
    id: '12',
    name: '促甲状腺激素异常',
    category: '甲状腺类',
    priority: 12,
    riskLevel: '高',
    indicator: '促甲状腺激素',
    operator: '>',
    threshold: '10',
    unit: 'mIU/L',
    message: '促甲状腺激素(TSH) <b>>10 mIU/L</b>，提示甲状腺功能减退可能，建议至<b>内分泌科</b>进一步评估。',
    reportType: '全部',
    referralEnabled: true,
    referralCampuses: ['总院', '东院区'],
    referralDepts: ['内分泌科'],
    wechatPushEnabled: true,
    wechatPushReportType: '全部',
    enabled: true,
  },
  {
    id: '13',
    name: '低密度脂蛋白偏高',
    category: '血脂类',
    priority: 13,
    riskLevel: '中',
    indicator: '低密度脂蛋白胆固醇',
    operator: '>',
    threshold: '3.37',
    unit: 'mmol/L',
    message: '低密度脂蛋白胆固醇(LDL-C) <b>>3.37 mmol/L</b>，为心血管疾病危险因素，建议至<b>心内科</b>评估并调整生活方式。',
    reportType: '全部',
    referralEnabled: true,
    referralCampuses: ['总院'],
    referralDepts: ['心内科'],
    wechatPushEnabled: true,
    wechatPushReportType: '门诊',
    enabled: true,
  },
  {
    id: '14',
    name: '凝血酶原时间延长',
    category: '凝血功能类',
    priority: 14,
    riskLevel: '高',
    indicator: '凝血酶原时间',
    operator: '>',
    threshold: '14.5',
    unit: 's',
    message: '凝血酶原时间(PT) <b>>14.5 s</b>，提示凝血功能异常，存在出血风险，建议至<b>血液科</b>进一步检查。',
    reportType: '全部',
    referralEnabled: true,
    referralCampuses: ['总院', '东院区'],
    referralDepts: ['血液科'],
    wechatPushEnabled: true,
    wechatPushReportType: '住院',
    enabled: true,
  },
  {
    id: '15',
    name: 'C反应蛋白升高',
    category: '血常规类',
    priority: 15,
    riskLevel: '中',
    indicator: 'C反应蛋白',
    operator: '>',
    threshold: '10',
    unit: 'mg/L',
    message: 'C反应蛋白(CRP) <b>>10 mg/L</b>，提示体内存在炎症或感染，建议结合临床症状进一步评估。',
    reportType: '全部',
    referralEnabled: false,
    referralCampuses: [],
    referralDepts: [],
    wechatPushEnabled: true,
    wechatPushReportType: '全部',
    enabled: true,
  },
  {
    id: '16',
    name: '癌胚抗原升高',
    category: '肿瘤标志物类',
    priority: 16,
    riskLevel: '高',
    indicator: '癌胚抗原',
    operator: '>',
    threshold: '5',
    unit: 'ng/mL',
    message: '癌胚抗原(CEA) <b>>5 ng/mL</b>，需警惕消化道或其他系统肿瘤可能，建议至<b>肿瘤科</b>进一步检查。',
    reportType: '全部',
    referralEnabled: true,
    referralCampuses: ['总院', '东院区', '南院区'],
    referralDepts: ['肿瘤科'],
    wechatPushEnabled: true,
    wechatPushReportType: '全部',
    enabled: true,
  },
];

const riskColor = (level: string) => {
  if (level === '高') return 'bg-red-50 text-red-600 border border-red-200';
  if (level === '中') return 'bg-amber-50 text-amber-600 border border-amber-200';
  return 'bg-green-50 text-green-600 border border-green-200';
};

const reportTypeBadge = (type: string) => {
  if (type === '门诊') return 'bg-blue-50 text-blue-600 border border-blue-200';
  if (type === '住院') return 'bg-purple-50 text-purple-600 border border-purple-200';
  return 'bg-slate-100 text-slate-600 border border-slate-200';
};

function emptyRule(): AnnotationRule {
  return {
    id: '',
    name: '',
    category: '血糖类',
    priority: 1,
    riskLevel: '中',
    indicator: '',
    operator: '>',
    threshold: '',
    unit: '',
    message: '',
    reportType: '全部',
    referralEnabled: false,
    referralCampuses: [],
    referralDepts: [],
    wechatPushEnabled: false,
    wechatPushReportType: '全部',
    enabled: true,
  };
}

export default function RulesPage() {
  const [rules, setRules] = useState<AnnotationRule[]>(initialRules);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [riskFilter, setRiskFilter] = useState<'全部' | '高' | '中' | '低'>('全部');
  const [reportTypeFilter, setReportTypeFilter] = useState<'全部' | '门诊' | '住院'>('全部');
  const [categoryFilter, setCategoryFilter] = useState('全部');
  const [showModal, setShowModal] = useState(false);
  const [editingRule, setEditingRule] = useState<AnnotationRule | null>(null);
  const [formData, setFormData] = useState<AnnotationRule>(emptyRule());
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const cat of CATEGORIES) {
      counts[cat] = cat === '全部' ? rules.length : rules.filter(r => r.category === cat).length;
    }
    return counts;
  }, [rules]);

  const uniqueCategoryCount = useMemo(() => {
    const cats = new Set(rules.map(r => r.category));
    return cats.size;
  }, [rules]);

  const stats = useMemo(() => ({
    total: rules.length,
    categories: uniqueCategoryCount,
    referral: rules.filter(r => r.referralEnabled).length,
    push: rules.filter(r => r.wechatPushEnabled).length,
  }), [rules, uniqueCategoryCount]);

  const filtered = useMemo(() => {
    return rules
      .filter(r => {
        if (searchKeyword && !r.name.includes(searchKeyword) && !r.indicator.includes(searchKeyword)) return false;
        if (riskFilter !== '全部' && r.riskLevel !== riskFilter) return false;
        if (reportTypeFilter !== '全部' && r.reportType !== reportTypeFilter && r.reportType !== '全部') return false;
        if (categoryFilter !== '全部' && r.category !== categoryFilter) return false;
        return true;
      })
      .sort((a, b) => a.priority - b.priority);
  }, [rules, searchKeyword, riskFilter, reportTypeFilter, categoryFilter]);

  const openAdd = () => {
    setEditingRule(null);
    const maxPriority = rules.length > 0 ? Math.max(...rules.map(r => r.priority)) : 0;
    setFormData({ ...emptyRule(), priority: maxPriority + 1 });
    setShowModal(true);
  };

  const openEdit = (rule: AnnotationRule) => {
    setEditingRule(rule);
    setFormData({ ...rule });
    setShowModal(true);
  };

  const handleSave = () => {
    if (!formData.name.trim() || !formData.indicator.trim()) return;
    if (editingRule) {
      setRules(prev => prev.map(r => r.id === editingRule.id ? { ...formData, id: editingRule.id } : r));
    } else {
      const newRule: AnnotationRule = { ...formData, id: Date.now().toString() };
      setRules(prev => [...prev, newRule]);
    }
    setShowModal(false);
  };

  const handleDelete = (id: string) => {
    setRules(prev => prev.filter(r => r.id !== id));
  };

  const handleToggle = (id: string) => {
    setRules(prev => prev.map(r => r.id === id ? { ...r, enabled: !r.enabled } : r));
  };

  const handlePriorityChange = (id: string, direction: 'up' | 'down') => {
    setRules(prev => {
      const sorted = [...prev].sort((a, b) => a.priority - b.priority);
      const idx = sorted.findIndex(r => r.id === id);
      if (direction === 'up' && idx > 0) {
        const temp = sorted[idx].priority;
        sorted[idx].priority = sorted[idx - 1].priority;
        sorted[idx - 1].priority = temp;
      } else if (direction === 'down' && idx < sorted.length - 1) {
        const temp = sorted[idx].priority;
        sorted[idx].priority = sorted[idx + 1].priority;
        sorted[idx + 1].priority = temp;
      }
      return [...sorted];
    });
  };

  const handleBold = () => {
    const ta = messageRef.current;
    if (!ta) return;
    const start = ta.selectionStart;
    const end = ta.selectionEnd;
    const text = formData.message;
    if (start === end) return;
    const newText = text.slice(0, start) + '<b>' + text.slice(start, end) + '</b>' + text.slice(end);
    setFormData(prev => ({ ...prev, message: newText }));
  };

  const toggleCheckbox = (arr: string[], val: string) =>
    arr.includes(val) ? arr.filter(v => v !== val) : [...arr, val];

  const updateForm = (patch: Partial<AnnotationRule>) =>
    setFormData(prev => ({ ...prev, ...patch }));

  const statCards = [
    { label: '规则总数', value: stats.total, icon: FileText, color: 'text-[#1677FF]', bg: 'bg-blue-50' },
    { label: '分类数', value: stats.categories, icon: LayoutGrid, color: 'text-[#52C41A]', bg: 'bg-green-50' },
    { label: '转诊规则', value: stats.referral, icon: ArrowRightLeft, color: 'text-[#FAAD14]', bg: 'bg-amber-50' },
    { label: '推送规则', value: stats.push, icon: Bell, color: 'text-[#FF4D4F]', bg: 'bg-red-50' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-6 space-y-6">
      {/* Stat Cards */}
      <div className="grid grid-cols-4 gap-4">
        {statCards.map(c => (
          <div key={c.label} className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 flex items-center gap-4">
            <div className={`${c.bg} rounded-lg p-3`}>
              <c.icon className={`w-6 h-6 ${c.color}`} />
            </div>
            <div>
              <div className="text-2xl font-semibold text-slate-800">{c.value}</div>
              <div className="text-sm text-slate-500">{c.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => setCategoryFilter(cat)}
            className={`px-3 py-1.5 rounded-full text-sm font-medium transition ${
              categoryFilter === cat
                ? 'bg-[#1677FF] text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {cat}
            <span className={`ml-1.5 text-xs ${categoryFilter === cat ? 'text-white/80' : 'text-slate-400'}`}>
              {categoryCounts[cat]}
            </span>
          </button>
        ))}
      </div>

      {/* Search Bar */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 flex items-center gap-3">
        <div className="relative flex-1 max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            className="w-full pl-9 pr-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20 focus:border-[#1677FF]"
            placeholder="搜索规则名称或指标..."
            value={searchKeyword}
            onChange={e => setSearchKeyword(e.target.value)}
          />
        </div>
        <select
          className="text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20"
          value={riskFilter}
          onChange={e => setRiskFilter(e.target.value as typeof riskFilter)}
        >
          <option value="全部">风险等级: 全部</option>
          <option value="高">高</option>
          <option value="中">中</option>
          <option value="低">低</option>
        </select>
        <select
          className="text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20"
          value={reportTypeFilter}
          onChange={e => setReportTypeFilter(e.target.value as typeof reportTypeFilter)}
        >
          <option value="全部">报告类型: 全部</option>
          <option value="门诊">门诊</option>
          <option value="住院">住院</option>
        </select>
        <button
          onClick={openAdd}
          className="ml-auto flex items-center gap-1.5 bg-[#1677FF] hover:bg-[#1677FF]/90 text-white text-sm font-medium px-4 py-2 rounded-lg transition"
        >
          <Plus className="w-4 h-4" />
          新增规则
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-500">
                <th className="text-left px-4 py-3 font-medium w-20">优先级</th>
                <th className="text-left px-4 py-3 font-medium">规则名称</th>
                <th className="text-left px-4 py-3 font-medium w-28">分类</th>
                <th className="text-left px-4 py-3 font-medium">触发条件</th>
                <th className="text-left px-4 py-3 font-medium w-20">风险等级</th>
                <th className="text-left px-4 py-3 font-medium min-w-[200px]">提示语</th>
                <th className="text-left px-4 py-3 font-medium w-20">报告类型</th>
                <th className="text-center px-4 py-3 font-medium w-16">转诊</th>
                <th className="text-center px-4 py-3 font-medium w-16">推送</th>
                <th className="text-center px-4 py-3 font-medium w-16">启用</th>
                <th className="text-center px-4 py-3 font-medium w-24">操作</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(rule => {
                const catColor = categoryColorMap[rule.category];
                return (
                  <tr key={rule.id} className="border-b border-slate-100 hover:bg-slate-50 transition">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-0.5">
                        <span className="w-6 text-center font-medium text-slate-700">{rule.priority}</span>
                        <div className="flex flex-col">
                          <button onClick={() => handlePriorityChange(rule.id, 'up')} className="text-slate-400 hover:text-[#1677FF] p-0.5"><ChevronUp className="w-3.5 h-3.5" /></button>
                          <button onClick={() => handlePriorityChange(rule.id, 'down')} className="text-slate-400 hover:text-[#1677FF] p-0.5"><ChevronDown className="w-3.5 h-3.5" /></button>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 font-medium text-slate-800">{rule.name}</td>
                    <td className="px-4 py-3">
                      {catColor && (
                        <span className={`inline-block px-2 py-0.5 rounded text-xs font-medium border ${catColor.bg} ${catColor.text} ${catColor.border}`}>
                          {rule.category}
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-slate-600">
                      {rule.indicator} {rule.operator} {rule.threshold} {rule.unit}
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-block px-2 py-0.5 rounded text-xs font-medium ${riskColor(rule.riskLevel)}`}>{rule.riskLevel}</span>
                    </td>
                    <td className="px-4 py-3 text-slate-600 text-xs leading-relaxed">
                      <div dangerouslySetInnerHTML={{ __html: rule.message }} />
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-block px-2 py-0.5 rounded text-xs font-medium ${reportTypeBadge(rule.reportType)}`}>{rule.reportType}</span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      {rule.referralEnabled ? <Check className="w-4 h-4 text-[#52C41A] mx-auto" /> : <X className="w-4 h-4 text-slate-300 mx-auto" />}
                    </td>
                    <td className="px-4 py-3 text-center">
                      {rule.wechatPushEnabled ? <Check className="w-4 h-4 text-[#52C41A] mx-auto" /> : <X className="w-4 h-4 text-slate-300 mx-auto" />}
                    </td>
                    <td className="px-4 py-3 text-center">
                      <button
                        onClick={() => handleToggle(rule.id)}
                        className={`w-10 h-5 rounded-full transition relative ${rule.enabled ? 'bg-[#52C41A]' : 'bg-slate-300'}`}
                      >
                        <span className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${rule.enabled ? 'translate-x-5' : 'translate-x-0.5'}`} />
                      </button>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <div className="flex items-center justify-center gap-1">
                        <button onClick={() => openEdit(rule)} className="text-slate-400 hover:text-[#1677FF] p-1 rounded transition"><Pencil className="w-4 h-4" /></button>
                        <button onClick={() => handleDelete(rule.id)} className="text-slate-400 hover:text-[#FF4D4F] p-1 rounded transition"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr><td colSpan={11} className="text-center py-12 text-slate-400">暂无匹配规则</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl max-h-[85vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between rounded-t-xl">
              <h2 className="text-lg font-semibold text-slate-800">{editingRule ? '编辑规则' : '新增规则'}</h2>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600"><X className="w-5 h-5" /></button>
            </div>

            <div className="px-6 py-5 space-y-6">
              {/* 基本信息 */}
              <section>
                <h3 className="text-sm font-semibold text-slate-700 mb-3">基本信息</h3>
                <div className="grid grid-cols-2 gap-3 mb-3">
                  <div>
                    <label className="block text-xs text-slate-500 mb-1">规则名称</label>
                    <input className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20 focus:border-[#1677FF]" value={formData.name} onChange={e => updateForm({ name: e.target.value })} />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-500 mb-1">分类</label>
                    <select className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20" value={formData.category} onChange={e => updateForm({ category: e.target.value })}>
                      {CATEGORIES.filter(c => c !== '全部').map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs text-slate-500 mb-1">风险等级</label>
                    <select className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20" value={formData.riskLevel} onChange={e => updateForm({ riskLevel: e.target.value as AnnotationRule['riskLevel'] })}>
                      <option value="高">高</option>
                      <option value="中">中</option>
                      <option value="低">低</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs text-slate-500 mb-1">优先级</label>
                    <input type="number" min={1} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20" value={formData.priority} onChange={e => updateForm({ priority: Number(e.target.value) })} />
                  </div>
                </div>
              </section>

              {/* 触发条件 */}
              <section>
                <h3 className="text-sm font-semibold text-slate-700 mb-3">触发条件</h3>
                <div className="grid grid-cols-4 gap-3">
                  <div>
                    <label className="block text-xs text-slate-500 mb-1">指标</label>
                    <input className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20" value={formData.indicator} onChange={e => updateForm({ indicator: e.target.value })} />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-500 mb-1">运算符</label>
                    <select className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20" value={formData.operator} onChange={e => updateForm({ operator: e.target.value as AnnotationRule['operator'] })}>
                      <option value=">">&gt;</option>
                      <option value="<">&lt;</option>
                      <option value=">=">&gt;=</option>
                      <option value="<=">&lt;=</option>
                      <option value="范围">范围</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs text-slate-500 mb-1">阈值</label>
                    <input className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20" value={formData.threshold} onChange={e => updateForm({ threshold: e.target.value })} />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-500 mb-1">单位</label>
                    <input className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20" value={formData.unit} onChange={e => updateForm({ unit: e.target.value })} />
                  </div>
                </div>
              </section>

              {/* 提示语 */}
              <section>
                <h3 className="text-sm font-semibold text-slate-700 mb-3">提示语</h3>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <button onClick={handleBold} className="flex items-center gap-1 text-xs bg-slate-100 hover:bg-slate-200 text-slate-600 px-2.5 py-1.5 rounded transition">
                      <Bold className="w-3.5 h-3.5" />
                      B加粗
                    </button>
                    <span className="text-xs text-slate-400">选中文字后点击加粗</span>
                  </div>
                  <textarea
                    ref={messageRef}
                    className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20 focus:border-[#1677FF] min-h-[80px] resize-y"
                    value={formData.message}
                    onChange={e => updateForm({ message: e.target.value })}
                  />
                  <div className="border border-slate-200 rounded-lg p-3 bg-slate-50">
                    <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1.5">
                      <Eye className="w-3.5 h-3.5" />
                      预览
                    </div>
                    <div className="text-sm text-slate-700 leading-relaxed" dangerouslySetInnerHTML={{ __html: formData.message || '<span class="text-slate-300">暂无内容</span>' }} />
                  </div>
                </div>
              </section>

              {/* 报告类型 */}
              <section>
                <h3 className="text-sm font-semibold text-slate-700 mb-3">报告类型</h3>
                <div className="flex items-center gap-4">
                  {(['门诊', '住院', '全部'] as const).map(t => (
                    <label key={t} className="flex items-center gap-1.5 text-sm cursor-pointer">
                      <input type="radio" name="reportType" className="accent-[#1677FF]" checked={formData.reportType === t} onChange={() => updateForm({ reportType: t })} />
                      {t}
                    </label>
                  ))}
                </div>
              </section>

              {/* 转诊配置 */}
              <section>
                <div className="flex items-center gap-3 mb-3">
                  <h3 className="text-sm font-semibold text-slate-700">转诊配置</h3>
                  <button
                    onClick={() => updateForm({ referralEnabled: !formData.referralEnabled })}
                    className={`w-10 h-5 rounded-full transition relative ${formData.referralEnabled ? 'bg-[#52C41A]' : 'bg-slate-300'}`}
                  >
                    <span className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${formData.referralEnabled ? 'translate-x-5' : 'translate-x-0.5'}`} />
                  </button>
                </div>
                {formData.referralEnabled && (
                  <div className="space-y-3 pl-1">
                    <div>
                      <label className="block text-xs text-slate-500 mb-2">院区</label>
                      <div className="flex flex-wrap gap-3">
                        {CAMPUSES.map(c => (
                          <label key={c} className="flex items-center gap-1.5 text-sm cursor-pointer">
                            <input type="checkbox" className="accent-[#1677FF] rounded" checked={formData.referralCampuses.includes(c)} onChange={() => updateForm({ referralCampuses: toggleCheckbox(formData.referralCampuses, c) })} />
                            {c}
                          </label>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs text-slate-500 mb-2">科室</label>
                      <div className="flex flex-wrap gap-3">
                        {DEPTS.map(d => (
                          <label key={d} className="flex items-center gap-1.5 text-sm cursor-pointer">
                            <input type="checkbox" className="accent-[#1677FF] rounded" checked={formData.referralDepts.includes(d)} onChange={() => updateForm({ referralDepts: toggleCheckbox(formData.referralDepts, d) })} />
                            {d}
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </section>

              {/* 微信推送 */}
              <section>
                <div className="flex items-center gap-3 mb-3">
                  <h3 className="text-sm font-semibold text-slate-700">微信推送</h3>
                  <button
                    onClick={() => updateForm({ wechatPushEnabled: !formData.wechatPushEnabled })}
                    className={`w-10 h-5 rounded-full transition relative ${formData.wechatPushEnabled ? 'bg-[#52C41A]' : 'bg-slate-300'}`}
                  >
                    <span className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${formData.wechatPushEnabled ? 'translate-x-5' : 'translate-x-0.5'}`} />
                  </button>
                </div>
                {formData.wechatPushEnabled && (
                  <div className="flex items-center gap-4 pl-1">
                    {(['门诊', '住院', '全部'] as const).map(t => (
                      <label key={t} className="flex items-center gap-1.5 text-sm cursor-pointer">
                        <input type="radio" name="wechatPushReportType" className="accent-[#1677FF]" checked={formData.wechatPushReportType === t} onChange={() => updateForm({ wechatPushReportType: t })} />
                        {t}
                      </label>
                    ))}
                  </div>
                )}
              </section>
            </div>

            {/* Footer */}
            <div className="sticky bottom-0 bg-white border-t border-slate-200 px-6 py-4 flex justify-end gap-3 rounded-b-xl">
              <button onClick={() => setShowModal(false)} className="px-4 py-2 text-sm border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 transition">取消</button>
              <button onClick={handleSave} className="px-4 py-2 text-sm bg-[#1677FF] hover:bg-[#1677FF]/90 text-white rounded-lg font-medium transition">保存</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export { initialRules, type AnnotationRule };
