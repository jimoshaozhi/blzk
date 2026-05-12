'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useKnowledgeBases } from '@/lib/knowledge-bases';
import {
  BookOpen,
  Bot,
  ChevronDown,
  Clapperboard,
  Copy,
  Film,
  Globe,
  Layers3,
  Loader2,
  MoreHorizontal,
  Paperclip,
  Presentation,
  Send,
  Sparkles,
  User,
  X,
  ShoppingBag,
  Database,
} from 'lucide-react';

const TABS = ['职业教育文档', '技工院校文档'] as const;
type Tab = (typeof TABS)[number];

const QUICK_TAGS: Record<Tab, string[]> = {
  职业教育文档: ['教案', '教材', '工作页', '实训指导', '题库'],
  技工院校文档: ['校本转化', '课程标准', '学习任务', '考核方案', '工作页'],
};

// 每个标签对应的提示词模板：点击标签后自动填入输入框
const TAG_PROMPTS: Record<string, string> = {
  教案: `请按照职业教育教案规范，为【课程名称：___；章节/课题：___；课时：___课时；授课对象：___专业___年级】生成一份完整教案，包括以下要素：
1. 教学目标（知识目标、能力目标、素质目标，对接职业岗位能力要求）
2. 教学重点与难点（并说明突破策略）
3. 学情分析（结合专业背景与已有基础）
4. 教学方法与手段（项目式/任务驱动/情境教学等，体现"教学做一体"）
5. 教学资源准备（教材、数字资源、实训器材）
6. 教学过程设计（分"导入—新授—实践—评价—小结"环节，标注时间、教师活动、学生活动、设计意图）
7. 作业与拓展任务
8. 板书/课件设计思路
9. 教学反思要点`,

  教材: `请按照职业教育"活页式/工作手册式"教材编写规范，为【专业：___；课程：___；模块/项目：___】生成一章教材内容，包括：
1. 章节导语（引入职业情境与岗位任务）
2. 学习目标（知识/能力/素质三维目标，对接1+X证书或职业技能等级标准）
3. 知识链接（理论知识点讲解，图文并茂）
4. 任务实施（典型工作任务拆解：任务描述、实施步骤、操作要点、安全提示）
5. 案例分析（结合企业真实案例）
6. 思考与练习（含基础题、应用题、拓展题）
7. 学习评价（自评/互评/师评量表）
8. 知识拓展与课程思政融入点`,

  工作页: `请按照"任务驱动、学做一体"理念，为【课程：___；工作任务/项目：___；学时：___】设计一份学生工作页，包括：
1. 任务情境描述（源于企业真实工作场景）
2. 任务目标与要求
3. 任务准备清单（工具、材料、资料、安全防护）
4. 学习引导问题（若干个递进式思考题，引导学生主动学习）
5. 任务实施步骤表（步骤、操作要点、学生记录区、教师指导点）
6. 过程数据/现象记录表
7. 任务成果展示要求
8. 学习评价表（过程性评价+结果性评价，含6S管理、团队协作等）
9. 学习反思与改进建议
请以表格化、可填写的工作页样式呈现。`,

  实训指导: `请为【实训课程：___；实训项目：___；学时：___；设备/场景：___】编写一份实训指导书，包括：
1. 实训目的与目标（知识、技能、素养）
2. 实训原理/相关知识
3. 实训设备与器材清单（规格、数量）
4. 安全操作规程与风险防范（突出"安全第一"）
5. 实训任务与步骤（分步详解、关键操作图示说明）
6. 操作要点与常见错误及处理
7. 实训记录单与数据分析要求
8. 实训报告撰写要求
9. 评分标准（操作规范、结果质量、安全文明、团队协作等维度）`,

  题库: `请根据【课程：___；章节/知识点：___；难度分布：___；题量：___】生成一套结构化题库，要求：
1. 覆盖识记、理解、应用、分析四个认知层级
2. 题型包含：单选题、多选题、判断题、简答题、案例分析题、实操题
3. 每题给出：题干、选项（客观题）、参考答案、解析、对应知识点/能力点、难度等级
4. 注重职业情境与岗位任务融入，避免纯记忆题
5. 末尾汇总"知识点—题号—难度"双向细目表`,

  校本转化: `请将【国家/行业课程标准或教材：___】按技工院校"一体化课程"要求进行校本转化，为【专业：___；学校：___】产出：
1. 校本化背景分析（区域产业、校企合作、学情）
2. 典型工作任务与学习任务的对应关系
3. 一体化课程结构（模块/任务/学时分配）
4. 校本教学内容重组方案（删减、补充、重构的理由）
5. 校企共建资源清单
6. 教学实施建议与师资要求
7. 校本化评价方案`,

  课程标准: `请按照技工院校一体化课程标准编制规范，为【专业：___；课程名称：___；总学时：___】编写课程标准，包括：
1. 课程性质与定位（对接职业岗位群、职业资格等级）
2. 课程设计思路（工作过程系统化）
3. 课程目标（综合职业能力、专业能力、方法能力、社会能力）
4. 课程内容与要求（以学习任务为载体，列出任务名称、学习内容、学习目标、学时、载体/资源）
5. 教学实施建议（教学方法、场地、师资）
6. 学业评价（过程性+终结性+职业技能等级认定）
7. 课程资源开发与使用建议`,

  学习任务: `请按一体化课程理念，为【专业：___；课程：___；典型工作任务：___】设计一个学习任务，包括：
1. 学习任务描述（源于企业真实工作任务）
2. 学习目标（能力、知识、素养）
3. 工作情境与工作对象
4. 工作流程（资讯—计划—决策—实施—检查—评价 六步法）
5. 每一步的学生活动、教师活动、学习成果、所需资源
6. 学习任务书（发给学生使用的任务单）
7. 评价方案（含自评、互评、师评与企业评价维度）`,

  考核方案: `请为【课程/专业：___；学制/层次：___】设计一套考核方案，体现"多元评价、过程与结果并重"，包括：
1. 考核目的与依据（对接课程标准、职业技能等级标准）
2. 考核原则
3. 考核内容与权重（理论知识、实操技能、职业素养、过程表现）
4. 考核方式（笔试、实操、作品、答辩、企业评价等组合）
5. 考核组织实施流程（命题—审核—实施—阅卷—反馈）
6. 评分标准与评价量表（含具体观测点与分值）
7. 成绩构成与认定办法
8. 质量监控与持续改进机制`,

  课件PPT生成: `请为【课程：___；课题/章节：___；授课对象：___；课时：___分钟】生成一份课件PPT大纲，要求：
1. 封面页（课题、专业、授课教师、课时）
2. 学习目标页（知识/能力/素质三维目标）
3. 导入页（情境导入/问题导入，含引入素材建议）
4. 知识框架页（本节内容思维导图）
5. 核心知识点页（每页一个要点，配图示/动画/案例建议）
6. 课堂互动页（提问、讨论、小测，含题目与参考答案）
7. 实操/案例演示页（步骤拆解、要点标注）
8. 课堂小结页（知识梳理+重点强化）
9. 作业与拓展页
10. 结束页（思考题/预习任务/致谢）
每页请给出：页面标题、要点文字（不超过60字）、视觉元素建议（图表/图片/图标/动画）、设计风格建议（主题配色、字体）。`,

  微课视频制作: `请为【微课主题：___；目标学习者：___；时长：5-10分钟】设计一份微课视频脚本，包括：
1. 微课定位（知识点型/技能操作型/案例解析型）
2. 教学目标（聚焦单一知识点或技能点）
3. 选题分析（为何适合做成微课、重难点）
4. 脚本分镜表（镜头号、画面内容、解说词、字幕、时长、素材/拍摄建议、音效/BGM）
5. 开场白（15秒内吸引注意力）
6. 核心讲解结构（讲清楚"是什么—为什么—怎么做"）
7. 可视化呈现建议（实景拍摄/动画/录屏/图文结合）
8. 互动设计（弹题、暂停思考、二维码拓展）
9. 结尾与课后学习任务
10. 制作与后期注意事项（录音环境、字幕规范、片头片尾）`,

  MG动画制作: `请为【主题：___；目标受众：___；时长：___秒；用途：___（如课程导入/知识点讲解/安全规范宣传）】设计一份MG动画脚本与制作方案，包括：
1. 创意概述（核心信息、情感基调、风格定位：扁平/卡通/商务/科技等）
2. 角色/图形元素设定（人物、道具、场景的视觉符号）
3. 色彩与字体规范（主色、辅色、品牌调性）
4. 分镜脚本表（镜头号、画面描述、动画方式：位移/缩放/路径/变形、文字/旁白、时长、配乐/音效）
5. 关键帧示意（重点场景的构图建议）
6. 节奏设计（信息密度与呼吸节奏）
7. 配音建议（语气、语速、情绪）
8. 输出规格（分辨率、帧率、格式）
9. 制作工具建议（AE/万彩动画大师/剪映等）与协作流程`,

  更多资源: `请围绕【课程/专业：___；教学场景：___】推荐可用的数字化教学辅助资源与工具，输出：
1. 资源地图（按"课前—课中—课后"或"讲—练—评—管"维度分类）
2. 每类资源推荐3-5项，包含：名称、用途、适配环节、免费/付费、使用门槛、示例用法
3. 重点覆盖：国家智慧教育平台、专业教学资源库、虚拟仿真实训平台、AI出题/批改、课堂互动工具、微课录制工具、MG动画工具、VR/AR教学资源
4. 整合建议：如何与现有教案/教材/课堂教学融合
5. 教师能力进阶路径（从入门到熟练使用的学习建议）`,
};

