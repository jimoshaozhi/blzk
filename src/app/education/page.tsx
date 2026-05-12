'use client';

import Link from 'next/link';
import {
  BookOpen,
  Building2,
  Users,
  FlaskConical,
  ArrowRight,
  Sparkles,
  TrendingUp,
  FileText,
  CheckCircle,
  Clock,
  Star,
  BarChart3,
  GraduationCap,
  Home,
} from 'lucide-react';

const stats = [
  { label: '在建课程', value: '12', unit: '门', color: '#4F46E5', bg: 'bg-indigo-50' },
  { label: '专业方向', value: '5', unit: '个', color: '#0891B2', bg: 'bg-cyan-50' },
  { label: '培养方案', value: '8', unit: '份', color: '#059669', bg: 'bg-emerald-50' },
  { label: '立项课题', value: '6', unit: '项', color: '#D97706', bg: 'bg-amber-50' },
];

const modules = [
  {
    title: 'AI课程资源开发',
    desc: '智能生成课程大纲、知识图谱、教学素材与配套资源',
    href: '/education/course-dev',
    icon: <Sparkles className="w-7 h-7 text-white" />,
    accent: '#4F46E5',
    bg: 'from-indigo-50 to-violet-50',
    border: 'border-indigo-200 hover:border-indigo-400',
    tags: ['AI大纲生成', '知识图谱', '题库构建', '多媒体素材', '课程包导出'],
    badge: { label: '12门在建', color: 'bg-indigo-100 text-indigo-700' },
  },
  {
    title: '专业建设规划',
    desc: '专业定位分析、课程体系设计、师资与资源配置规划',
    href: '/education/major-planning',
    icon: <Building2 className="w-7 h-7 text-white" />,
    accent: '#0891B2',
    bg: 'from-cyan-50 to-sky-50',
    border: 'border-cyan-200 hover:border-cyan-400',
    tags: ['专业调研', '课程体系', '师资规划', '实训基地', '评估验收'],
    badge: { label: '5个专业', color: 'bg-cyan-100 text-cyan-700' },
  },
  {
    title: '人培方案',
    desc: '人才培养目标设计、课程模块配置、学分学时管理',
    href: '/education/talent-plan',
    icon: <Users className="w-7 h-7 text-white" />,
    accent: '#059669',
    bg: 'from-emerald-50 to-green-50',
    border: 'border-emerald-200 hover:border-emerald-400',
    tags: ['培养目标', '课程模块', '学分管理', '实习实训', '毕业要求'],
    badge: { label: '8份方案', color: 'bg-emerald-100 text-emerald-700' },
  },
  {
    title: '课题申报',
    desc: '教研项目立项、申报材料生成、进度跟踪与成果管理',
    href: '/education/project-apply',
    icon: <FlaskConical className="w-7 h-7 text-white" />,
    accent: '#D97706',
    bg: 'from-amber-50 to-orange-50',
    border: 'border-amber-200 hover:border-amber-400',
    tags: ['项目立项', 'AI材料生成', '进度跟踪', '经费管理', '成果归档'],
    badge: { label: '6项在研', color: 'bg-amber-100 text-amber-700' },
  },
];

const recentActivities = [
  { icon: <Sparkles size={13} className="text-indigo-500" />, text: '《医学AI应用》课程大纲已由AI生成', time: '10分钟前', tag: '课程开发' },
  { icon: <Building2 size={13} className="text-cyan-500" />, text: '智能医疗专业建设方案完成评审', time: '1小时前', tag: '专业规划' },
  { icon: <CheckCircle size={13} className="text-emerald-500" />, text: '2025级护理人培方案已提交审核', time: '昨天', tag: '人培方案' },
  { icon: <FileText size={13} className="text-amber-500" />, text: '省级教改课题申报材料生成完毕', time: '2天前', tag: '课题申报' },
];

