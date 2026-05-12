'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  Bot, BookOpen, Brain, Briefcase, ChevronDown, Compass,
  Copy, Database, Eye, GraduationCap, Lightbulb, Loader2,
  MessageSquare, MoreHorizontal, Paperclip, PenLine, Send,
  Sparkles, Target, TrendingUp, User, X, BarChart3,
} from 'lucide-react';

// ── Module definitions ─────────────────────────────────────────────────────
type Module = 'self-awareness' | 'career-explore' | 'decision-planning' | 'job-preparation' | 'learning-growth' | 'career-vision';

interface SubTab {
  key: string;
  label: string;
  icon: React.ReactNode;
}

interface ModuleDef {
  label: string;
  color: string;
  bgColor: string;
  intro: string;
  subTabs: SubTab[];
  quickTags: string[];
  tagPrompts: Record<string, string>;
}

const MODULE_DEFS: Record<Module, ModuleDef> = {
  'self-awareness': {
    label: '深度自我认知',
    color: '#7C3AED',
    bgColor: 'bg-purple-100',
    intro: '通过"内观"探索兴趣、价值观、性格，结合"外察"分析行业趋势，精准定位自我。',
    subTabs: [
      { key: '内观探索', label: '内观探索', icon: <Eye size={13} /> },
      { key: '性格测评', label: '性格测评', icon: <Brain size={13} /> },
      { key: '行业洞察', label: '行业洞察', icon: <TrendingUp size={13} /> },
    ],
    quickTags: ['兴趣探索', '价值观排序', 'MBTI测评', '霍兰德测评', '行业趋势', '自我定位'],
    tagPrompts: {
      '兴趣探索': `请引导用户进行深度兴趣探索，使用"霍兰德职业兴趣理论"（R/I/A/S/E/C六型）帮其分析职业兴趣倾向，并给出对应的职业类型推荐。请先询问用户最喜欢做的事、最享受的活动，以及在哪些领域愿意无偿投入时间。`,
      '价值观排序': `请使用"职业价值观量表"引导用户梳理和排序职业价值观（如：收入待遇、工作稳定、社会声望、人际环境、自由独立、成长发展、生活方式、利他主义）。让用户选出最重要的5项，并说明理由。`,
      'MBTI测评': `请提供一套完整的MBTI 16型人格测评问卷（至少20道题），涵盖精力来源S/N、判断方式T/F、生活方式J/P等维度，并在用户"作答"后给出性格类型分析、主要优势、潜在弱点、职业适配建议。`,
      '霍兰德测评': `请提供霍兰德职业兴趣测评（R实用型、I研究型、A艺术型、S社会型、E企业型、C事务型），帮助用户识别兴趣类型并匹配对应职业代码（如RISA、IEC等组合）。`,
      '行业趋势': `请分析以下行业的趋势、薪酬水平、人才需求和职业发展路径，重点覆盖：人工智能、医疗信息化、数据分析、网络安全、云计算、物联网。若用户有特定专业背景，请针对性分析。`,
      '自我定位': `请根据用户的兴趣测评结果、价值观排序、行业洞察，输出一份完整的"自我定位报告"，包含：兴趣类型、价值观排序、性格倾向、推荐行业/职业方向、核心竞争力分析、能力差距与补足建议。`,
    },
  },
  'career-explore': {
    label: '智能职业探索',
    color: '#F59E0B',
    bgColor: 'bg-amber-100',
    intro: '基于专业、兴趣、能力，为用户推荐职业路径，输出"职业卡片"（岗位画像/薪资/技能/成长路径）。',
    subTabs: [
      { key: '岗位推荐', label: '岗位推荐', icon: <Target size={13} /> },
      { key: '技能图谱', label: '技能图谱', icon: <Compass size={13} /> },
      { key: '行业分析', label: '行业分析', icon: <BarChart3 size={13} /> },
    ],
    quickTags: ['推荐岗位', '薪资分析', '技能图谱', '成长路径', '行业报告', '匹配度评估'],
    tagPrompts: {
      '推荐岗位': `请根据用户的专业背景、兴趣方向和能力特长，推荐3-5个匹配的岗位方向。对于每个岗位，请输出：岗位名称、核心职责、所需技能、薪资区间（应届/1-3年/3-5年）、学历要求、发展天花板。`,
      '薪资分析': `请分析指定职业/岗位的薪酬体系，包括：入门薪资、中期薪资、高级薪资；一线城市 vs 二三线城市差异；不同行业（甲方/乙方/互联网）的薪资对比；涨薪路径和关键节点。`,
      '技能图谱': `请为目标职业/岗位生成"技能图谱"，包括：硬技能（工具、语言、证书）、软技能（沟通、协作、项目管理）、行业知识、进阶路径。每个技能标注：当前水平要求、学习难度、优先级（必须/重要/加分）。`,
      '成长路径': `请为目标职业设计"5年成长路径"，包含：阶段划分（入门/胜任/骨干/专家）、每个阶段的关键里程碑、所需技能树、认证/证书路径、典型企业/职位晋升路径、薪资变化趋势。`,
      '行业报告': `请输出一份目标行业/领域的深度分析报告，包含：市场规模、行业增速、政策环境、主要玩家、技术趋势、人才供需状况、薪酬水平、入行门槛、发展前景。`,
      '匹配度评估': `请根据用户提供的简历/背景信息，评估其与目标岗位的匹配度，输出：总分（0-100）、各项维度评分（学历/专业/技能/经验/证书）、差距分析、短期补足建议（3-6个月）、长期发展建议。`,
    },
  },
  'decision-planning': {
    label: '科学决策规划',
    color: '#059669',
    bgColor: 'bg-emerald-100',
    intro: '使用决策平衡单、SWOT、OKR等方法，帮助用户权衡利弊、制定可执行行动计划。',
    subTabs: [
      { key: '决策分析', label: '决策分析', icon: <BarChart3 size={13} /> },
      { key: '行动计划', label: '行动计划', icon: <Target size={13} /> },
      { key: '风险预案', label: '风险预案', icon: <Compass size={13} /> },
    ],
    quickTags: ['决策平衡单', 'SWOT分析', 'OKR制定', '行动计划', '风险对策', '里程碑'],
    tagPrompts: {
      '决策平衡单': `请引导用户使用"决策平衡单"工具，帮助其对某个职业/专业方向选择进行量化分析。请先询问用户需要对比的选项（通常2-3个），然后列出评估维度（发展前景、薪资水平、工作稳定、个人成长、人际环境等），让用户对每个选项在每个维度打分（1-10），最后计算加权总分给出建议。`,
      'SWOT分析': `请为用户进行指定职业方向或人生选择的SWOT分析（优势/劣势/机会/威胁）。请用户提供背景信息，然后输出一份完整的SWOT矩阵，并给出SO（优势+机会）、WO（劣势+机会）、ST（优势+威胁）、WT（劣势+威胁）组合策略建议。`,
      'OKR制定': `请帮用户针对年度/季度目标制定OKR（目标与关键结果）。请先引导用户明确要达成的核心目标，然后为其拆解出3-5个关键结果（KR），每个KR需满足SMART原则：具体、可衡量、有挑战性、上下对齐、有时限。`,
      '行动计划': `请将用户的决策转化为具体的、可执行的行动计划，包含：总体目标、阶段里程碑（3/6/12个月）、每周/每月具体任务清单、执行检查点、所需资源与支持、激励与约束机制。`,
      '风险对策': `请为用户的行动计划识别潜在风险（执行风险、外界风险、自身风险），并为每个风险制定预防措施和应对方案。使用"风险矩阵"格式：风险描述 + 发生概率 + 影响程度 + 应对策略。`,
      '里程碑': `请帮用户将一个大目标（如：转行成功、考取证书、晋升到某职位）拆解为3-5个里程碑节点，每个节点包含：目标描述、预计完成时间、完成标准、所需行动/资源、潜在障碍与解决方案。`,
    },
  },
  'job-preparation': {
    label: '求职实战武装',
    color: '#2563EB',
    bgColor: 'bg-blue-100',
    intro: '精通简历打造、面试准备、面试复盘、Offer谈判，面向应届生和职场新人。',
    subTabs: [
      { key: '简历打造', label: '简历打造', icon: <BookOpen size={13} /> },
      { key: '面试技巧', label: '面试技巧', icon: <MessageSquare size={13} /> },
      { key: '复盘总结', label: '复盘总结', icon: <Copy size={13} /> },
    ],
    quickTags: ['简历诊断', '面试技巧', 'STAR法则', '复盘模板', '话术范例', '检查清单'],
    tagPrompts: {
      '简历诊断': `请分析用户提供的简历（或根据背景信息），从以下维度进行诊断：结构清晰度、信息完整度、关键词匹配度、量化成果展示、措辞专业性、排版规范性。然后给出具体修改建议并给出修改后的示例段落。`,
      '面试技巧': `请针对目标岗位/行业，提供系统的面试准备方案，包括：常见问题清单（含高频问题TOP20）、每类问题的回答思路和示范答案、STAR法则的应用示例、必须准备的反问面试官的问题、肢体语言和着装建议。`,
      'STAR法则': `请详细讲解STAR法则（Situation-Task-Action-Result），并结合用户的目标岗位，提供5-8个STAR格式的面试故事范例，覆盖：团队协作、解决冲突、创新实践、项目管理、失败教训等维度。`,
      '复盘模板': `请提供一套面试复盘框架，每次面试后使用，包含：面试基本信息、表现评估（好/中/差各维度）、复盘问题（哪里做得好/哪里需要改/下次如何调整）、下一步行动计划。特别针对面试中暴露的知识盲区给出学习建议。`,
      '话术范例': `请针对以下场景提供标准话术范例：自我介绍（1分钟版/3分钟版）、离职原因回答、薪资谈判、优缺点描述、职业空白期解释、为什么选择我们公司、期望薪资回应、反问环节最佳提问。`,
      '检查清单': `请提供求职全流程的检查清单，覆盖：简历准备、笔试/测评、面试前准备、面试中、面试后跟进、Offer评估、签约注意事项，每个节点列出必做事项和加分项。`,
    },
  },
  'learning-growth': {
    label: '学习与成长',
    color: '#7C3AED',
    bgColor: 'bg-purple-100',
    intro: '量化学习能力、规划课程学习指数、记录测验成绩与心得，提供打卡模板和复盘框架。',
    subTabs: [
      { key: '学习指数', label: '学习指数', icon: <TrendingUp size={13} /> },
      { key: '课程笔记', label: '课程笔记', icon: <BookOpen size={13} /> },
      { key: '心得复盘', label: '心得复盘', icon: <Lightbulb size={13} /> },
    ],
    quickTags: ['学习规划', '课程笔记', '复盘模板', '打卡计划', '测验分析', '知识图谱'],
    tagPrompts: {
      '学习规划': `请根据用户的学习目标（如：转行/考证/考研/技能提升），制定一份"学习规划方案"，包含：目标拆解（周/月/季）、每日/每周学习时间分配、各阶段重点任务、学习资源推荐（书籍/课程/社区）、阶段性测评计划、进度追踪方法。`,
      '课程笔记': `请提供一套"高效课堂/课程笔记模板"，融合康奈尔笔记法+思维导图思路，帮助用户在听课/自学时系统性记录知识，包括：课前预习要点、课堂重点记录区、关键词提炼、课后总结与疑问、知识点关联图。`,
      '复盘模板': `请提供"学习复盘模板"，适用于每日/每周/每月的学习复盘，包含：今日/本周学习内容回顾、完成度评估、收获与困惑、明日/下周改进计划、知识点查漏补缺清单。同时提供"知识遗忘曲线"复习计划建议。`,
      '打卡计划': `请帮用户设计"21天/30天/100天打卡计划"，用于培养学习习惯（如：刷题打卡、英语学习、每日一题、技术博客），包含：打卡目标、打卡规则、激励与惩罚机制、打卡进度可视化方案、打卡中断后的补救策略。`,
      '测验分析': `请针对用户的测验/考试成绩进行分析，提供：知识点掌握度热力图（强/中/弱）、错题归类分析（粗心/概念不清/应用不当）、针对性练习推荐、学习资源补足建议、提分路径规划。`,
      '知识图谱': `请为指定课程/专业/知识领域生成"知识图谱"，以可视化方式展示知识点之间的层级关系和前置依赖，帮助用户理解学习的"路径"——哪些知识必须先学，哪些可以并行学，学完后能做什么。`,
    },
  },
  'career-vision': {
    label: '完满生涯愿景',
    color: '#DB2777',
    bgColor: 'bg-pink-100',
    intro: '书写生涯畅想、发现热爱与擅长、沉淀能力自证故事，使用Ikigai、Hedgehog等框架引导。',
    subTabs: [
      { key: '愿景书写', label: '愿景书写', icon: <PenLine size={13} /> },
      { key: '热爱探索', label: '热爱探索', icon: <Sparkles size={13} /> },
      { key: '能力证明', label: '能力证明', icon: <GraduationCap size={13} /> },
    ],
    quickTags: ['生涯畅想', 'Ikigai分析', '能力自证', '5年规划', '里程碑', '自我画像'],
    tagPrompts: {
      '生涯畅想': `请引导用户进行"生涯畅想"练习，请用户假想5年/10年后理想的一天，描述：工作场景、身边的人、生活状态、内心感受。然后引导其提炼核心关键词（使命、价值、角色），写出3句话的"生涯宣言"。最后基于宣言倒推当前应做什么。`,
      'Ikigai分析': `请使用"Ikigai人生定位框架"（热爱/擅长/可付费/世界需要）引导用户深度探索：请依次分析——你热爱的是什么？你擅长的是什么？世界需要的是什么？你能靠什么谋生？找到四个圆圈的交汇点，即为你的人生方向。并给出具体的探索问题清单。`,
      '能力自证': `请帮用户建立"能力自证档案"，梳理过往经历中能证明其核心能力的真实案例（学业成就、竞赛获奖、项目经验、实习经历、社会实践），每个案例用"成就故事"格式描述：背景+目标+行动+结果+数据+反思。`,
      '5年规划': `请引导用户制定"5年职业愿景规划"，包含：目标职业/角色、每年关键里程碑、所需能力树、所需资源与路径、风险与备选方案。请使用倒推法——从5年后目标倒推到当前第一步应该做什么。`,
      '里程碑': `请帮用户将长远的生涯愿景拆解为3-5个关键里程碑（如：毕业/入职/晋升/转型/创业），每个里程碑包含：目标描述、验收标准、所需时间、所需能力、所需资源、潜在风险。`,
      '自我画像': `请为用户生成一份完整的"职业自我画像报告"，包含：性格画像（MBTI等）、兴趣图谱、价值观分布、能力优势分析、能力短板与补足路径、理想工作环境、最佳成长路径、外部机会地图。建议结合用户提供的背景信息综合分析。`,
    },
  },
};