// Agent / Skill 对应提示词：以 id 为 key
const AGENT_PROMPTS: Record<string, string> = {
  'course-writer': `你现在以"课程编写助手"的身份工作，专注职业教育教案/教材/工作页专业编写。请先与我确认以下信息再开始：
1. 专业大类与具体专业（如：装备制造 > 数控技术应用）
2. 课程名称与课程性质（公共基础/专业基础/专业核心/拓展）
3. 对接的职业技能等级标准/1+X证书/岗位
4. 目标学生特征（年级、学情、前序课程）
5. 需要产出的文档类型（教案/教材/工作页）与章节/项目范围
6. 总学时与单次课时
7. 需要融入的课程思政与素养要求
待我提供后，请按"工作过程系统化"思路输出结构化内容，并支持逐章节迭代。`,

  'exam-designer': `你现在以"考核设计助手"的身份工作，专注题库与考核方案的智能生成。请先确认：
1. 课程/专业及对应课程标准或职业技能等级标准
2. 考核目的（形成性/终结性/技能鉴定/竞赛选拔）
3. 知识点与能力点清单（或由你根据课程推断并与我确认）
4. 题型与题量分布、难度分布（识记/理解/应用/分析）
5. 时长与评分制度
6. 是否需要双向细目表与质量分析报告
请产出：考核方案总纲 + 题库（每题含题干、答案、解析、知识点、难度、题型）+ 评分标准与量表。`,

  'resource-finder': `你现在以"资源检索助手"的身份工作，为教学素材与案例智能推荐。请先确认：
1. 课程/专业、具体教学内容或任务情境
2. 教学环节（导入/新授/练习/评价/拓展）
3. 资源类型偏好（视频/图文/动画/虚拟仿真/真实案例/企业数据）
4. 可用平台与版权要求（免费/校内库/付费）
5. 学生层次与时长限制
请输出：结构化资源清单（名称、类型、来源/链接占位、内容摘要、适用环节、时长、使用建议），并给出"一句话融入教学"的用法说明。`,

  'standard-checker': `你现在以"标准校验助手"的身份工作，对教学文档进行课程标准合规性检查。请让我提供：
1. 待校验的文档（教案/教材/工作页/课程标准等）
2. 对标的权威文件（国家职教标准、专业教学标准、职业技能等级标准、1+X 证书标准等）
3. 校验重点（目标对接、内容覆盖、学时分配、评价方式、素养融入等）
请输出：
- 合规性总体评分与结论
- 逐条对标检查表（条目、原文定位、对标要求、是否达标、差距说明、修改建议）
- 高优先级整改清单与改写示例`,
};

