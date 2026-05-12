export const TABS = ['会议纪要', '决议提取', '任务跟踪', '跨境会议', '合规记录'] as const;
export type Tab = (typeof TABS)[number];

export const QUICK_TAGS: Record<Tab, string[]> = {
  '会议纪要': ['会议摘要生成', '关键议题提炼', '讨论要点整理', '会议录音转写', '纪要格式导出', '决策建议提炼'],
  '决议提取': ['决议事项提取', '决策依据识别', '责任人确认', '决议优先级排序', '决议执行标记', '方案对比分析', '决策风险标注'],
  '任务跟踪': ['行动项分解', '任务进度跟踪', '执行障碍识别', '催办提醒生成', '完成确认复盘', '执行偏差预警'],
  '跨境会议': ['多语言会议支持', '跨国伙伴观点提取', '跨文化沟通辅助', '跨境决策记录', '国际合规标注', '跨境决策方案'],
  '合规记录': ['会议信息安全', '决策记录追溯', '合规审计备查', '数据跨境处理', '会议内容脱敏'],
};

export type DecisionConfig = {
  tabs: Tab[];
  tagsByTab: Partial<Record<Tab, string[]>>;
};

export const CONFIG_STORAGE_KEY = 'ai-decision-config';

export function loadDecisionConfig(): DecisionConfig | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(CONFIG_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as DecisionConfig;
  } catch {
    return null;
  }
}

export function saveDecisionConfig(cfg: DecisionConfig) {
  try {
    localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(cfg));
  } catch {}
}

export function buildDefaultConfig(): DecisionConfig {
  const cfg: DecisionConfig = { tabs: [...TABS], tagsByTab: {} };
  TABS.forEach(t => { cfg.tagsByTab[t] = [...QUICK_TAGS[t]]; });
  return cfg;
}
