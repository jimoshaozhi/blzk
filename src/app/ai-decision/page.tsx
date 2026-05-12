'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Bot,
  ChevronDown,
  Copy,
  Database,
  FileAudio,
  FileText,
  Globe,
  Handshake,
  Loader2,
  MessageSquare,
  MoreHorizontal,
  Paperclip,
  Send,
  Shield,
  ShoppingBag,
  Sparkles,
  Trash2,
  Users,
  X,
  AlertTriangle,
  CheckCircle,
  GitBranch,
} from 'lucide-react';
import { useKnowledgeBases, type KnowledgeBase } from '@/lib/knowledge-bases';
import {
  TABS,
  QUICK_TAGS,
  type Tab,
  type DecisionConfig,
  loadDecisionConfig,
} from '@/lib/ai-decision-config';

const TAG_PROMPTS: Record<string, string> = {
  会议摘要生成: `请根据以下会议内容，生成一份结构化摘要报告：
1. 会议基本信息（主题、时间、参会人员）
2. 核心议题与讨论要点
3. 各方观点与分歧共识
4. 形成的决议与下一步行动
5. 会议效果评估

请以简洁清晰的格式输出，适合快速阅读和存档。`,

  关键议题提炼: `请从以下会议内容中提炼关键议题：
1. 列出本次会议讨论的核心议题
2. 每个议题的讨论深度与分歧程度
3. 议题之间的关联性与优先级
4. 未充分讨论但重要的潜在议题
5. 建议的后续讨论方向`,

  讨论要点整理: `请整理以下会议中的讨论要点：
1. 每个议题下的支持观点（理由与依据）
2. 每个议题下的反对观点（顾虑与风险）
3. 中立/折中观点
4. 会议中达成的一致点
5. 需要进一步决策的事项`,

  会议录音转写: `请将以下会议录音内容转写为文字稿：
1. 发言人识别与标注
2. 按时间顺序整理会议内容
3. 标注关键发言与决议
4. 保留重要的讨论细节
5. 标注需要跟进的事项`,

  纪要格式导出: `请将以下会议内容整理为标准会议纪要格式：
1. 会议基本信息（时间/地点/参会人/主持人）
2. 会议议程
3. 讨论内容摘要
4. 决议清单
5. 行动项清单（含负责人与时限）
6. 下次会议安排`,

  决议事项提取: `请从以下会议内容中提取所有决议事项：
1. 决议内容（原文引用+简化表述）
2. 决议依据（会议中引用的数据/报告/案例）
3. 决议的执行主体与责任人
4. 决议的预期效果与衡量指标
5. 决议的优先级与紧迫程度`,

  决策依据识别: `请识别以下会议决策的依据：
1. 决策所基于的数据与报告
2. 决策所参考的行业案例
3. 各方共识的基础
4. 决策的风险假设
5. 需要进一步验证的信息`,

  责任人确认: `请从会议内容中确认各项决议的责任人：
1. 列出每项决议的责任人
2. 配合部门与协助人员
3. 责任人的承诺与表态
4. 责任人的权限与资源支持
5. 汇报关系与沟通机制`,

  决议优先级排序: `请对以下会议决议进行优先级排序：
1. 紧急且重要的决议
2. 重要但不紧急的决议
3. 紧急但不重要的决议
4. 一般性决议
5. 建议搁置的决议及理由`,

  决议执行标记: `请为以下决议制定执行标记：
1. 分解为具体可执行的任务
2. 标注每个任务的验收标准
3. 设定里程碑与检查点
4. 建立执行状态跟踪机制
5. 预设风险预案`,

  行动项分解: `请将以下会议决议分解为可执行行动项：
1. 分解为具体可执行任务
2. 为每个任务指定责任人与配合人
3. 标注任务间的依赖关系
4. 设定完成时限与验收标准
5. 给出执行优先级建议`,

  任务进度跟踪: `请生成以下行动项的进度跟踪报告：
1. 整体完成进度（百分比与关键指标）
2. 各任务完成率排名
3. 执行偏差分析（提前/延期/障碍）
4. 风险与问题清单
5. 下一步行动建议`,

  执行障碍识别: `请识别以下任务执行中的障碍：
1. 已出现的执行障碍（资源/技术/流程/人员）
2. 潜在即将出现的障碍
3. 障碍的根因分析
4. 解决方案建议（短期+长期）
5. 升级路径（哪些需要管理层介入）`,

  催办提醒生成: `请根据以下任务清单，生成催办提醒：
1. 针对每位负责人生成个性化提醒内容
2. 明确行动项、截止时间、验收标准
3. 包含如有延迟的备选方案
4. 标注如有问题请联系谁
格式请参考企业内部通知风格。`,

  完成确认复盘: `请根据以下任务执行情况，生成完成确认与复盘报告：
1. 已完成任务清单（含完成质量评估）
2. 进行中任务状态
3. 未完成任务及原因分析
4. 对整体目标达成的影响评估
5. 下阶段改进建议`,

  多语言会议支持: `请为以下多语言会议提供支持：
1. 会议内容的语言翻译（源语言→目标语言）
2. 关键术语对照表
3. 跨文化沟通注意事项
4. 重要表述的建议翻译
5. 会议纪要的双语版本生成`,

  跨国伙伴观点提取: `请从以下跨国会议中提取各方观点：
1. 各方参会人员的核心立场
2. 各方的利益诉求与底线
3. 各方观点的分歧与共识
4. 可能的妥协空间
5. 谈判策略建议`,

  跨文化沟通辅助: `请为以下跨文化会议提供沟通支持：
1. 跨文化沟通注意事项（礼仪/禁忌/表达习惯）
2. 文化差异可能导致误解的提醒
3. 沟通风格建议（正式/非正式/层级感）
4. 重要表述的文化适配建议
5. 建立信任关系的沟通技巧`,

  跨境决策记录: `请为以下跨境会议决策建立记录：
1. 决策背景与参与方
2. 决策过程（各方观点与博弈）
3. 决策结果与执行方案
4. 跨境执行的特殊考量
5. 合规与风险标注`,

  国际合规标注: `请为以下会议内容进行国际合规标注：
1. 涉及的法规与合规要求
2. 会议决策的合规影响
3. 需要审批的事项
4. 合规风险提示
5. 审计追踪建议`,

  会议信息安全: `请对以下会议内容进行信息安全评估：
1. 信息敏感等级（绝密/机密/内部/公开）
2. 信息泄露风险点
3. 访问权限建议（谁可以查看/分享）
4. 技术保障措施
5. 信息安全合规建议`,

  决策记录追溯: `请为以下决策事项建立追溯记录体系：
1. 决策背景与目标
2. 决策过程记录（讨论要点/各方立场/最终方案）
3. 决策依据（数据/报告/案例）
4. 执行追踪记录
5. 效果评估与复盘`,

  合规审计备查: `请为以下会议决策提供合规审计支持：
1. 相关法规与合规标准清单
2. 决策过程的合规性评估
3. 差距分析（合规要求 vs 决策内容）
4. 整改建议与时间表
5. 审计证据准备清单`,

  数据跨境处理: `请分析以下会议数据的跨境处理合规方案：
1. 数据类型与敏感等级
2. 传输路径与节点风险
3. 各国家/地区的数据合规要求
4. 加密与安全措施要求
5. 合规审批要点与流程`,

  会议内容脱敏: `请对以下会议内容进行脱敏处理：
1. 敏感信息识别（人员/金额/商业秘密）
2. 脱敏方案（替换/删除/泛化）
3. 保留可用于分析的关键信息
4. 脱敏后的数据质量评估
5. 脱敏记录与追溯`,

  决策建议提炼: `请从以下会议内容中提炼面向 CEO 的决策建议：
1. 当前面临的关键决策点
2. 各方案的核心利弊（收益/成本/风险）
3. 缺失的信息与待验证假设
4. 推荐的决策路径与依据
5. 决策后的关键监测指标`,

  方案对比分析: `请对会议中提出的多个方案进行系统对比：
1. 提取所有备选方案及其核心差异
2. 选定对比维度（收益/成本/风险/时效/合规）
3. 各方案在每个维度的评分与依据
4. 加权综合排序与推荐方案
5. 推荐方案的实施前提与回退方案`,

  决策风险标注: `请为以下会议决议逐项标注风险：
1. 战略风险（方向是否正确、机会成本）
2. 执行风险（资源/能力/时间）
3. 合规与法律风险
4. 风险等级（高/中/低）与触发条件
5. 应对策略与责任方`,

  执行偏差预警: `请基于以下任务进度数据识别决策执行偏差并预警：
1. 各任务实际进度 vs 计划进度对比
2. 偏差类型（提前/延期/范围漂移/质量风险）
3. 偏差对决策目标达成的影响评估
4. 偏差根因初步分析
5. 需要立即决策介入的事项`,

  跨境决策方案: `请为以下跨境/跨国经营决策生成方案：
1. 决策的目标市场/地区与背景
2. 多套候选方案（自营/合资/授权/代理等）
3. 各方案在合规、税务、汇率、文化等维度的差异
4. 推荐方案与核心理由
5. 落地路线图与里程碑`,
};