const SKILL_PROMPTS: Record<string, string> = {
  'ppt-gen': `【技能：PPT课件生成】请基于以下大纲生成课件 PPT 结构化方案：
- 课程/课题：___
- 授课对象与课时：___
- 大纲/知识点清单：___
输出：
1. 页面总数与逻辑分段（导入/新授/互动/实践/小结/作业）
2. 每页：标题、要点文案（≤60字）、视觉建议（图表/图示/图片/动画）、备注（教师讲解要点）
3. 配色与字体风格建议、母版版式建议
4. 互动页设计（提问/投票/小测）`,

  'outline-gen': `【技能：教学大纲生成】请为【专业：___；课程：___；总学时：___；学期：___】生成教学大纲，包含：
1. 课程性质与定位（对接岗位、前后续课程）
2. 课程目标（知识/能力/素养三维，与职业标准对接）
3. 教学内容与学时分配表（模块/项目/任务、学时、重难点、对应目标）
4. 教学方法与组织形式
5. 教学资源与条件
6. 考核与评价方案
7. 参考教材与数字资源
8. 课程思政与素养融入点`,

  'quiz-gen': `【技能：题库生成】请根据【课程：___；知识点清单：___；难度分布：___；题量：___】自动出题，要求：
1. 题型覆盖：单选/多选/判断/填空/简答/案例分析/实操题
2. 每题字段：题干、选项（客观题）、标准答案、解析、所考知识点、难度等级（易/中/难）、认知层级（识记/理解/应用/分析）
3. 注重岗位情境与项目化表达，避免纯记忆题
4. 末尾汇总双向细目表（知识点×题号×难度×分值）`,

  'plan-gen': `【技能：教案生成】请生成完整教案，输入：
- 课程/课题：___
- 授课对象与课时：___
- 教材/依据：___
输出按以下结构：
1. 教学目标（知识/能力/素质，对接岗位能力）
2. 教学重难点与突破策略
3. 学情分析
4. 教学方法与手段
5. 教学资源准备
6. 教学过程（导入—新授—实践—评价—小结，含教师活动/学生活动/设计意图/时间）
7. 板书与课件设计要点
8. 作业与拓展
9. 教学反思预设`,

  'eval-gen': `【技能：评价方案设计】请为【课程/项目：___；评价对象：___】设计多维度评价体系，包含：
1. 评价理念与原则（多元、过程+结果、增值评价）
2. 评价维度（专业能力/方法能力/社会能力/职业素养/课程思政）
3. 评价主体（自评/互评/师评/企业评价）
4. 评价工具与量表（观察量表、作品评分表、答辩评分表、过程档案袋）
5. 权重分配与成绩合成
6. 反馈与改进机制（数据可视化、个性化学习建议）
7. 示例量规（至少给出2个维度的具体观测点与评分标准）`,
};

