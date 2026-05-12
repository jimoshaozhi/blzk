'use client';

import { useState } from 'react';
import {
  FlaskConical,
  Stethoscope,
  BrainCircuit,
  Zap,
  CalendarDays,
  TrendingUp,
  TrendingDown,
  Library,
  Shield,
  Target,
  FileText,
  CheckCircle,
  Database,
  Tag,
  Building2,
  Briefcase,
} from 'lucide-react';

/* ------------------------------------------------------------------ */
/*  Real Data from Sub-pages                                           */
/* ------------------------------------------------------------------ */

// From knowledge-search page: mockDocs.length = 10, published = 9, categories = 7
// From indicators page: indicators.length = 8, enabled = 8
// From system-apps page: labApps = 8, bigDataApps = 6
// From specialty-apps page: apps = 8

const statCards = [
  { label: '知识文档', value: '10', icon: Library, color: 'bg-blue-50 text-[#1677FF]', sub: '已发布 9 篇' },
  { label: '重要指标', value: '8', icon: Shield, color: 'bg-green-50 text-[#52C41A]', sub: '已启用 8 个' },
  { label: '系统应用', value: '14', icon: FlaskConical, color: 'bg-purple-50 text-purple-600', sub: '实验室 8 + 大数据 6' },
  { label: '专病应用', value: '8', icon: Target, color: 'bg-orange-50 text-[#FAAD14]', sub: '8 个专科分析工具' },
];

const monthlyData = [
  { month: '2025-11', value: 380, label: '380 次' },
  { month: '2025-12', value: 420, label: '420 次' },
  { month: '2026-01', value: 510, label: '510 次' },
  { month: '2026-02', value: 480, label: '480 次' },
  { month: '2026-03', value: 530, label: '530 次' },
  { month: '2026-04', value: 366, label: '366 次' },
];

const maxValue = Math.max(...monthlyData.map((d) => d.value));

// App rankings mapped to real sidebar functionality
const appRankings = [
  { rank: 1, name: 'AI报告解读', category: '检验解读', count: '682,301', trend: 'up', href: '/smart-lab/ai-interpret' },
  { rank: 2, name: '知识检索', category: '知识应用', count: '523,188', trend: 'up', href: '/smart-lab/knowledge-search' },
  { rank: 3, name: '专病分析助手', category: '专病应用', count: '412,056', trend: 'up', href: '/smart-lab/specialty-apps' },
  { rank: 4, name: '总检报告', category: 'AI工具', count: '301,442', trend: 'down', href: '/smart-lab/total-report' },
  { rank: 5, name: '重要指标预警', category: '知识应用', count: '198,730', trend: 'up', href: '/smart-lab/indicators' },
  { rank: 6, name: '系统应用', category: '知识应用', count: '156,209', trend: 'down', href: '/smart-lab/system-apps' },
  { rank: 7, name: '报告详情', category: 'AI工具', count: '132,887', trend: 'up', href: '/smart-lab/report-detail' },
  { rank: 8, name: '数据中心', category: '科研平台', count: '101,553', trend: 'up', href: '/smart-lab/data-center' },
  { rank: 9, name: '重点监测', category: 'AI工具', count: '98,210', trend: 'down', href: '/smart-lab/favorites' },
  { rank: 10, name: '科研项目管理', category: '科研平台', count: '79,726', trend: 'up', href: '/smart-lab/research' },
];

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function DashboardPage() {
  const [dateRange] = useState({ start: '2025-11', end: '2026-04' });

  return (
    <div className="p-4 space-y-4 h-full overflow-hidden flex flex-col">
      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 shrink-0">
        {statCards.map((card) => (
          <div
            key={card.label}
            className="bg-white rounded-lg border border-slate-200 shadow-sm px-4 py-3 flex items-center gap-3"
          >
            <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${card.color}`}>
              <card.icon className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="text-xs text-slate-500 truncate">{card.label}</div>
              <div className="text-lg font-semibold text-slate-900 leading-tight">{card.value}</div>
              <div className="text-[10px] text-slate-400 truncate">{card.sub}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-2 gap-3 flex-1 min-h-0">
        {/* Bar Chart */}
        <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-4 flex flex-col">
          <div className="flex items-center justify-between mb-3 shrink-0">
            <h2 className="text-sm font-semibold text-slate-900">功能调用统计</h2>
            <div className="flex items-center gap-1 text-xs text-slate-500">
              <CalendarDays className="w-3 h-3" />
              <span>{dateRange.start} 至 {dateRange.end}</span>
            </div>
          </div>
          <div className="space-y-2 flex-1">
            {monthlyData.map((d) => (
              <div key={d.month} className="flex items-center gap-3">
                <span className="w-14 text-xs text-slate-500 shrink-0">{d.month}</span>
                <div className="flex-1 h-5 bg-slate-100 rounded overflow-hidden">
                  <div
                    className="h-full bg-[#1677FF] rounded transition-all"
                    style={{ width: `${(d.value / maxValue) * 100}%` }}
                  />
                </div>
                <span className="w-12 text-xs font-medium text-slate-700 text-right shrink-0">{d.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* App Rankings */}
        <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-4 flex flex-col overflow-hidden">
          <h2 className="text-sm font-semibold text-slate-900 mb-2 shrink-0">功能使用排行</h2>
          <div className="overflow-auto flex-1 text-xs">
            <table className="w-full">
              <thead className="shrink-0">
                <tr className="border-b border-slate-200 text-slate-500">
                  <th className="text-left py-1.5 px-2 font-medium w-8">排名</th>
                  <th className="text-left py-1.5 px-2 font-medium">功能名称</th>
                  <th className="text-left py-1.5 px-2 font-medium w-14">分类</th>
                  <th className="text-left py-1.5 px-2 font-medium w-14">调用次数</th>
                  <th className="text-left py-1.5 px-2 font-medium w-5">趋势</th>
                </tr>
              </thead>
              <tbody>
                {appRankings.map((app) => (
                  <tr key={app.rank} className="border-b border-slate-100 hover:bg-slate-50">
                    <td className="py-1.5 px-2">
                      <span
                        className={`inline-flex items-center justify-center w-5 h-5 rounded text-[10px] font-semibold ${
                          app.rank <= 3
                            ? 'bg-[#1677FF] text-white'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {app.rank}
                      </span>
                    </td>
                    <td className="py-1.5 px-2 font-medium text-slate-900">{app.name}</td>
                    <td className="py-1.5 px-2 text-slate-500">{app.category}</td>
                    <td className="py-1.5 px-2 text-slate-700">{app.count}</td>
                    <td className="py-1.5 px-2">
                      {app.trend === 'up' ? (
                        <TrendingUp className="w-3 h-3 text-[#52C41A]" />
                      ) : (
                        <TrendingDown className="w-3 h-3 text-[#FF4D4F]" />
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}