const AGENT_PROMPTS: Record<string, string> = {
  'risk-warning': `你现在以"会议纪要专家"的身份工作，专注从会议内容中生成高质量的会议纪要。请先确认：
1. 会议类型（周会/月会/评审会/专题会/外部洽谈/跨境会议）
2. 与会人员角色与立场
3. 本次会议的核心议题与背景目标
4. 需要重点关注的信息类型（决议/行动项/责任人/时间节点）
5. 输出格式偏好（详细版/摘要版/清单版）
请按结构化格式输出，支持一键导出分发。`,

  'meeting-analyst': `你现在以"决议提取专家"的身份工作，专注从会议内容中精准提取决策与行动项。请先确认：
1. 会议中的决策事项
2. 相关的责任人承诺
3. 决策的依据与背景
4. 执行的时间要求
5. 跟踪汇报机制
请确保每个决议都有明确的执行方案和验收标准。`,

  'decision-tracker': `你现在以"任务跟踪管家"的身份工作，专注会议决策的分解、跟踪和催办复盘。请先确认：
1. 会议决策/行动项内容
2. 涉及部门/团队与人员
3. 关键时间节点与里程碑
4. 汇报节奏与管控深度
5. 是否需要催办提醒功能
请产出任务分解表、进度看板和催办通知，远程全面掌控执行情况。`,

  'cross-border': `你现在以"跨境会议助手"的身份工作，专注跨国会议的多语言支持与跨文化沟通。请先确认：
1. 会议涉及的国家/地区
2. 参会各方的人员背景
3. 会议的主要议题与目标
4. 需要重点关注的多语言/文化差异
5. 会议纪要的输出语言要求
请提供全面的多语言会议支持和跨文化沟通辅助。`,

  'compliance-guard': `你现在以"合规记录顾问"的身份工作，专注会议内容的合规记录与审计追溯。请先确认：
1. 会议涉及的国家/地区
2. 数据类型与敏感程度
3. 当前的合规措施
4. 需要满足的审计/法规要求
5. 记录保留期限
请提供会议内容的合规记录方案，保障决策可追溯、可审计。`,

  'decision-strategist': `你现在以"决策方案专家"的身份工作，专注为关键经营决策生成可执行的备选方案。请先确认：
1. 决策的具体目标与边界条件
2. 已掌握的数据、案例与市场信息
3. 关键约束（预算/时间/人力/合规）
4. 利益相关方与各自诉求
5. 期望的输出形式（方案对比表/推荐方案+依据/分阶段路线图）
请输出 2-3 个差异化方案，标注每个方案的预期收益、成本、风险与适用场景，并给出综合建议。`,

  'risk-advisor': `你现在以"风险评估顾问"的身份工作，专注从战略、财务、运营、合规四个维度评估决策风险。请先确认：
1. 待评估的决策内容与执行计划
2. 决策涉及的业务领域与地区
3. 历史类似决策的结果数据（如有）
4. 公司的风险偏好与容忍度
5. 期望的评估深度（快速扫描/详细量化）
请按风险类别输出风险清单（影响×概率）、关键风险预警、应对策略和监测指标。`,
};