const DIGITAL_TOOLS = [
  {
    id: 'ppt',
    icon: <Presentation size={28} className="text-[#e05a8c]" />,
    bg: 'bg-[#fce8f1]',
    title: '课件PPT生成',
    desc: '基于大纲自动生成精美PPT，支持一键导出',
  },
  {
    id: 'micro',
    icon: <Film size={28} className="text-[#4a90d9]" />,
    bg: 'bg-[#e5effa]',
    title: '微课视频制作',
    desc: 'AI辅助微课视频制作流程',
  },
  {
    id: 'mg',
    icon: <Clapperboard size={28} className="text-[#e08030]" />,
    bg: 'bg-[#faeee0]',
    title: 'MG动画制作',
    desc: '专业MG动画制作工具',
  },
  {
    id: 'more',
    icon: <Layers3 size={28} className="text-[#36b8a8]" />,
    bg: 'bg-[#e0f5f2]',
    title: '更多资源',
    desc: '查看所有可用的数字化教学辅助工具。',
  },
];

const AGENT_LIST = [
  { id: 'course-writer', name: '课程编写助手', desc: '教案/教材/工作页专业编写' },
  { id: 'exam-designer', name: '考核设计助手', desc: '题库/考核方案智能生成' },
  { id: 'resource-finder', name: '资源检索助手', desc: '教学素材/案例智能推荐' },
  { id: 'standard-checker', name: '标准校验助手', desc: '课程标准合规性检查' },
];

const MODEL_LIST = [
  { id: 'deepseek-v4-flash', name: 'DeepSeek V4 Flash', desc: '最新快速模型' },
];

const SKILL_LIST = [
  { id: 'ppt-gen', name: 'PPT课件生成', desc: '基于大纲自动生成课件' },
  { id: 'outline-gen', name: '教学大纲生成', desc: '智能生成课程教学大纲' },
  { id: 'quiz-gen', name: '题库生成', desc: '根据知识点自动出题' },
  { id: 'plan-gen', name: '教案生成', desc: '生成完整教案文档' },
  { id: 'eval-gen', name: '评价方案设计', desc: '设计多维度评价体系' },
];

const KB_LIST = [
  { id: 'national-std', name: '国家职教标准库', desc: '教育部职业教育文件与标准' },
  { id: 'course-std', name: '课程标准库', desc: '各专业课程标准模板' },
  { id: 'teaching-case', name: '教学案例库', desc: '优秀教学案例与设计' },
  { id: 'industry-cert', name: '行业认证库', desc: '职业技能等级标准与认证' },
];
// 注：实际使用时请通过 useKnowledgeBases() 获取最新列表（与/education/knowledge-base 页面联动）。
// 保留 KB_LIST 仅作为首屏兜底默认值。

type DropdownId = 'agent' | 'model' | 'skill' | 'kb' | null;

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

