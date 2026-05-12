'use client';

import Link from 'next/link';
import {
  BookOpen,
  FlaskConical,
  BrainCircuit,
  HeartPulse,
  LayoutDashboard,
  Database,
  ArrowRight,
} from 'lucide-react';

const features = [
  {
    icon: BookOpen,
    title: '疾病百科知识',
    description: '搜索疾病获取检验相关知识',
    stats: '114本医疗书籍 · 3262种疾病',
    href: '/smart-lab/disease-wiki',
    color: '#1677FF',
  },
  {
    icon: FlaskConical,
    title: '检验项目百科',
    description: '搜索检验项目获取详细解读',
    stats: '5702种检验知识',
    href: '/smart-lab/test-wiki',
    color: '#52C41A',
  },
  {
    icon: BrainCircuit,
    title: 'AI报告解读',
    description: '智能解读检验报告结果',
    stats: 'AI驱动 · 智能分析',
    href: '/smart-lab/ai-interpret',
    color: '#FAAD14',
  },
  {
    icon: HeartPulse,
    title: '专病应用',
    description: 'Grace评分、CKD分期等专病工具',
    stats: '多种专病评估模型',
    href: '/smart-lab/special-disease',
    color: '#FF4D4F',
  },
  {
    icon: LayoutDashboard,
    title: '系统看板',
    description: '检验项知识数、诊断知识数、推理模型数统计',
    stats: '实时数据统计',
    href: '/smart-lab/dashboard',
    color: '#722ED1',
  },
  {
    icon: Database,
    title: '科研数据管理',
    description: '数据中心与科研项目管理',
    stats: '科研数据一站式管理',
    href: '/smart-lab/research-data',
    color: '#13C2C2',
  },
];

export default function SmartLabPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-6xl mx-auto px-6 py-16">
        {/* Hero */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">
            蚂蚁智慧检验
          </h1>
          <p className="max-w-2xl mx-auto text-slate-500 leading-relaxed">
            基于AI驱动的临床检验智能解读系统，涵盖4000+检验项目、1000+疾病关联分析，
            结合权威医学知识库与智能推理引擎，为临床提供精准、高效的检验报告解读服务。
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <Link
                key={f.title}
                href={f.href}
                className="group bg-white rounded-xl border border-slate-200 shadow-sm p-6 hover:shadow-md hover:border-slate-300 transition-all"
              >
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center mb-4"
                  style={{ backgroundColor: f.color + '14' }}
                >
                  <Icon className="w-6 h-6" style={{ color: f.color }} />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-1">
                  {f.title}
                </h3>
                <p className="text-sm text-slate-500 mb-3">{f.description}</p>
                <p className="text-xs text-slate-400 mb-4">{f.stats}</p>
                <span
                  className="inline-flex items-center gap-1 text-sm font-medium group-hover:gap-2 transition-all"
                  style={{ color: f.color }}
                >
                  进入
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