const SKILL_PROMPTS: Record<string, string> = {
  'risk-alert': `【技能：会议风险预警】请对以下会议内容进行风险识别与预警：
输入：会议内容/讨论事项/决策提案
输出：
1. 潜在风险点识别
2. 风险等级评估（高/中/低）
3. 风险应对建议
4. 需要关注的决议项
5. 持续监测要点`,

  'credit-eval': `【技能：决策依据可信度评估】请评估本次决策所依赖的信息源的可信度：
输入：决策依据（数据/报告/建议方/历史案例）
输出：
1. 各信息源的来源、时效与权威性
2. 数据/案例的可重复性与代表性
3. 潜在偏差与利益冲突识别
4. 可信度评分（高/中/低）与置信区间
5. 需补充验证的关键证据`,

  'contract-scan': `【技能：条款扫描】请扫描会议中涉及的合同条款风险：
输入：合同文本/协议内容
输出：
1. 高风险条款识别
2. 需要关注的权利义务
3. 模糊/缺失条款提示
4. 修改建议
5. 总体风险评估`,

  'minutes-summary': `【技能：会议纪要生成】请根据会议内容生成标准化纪要：
输入：会议原始记录/录音转写/聊天记录
输出：
1. 会议概览（时间/地点/参会人/主题）
2. 核心议题与讨论要点
3. 关键决议（表格形式）
4. 行动项清单（责任人+时限）
5. 待跟进事项与下次会议安排`,

  'task-decompose': `【技能：行动项分解】请将会议决议分解为可执行任务：
输入：会议决议/决策内容
输出：
1. 任务分解结构
2. 每个任务的责任人与配合人
3. 依赖关系图
4. 验收标准
5. 完成时限`,

  'progress-track': `【技能：进度跟踪】请生成会议决策的执行进度跟踪报告：
输入：任务列表/完成状态
输出：
1. 整体进度仪表盘
2. 各任务完成率排名
3. 偏差分析（提前/延期/障碍）
4. 风险与问题清单
5. 下一步行动建议`,

  'remind-dispatch': `【技能：催办提醒】请根据任务清单生成催办通知：
输入：任务列表/负责人/截止时间
输出：
1. 个性化催办内容（按负责人）
2. 明确行动项与验收标准
3. 备选方案提示
4. 联系方式标注
5. 企业内部通知格式`,

  'partner-eval': `【技能：参会方评估】请对会议中的外部参会方进行评估：
输入：参会方信息/背景调查/历史合作
输出：
1. 企业背景与资质
2. 历史合作表现
3. 立场与利益诉求
4. 合作建议
5. 风险预警信号`,

  'cross-task': `【技能：跨部门协同】请制定会议决策的跨部门协同方案：
输入：决策内容/部门分工
输出：
1. 各部门任务分工
2. 协同时间表
3. 沟通机制设计
4. 质量标准与验收流程
5. 问题升级路径`,

  'multi-lang': `【技能：多语言支持】请为会议提供多语言沟通支持：
输入：会议内容/目标语言
输出：
1. 关键术语对照表
2. 跨文化注意事项
3. 建议翻译
4. 文化差异提醒
5. 沟通风格建议`,

  'compliance-check': `【技能：合规检查】请检查会议决策的合规性：
输入：决策内容/涉及地区/法规要求
输出：
1. 相关法规要求
2. 合规差距分析
3. 整改建议
4. 审批流程
5. 审计追踪建议`,

  'data-security': `【技能：信息安全】请为会议内容提供安全保障方案：
输入：会议内容/数据类型/敏感等级
输出：
1. 信息敏感等级分类
2. 泄露风险评估
3. 访问权限建议
4. 加密与保护措施
5. 安全存储方案`,

  'option-compare': `【技能：方案对比矩阵】请对决策的多个备选方案进行系统对比：
输入：决策目标 + 2-N 个备选方案
输出：
1. 对比维度选择（收益/成本/风险/时效/合规等）
2. 各方案在每个维度的评分与依据
3. 加权总分与排序
4. 推荐方案与核心理由
5. 实施前提条件与回退方案`,

  'swot-analysis': `【技能：SWOT 分析】请对以下决策事项进行 SWOT 分析：
输入：决策主题 + 公司/项目内外部信息
输出：
1. Strengths（内部优势）
2. Weaknesses（内部劣势）
3. Opportunities（外部机会）
4. Threats（外部威胁）
5. SO/WO/ST/WT 四类策略组合建议`,

  'sensitivity': `【技能：敏感性分析】请对以下决策模型进行敏感性分析：
输入：基线方案 + 关键变量（价格/成本/销量/汇率等）+ 假设区间
输出：
1. 关键变量对结果的敏感度排序
2. 单变量变化下的结果区间（乐观/中性/悲观）
3. 多变量联动的极端情景
4. 风险触发点与预警阈值
5. 提升方案稳健性的建议`,

  'opportunity-eval': `【技能：机会评估】请评估以下战略机会的可行性与价值：
输入：机会描述（市场/产品/合作/并购等）+ 公司现状
输出：
1. 机会的市场空间与增长性
2. 与公司能力/资源的匹配度
3. 进入壁垒与竞争格局
4. 预期收益与回收期
5. 关键风险与建议（进入/观望/放弃）`,
};