const AGENT_LIST = [
  { id: 'advisor', name: '生涯顾问', desc: '深度引导自我认知与规划' },
  { id: 'explorer', name: '职业探索师', desc: '推荐职业路径与技能' },
  { id: 'coach', name: '决策教练', desc: '辅助科学决策与OKR' },
  { id: 'mentor', name: '求职导师', desc: '简历面试Offer全流程' },
];

const MODEL_LIST = [
  { id: 'deepseek-v4-flash', name: 'DeepSeek V4 Flash', desc: '最新快速模型' },
];

type DropdownId = 'agent' | 'model' | 'tab' | null;

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

function inlineFormat(raw: string): React.ReactNode {
  const text = raw.replace(/<br\s*\/?>/gi, '\n');
  const segments = text.split('\n');
  return segments.map((seg, si) => (
    <span key={si}>
      {si > 0 && <br />}
      {seg.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).map((part, idx) => {
        if (part.startsWith('**') && part.endsWith('**'))
          return <strong key={idx}>{part.slice(2, -2)}</strong>;
        if (part.startsWith('`') && part.endsWith('`'))
          return <code key={idx} className="rounded bg-slate-100 px-1 py-0.5 text-xs font-mono text-[#c7254e]">{part.slice(1, -1)}</code>;
        return part;
      })}
    </span>
  ));
}