// ── Inline formatter ─────────────────────────────────────────────────────────
function inlineFormat(raw: string): React.ReactNode {
  // Replace <br> / <br /> with a real line break token first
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

// ── Table renderer ────────────────────────────────────────────────────────────
function renderTable(rows: string[], key: number): React.ReactNode {
  const parsed = rows
    .map((r) => r.split('|').map((c) => c.trim()).filter((_, i, a) => i > 0 && i < a.length - 1));
  const [head, , ...body] = parsed; // row[1] is the separator line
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

// ── Main markdown renderer ────────────────────────────────────────────────────
function renderMarkdown(text: string) {
  const lines = text.split('\n');
  const elements: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Horizontal rule
    if (/^---+$/.test(line.trim())) {
      elements.push(<hr key={i} className="my-3 border-slate-200" />);
      i++;
      continue;
    }

    // Code block
    if (line.startsWith('```')) {
      const lang = line.slice(3).trim();
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].startsWith('```')) {
        codeLines.push(lines[i]);
        i++;
      }
      elements.push(
        <pre key={i} className="my-2 overflow-x-auto rounded-lg bg-slate-800 p-3 text-xs text-slate-100">
          {lang && <span className="mb-1 block text-[10px] text-slate-400">{lang}</span>}
          <code>{codeLines.join('\n')}</code>
        </pre>
      );
      i++;
      continue;
    }

    // Table (detect pipe-separated rows)
    if (line.includes('|') && lines[i + 1]?.match(/^\|?[\s|:-]+\|/)) {
      const tableRows: string[] = [];
      while (i < lines.length && lines[i].includes('|')) {
        tableRows.push(lines[i]);
        i++;
      }
      elements.push(renderTable(tableRows, i));
      continue;
    }

    // Heading
    const headingMatch = line.match(/^(#{1,4})\s+(.+)/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const cls =
        level === 1 ? 'text-base font-bold mt-4 mb-1 text-slate-900'
        : level === 2 ? 'text-sm font-bold mt-3 mb-1 text-slate-800'
        : 'text-sm font-semibold mt-2 text-slate-700';
      elements.push(<p key={i} className={cls}>{inlineFormat(headingMatch[2])}</p>);
      i++;
      continue;
    }

    // List item (unordered or ordered)
    if (/^(\s*)[-*]\s/.test(line) || /^(\s*)\d+\.\s/.test(line)) {
      const indent = (line.match(/^(\s*)/)?.[1].length ?? 0) > 0;
      const isOrdered = /^\s*\d+\./.test(line);
      const bullet = isOrdered ? line.match(/\d+/)![0] + '.' : '•';
      const content = line.replace(/^\s*[-*\d.]+\s/, '');
      elements.push(
        <div key={i} className={`flex gap-2 text-sm leading-relaxed ${indent ? 'ml-4' : ''}`}>
          <span className="mt-0.5 shrink-0 text-slate-400 select-none">{bullet}</span>
          <span>{inlineFormat(content)}</span>
        </div>
      );
      i++;
      continue;
    }

    // Empty line
    if (line.trim() === '') {
      elements.push(<div key={i} className="h-1.5" />);
      i++;
      continue;
    }

    // Normal paragraph
    elements.push(<p key={i} className="text-sm leading-relaxed text-slate-800">{inlineFormat(line)}</p>);
    i++;
  }

  return <>{elements}</>;
}

