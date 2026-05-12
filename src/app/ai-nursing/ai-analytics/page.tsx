'use client';

import { useState, useEffect, useCallback } from 'react';
import { TrendingUp, ArrowUp, ArrowDown, Bot, Zap, Brain, Target, ShieldCheck, AlertTriangle, Users, Activity, Lightbulb, RefreshCw, Loader2 } from 'lucide-react';

const aiDispatchData = [
  { day: '周一', ai: 36, manual: 6 },
  { day: '周二', ai: 40, manual: 7 },
  { day: '周三', ai: 33, manual: 5 },
  { day: '周四', ai: 50, manual: 6 },
  { day: '周五', ai: 60, manual: 7 },
  { day: '周六', ai: 72, manual: 7 },
  { day: '周日', ai: 57, manual: 6 },
];
const maxDispatch = Math.max(...aiDispatchData.map(d => d.ai + d.manual));

const heatmapData = [
  [3, 5, 4, 2],
  [4, 6, 3, 1],
  [3, 4, 3, 2],
  [5, 7, 5, 2],
  [6, 8, 6, 3],
  [7, 9, 7, 3],
  [5, 7, 5, 2],
];
const heatmapMax = 9;
const timeSlots = ['上午', '下午', '晚上', '夜间'];
const weekDays = ['周一', '周二', '周三', '周四', '周五', '周六', '周日'];

const aiAlerts = [
  { type: '订单异常', count: 3, status: 'warning', desc: '检测到3笔订单存在地址偏差', trend: -2 },
  { type: '评分异常', count: 1, status: 'danger', desc: '护士陈梅近3日评分骤降0.8', trend: 1 },
  { type: '超时预警', count: 5, status: 'warning', desc: '5笔订单预计响应超时', trend: 2 },
  { type: '投诉风险', count: 2, status: 'info', desc: 'AI识别2笔订单存在潜在投诉', trend: -1 },
];

const ageDistribution = [
  { range: '0-18', percent: 8 },
  { range: '19-30', percent: 22 },
  { range: '31-45', percent: 28 },
  { range: '46-60', percent: 25 },
  { range: '60+', percent: 17 },
];
const ageMax = Math.max(...ageDistribution.map(a => a.percent));

const servicePreference = [
  { name: '术后护理', percent: 32 },
  { name: '产后护理', percent: 24 },
  { name: '老年护理', percent: 20 },
  { name: '母婴护理', percent: 14 },
  { name: '其他', percent: 10 },
];