function renderTable(rows: string[], key: number): React.ReactNode {
  const parsed = rows.map((r) => r.split('|').map((c) => c.trim()).filter((_, i, a) => i > 0 && i < a.length - 1));
  const [head, , ...body] = parsed;
  return (
    <div key={key} className="my-3 overflow-x-auto rounded-xl border border-slate-200">
      <table className="w-full text-xs">
        <thead className="bg-slate-50 text-slate-600">
          <tr>{head?.map((cell, ci) => <th key={ci} className="px-3 py-2 text-left font-semibold">{inlineFormat(cell)}</th>)}</tr>
        </thead>
        <tbody>
          {body.map((row, ri) => (
            <tr key={ri} className={ri % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'}>
              {row.map((cell, ci) => <td key={ci} className="px-3 py-2 align-top leading-relaxed text-slate-700">{inlineFormat(cell)}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function renderMarkdown(text: string) {
  const lines = text.split('\n');
  const elements: React.ReactNode[] = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (/^---+$/.test(line.trim())) {
      elements.push(<hr key={i} className="my-3 border-slate-200" />);
      i++; continue;
    }
    if (line.startsWith('```')) {
      const lang = line.slice(3).trim();
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].startsWith('```')) {
        codeLines.push(lines[i]);
        i++;
      }
      elements.push(<pre key={i} className="my-2 overflow-x-auto rounded-lg bg-slate-800 p-3 text-xs text-slate-100"><code>{codeLines.join('\n')}</code></pre>);
      i++; continue;
    }
    if (line.includes('|') && lines[i + 1]?.match(/^\|?[\s|:-]+\|/)) {
      const tableRows: string[] = [];
      while (i < lines.length && lines[i].includes('|')) {
        tableRows.push(lines[i]);
        i++;
      }
      elements.push(renderTable(tableRows, i));
      continue;
    }
    const headingMatch = line.match(/^(#{1,4})\s+(.+)/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const cls = level === 1 ? 'text-base font-bold mt-4 mb-1 text-slate-900'
        : level === 2 ? 'text-sm font-bold mt-3 mb-1 text-slate-800'
        : 'text-sm font-semibold mt-2 text-slate-700';
      elements.push(<p key={i} className={cls}>{inlineFormat(headingMatch[2])}</p>);
      i++; continue;
    }
    if (/^(\s*)[-*]\s/.test(line) || /^(\s*)\d+\.\s/.test(line)) {
      const indent = (line.match(/^(\s*)/)?.[1].length ?? 0) > 0;
      const isOrdered = /^\s*\d+\./.test(line);
      const bullet = isOrdered ? line.match(/\d+/)![0] + '.' : '•';
      const content = line.replace(/^\s*[-*\d.]+\s/, '');
      elements.push(<div key={i} className={`flex gap-2 text-sm leading-relaxed ${indent ? 'ml-4' : ''}`}><span className="mt-0.5 shrink-0 text-slate-400 select-none">{bullet}</span><span>{inlineFormat(content)}</span></div>);
      i++; continue;
    }
    if (line.trim() === '') {
      elements.push(<div key={i} className="h-1.5" />);
      i++; continue;
    }
    elements.push(<p key={i} className="text-sm leading-relaxed text-slate-800">{inlineFormat(line)}</p>);
    i++;
  }
  return <>{elements}</>;
}

// ── Main component ──────────────────────────────────────────────────────────
interface Props {
  module: Module;
}

export default function PlanningChat({ module }: Props) {
  const def = MODULE_DEFS[module];
  const [activeTab, setActiveTab] = useState(def.subTabs[0].key);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [streaming, setStreaming] = useState(false);
  const [copied, setCopied] = useState<number | null>(null);
  const [openDropdown, setOpenDropdown] = useState<DropdownId>(null);
  const [selectedAgent, setSelectedAgent] = useState(AGENT_LIST[0]);
  const [selectedModel, setSelectedModel] = useState(MODEL_LIST[0]);
  const [activeTopic, setActiveTopic] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const toolbarRef = useRef<HTMLDivElement>(null);

  const selectTopic = (topic: string) => {
    if (activeTopic === topic) { setActiveTopic(null); return; }
    setActiveTopic(topic);
    const prompt = def.tagPrompts[topic];
    if (prompt) {
      setInput(prompt);
      requestAnimationFrame(() => {
        textareaRef.current?.focus();
        textareaRef.current?.setSelectionRange(0, 0);
        textareaRef.current?.scrollTo({ top: 0 });
      });
    }
  };

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (toolbarRef.current && !toolbarRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, streaming]);

  const handleSend = async () => {
    const text = input.trim();
    if (!text || streaming) return;
    const newMessages: Message[] = [...messages, { role: 'user', content: text }];
    setMessages(newMessages);
    setInput('');
    setStreaming(true);
    setMessages((prev) => [...prev, { role: 'assistant', content: '' }]);

    try {
      const res = await fetch('/api/planning-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ module, tab: activeTab, messages: newMessages.map((m) => ({ role: m.role, content: m.content })) }),
      });
      if (!res.ok) throw new Error(await res.text());
      const reader = res.body!.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() ?? '';
        for (const line of lines) {
          if (!line.startsWith('data: ')) continue;
          const data = line.slice(6).trim();
          if (data === '[DONE]') continue;
          try {
            const json = JSON.parse(data);
            const delta = json.choices?.[0]?.delta?.content ?? '';
            if (delta) {
              setMessages((prev) => {
                const copy = [...prev];
                copy[copy.length - 1] = { ...copy[copy.length - 1], content: copy[copy.length - 1].content + delta };
                return copy;
              });
            }
          } catch { /* skip malformed chunk */ }
        }
      }
    } catch {
      setMessages((prev) => {
        const copy = [...prev];
        copy[copy.length - 1] = { role: 'assistant', content: '请求失败，请检查网络或 API Key。' };
        return copy;
      });
    } finally {
      setStreaming(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleCopy = (text: string, idx: number) => {
    navigator.clipboard.writeText(text);
    setCopied(idx);
    setTimeout(() => setCopied(null), 1500);
  };

  const hasConversation = messages.length > 0;

  return (
    <div className="flex min-h-screen flex-col bg-[#f5f7fb]">
      {/* Hero */}
      {!hasConversation && (
        <div className="flex flex-col items-center pt-12 pb-6 px-4">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl shadow-lg" style={{ background: def.color + '20' }}>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl" style={{ background: def.color }}>
              <Brain size={20} className="text-white" />
            </div>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">{def.label}</h1>
          <p className="mt-2 text-sm text-slate-500 max-w-md text-center">{def.intro}</p>
        </div>
      )}

      {/* Conversation */}
      {hasConversation && (
        <div className="mx-auto w-full max-w-3xl flex-1 px-4 pt-6 pb-2 space-y-4">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              {msg.role === 'assistant' && (
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white shadow-sm" style={{ background: def.color }}>
                  <Bot size={15} />
                </div>
              )}
              <div className={`group relative max-w-[85%] ${msg.role === 'user' ? 'order-1' : ''}`}>
                <div className={`rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                  msg.role === 'user' ? 'text-white' : 'bg-white border border-slate-200 text-slate-800 shadow-sm'
                }`} style={msg.role === 'user' ? { background: def.color } : undefined}>
                  {msg.role === 'assistant' ? (
                    msg.content ? renderMarkdown(msg.content)
                    : <span className="flex items-center gap-1.5 text-slate-400"><Loader2 size={13} className="animate-spin" />正在生成...</span>
                  ) : msg.content}
                </div>
                {msg.role === 'assistant' && msg.content && (
                  <button onClick={() => handleCopy(msg.content, idx)}
                    className="absolute -bottom-5 right-0 flex items-center gap-1 rounded-full bg-white border border-slate-200 px-2 py-0.5 text-[10px] text-slate-400 opacity-0 shadow-sm transition-opacity group-hover:opacity-100 hover:text-slate-600">
                    <Copy size={10} />{copied === idx ? '已复制' : '复制'}
                  </button>
                )}
              </div>
              {msg.role === 'user' && (
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-200 text-slate-600">
                  <User size={15} />
                </div>
              )}
            </div>
          ))}
          <div ref={bottomRef} />
        </div>
      )}

      {/* Input box */}
      <div className={`mx-auto w-full max-w-3xl px-4 ${hasConversation ? 'sticky bottom-0 pb-4 pt-2 bg-gradient-to-t from-[#f5f7fb] via-[#f5f7fb]' : 'pb-6'}`}>
        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-visible">
          {/* Sub tabs */}
          <div className="flex items-center gap-6 border-b border-slate-100 px-5 pt-4 pb-0">
            {def.subTabs.map((t) => (
              <button key={t.key} onClick={() => setActiveTab(t.key)}
                className="pb-3 text-sm font-medium transition-colors border-b-2"
                style={activeTab === t.key ? { color: def.color, borderBottomColor: def.color } : { color: '#6B7280' }}
              >
                <span className="flex items-center gap-1.5">
                  <span style={{ color: activeTab === t.key ? def.color : '#9CA3AF' }}>{t.icon}</span>
                  {t.label}
                </span>
              </button>
            ))}
          </div>

          {/* Quick tag chips */}
          <div className="flex flex-wrap gap-2 px-4 pt-3 pb-1">
            {def.quickTags.map((tag) => {
              const isActive = activeTopic === tag;
              return (
                <button key={tag} onClick={() => selectTopic(tag)}
                  className={`flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs transition-colors ${
                    isActive ? 'text-white shadow-sm' : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300 hover:bg-slate-100'
                  }`}
                  style={isActive ? { background: def.color, borderColor: def.color } : undefined}
                >
                  <BookOpen size={12} />
                  {tag}
                  {isActive && <X size={10} className="ml-0.5" />}
                </button>
              );
            })}
          </div>

          {/* Textarea */}
          <div className="px-4 pt-2 pb-1">
            {activeTopic && (
              <div className="mb-2 flex items-center gap-2 rounded-lg border px-3 py-2" style={{ background: def.color + '10', borderColor: def.color + '30' }}>
                <div className="flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium text-white shadow-sm" style={{ background: def.color }}>
                  <BookOpen size={12} />
                  {activeTopic}
                </div>
                <span className="text-xs" style={{ color: def.color }}>当前工作视角</span>
              </div>
            )}
            <textarea ref={textareaRef} value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={handleKeyDown}
              rows={4} placeholder="描述你的需求，或点击上方标签快速开始...（Enter 发送，Shift+Enter 换行）"
              className="w-full resize-none bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400" />
          </div>

          {/* Bottom toolbar */}
          <div className="flex items-center justify-between px-4 pb-3 pt-1" ref={toolbarRef}>
            <div className="flex flex-wrap items-center gap-2">
              {/* Agent Selector */}
              <div className="relative">
                <button onClick={() => setOpenDropdown(prev => prev === 'agent' ? null : 'agent')}
                  className={`flex items-center gap-1 rounded-full border px-3 py-1.5 text-xs transition-colors ${openDropdown === 'agent' ? '' : ''}`}
                  style={openDropdown === 'agent' ? { borderColor: def.color, background: def.color + '10', color: def.color } : { borderColor: '#E5E7EB', background: '#F9FAFB', color: '#4B5563' }}>
                  <Sparkles size={12} style={{ color: def.color }} />
                  {selectedAgent.name}
                  <ChevronDown size={11} className={`transition-transform ${openDropdown === 'agent' ? 'rotate-180' : ''}`} style={{ color: '#9CA3AF' }} />
                </button>
                {openDropdown === 'agent' && (
                  <div className="absolute top-full left-0 mt-2 w-60 rounded-xl border border-slate-200 bg-white shadow-lg z-50 overflow-hidden">
                    <div className="px-3 py-2 border-b border-slate-100 text-[10px] font-medium text-slate-400 uppercase tracking-wider">选择 Agent</div>
                    {AGENT_LIST.map(a => (
                      <button key={a.id} onClick={() => { setSelectedAgent(a); setOpenDropdown(null); }}
                        className={`w-full text-left px-3 py-2.5 hover:bg-slate-50 transition-colors flex items-start gap-2 ${selectedAgent.id === a.id ? 'bg-slate-50' : ''}`}>
                        <Sparkles size={13} className="mt-0.5 shrink-0" style={{ color: def.color }} />
                        <div>
                          <p className={`text-xs font-medium ${selectedAgent.id === a.id ? '' : ''}`} style={selectedAgent.id === a.id ? { color: def.color } : { color: '#374151' }}>{a.name}</p>
                          <p className="text-[10px] text-slate-400 mt-0.5">{a.desc}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Model Selector */}
              <div className="relative">
                <button onClick={() => setOpenDropdown(prev => prev === 'model' ? null : 'model')}
                  className="flex items-center gap-1 rounded-full border px-3 py-1.5 text-xs transition-colors"
                  style={openDropdown === 'model' ? { borderColor: def.color, background: def.color + '10', color: def.color } : { borderColor: '#E5E7EB', background: '#F9FAFB', color: '#4B5563' }}>
                  <span className="text-[10px]" style={{ color: '#9CA3AF' }}>✳</span>
                  {selectedModel.name}
                  <ChevronDown size={11} className={`transition-transform ${openDropdown === 'model' ? 'rotate-180' : ''}`} style={{ color: '#9CA3AF' }} />
                </button>
                {openDropdown === 'model' && (
                  <div className="absolute top-full left-0 mt-2 w-56 rounded-xl border border-slate-200 bg-white shadow-lg z-50 overflow-hidden">
                    <div className="px-3 py-2 border-b border-slate-100 text-[10px] font-medium text-slate-400 uppercase tracking-wider">选择模型</div>
                    {MODEL_LIST.map(m => (
                      <button key={m.id} onClick={() => { setSelectedModel(m); setOpenDropdown(null); }}
                        className={`w-full text-left px-3 py-2.5 hover:bg-slate-50 transition-colors ${selectedModel.id === m.id ? 'bg-slate-50' : ''}`}>
                        <p className="text-xs font-medium" style={selectedModel.id === m.id ? { color: def.color } : { color: '#374151' }}>{m.name}</p>
                        <p className="text-[10px] text-slate-400 mt-0.5">{m.desc}</p>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button className="text-slate-400 hover:text-slate-600 transition-colors"><Paperclip size={16} /></button>
              <button onClick={handleSend} disabled={!input.trim() || streaming}
                className="flex h-8 w-8 items-center justify-center rounded-full text-white shadow-sm transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
                style={{ background: def.color }}>
                {streaming ? <Loader2 size={14} className="animate-spin" /> : <Send size={14} />}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}