export default function EducationHome() {
  return (
    <div className="min-h-screen bg-[var(--background)]">
      {/* Header */}
      <header className="bg-[#001529] text-white">
        <div className="px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-indigo-500 rounded-lg flex items-center justify-center">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-base font-semibold">AI教育管理平台</h1>
              <p className="text-[11px] text-indigo-300/60">AI-Powered Education Management Platform</p>
            </div>
          </div>
          <Link href="/" className="flex items-center gap-1.5 text-xs text-white/50 hover:text-white/80 transition-colors">
            <Home size={14} /> 返回首页
          </Link>
        </div>
      </header>

      <main className="px-6 py-6 max-w-7xl mx-auto">
        {/* Stats */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          {stats.map((s) => (
            <div key={s.label} className="bg-white rounded-lg border border-[var(--border)] p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-[var(--text-secondary)] mb-1">{s.label}</p>
                  <p className="text-2xl font-semibold" style={{ color: s.color }}>
                    {s.value}<span className="text-sm font-normal text-[var(--text-secondary)] ml-1">{s.unit}</span>
                  </p>
                </div>
                <div className={`w-11 h-11 rounded-lg ${s.bg} flex items-center justify-center`}>
                  <BarChart3 className="w-5 h-5" style={{ color: s.color }} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Section Title */}
        <div className="flex items-center gap-2 mb-4">
          <div className="w-1 h-4 bg-indigo-500 rounded-full" />
          <h2 className="text-base font-semibold text-[var(--text-primary)]">功能模块</h2>
        </div>

        {/* Module Cards */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          {modules.map((mod) => (
            <Link
              key={mod.href}
              href={mod.href}
              className={`bg-gradient-to-r ${mod.bg} rounded-lg border ${mod.border} p-5 hover:shadow-md transition-all group`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform" style={{ backgroundColor: mod.accent }}>
                    {mod.icon}
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-[var(--text-primary)]">{mod.title}</h3>
                    <p className="text-xs text-[var(--text-secondary)] mt-0.5 max-w-56">{mod.desc}</p>
                  </div>
                </div>
                <span className={`text-[11px] px-2 py-0.5 rounded-full font-medium ${mod.badge.color}`}>
                  {mod.badge.label}
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5 mb-3">
                {mod.tags.map((tag) => (
                  <span key={tag} className="px-2 py-0.5 bg-white/70 text-[11px] rounded border border-white/50" style={{ color: mod.accent }}>
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-1 text-xs font-medium" style={{ color: mod.accent }}>
                进入模块 <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </Link>
          ))}
        </div>

        {/* Bottom: Recent Activity + Quick Stats */}
        <div className="grid grid-cols-3 gap-4">
          {/* Recent Activity */}
          <div className="col-span-2 bg-white rounded-lg border border-[var(--border)] p-4">
            <div className="flex items-center gap-2 mb-3">
              <Clock size={14} className="text-[var(--text-secondary)]" />
              <h3 className="text-sm font-medium text-[var(--text-primary)]">最近动态</h3>
            </div>
            <div className="space-y-2.5">
              {recentActivities.map((a, i) => (
                <div key={i} className="flex items-center gap-3 p-2.5 bg-gray-50 rounded-md border border-[var(--border)]">
                  {a.icon}
                  <span className="flex-1 text-xs text-[var(--text-primary)]">{a.text}</span>
                  <span className="text-[11px] px-2 py-0.5 bg-white rounded border border-[var(--border)] text-[var(--text-secondary)]">{a.tag}</span>
                  <span className="text-[11px] text-[var(--text-disabled)] shrink-0">{a.time}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Progress */}
          <div className="bg-white rounded-lg border border-[var(--border)] p-4">
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp size={14} className="text-indigo-500" />
              <h3 className="text-sm font-medium text-[var(--text-primary)]">本期进度</h3>
            </div>
            <div className="space-y-3">
              {[
                { label: '课程开发完成率', value: 75, color: '#4F46E5' },
                { label: '专业规划进度', value: 60, color: '#0891B2' },
                { label: '人培方案审核', value: 88, color: '#059669' },
                { label: '课题申报率', value: 50, color: '#D97706' },
              ].map((item) => (
                <div key={item.label}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-[var(--text-secondary)]">{item.label}</span>
                    <span className="text-xs font-medium" style={{ color: item.color }}>{item.value}%</span>
                  </div>
                  <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full rounded-full transition-all" style={{ width: `${item.value}%`, backgroundColor: item.color }} />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-3 border-t border-[var(--border)]">
              <div className="flex items-center gap-2">
                <Star size={13} className="text-amber-400" />
                <span className="text-xs text-[var(--text-secondary)]">本学期综合评分</span>
                <span className="ml-auto text-sm font-semibold text-amber-500">92分</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