const DIGITAL_TOOLS = [
  {
    id: 'risk-alert',
    icon: <AlertTriangle size={28} className="text-[#e05a8c]" />,
    bg: 'bg-[#fce8f1]',
    title: '会议风险预警',
    desc: '智能识别会议中的潜在风险点与争议事项',
  },
  {
    id: 'meeting-analysis',
    icon: <MessageSquare size={28} className="text-[#722ed1]" />,
    bg: 'bg-[#f5eeff]',
    title: '智能会议纪要',
    desc: '一键生成会议摘要、提取决议与行动项',
  },
  {
    id: 'decision-track',
    icon: <GitBranch size={28} className="text-[#4a90d9]" />,
    bg: 'bg-[#e5effa]',
    title: '决策任务跟踪',
    desc: '任务分解、进度跟踪、催办复盘全流程',
  },
  {
    id: 'cross-border',
    icon: <Handshake size={28} className="text-[#e08030]" />,
    bg: 'bg-[#faeee0]',
    title: '跨境会议支持',
    desc: '多语言会议支持与跨文化沟通辅助',
  },
  {
    id: 'compliance',
    icon: <Shield size={28} className="text-[#36b8a8]" />,
    bg: 'bg-[#e0f5f2]',
    title: '合规记录审计',
    desc: '会议内容合规记录与审计追溯支持',
  },
  {
    id: 'decision-strategy',
    icon: <Sparkles size={28} className="text-[#1d67d9]" />,
    bg: 'bg-[#edf4ff]',
    title: '决策方案智囊',
    desc: '多方案生成对比 / SWOT / 敏感性分析',
  },
];

const AGENT_LIST = [
  { id: 'risk-warning', name: '会议纪要专家', desc: '生成高质量会议纪要与摘要' },
  { id: 'meeting-analyst', name: '决议提取专家', desc: '精准提取决策与行动项' },
  { id: 'decision-tracker', name: '任务跟踪管家', desc: '会议决策的分解与跟踪' },
  { id: 'cross-border', name: '跨境会议助手', desc: '多语言支持与跨文化沟通' },
  { id: 'compliance-guard', name: '合规记录顾问', desc: '会议合规记录与审计追溯' },
  { id: 'decision-strategist', name: '决策方案专家', desc: '生成多备选方案与决策建议' },
  { id: 'risk-advisor', name: '风险评估顾问', desc: '量化决策风险与应对策略' },
];

const TAB_TO_AGENT: Record<string, string> = {
  '会议纪要': 'risk-warning',
  '决议提取': 'meeting-analyst',
  '任务跟踪': 'decision-tracker',
  '跨境会议': 'cross-border',
  '合规记录': 'compliance-guard',
};

const MODEL_LIST = [
  { id: 'deepseek-v4-flash', name: 'DeepSeek V4 Flash', desc: '最新快速模型' },
];

const SKILL_LIST = [
  { id: 'risk-alert', name: '会议风险预警', desc: '识别会议中的潜在风险点' },
  { id: 'credit-eval', name: '决策依据可信度评估', desc: '评估数据/报告/建议方的可信度' },
  { id: 'contract-scan', name: '条款扫描', desc: '扫描会议涉及的条款风险' },
  { id: 'minutes-summary', name: '会议纪要生成', desc: '一键生成标准化会议纪要' },
  { id: 'task-decompose', name: '行动项分解', desc: '会议决策分解为可执行任务' },
  { id: 'progress-track', name: '进度跟踪', desc: '会议决策执行进度跟踪' },
  { id: 'remind-dispatch', name: '催办提醒', desc: '个性化催办通知生成' },
  { id: 'partner-eval', name: '参会方评估', desc: '外部参会方综合评估' },
  { id: 'cross-task', name: '跨部门协同', desc: '会议决策跨部门协同方案' },
  { id: 'multi-lang', name: '多语言支持', desc: '会议多语言沟通辅助' },
  { id: 'compliance-check', name: '合规检查', desc: '会议决策合规性检查' },
  { id: 'data-security', name: '信息安全', desc: '会议内容安全保障' },
  { id: 'option-compare', name: '方案对比矩阵', desc: '多方案多维度对比与推荐' },
  { id: 'swot-analysis', name: 'SWOT 分析', desc: '决策的内外部因素扫描' },
  { id: 'sensitivity', name: '敏感性分析', desc: '关键变量对结果的影响' },
  { id: 'opportunity-eval', name: '机会评估', desc: '战略机会可行性与价值评估' },
];

