'use client';

import Link from 'next/link';
import {
  Brain,
  Compass,
  BarChart3,
  Briefcase,
  TrendingUp,
  PenLine,
} from 'lucide-react';

const modules = [
  {
    title: '深度自我认知',
    desc: '通过"内观"反思兴趣与价值观，结合"外察"分析行业趋势，精准定位自我。',
    icon: Brain,
    color: '#7C3AED',
    bg: 'bg-purple-50',
    href: '/education/major-planning/self-awareness',
  },
  {
    title: '智能职业探索',
    desc: '基于AI推荐合适职业路径，查阅详细的"职业卡片"，了解薪资与前景。',
    icon: Compass,
    color: '#D97706',
    bg: 'bg-amber-50',
    href: '/education/major-planning/career-explore',
  },
  {
    title: '科学决策规划',
    desc: '利用"决策平衡单"权衡利弊，制定具体的行动计划与实施步骤。',
    icon: BarChart3,
    color: '#059669',
    bg: 'bg-emerald-50',
    href: '/education/major-planning/decision-planning',
  },
  {
    title: '求职实战武装',
    desc: '从"简历打造"到"面试技巧"，再到"面试复盘"，全方位提升求职成功率。',
    icon: Briefcase,
    color: '#2563EB',
    bg: 'bg-blue-50',
    href: '/education/major-planning/job-preparation',
  },
  {
    title: '学习与成长',
    desc: '追踪课程学习指数，记录测验成绩，量化学习能力，分享心得体会。',
    icon: TrendingUp,
    color: '#7C3AED',
    bg: 'bg-purple-50',
    href: '/education/major-planning/learning-growth',
  },
  {
    title: '完满生涯愿景',
    desc: '书写"生涯畅想"，发现"热爱与擅长"，记录能力自证，追求卓越。',
    icon: PenLine,
    color: '#DB2777',
    bg: 'bg-pink-50',
    href: '/education/major-planning/career-vision',
  },
];

export default function MajorPlanning() {
  return (
    <div className="h-screen flex flex-col bg-[var(--background)] overflow-auto">
      <div className="flex-1 flex flex-col items-center px-6 py-12">
        <h1 className="text-3xl font-bold text-[var(--text-primary)] mb-3">
          六大模块，构建职业核心竞争力
        </h1>
        <p className="text-sm text-[var(--text-secondary)] mb-10">
          不仅仅是找工作，更是一场关于自我发现与成长的旅程。
        </p>

        <div className="grid grid-cols-3 gap-5 w-full max-w-[1000px]">
          {modules.map((m) => {
            const Icon = m.icon;
            return (
              <Link
                key={m.title}
                href={m.href}
                className="group bg-white rounded-xl border-2 border-dashed border-gray-200 p-6 hover:border-solid hover:border-blue-300 hover:shadow-md transition-all"
              >
                <div
                  className={`w-12 h-12 rounded-xl ${m.bg} flex items-center justify-center mb-4`}
                >
                  <Icon size={22} style={{ color: m.color }} />
                </div>
                <h3 className="text-base font-semibold text-[var(--text-primary)] mb-2">
                  {m.title}
                </h3>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  {m.desc}
                </p>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