export default function CourseDevPage() {
  const [tab, setTab] = useState<Tab>('职业教育文档');
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [streaming, setStreaming] = useState(false);
  const [activeTools, setActiveTools] = useState(['skill', 'kb']);
  const [copied, setCopied] = useState<number | null>(null);
  const [openDropdown, setOpenDropdown] = useState<DropdownId>(null);
  const [selectedAgent, setSelectedAgent] = useState(AGENT_LIST[0]);
  const [selectedModel, setSelectedModel] = useState(MODEL_LIST[0]);
  const [selectedSkill, setSelectedSkill] = useState(SKILL_LIST[0]);
  const [selectedKb, setSelectedKb] = useState(KB_LIST[0]);
  const [activeTopic, setActiveTopic] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // 从共享 localStorage 获取知识库列表（与知识库维护页实时联动）
  const { list: kbList } = useKnowledgeBases();
  // 转换为下拉格式
  const kbOptions = useMemo(() => kbList.map(k => ({ id: k.id, name: k.name, desc: k.desc })), [kbList]);
  // 如果当前选中的 kb 被删除，回退到第一项
  const resolvedKb = useMemo(() => kbOptions.find(k => k.id === selectedKb.id) ?? kbOptions[0] ?? selectedKb, [kbOptions, selectedKb]);
  const toolbarRef = useRef<HTMLDivElement>(null);

  const removeTool = (id: string) => setActiveTools((prev) => prev.filter((t) => t !== id));
  const addTool = (id: string) => setActiveTools((prev) => prev.includes(id) ? prev : [...prev, id]);
  const toggleDropdown = (id: DropdownId) => setOpenDropdown(prev => prev === id ? null : id);

  // 选中主题：填入对应提示词并聚焦输入框；再次点击取消
  const selectTopic = (topic: string) => {
    if (activeTopic === topic) {
      setActiveTopic(null);
      return;
    }
    setActiveTopic(topic);
    applyPrompt(TAG_PROMPTS[topic]);
  };

  // 通用：写入提示词并把光标置顶
  const applyPrompt = (prompt?: string) => {
    if (!prompt) return;
    setInput(prompt);
    requestAnimationFrame(() => {
      textareaRef.current?.focus();
      textareaRef.current?.setSelectionRange(0, 0);
      textareaRef.current?.scrollTo({ top: 0 });
    });
  };

  // Close dropdown on outside click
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

    // Add empty assistant message
    setMessages((prev) => [...prev, { role: 'assistant', content: '' }]);

    try {
      const res = await fetch('/api/course-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tab,
          messages: newMessages.map((m) => ({ role: m.role, content: m.content })),
        }),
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
                copy[copy.length - 1] = {
                  ...copy[copy.length - 1],
                  content: copy[copy.length - 1].content + delta,
                };
                return copy;
              });
            }
          } catch {
            // skip malformed chunk
          }
        }
      }
    } catch (e) {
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

  const tags = QUICK_TAGS[tab];
  const hasConversation = messages.length > 0;

  return (
    <div className="flex min-h-screen flex-col bg-[#f5f7fb]">
      {/* Hero — hide when chat started */}
      {!hasConversation && (
        <div className="flex flex-col items-center pt-14 pb-6 px-4">
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">职业教育课程资源开发平台</h1>
          <p className="mt-2 text-sm text-slate-500">一句话让 Agent 帮你创作教学材料</p>
        </div>
      )}

      {/* Conversation */}
      {hasConversation && (
        <div className="mx-auto w-full max-w-3xl flex-1 px-4 pt-6 pb-2 space-y-4">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              {msg.role === 'assistant' && (
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1d67d9] text-white shadow-sm">
                  <Bot size={15} />
                </div>
              )}
              <div className={`group relative max-w-[85%] ${msg.role === 'user' ? 'order-1' : ''}`}>
                <div
                  className={`rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-[#1d67d9] text-white'
                      : 'bg-white border border-slate-200 text-slate-800 shadow-sm'
                  }`}
                >
                  {msg.role === 'assistant' ? (
                    msg.content
                      ? renderMarkdown(msg.content)
                      : <span className="flex items-center gap-1.5 text-slate-400"><Loader2 size={13} className="animate-spin" />正在生成...</span>
                  ) : (
                    msg.content
                  )}
                </div>
                {msg.role === 'assistant' && msg.content && (
                  <button
                    onClick={() => handleCopy(msg.content, idx)}
                    className="absolute -bottom-5 right-0 flex items-center gap-1 rounded-full bg-white border border-slate-200 px-2 py-0.5 text-[10px] text-slate-400 opacity-0 shadow-sm transition-opacity group-hover:opacity-100 hover:text-slate-600"
                  >
                    <Copy size={10} />
                    {copied === idx ? '已复制' : '复制'}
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
          {/* Tabs */}
          <div className="flex items-center gap-6 border-b border-slate-100 px-5 pt-4 pb-0">
            {TABS.map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`pb-3 text-sm font-medium transition-colors border-b-2 ${
                  tab === t
                    ? 'border-[#1d67d9] text-[#1d67d9]'
                    : 'border-transparent text-slate-500 hover:text-slate-700'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          {/* Tag chips */}
          <div className="flex flex-wrap gap-2 px-4 pt-3 pb-1">
            {tags.map((tag) => {
              const isActive = activeTopic === tag;
              return (
                <button
                  key={tag}
                  onClick={() => selectTopic(tag)}
                  className={`flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs transition-colors ${
                    isActive
                      ? 'border-[#1d67d9] bg-[#1d67d9] text-white shadow-sm'
                      : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-[#b8d2fb] hover:bg-[#edf4ff] hover:text-[#1d67d9]'
                  }`}
                >
                  <BookOpen size={12} />
                  {tag}
                  {isActive && <X size={10} className="ml-0.5" />}
                </button>
              );
            })}
            <button className="flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs text-slate-400 hover:bg-slate-100 transition-colors">
              <MoreHorizontal size={12} />
              更多
            </button>
          </div>

          {/* Textarea */}
          <div className="px-4 pt-2 pb-1">
            {activeTopic && (
              <div className="flex items-center gap-2 mb-2 px-3 py-2 rounded-lg bg-gradient-to-r from-[#edf4ff] to-[#f0f4ff] border border-[#c5d8f8]">
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#1d67d9] text-white text-xs font-medium shadow-sm">
                  <BookOpen size={12} />
                  {activeTopic}
                </div>
                <span className="text-xs text-[#1d67d9]">当前工作主题</span>
                <span className="text-[10px] text-slate-400 ml-auto">围绕该主题生成内容</span>
              </div>
            )}
            <textarea
              ref={textareaRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              rows={4}
              placeholder={activeTopic ? `描述你的${activeTopic}需求...（Enter 发送，Shift+Enter 换行）` : '描述你的教学需求，或点击上方标签快速开始...（Enter 发送，Shift+Enter 换行）'}
              className="w-full resize-none bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
            />
          </div>

          {/* Bottom toolbar */}
          <div className="flex items-center justify-between px-4 pb-3 pt-1" ref={toolbarRef}>
            <div className="flex flex-wrap items-center gap-2">
              {/* Agent Selector */}
              <div className="relative">
                <button
                  onClick={() => toggleDropdown('agent')}
                  className={`flex items-center gap-1 rounded-full border px-3 py-1.5 text-xs transition-colors ${openDropdown === 'agent' ? 'border-[#1d67d9] bg-[#edf4ff] text-[#1d67d9]' : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'}`}
                >
                  <Sparkles size={12} className="text-[#1d67d9]" />
                  {selectedAgent.name}
                  <ChevronDown size={11} className={`transition-transform ${openDropdown === 'agent' ? 'rotate-180' : ''} text-slate-400`} />
                </button>
                {openDropdown === 'agent' && (
                  <div className="absolute top-full left-0 mt-2 w-64 rounded-xl border border-slate-200 bg-white shadow-lg z-50 overflow-hidden">
                    <div className="px-3 py-2 border-b border-slate-100 text-[10px] font-medium text-slate-400 uppercase tracking-wider">选择 Agent</div>
                    {AGENT_LIST.map(a => (
                      <button key={a.id} onClick={() => { setSelectedAgent(a); setOpenDropdown(null); applyPrompt(AGENT_PROMPTS[a.id]); }}
                        className={`w-full text-left px-3 py-2.5 hover:bg-slate-50 transition-colors flex items-start gap-2 ${selectedAgent.id === a.id ? 'bg-[#edf4ff]' : ''}`}
                      >
                        <Sparkles size={13} className="text-[#1d67d9] mt-0.5 shrink-0" />
                        <div>
                          <p className={`text-xs font-medium ${selectedAgent.id === a.id ? 'text-[#1d67d9]' : 'text-slate-700'}`}>{a.name}</p>
                          <p className="text-[10px] text-slate-400 mt-0.5">{a.desc}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Model Selector */}
              <div className="relative">
                <button
                  onClick={() => toggleDropdown('model')}
                  className={`flex items-center gap-1 rounded-full border px-3 py-1.5 text-xs transition-colors ${openDropdown === 'model' ? 'border-[#1d67d9] bg-[#edf4ff] text-[#1d67d9]' : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'}`}
                >
                  <span className="text-[10px] text-slate-400">✳</span>
                  {selectedModel.name}
                  <ChevronDown size={11} className={`transition-transform ${openDropdown === 'model' ? 'rotate-180' : ''} text-slate-400`} />
                </button>
                {openDropdown === 'model' && (
                  <div className="absolute top-full left-0 mt-2 w-56 rounded-xl border border-slate-200 bg-white shadow-lg z-50 overflow-hidden">
                    <div className="px-3 py-2 border-b border-slate-100 text-[10px] font-medium text-slate-400 uppercase tracking-wider">选择模型</div>
                    {MODEL_LIST.map(m => (
                      <button key={m.id} onClick={() => { setSelectedModel(m); setOpenDropdown(null); }}
                        className={`w-full text-left px-3 py-2.5 hover:bg-slate-50 transition-colors ${selectedModel.id === m.id ? 'bg-[#edf4ff]' : ''}`}
                      >
                        <p className={`text-xs font-medium ${selectedModel.id === m.id ? 'text-[#1d67d9]' : 'text-slate-700'}`}>{m.name}</p>
                        <p className="text-[10px] text-slate-400 mt-0.5">{m.desc}</p>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Skill市场 */}
              {activeTools.includes('skill') && (
                <div className="relative">
                  <span className="flex items-center gap-1 rounded-full bg-[#e8f1fd] px-3 py-1.5 text-xs text-[#1d67d9]">
                    <button onClick={() => toggleDropdown('skill')} className="flex items-center gap-1 hover:text-[#1557ba]">
                      <ShoppingBag size={11} />
                      {selectedSkill.name}
                      <ChevronDown size={10} className={`transition-transform ${openDropdown === 'skill' ? 'rotate-180' : ''}`} />
                    </button>
                    <button onClick={() => removeTool('skill')} className="ml-1 hover:text-[#1557ba]"><X size={10} /></button>
                  </span>
                  {openDropdown === 'skill' && (
                    <div className="absolute top-full left-0 mt-2 w-56 rounded-xl border border-slate-200 bg-white shadow-lg z-50 overflow-hidden">
                      <div className="px-3 py-2 border-b border-slate-100 text-[10px] font-medium text-slate-400 uppercase tracking-wider">Skill 市场</div>
                      {SKILL_LIST.map(s => (
                        <button key={s.id} onClick={() => { setSelectedSkill(s); setOpenDropdown(null); applyPrompt(SKILL_PROMPTS[s.id]); }}
                          className={`w-full text-left px-3 py-2.5 hover:bg-slate-50 transition-colors flex items-start gap-2 ${selectedSkill.id === s.id ? 'bg-[#edf4ff]' : ''}`}
                        >
                          <ShoppingBag size={12} className="text-[#1d67d9] mt-0.5 shrink-0" />
                          <div>
                            <p className={`text-xs font-medium ${selectedSkill.id === s.id ? 'text-[#1d67d9]' : 'text-slate-700'}`}>{s.name}</p>
                            <p className="text-[10px] text-slate-400 mt-0.5">{s.desc}</p>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* 知识库 */}
              {activeTools.includes('kb') && (
                <div className="relative">
                  <span className="flex items-center gap-1 rounded-full bg-[#e8f1fd] px-3 py-1.5 text-xs text-[#1d67d9]">
                    <button onClick={() => toggleDropdown('kb')} className="flex items-center gap-1 hover:text-[#1557ba]">
                      <Database size={11} />
                      {resolvedKb?.name ?? '未选择'}
                      <ChevronDown size={10} className={`transition-transform ${openDropdown === 'kb' ? 'rotate-180' : ''}`} />
                    </button>
                    <button onClick={() => removeTool('kb')} className="ml-1 hover:text-[#1557ba]"><X size={10} /></button>
                  </span>
                  {openDropdown === 'kb' && (
                    <div className="absolute top-full left-0 mt-2 w-64 rounded-xl border border-slate-200 bg-white shadow-lg z-50 overflow-hidden">
                      <div className="flex items-center justify-between px-3 py-2 border-b border-slate-100 text-[10px] font-medium text-slate-400 uppercase tracking-wider">
                        <span>知识库（{kbOptions.length}）</span>
                        <Link href="/education/knowledge-base" className="text-[10px] text-[#1d67d9] hover:underline normal-case tracking-normal">维护 →</Link>
                      </div>
                      {kbOptions.length === 0 && (
                        <div className="px-3 py-4 text-center text-[11px] text-slate-400">
                          暂无知识库，
                          <Link href="/education/knowledge-base" className="text-[#1d67d9] hover:underline">前往添加</Link>
                        </div>
                      )}
                      {kbOptions.map(k => (
                        <button key={k.id} onClick={() => { setSelectedKb(k); setOpenDropdown(null); }}
                          className={`w-full text-left px-3 py-2.5 hover:bg-slate-50 transition-colors flex items-start gap-2 ${resolvedKb?.id === k.id ? 'bg-[#edf4ff]' : ''}`}
                        >
                          <Database size={12} className="text-[#1d67d9] mt-0.5 shrink-0" />
                          <div>
                            <p className={`text-xs font-medium ${resolvedKb?.id === k.id ? 'text-[#1d67d9]' : 'text-slate-700'}`}>{k.name}</p>
                            <p className="text-[10px] text-slate-400 mt-0.5">{k.desc}</p>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Add back removed tools */}
              {!activeTools.includes('skill') && (
                <button onClick={() => addTool('skill')} className="flex items-center gap-1 rounded-full border border-dashed border-slate-300 px-2.5 py-1.5 text-[10px] text-slate-400 hover:border-[#1d67d9] hover:text-[#1d67d9] transition-colors">
                  <ShoppingBag size={10} /> + Skill
                </button>
              )}
              {!activeTools.includes('kb') && (
                <button onClick={() => addTool('kb')} className="flex items-center gap-1 rounded-full border border-dashed border-slate-300 px-2.5 py-1.5 text-[10px] text-slate-400 hover:border-[#1d67d9] hover:text-[#1d67d9] transition-colors">
                  <Database size={10} /> + 知识库
                </button>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button className="text-slate-400 hover:text-slate-600 transition-colors">
                <Paperclip size={16} />
              </button>
              <button
                onClick={handleSend}
                disabled={!input.trim() || streaming}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1d67d9] text-white shadow-sm transition hover:bg-[#1557ba] disabled:cursor-not-allowed disabled:opacity-40"
              >
                {streaming ? <Loader2 size={14} className="animate-spin" /> : <Send size={14} />}
              </button>
            </div>
          </div>

          {/* Workspace bar */}
          <div className="flex items-center gap-3 border-t border-slate-100 px-4 py-2">
            {['4.Student work', 'Worktree', 'main'].map((label, i) => (
              <>
                {i > 0 && <span key={`sep-${i}`} className="text-slate-200">·</span>}
                <button key={label} className="flex items-center gap-1 text-[11px] text-slate-400 hover:text-slate-600 transition-colors">
                  {label}
                  <ChevronDown size={10} />
                </button>
              </>
            ))}
          </div>
        </div>

        {/* Digital tools — only show before conversation starts */}
        {!hasConversation && (
          <div className="mt-8">
            <h2 className="mb-3 text-sm font-medium text-slate-500">数字资源工具箱（独立应用）</h2>
            <div className="grid grid-cols-4 gap-3">
              {DIGITAL_TOOLS.map((tool) => {
                const isActive = activeTopic === tool.title;
                return (
                <button
                  key={tool.id}
                  onClick={() => selectTopic(tool.title)}
                  className={`flex flex-col items-start rounded-2xl border p-4 text-left shadow-sm transition-all ${
                    isActive
                      ? 'border-[#1d67d9] bg-[#edf4ff] shadow-md ring-2 ring-[#1d67d9]/20'
                      : 'border-slate-200 bg-white hover:border-[#b8d2fb] hover:shadow-md'
                  }`}
                >
                  <div className={`mb-3 flex h-12 w-12 items-center justify-center rounded-2xl ${tool.bg}`}>
                    {tool.icon}
                  </div>
                  <p className="text-sm font-semibold text-slate-800">{tool.title}</p>
                  <p className="mt-1 text-[11px] leading-relaxed text-slate-500">{tool.desc}</p>
                  {isActive && (
                    <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-[#1d67d9] px-2 py-0.5 text-[10px] text-white font-medium">
                      当前主题
                    </span>
                  )}
                </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
