// 共享知识库数据：localStorage 持久化 + 跨组件实时联动
'use client';

import { useEffect, useState, useCallback } from 'react';

export interface KnowledgeBase {
  id: string;
  name: string;
  desc: string;
  /** 文档/条目数量（演示用） */
  docCount?: number;
  /** 创建时间 ISO 字符串 */
  createdAt?: string;
  /** 标签 */
  tags?: string[];
}

const STORAGE_KEY = 'edu.knowledgeBases.v1';
const EVT = 'edu:kb-changed';

export const DEFAULT_KBS: KnowledgeBase[] = [
  // 会议相关知识库
  { id: 'meeting-risk-lib', name: '会议风险案例库', desc: '历史会议风险案例与应对经验', docCount: 128, tags: ['risk'], createdAt: '2024-09-01' },
  { id: 'meeting-compliance-lib', name: '合规规则库', desc: '会议合规法规与审计要求', docCount: 86, tags: ['compliance'], createdAt: '2024-10-12' },
  { id: 'meeting-decision-lib', name: '决策案例库', desc: '历史会议决策参考与复盘', docCount: 245, tags: ['decision'], createdAt: '2024-11-03' },
  { id: 'meeting-minutes-lib', name: '会议纪要模板库', desc: '标准化会议纪要模板与范例', docCount: 67, tags: ['meeting'], createdAt: '2025-01-08' },
  { id: 'cross-border-lib', name: '跨境会议资料库', desc: '跨国会议多语言资料与跨文化沟通指南', docCount: 93, tags: ['cross-border'], createdAt: '2025-02-15' },
  // 课程相关知识库（保留）
  { id: 'national-std', name: '国家职教标准库', desc: '教育部职业教育文件与标准', docCount: 128, tags: ['course'], createdAt: '2024-09-01' },
  { id: 'course-std', name: '课程标准库', desc: '各专业课程标准模板', docCount: 86, tags: ['course'], createdAt: '2024-10-12' },
  { id: 'teaching-case', name: '教学案例库', desc: '优秀教学案例与设计', docCount: 245, tags: ['course'], createdAt: '2024-11-03' },
];

function read(): KnowledgeBase[] {
  if (typeof window === 'undefined') return DEFAULT_KBS;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_KBS;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    return DEFAULT_KBS;
  } catch {
    return DEFAULT_KBS;
  }
}

function write(list: KnowledgeBase[]) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  window.dispatchEvent(new CustomEvent(EVT));
}

/** 订阅知识库列表，任何组件中调用都会自动同步 */
export function useKnowledgeBases() {
  const [list, setList] = useState<KnowledgeBase[]>(DEFAULT_KBS);

  useEffect(() => {
    setList(read());
    const handler = () => setList(read());
    window.addEventListener(EVT, handler);
    window.addEventListener('storage', handler);
    return () => {
      window.removeEventListener(EVT, handler);
      window.removeEventListener('storage', handler);
    };
  }, []);

  const upsert = useCallback((kb: KnowledgeBase) => {
    const cur = read();
    const idx = cur.findIndex((k) => k.id === kb.id);
    const next = idx >= 0 ? [...cur.slice(0, idx), kb, ...cur.slice(idx + 1)] : [...cur, kb];
    write(next);
  }, []);

  const remove = useCallback((id: string) => {
    write(read().filter((k) => k.id !== id));
  }, []);

  const reset = useCallback(() => write(DEFAULT_KBS), []);

  return { list, upsert, remove, reset };
}