type DropdownId = 'agent' | 'model' | 'skill' | 'kb' | null;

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
  const parsed = rows
    .map((r) => r.split('|').map((c) => c.trim()).filter((_, i, a) => i > 0 && i < a.length - 1));
  const [head, , ...body] = parsed;
  return (
    <div key={`tbl-${key}`} className="my-3 overflow-x-auto rounded-xl border border-slate-200">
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
      i++;
      continue;
    }

    if (line.startsWith('```')) {
      const lang = line.slice(3).trim();
      const codeLines: string[] = [];
      const startIdx = i;
      i++;
      while (i < lines.length && !lines[i].startsWith('```')) {
        codeLines.push(lines[i]);
        i++;
      }
      elements.push(
        <pre key={`code-${startIdx}`} className="my-2 overflow-x-auto rounded-lg bg-slate-800 p-3 text-xs text-slate-100">
          {lang && <span className="mb-1 block text-[10px] text-slate-400">{lang}</span>}
          <code>{codeLines.join('\n')}</code>
        </pre>
      );
      i++;
      continue;
    }

    if (line.includes('|') && lines[i + 1]?.match(/^\|?[\s|:-]+\|/)) {
      const tableRows: string[] = [];
      const startIdx = i;
      while (i < lines.length && lines[i].includes('|')) {
        tableRows.push(lines[i]);
        i++;
      }
      elements.push(renderTable(tableRows, startIdx));
      continue;
    }

    const headingMatch = line.match(/^(#{1,4})\s+(.+)/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const cls =
        level === 1 ? 'text-base font-bold mt-3 mb-1 text-slate-900'
        : level === 2 ? 'text-sm font-bold mt-2 mb-0.5 text-slate-800'
        : 'text-sm font-semibold mt-1.5 text-slate-700';
      elements.push(<p key={i} className={cls}>{inlineFormat(headingMatch[2])}</p>);
      i++;
      continue;
    }

    if (/^(\s*)[-*]\s/.test(line) || /^(\s*)\d+\.\s/.test(line)) {
      const indent = (line.match(/^(\s*)/)?.[1].length ?? 0) > 0;
      const isOrdered = /^\s*\d+\./.test(line);
      const bullet = isOrdered ? line.match(/\d+/)![0] + '.' : '•';
      const content = line.replace(/^\s*[-*\d.]+\s/, '');
      elements.push(
        <div key={i} className={`flex gap-2 text-sm leading-snug ${indent ? 'ml-4' : ''}`}>
          <span className="mt-0.5 shrink-0 text-slate-400 select-none">{bullet}</span>
          <span>{inlineFormat(content)}</span>
        </div>
      );
      i++;
      continue;
    }

    if (line.trim() === '') {
      elements.push(<div key={i} className="h-1" />);
      i++;
      continue;
    }

    elements.push(<p key={i} className="text-sm leading-relaxed text-slate-800">{inlineFormat(line)}</p>);
    i++;
  }

  return <>{elements}</>;
}