export default function AIAnalyticsPage() {
  const [period, setPeriod] = useState<'week' | 'month' | 'year'>('week');
  const [aiInsights, setAiInsights] = useState<{
    demand: { highlight: string; desc: string };
    revenue: { highlight: string; desc: string };
    suggestion: { highlight: string; desc: string };
  } | null>(null);
  const [insightsLoading, setInsightsLoading] = useState(false);

  const fetchInsights = useCallback(async () => {
    setInsightsLoading(true);
    try {
      const res = await fetch('/api/ai-analytics', { method: 'POST' });
      if (res.ok) {
        const data = await res.json();
        setAiInsights(data);
      }
    } catch {
      // keep previous data on error
    } finally {
      setInsightsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchInsights();
  }, [fetchInsights]);

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <h1 className="text-2xl font-bold text-[var(--text-primary)]">AI运营分析</h1>
            <span className="text-xs px-2 py-0.5 bg-emerald-50 text-emerald-600 rounded-full border border-emerald-100">AI Powered</span>
          </div>
          <p className="text-[var(--text-secondary)]">AI派单、智能匹配、质量监控、用户画像、预测建议</p>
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

      {/* AI KPI Cards */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        {[
          { label: 'AI派单成功率', value: '94.6%', change: '+2.1%', up: true, icon: <Bot className="w-5 h-5" />, color: '#00B96B', bg: 'bg-emerald-50' },
          { label: '智能匹配准确率', value: '97.8%', change: '+1.3%', up: true, icon: <Target className="w-5 h-5" />, color: '#1677FF', bg: 'bg-blue-50' },
          { label: 'AI响应时间', value: '1.2s', change: '-0.3s', up: true, icon: <Zap className="w-5 h-5" />, color: '#FAAD14', bg: 'bg-yellow-50' },
          { label: 'AI节省成本', value: '¥12,680', change: '+18.5%', up: true, icon: <Brain className="w-5 h-5" />, color: '#722ED1', bg: 'bg-purple-50' },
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

      {/* AI Dispatch Analysis + Heatmap */}
      <div className="grid grid-cols-3 gap-6 mb-6">
        <div className="col-span-2 bg-white rounded-lg border border-[var(--border)] p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-[var(--text-primary)]">AI智能派单分析</h3>
            <div className="flex items-center gap-4 text-xs">
              <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-emerald-500" /> AI派单</span>
              <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-gray-300" /> 人工派单</span>
            </div>
          </div>
          <div className="flex items-end gap-3 h-48 px-2">
            {aiDispatchData.map((d, i) => {
              const total = d.ai + d.manual;
              const aiH = (d.ai / maxDispatch) * 160;
              const manH = (d.manual / maxDispatch) * 160;
              return (
                <div key={i} className="flex-1 flex flex-col items-center gap-1">
                  <span className="text-xs text-[var(--text-secondary)]">{Math.round((d.ai / total) * 100)}%</span>
                  <div className="w-full flex flex-col items-center">
                    <div
                      className="w-full rounded-t-md bg-gray-300 min-h-[2px]"
                      style={{ height: `${manH}px` }}
                      title={`人工: ${d.manual}单`}
                    />
                    <div
                      className="w-full bg-gradient-to-t from-emerald-500 to-emerald-300 min-h-[2px]"
                      style={{ height: `${aiH}px` }}
                      title={`AI: ${d.ai}单`}
                    />
                  </div>
                  <span className="text-xs text-[var(--text-secondary)]">{d.day}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white rounded-lg border border-[var(--border)] p-4">
          <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-4">护士负载热力图</h3>
          <div className="space-y-1.5">
            <div className="flex gap-1.5 ml-8">
              {timeSlots.map((t, i) => (
                <span key={i} className="flex-1 text-center text-[10px] text-[var(--text-secondary)]">{t}</span>
              ))}
            </div>
            {weekDays.map((day, di) => (
              <div key={di} className="flex items-center gap-1.5">
                <span className="w-6 text-[10px] text-[var(--text-secondary)] text-right">{day}</span>
                {heatmapData[di].map((v, ti) => (
                  <div
                    key={ti}
                    className="flex-1 h-7 rounded-sm flex items-center justify-center text-[10px] font-medium cursor-pointer transition-transform hover:scale-105"
                    style={{
                      backgroundColor: `rgba(16, 185, 129, ${0.1 + (v / heatmapMax) * 0.7})`,
                      color: v / heatmapMax > 0.5 ? 'white' : '#6b7280',
                    }}
                    title={`${day} ${timeSlots[ti]}: ${v}人在岗`}
                  >
                    {v}
                  </div>
                ))}
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between mt-3 text-[10px] text-[var(--text-secondary)]">
            <span>低负载</span>
            <div className="flex gap-0.5">
              {[0.15, 0.3, 0.45, 0.6, 0.75].map((o, i) => (
                <div key={i} className="w-4 h-2.5 rounded-sm" style={{ backgroundColor: `rgba(16, 185, 129, ${o})` }} />
              ))}
            </div>
            <span>高负载</span>
          </div>
        </div>
      </div>

      {/* AI Quality Monitor + User Profile */}
      <div className="grid grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-lg border border-[var(--border)] p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-[var(--text-primary)]">AI质量监控</h3>
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="space-y-3">
            {aiAlerts.map((a, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                    a.status === 'danger' ? 'bg-red-50 text-red-500' :
                    a.status === 'warning' ? 'bg-yellow-50 text-yellow-500' :
                    'bg-blue-50 text-blue-500'
                  }`}>
                    <AlertTriangle className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-[var(--text-primary)]">{a.type}</span>
                      <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                        a.status === 'danger' ? 'bg-red-100 text-red-600' :
                        a.status === 'warning' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-blue-100 text-blue-600'
                      }`}>
                        {a.count}项
                      </span>
                    </div>
                    <p className="text-xs text-[var(--text-secondary)] mt-0.5">{a.desc}</p>
                  </div>
                </div>
                <span className={`flex items-center gap-0.5 text-xs ${a.trend > 0 ? 'text-red-500' : 'text-emerald-500'}`}>
                  {a.trend > 0 ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />}
                  {Math.abs(a.trend)}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg border border-[var(--border)] p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-[var(--text-primary)]">AI用户画像分析</h3>
            <Users className="w-4 h-4 text-[var(--text-secondary)]" />
          </div>
          <div className="mb-5">
            <p className="text-xs text-[var(--text-secondary)] mb-2">用户年龄分布</p>
            <div className="flex items-end gap-2 h-24">
              {ageDistribution.map((a, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-1">
                  <span className="text-[10px] text-[var(--text-secondary)]">{a.percent}%</span>
                  <div
                    className="w-full rounded-t-md bg-gradient-to-t from-blue-500 to-blue-300 min-h-[4px]"
                    style={{ height: `${(a.percent / ageMax) * 72}px` }}
                  />
                  <span className="text-[10px] text-[var(--text-secondary)]">{a.range}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs text-[var(--text-secondary)] mb-2">服务偏好 TOP5</p>
            <div className="space-y-2">
              {servicePreference.map((s, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span className="text-xs text-[var(--text-secondary)] w-14 text-right">{s.name}</span>
                  <div className="flex-1 h-4 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-emerald-400 to-emerald-600 rounded-full flex items-center justify-end pr-1.5"
                      style={{ width: `${s.percent}%`, minWidth: '30px' }}
                    >
                      <span className="text-[10px] text-white font-medium">{s.percent}%</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* AI Predictions & Suggestions - Powered by DeepSeek */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <h3 className="text-sm font-semibold text-[var(--text-primary)]">AI智能洞察</h3>
          <span className="text-[10px] px-1.5 py-0.5 bg-emerald-50 text-emerald-600 rounded border border-emerald-100">DeepSeek</span>
        </div>
        <button
          onClick={fetchInsights}
          disabled={insightsLoading}
          className="flex items-center gap-1 px-2.5 py-1 text-xs text-emerald-600 bg-emerald-50 rounded-md hover:bg-emerald-100 transition-colors disabled:opacity-50"
        >
          {insightsLoading ? <Loader2 className="w-3 h-3 animate-spin" /> : <RefreshCw className="w-3 h-3" />}
          {insightsLoading ? '分析中...' : '重新分析'}
        </button>
      </div>
      <div className="grid grid-cols-3 gap-4">
        {[
          {
            icon: <Activity className="w-5 h-5" />,
            color: '#00B96B', bg: 'bg-emerald-50',
            title: '需求预测',
            highlight: aiInsights?.demand.highlight ?? '加载中...',
            desc: aiInsights?.demand.desc ?? '正在调用DeepSeek分析平台数据，请稍候...',
          },
          {
            icon: <TrendingUp className="w-5 h-5" />,
            color: '#1677FF', bg: 'bg-blue-50',
            title: '营收预测',
            highlight: aiInsights?.revenue.highlight ?? '加载中...',
            desc: aiInsights?.revenue.desc ?? '正在调用DeepSeek分析平台数据，请稍候...',
          },
          {
            icon: <Lightbulb className="w-5 h-5" />,
            color: '#FAAD14', bg: 'bg-yellow-50',
            title: '运营建议',
            highlight: aiInsights?.suggestion.highlight ?? '加载中...',
            desc: aiInsights?.suggestion.desc ?? '正在调用DeepSeek分析平台数据，请稍候...',
          },
        ].map((card, i) => (
          <div key={i} className={`bg-white rounded-lg border border-[var(--border)] p-4 transition-opacity ${insightsLoading ? 'opacity-60' : ''}`}>
            <div className="flex items-center gap-2 mb-3">
              <div className={`w-8 h-8 rounded-lg ${card.bg} flex items-center justify-center`} style={{ color: card.color }}>
                {card.icon}
              </div>
              <h3 className="text-sm font-semibold text-[var(--text-primary)]">{card.title}</h3>
            </div>
            {insightsLoading && !aiInsights ? (
              <div className="flex items-center gap-2 py-4">
                <Loader2 className="w-4 h-4 animate-spin text-emerald-500" />
                <span className="text-sm text-[var(--text-secondary)]">DeepSeek 分析中...</span>
              </div>
            ) : (
              <>
                <p className="text-base font-bold text-[var(--text-primary)] mb-2">{card.highlight}</p>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{card.desc}</p>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
