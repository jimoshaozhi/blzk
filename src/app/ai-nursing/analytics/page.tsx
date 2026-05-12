'use client';

import { useState } from 'react';
import { TrendingUp, TrendingDown, DollarSign, CalendarClock, Star, Users, BarChart3, PieChart, ArrowUp, ArrowDown, Minus } from 'lucide-react';

const weeklyRevenue = [
  { day: '周一', amount: 8520, orders: 42 },
  { day: '周二', amount: 9340, orders: 47 },
  { day: '周三', amount: 7860, orders: 38 },
  { day: '周四', amount: 11200, orders: 56 },
  { day: '周五', amount: 13400, orders: 67 },
  { day: '周六', amount: 15800, orders: 79 },
  { day: '周日', amount: 12600, orders: 63 },
];
const maxAmount = Math.max(...weeklyRevenue.map(d => d.amount));

const serviceRanking = [
  { name: '术后护理', orders: 312, revenue: 87360, growth: 12.3 },
  { name: '产后护理', orders: 245, revenue: 78400, growth: 8.7 },
  { name: '老年护理', orders: 198, revenue: 39600, growth: 15.2 },
  { name: '母婴护理', orders: 167, revenue: 63460, growth: -2.4 },
  { name: '换药护理', orders: 134, revenue: 20100, growth: 5.6 },
  { name: '静脉输液', orders: 98, revenue: 11760, growth: 3.1 },
];

const reviews = [
  { user: '随风微笑', service: '术后护理', nurse: '王丽护士', rating: 5, content: '护士非常专业，服务态度很好，下次还会预约！', time: '2026-04-22 11:30' },
  { user: '边芊', service: '产后护理', nurse: '张芳护士', rating: 5, content: '很专业，宝宝很喜欢护士阿姨。', time: '2026-04-22 13:00' },
  { user: '臻妙木雕', service: '老年护理', nurse: '刘婷护士', rating: 4, content: '服务很好，老人很满意，就是来的稍微晚了一点。', time: '2026-04-21 16:45' },
  { user: '浩明9', service: '换药护理', nurse: '陈梅护士', rating: 5, content: '操作熟练，换药过程没有感觉到疼痛，非常感谢！', time: '2026-04-21 10:20' },
];

const deptRevenue = [
  { dept: '外科', revenue: 98400, percent: 35 },
  { dept: '妇产科', revenue: 78400, percent: 28 },
  { dept: '老年科', revenue: 56000, percent: 20 },
  { dept: '内科', revenue: 28000, percent: 10 },
  { dept: '其他', percent: 7, revenue: 19600 },
];
const deptColors = ['bg-emerald-500', 'bg-blue-500', 'bg-purple-500', 'bg-orange-400', 'bg-gray-300'];