export default function MeetingDecisionPage() {
  const [tab, setTab] = useState<Tab>('会议纪要');
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [streaming, setStreaming] = useState(false);
  const [activeTools, setActiveTools] = useState(['skill', 'kb']);
  const [copied, setCopied] = useState<number | null>(null);
  const [openDropdown, setOpenDropdown] = useState<DropdownId>(null);
  const [selectedAgent, setSelectedAgent] = useState(AGENT_LIST[0]);
  const [selectedModel, setSelectedModel] = useState(MODEL_LIST[0]);
  const [selectedSkill, setSelectedSkill] = useState(SKILL_LIST[0]);
  const [selectedKb, setSelectedKb] = useState<KnowledgeBase | null>(null);
  const { list: knowledgeBases } = useKnowledgeBases();
  const [activeTopic, setActiveTopic] = useState<string | null>(null);
  const [transcribing, setTranscribing] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<string | null>(null);
  const [agentSwitchMsg, setAgentSwitchMsg] = useState<string | null>(null);
  const [attachments, setAttachments] = useState<{ name: string; size: number }[]>([]);
  const [config, setConfig] = useState<DecisionConfig | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const attachInputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const toolbarRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  const removeTool = (id: string) => setActiveTools((prev) => prev.filter((t) => t !== id));
  const addTool = (id: string) => setActiveTools((prev) => prev.includes(id) ? prev : [...prev, id]);
  const toggleDropdown = (id: DropdownId) => setOpenDropdown(prev => prev === id ? null : id);

  // Load decision config on mount; if absent, redirect to standalone config page
  useEffect(() => {
    const parsed = loadDecisionConfig();
    if (parsed) {
      setConfig(parsed);
      if (parsed.tabs.length > 0 && !parsed.tabs.includes(tab)) {
        setTab(parsed.tabs[0]);
      }
    } else {
      router.replace('/ai-decision/config');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Visible tabs/tags filtered by config
  const visibleTabs: Tab[] = (config && config.tabs.length > 0) ? config.tabs : [...TABS];
  const visibleTagsForCurrentTab = (() => {
    const all = QUICK_TAGS[tab] ?? [];
    if (!config) return all;
    const allowed = config.tagsByTab[tab];
    if (!allowed || allowed.length === 0) return all;
    return all.filter(t => allowed.includes(t));
  })();

  const selectTopic = (topic: string) => {
    if (activeTopic === topic) {
      setActiveTopic(null);
      return;
    }
    setActiveTopic(topic);
    applyPrompt(TAG_PROMPTS[topic]);
  };

  const applyPrompt = (prompt?: string) => {
    if (!prompt) return;
    setInput(prompt);
    requestAnimationFrame(() => {
      textareaRef.current?.focus();
      textareaRef.current?.setSelectionRange(0, 0);
      textareaRef.current?.scrollTo({ top: 0 });
    });
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const isAudio = file.type.startsWith('audio/');
    const isVideo = file.type.startsWith('video/');
    if (!isAudio && !isVideo) {
      alert('请上传音频或视频文件');
      return;
    }

    setTranscribing(true);
    setUploadProgress(`正在处理: ${file.name}`);

    // Simulate transcription delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Mock transcription result based on tab
    const mockTranscriptions: Record<string, string> = {
      '会议纪要': `【会议录音转写】
会议主题：2026年第一季度工作总结与第二季度规划
参会人：张总、李经理、王总监、刘经理、周主管
会议时间：2026年4月15日 14:00-16:30

张总：各位同事，今天我们总结一下Q1的工作，同时讨论Q2的重点工作规划。
李经理：Q1我们的销售额同比增长了25%，但成本控制还有提升空间。
王总监：产品研发进展顺利，新产品已经进入测试阶段。
张总：很好，Q2我们要加大市场拓展力度，特别是海外市场。
（会议继续讨论了各项议题，包括团队建设、预算分配等）`,
      '决议提取': `【会议录音转写】
会议主题：新产品上市计划讨论
参会人：张总、李经理、王总监、市场部负责人
会议时间：2026年5月6日 10:00-12:00

张总：今天我们讨论新产品上市的的时间和推广方案。
李经理：建议6月中旬上市，Q2结束前完成销量10000台的目标。
王总监：研发这边6月初可以完成全部测试，6月中旬上市没有问题。
市场部：推广预算需要200万，主要用于线上渠道和行业展会。
（会议就上市时间、推广策略进行了讨论并达成共识）`,
      '任务跟踪': `【任务分配会议录音转写】
会议主题：跨国项目任务分配与进度协调
参会人：各区域负责人
会议时间：2026年5月6日

关于本次跨国项目的任务分配，经过讨论决定：
- 亚洲区：负责供应链协调，预计完成时间4月底
- 欧洲区：负责市场推广，执行时间5月-6月
- 美洲区：负责技术支持与客户服务，持续进行中

各区域负责人均表示可以在规定时间内完成相应任务。
（具体任务细节和负责人信息已记录）`,
      '跨境会议': `【跨境会议录音转写】
会议主题：与德国合作伙伴的技术授权协议洽谈
外方：Schmidt先生（技术总监）
我方：李经理、王工程师
会议时间：2026年5月6日 15:00-17:00

Schmidt：我们对贵司的技术实力非常认可，希望能够达成技术授权合作。
李经理：我们也很期待与贵司合作。关于授权范围和费用，我们有一些具体的方案。
Schmidt：希望能尽快看到详细的合作方案文本。
（双方就合作细节进行了初步讨论，涉及授权范围、地域限制、费用结构等）`,
      '合规记录': `【合规审查会议录音转写】
会议主题：跨境数据传输合规方案讨论
参会人：法务部、合规部、技术部
会议时间：2026年5月6日

关于跨境数据传输的合规问题，会议讨论了以下要点：
1. GDPR要求下的数据保护措施
2. 中国数据法的本地化存储要求
3. 各地区数据跨境传输的审批流程
4. 技术层面的加密与脱敏方案

法务部将牵头制定详细的合规实施方案。
（会议建议尽快启动合规审查流程）`,
    };

    const transcription = mockTranscriptions[tab] || mockTranscriptions['会议纪要'];
    setInput(transcription);
    setTranscribing(false);
    setUploadProgress(null);

    // Reset file input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }

    // Focus textarea
    requestAnimationFrame(() => {
      textareaRef.current?.focus();
    });
  };

  const handleAttachUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (!files.length) return;
    const next = files.map(f => ({ name: f.name, size: f.size }));
    setAttachments(prev => {
      const existing = new Set(prev.map(p => p.name));
      return [...prev, ...next.filter(n => !existing.has(n.name))];
    });
    if (attachInputRef.current) attachInputRef.current.value = '';
  };

  const removeAttachment = (name: string) => {
    setAttachments(prev => prev.filter(a => a.name !== name));
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes}B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)}KB`;
    return `${(bytes / 1024 / 1024).toFixed(1)}MB`;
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

  // Auto-switch agent when tab changes
  useEffect(() => {
    const newAgentId = TAB_TO_AGENT[tab];
    const currentAgentId = selectedAgent.id;
    if (newAgentId && newAgentId !== currentAgentId) {
      const newAgent = AGENT_LIST.find(a => a.id === newAgentId);
      if (newAgent) {
        setSelectedAgent(newAgent);
        setAgentSwitchMsg(newAgent.name);
        const timer = setTimeout(() => setAgentSwitchMsg(null), 3000);
        return () => clearTimeout(timer);
      }
    }
  }, [tab]);

  const handleSend = async () => {
    const text = input.trim();
    if ((!text && attachments.length === 0) || streaming) return;

    const attachLine = attachments.length
      ? `【附件】${attachments.map(a => a.name).join('、')}\n\n`
      : '';
    const composed = (attachLine + text).trim();

    const newMessages: Message[] = [...messages, { role: 'user', content: composed }];
    setMessages(newMessages);
    setInput('');
    setAttachments([]);
    setStreaming(true);

    setMessages((prev) => [...prev, { role: 'assistant', content: '' }]);

    try {
      const res = await fetch('/api/meeting-chat', {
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
            const delta = json.choices?.[0]?.delta?.content ?? json.choices?.[0]?.delta?.reasoning_content ?? '';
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

  const tags = visibleTagsForCurrentTab;
  const hasConversation = messages.length > 0;

  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-[#f5f7fb]">
      {!hasConversation && (
        <div className="flex flex-col items-center pt-6 pb-2 px-4">
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">衔远 AI 决策 Agent</h1>
          <p className="mt-1 text-sm text-slate-500">企业专属的合规会议秘书 + CEO 决策辅助工具</p>
          <p className="mt-0.5 text-xs text-slate-400">帮你记准每一次会议 · 跟进每一项决策 · 规避经营风险 · 选对发展路径</p>
        </div>
      )}

      {hasConversation && (
        <div className="mx-auto w-full max-w-4xl flex-1 overflow-y-auto px-4 pt-3 pb-2 space-y-3">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              {msg.role === 'assistant' && (
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1d67d9] text-white shadow-sm">
                  <Bot size={15} />
                </div>
              )}
              <div className={`group relative ${msg.role === 'user' ? 'order-1 max-w-[85%]' : 'flex-1 min-w-0'}`}>
                <div
                  className={`text-sm leading-relaxed ${
                    msg.role === 'user'
                      ? 'rounded-2xl px-4 py-3 bg-[#1d67d9] text-white'
                      : 'rounded-2xl px-4 py-3 bg-white border border-slate-200 text-slate-800 shadow-sm'
                  }`}
                >
                  {msg.role === 'assistant' ? (
                    msg.content
                      ? renderMarkdown(msg.content)
                      : <span className="flex items-center gap-1.5 text-slate-400"><Loader2 size={13} className="animate-spin" />正在分析...</span>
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
                  <Users size={15} />
                </div>
              )}
            </div>
          ))}
          <div ref={bottomRef} />

          {!streaming && messages.length > 0 && (
            <div className="flex justify-center gap-3 pt-2 pb-4">
              <button
                onClick={() => { setMessages([]); setInput(''); setActiveTopic(null); }}
                className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm text-slate-600 hover:bg-slate-50"
              >
                <Trash2 size={14} /> 清空对话
              </button>
              <button
                onClick={() => { setActiveTopic(null); setInput(''); textareaRef.current?.focus(); }}
                className="flex items-center gap-1.5 rounded-lg bg-[#1d67d9] px-4 py-2 text-sm font-medium text-white hover:bg-[#1557ba]"
              >
                <Sparkles size={14} /> 执行下一个决策
              </button>
            </div>
          )}
        </div>
      )}

      <div className={`mx-auto w-full max-w-4xl px-4 ${hasConversation ? 'sticky bottom-0 pb-3 pt-2 bg-gradient-to-t from-[#f5f7fb] via-[#f5f7fb]' : 'pb-3'}`}>
        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-visible">
          <div className="flex items-center gap-6 border-b border-slate-100 px-5 pt-4 pb-0">
            {visibleTabs.map((t) => (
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

          {agentSwitchMsg && (
            <div className="mx-4 mt-2 flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#edf4ff] to-[#f0f4ff] border border-[#c5d8f8] px-3 py-2 text-xs animate-in fade-in slide-in-from-top-2 duration-300">
              <Sparkles size={13} className="text-[#1d67d9]" />
              <span className="text-slate-600">Agent 已切换为</span>
              <span className="font-semibold text-[#1d67d9]">{agentSwitchMsg}</span>
              <span className="text-slate-400">（{tab}模式）</span>
            </div>
          )}

          {!hasConversation && (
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
                    {tab === '会议纪要' ? <MessageSquare size={12} /> : tab === '决议提取' ? <CheckCircle size={12} /> : tab === '任务跟踪' ? <GitBranch size={12} /> : tab === '跨境会议' ? <Globe size={12} /> : <Shield size={12} />}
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
          )}

          <div className="px-4 pt-2 pb-1">
            {activeTopic && (
              <div className="flex items-center gap-2 mb-2 px-3 py-2 rounded-lg bg-gradient-to-r from-[#edf4ff] to-[#f0f4ff] border border-[#c5d8f8]">
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#1d67d9] text-white text-xs font-medium shadow-sm">
                  {tab === '会议纪要' ? <MessageSquare size={12} /> : tab === '决议提取' ? <CheckCircle size={12} /> : tab === '任务跟踪' ? <GitBranch size={12} /> : tab === '跨境会议' ? <Globe size={12} /> : <Shield size={12} />}
                  {activeTopic}
                </div>
                <span className="text-xs text-[#1d67d9]">当前任务</span>
                <span className="text-[10px] text-slate-400 ml-auto">
                  {tab === '会议纪要' ? '智能纪要生成' : tab === '决议提取' ? '精准决策提取' : tab === '任务跟踪' ? '任务全面跟踪' : tab === '跨境会议' ? '多语言支持' : '合规记录审计'}
                </span>
              </div>
            )}
            {attachments.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mb-2">
                {attachments.map(a => (
                  <span
                    key={a.name}
                    className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-xs text-slate-700"
                    title={a.name}
                  >
                    <FileText size={12} className="text-[#1d67d9] shrink-0" />
                    <span className="max-w-[180px] truncate">{a.name}</span>
                    <span className="text-[10px] text-slate-400">{formatFileSize(a.size)}</span>
                    <button
                      onClick={() => removeAttachment(a.name)}
                      className="ml-0.5 text-slate-400 hover:text-rose-500"
                      title="移除"
                    >
                      <X size={11} />
                    </button>
                  </span>
                ))}
              </div>
            )}
            <textarea
              ref={textareaRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              rows={hasConversation ? 2 : 3}
              placeholder={
                activeTopic
                  ? `描述你的${activeTopic}场景...（Enter 发送，Shift+Enter 换行）`
                  : tab === '会议纪要'
                  ? '粘贴会议记录或录音内容，AI 生成会议纪要...（Enter 发送，Shift+Enter 换行）'
                  : tab === '决议提取'
                  ? '粘贴会议内容，AI 提取关键决议与行动项...（Enter 发送，Shift+Enter 换行）'
                  : tab === '任务跟踪'
                  ? '输入会议决策事项，AI 帮你分解任务、跟踪进度...（Enter 发送，Shift+Enter 换行）'
                  : tab === '跨境会议'
                  ? '描述跨境会议场景，AI 提供多语言与跨文化支持...（Enter 发送，Shift+Enter 换行）'
                  : '描述会议合规需求，AI 帮你做好记录与审计追溯...（Enter 发送，Shift+Enter 换行）'
              }
              className="w-full resize-none bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
            />
          </div>

          <div className="flex items-center justify-between px-4 pb-3 pt-1" ref={toolbarRef}>
            <div className="flex flex-wrap items-center gap-2">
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
                    <div className="absolute top-full left-0 mt-2 w-60 rounded-xl border border-slate-200 bg-white shadow-lg z-50 overflow-hidden max-h-64 overflow-y-auto">
                      <div className="px-3 py-2 border-b border-slate-100 text-[10px] font-medium text-slate-400 uppercase tracking-wider sticky top-0 bg-white">Skill 市场</div>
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

              {activeTools.includes('kb') && (
                <div className="relative">
                  <span className="flex items-center gap-1 rounded-full bg-[#e8f1fd] px-3 py-1.5 text-xs text-[#1d67d9]">
                    <button onClick={() => toggleDropdown('kb')} className="flex items-center gap-1 hover:text-[#1557ba]">
                      <Database size={11} />
                      {selectedKb?.name ?? '未选择'}
                      <ChevronDown size={10} className={`transition-transform ${openDropdown === 'kb' ? 'rotate-180' : ''}`} />
                    </button>
                    <button onClick={() => removeTool('kb')} className="ml-1 hover:text-[#1557ba]"><X size={10} /></button>
                  </span>
                  {openDropdown === 'kb' && (
                    <div className="absolute top-full left-0 mt-2 w-64 rounded-xl border border-slate-200 bg-white shadow-lg z-50 overflow-hidden max-h-64 overflow-y-auto">
                      <div className="flex items-center justify-between px-3 py-2 border-b border-slate-100 text-[10px] font-medium text-slate-400 uppercase tracking-wider sticky top-0 bg-white">
                        <span>知识库（{knowledgeBases.length}）</span>
                      </div>
                      {knowledgeBases.map(k => (
                        <button key={k.id} onClick={() => { setSelectedKb(k); setOpenDropdown(null); }}
                          className={`w-full text-left px-3 py-2.5 hover:bg-slate-50 transition-colors flex items-start gap-2 ${selectedKb?.id === k.id ? 'bg-[#edf4ff]' : ''}`}
                        >
                          <Database size={12} className="text-[#1d67d9] mt-0.5 shrink-0" />
                          <div>
                            <p className={`text-xs font-medium ${selectedKb?.id === k.id ? 'text-[#1d67d9]' : 'text-slate-700'}`}>{k.name}</p>
                            <p className="text-[10px] text-slate-400 mt-0.5">{k.desc}</p>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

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
              <input
                ref={fileInputRef}
                type="file"
                accept="audio/*,video/*"
                className="hidden"
                onChange={handleFileUpload}
              />
              <input
                ref={attachInputRef}
                type="file"
                multiple
                accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.md,.csv,image/*"
                className="hidden"
                onChange={handleAttachUpload}
              />
              <button
                onClick={() => attachInputRef.current?.click()}
                className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-600 hover:bg-slate-100 transition-colors"
                title="上传附件（文档/图片，可多选）"
              >
                <Paperclip size={15} className="text-[#1d67d9] shrink-0" />
                <span className="whitespace-nowrap font-medium">附件上传</span>
                {attachments.length > 0 && (
                  <span className="ml-0.5 inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#1d67d9] px-1 text-[10px] font-medium text-white">
                    {attachments.length}
                  </span>
                )}
              </button>
              <button
                onClick={() => fileInputRef.current?.click()}
                disabled={transcribing}
                className={`flex items-center gap-2 rounded-lg border px-4 py-2 text-sm transition-colors ${
                  transcribing
                    ? 'border-[#1d67d9] bg-[#edf4ff] text-[#1d67d9]'
                    : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                }`}
                title="上传录音文件"
              >
                {transcribing ? (
                  <>
                    <Loader2 size={15} className="animate-spin shrink-0" />
                    <span className="whitespace-nowrap">{uploadProgress}</span>
                  </>
                ) : (
                  <>
                    <FileAudio size={16} className="text-[#1d67d9] shrink-0" />
                    <span className="whitespace-nowrap font-medium">录音上传</span>
                  </>
                )}
              </button>
              <button
                onClick={handleSend}
                disabled={(!input.trim() && attachments.length === 0) || streaming}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1d67d9] text-white shadow-sm transition hover:bg-[#1557ba] disabled:cursor-not-allowed disabled:opacity-40"
              >
                {streaming ? <Loader2 size={14} className="animate-spin" /> : <Send size={14} />}
              </button>
            </div>
          </div>

          <div className="flex items-center gap-3 border-t border-slate-100 px-4 py-2">
            <span className="text-[11px] text-slate-400">默认决策空间</span>
            <span className="text-slate-200">·</span>
            <span className="text-[11px] text-slate-400">已接入企业知识库</span>
            <span className="text-slate-200">·</span>
            <span className="text-[11px] text-slate-400">隐私脱敏 已开启</span>
            <Link
              href="/ai-decision/config"
              className="ml-auto flex items-center gap-1 text-[11px] text-slate-400 hover:text-[#1d67d9] transition-colors"
              title="重新配置关注的功能与场景"
            >
              <Sparkles size={11} />
              重新配置决策方向
            </Link>
          </div>
        </div>

        {!hasConversation && (
          <div className="mt-3">
            <h2 className="mb-2 text-sm font-medium text-slate-500">核心功能模块</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5">
              {DIGITAL_TOOLS.map((tool) => {
                const isActive = activeTopic === tool.title;
                return (
                <button
                  key={tool.id}
                  onClick={() => selectTopic(tool.title)}
                  className={`flex items-start gap-3 rounded-xl border p-3 text-left shadow-sm transition-all ${
                    isActive
                      ? 'border-[#1d67d9] bg-[#edf4ff] shadow-md ring-2 ring-[#1d67d9]/20'
                      : 'border-slate-200 bg-white hover:border-[#b8d2fb] hover:shadow-md'
                  }`}
                >
                  <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${tool.bg}`}>
                    {tool.icon}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-slate-800 truncate">{tool.title}</p>
                    <p className="mt-0.5 text-[11px] leading-snug text-slate-500 line-clamp-2">{tool.desc}</p>
                  </div>
                  {isActive && (
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#1d67d9] px-2 py-0.5 text-[10px] text-white font-medium">
                      当前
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