export default function AnalyticsPage() {
  const [period, setPeriod] = useState<'week' | 'month' | 'year'>('week');

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)] mb-1">经营分析</h1>
          <p className="text-[var(--text-secondary)]">平台营收、订单、护士、满意度综合数据看板</p>
        </div>
        <div className="flex gap-1 bg-gray-100 rounded-lg p-1">
          {(['week', 'month', 'year'] as const).map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`px-3 py-1.5 text-sm rounded-md transition-colors ${period === p ? 'bg-white text-emerald-600 shadow-sm' : 'text-[var(--text-secondary)]'}`}
            >
              {p === 'week' ? '本周' : p === 'month' ? '本月' : '本年'}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        {[
          { label: '总营收', value: '¥78,520', change: '+12.3%', up: true, icon: <DollarSign className="w-5 h-5" />, color: '#00B96B', bg: 'bg-emerald-50' },
          { label: '总订单', value: '392', change: '+8.7%', up: true, icon: <CalendarClock className="w-5 h-5" />, color: '#1677FF', bg: 'bg-blue-50' },
          { label: '新增用户', value: '156', change: '+15.2%', up: true, icon: <Users className="w-5 h-5" />, color: '#722ED1', bg: 'bg-purple-50' },
          { label: '综合评分', value: '4.92', change: '+0.04', up: true, icon: <Star className="w-5 h-5" />, color: '#FAAD14', bg: 'bg-yellow-50' },
        ].map((kpi, i) => (
          <div key={i} className="bg-white rounded-lg border border-[var(--border)] p-4">
            <div className="flex items-center justify-between mb-3">
              <div className={`w-10 h-10 rounded-lg ${kpi.bg} flex items-center justify-center`} style={{ color: kpi.color }}>
                {kpi.icon}
              </div>
              <span className={`flex items-center gap-0.5 text-xs font-medium ${kpi.up ? 'text-emerald-500' : 'text-red-500'}`}>
                {kpi.up ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />}
                {kpi.change}
              </span>
            </div>
            <p className="text-2xl font-bold text-[var(--text-primary)]">{kpi.value}</p>
            <p className="text-xs text-[var(--text-secondary)] mt-0.5">{kpi.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-6 mb-6">
        {/* Revenue Chart */}
        <div className="col-span-2 bg-white rounded-lg border border-[var(--border)] p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-[var(--text-primary)]">每日营收趋势</h3>
            <span className="text-xs text-[var(--text-secondary)]">单位：元</span>
          </div>
          <div className="flex items-end gap-3 h-48 px-2">
            {weeklyRevenue.map((d, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <span className="text-xs text-[var(--text-secondary)]">{(d.amount / 1000).toFixed(1)}k</span>
                <div
                  className="w-full rounded-t-md bg-gradient-to-t from-emerald-500 to-emerald-300 min-h-[4px] transition-all hover:opacity-80 cursor-pointer"
                  style={{ height: `${(d.amount / maxAmount) * 160}px` }}
                  title={`¥${d.amount} / ${d.orders}单`}
                />
                <span className="text-xs text-[var(--text-secondary)]">{d.day}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Dept Revenue */}
        <div className="bg-white rounded-lg border border-[var(--border)] p-4">
          <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-4">科室营收占比</h3>
          {/* Simple bar chart */}
          <div className="flex h-4 rounded-full overflow-hidden mb-4">
            {deptRevenue.map((d, i) => (
              <div key={i} className={`${deptColors[i]}`} style={{ width: `${d.percent}%` }} title={d.dept} />
            ))}
          </div>
          <div className="space-y-2.5">
            {deptRevenue.map((d, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className={`w-2.5 h-2.5 rounded-full ${deptColors[i]}`} />
                  <span className="text-sm text-[var(--text-secondary)]">{d.dept}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium text-[var(--text-primary)]">¥{d.revenue.toLocaleString()}</span>
                  <span className="text-xs text-[var(--text-secondary)] w-8 text-right">{d.percent}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* Service Ranking */}
        <div className="bg-white rounded-lg border border-[var(--border)] p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-[var(--text-primary)]">服务项目排行</h3>
            <BarChart3 className="w-4 h-4 text-[var(--text-secondary)]" />
          </div>
          <div className="space-y-3">
            {serviceRanking.map((s, i) => (
              <div key={i} className="flex items-center gap-3">
                <span className={`w-5 h-5 rounded flex items-center justify-center text-xs font-bold ${i < 3 ? 'bg-emerald-100 text-emerald-600' : 'bg-gray-100 text-gray-400'}`}>{i + 1}</span>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-[var(--text-primary)]">{s.name}</span>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-bold text-[var(--text-primary)]">¥{s.revenue.toLocaleString()}</span>
                      <span className={`flex items-center gap-0.5 text-xs ${s.growth > 0 ? 'text-emerald-500' : 'text-red-500'}`}>
                        {s.growth > 0 ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />}
                        {Math.abs(s.growth)}%
                      </span>
                    </div>
                  </div>
                  <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-emerald-400 to-emerald-600 rounded-full"
                      style={{ width: `${(s.orders / serviceRanking[0].orders) * 100}%` }}
                    />
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] mt-0.5">{s.orders} 单</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Reviews */}
        <div className="bg-white rounded-lg border border-[var(--border)] p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-[var(--text-primary)]">最新评价</h3>
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
              <span className="text-sm font-bold text-[var(--text-primary)]">4.92</span>
              <span className="text-xs text-[var(--text-secondary)]">综合评分</span>
            </div>
          </div>
          <div className="space-y-3">
            {reviews.map((r, i) => (
              <div key={i} className="p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 text-xs font-medium">
                      {r.user[0]}
                    </div>
                    <div>
                      <span className="text-sm font-medium text-[var(--text-primary)]">{r.user}</span>
                      <span className="text-xs text-[var(--text-secondary)] ml-2">{r.service} · {r.nurse}</span>
                    </div>
                  </div>
                  <div className="flex gap-0.5">
                    {Array.from({ length: r.rating }).map((_, j) => (
                      <Star key={j} className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                </div>
                <p className="text-sm text-[var(--text-secondary)]">{r.content}</p>
                <p className="text-xs text-gray-400 mt-1">{r.time}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
