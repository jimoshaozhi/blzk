'use client';

import { useState } from 'react';
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  Download,
  FileText,
  AlertTriangle,
  CheckCircle,
  Home,
  Clock,
  Brain,
  UserCheck,
  Zap,
} from 'lucide-react';
import { mockStatistics } from '@/lib/mock-data';

export default function QCStatistics() {
  const [period, setPeriod] = useState<'month' | 'quarter' | 'year'>('month');
  const stats = mockStatistics;

  const problemTop5 = [
    { name: '主诉不完整', count: 342, rate: 15.3, trend: '+5%' },
    { name: '知情同意缺失', count: 286, rate: 12.8, trend: '-2%' },
    { name: '过敏史未填', count: 234, rate: 10.5, trend: '+1%' },
    { name: '病程记录不及时', count: 198, rate: 8.9, trend: '-8%' },
    { name: '诊断依据不充分', count: 176, rate: 7.9, trend: '+3%' },
  ];

  const deptComparison = [
    { name: '内分泌科', passRate: 96.1, problems: 12, trend: 'up' },
    { name: '心内科', passRate: 94.5, problems: 18, trend: 'up' },
    { name: '肾内科', passRate: 93.2, problems: 15, trend: 'down' },
    { name: '骨科', passRate: 92.3, problems: 22, trend: 'up' },
    { name: '神经内科', passRate: 91.8, problems: 25, trend: 'down' },
    { name: '消化内科', passRate: 89.5, problems: 32, trend: 'down' },
  ];

  const monthlyTrend = [
    { month: '1月', passRate: 88.5, volume: 2100 },
    { month: '2月', passRate: 89.2, volume: 2350 },
    { month: '3月', passRate: 90.1, volume: 2580 },
    { month: '4月', passRate: 89.8, volume: 2420 },
    { month: '5月', passRate: 91.0, volume: 2680 },
    { month: '6月', passRate: 91.0, volume: 2487 },
  ];

  const aiVsManual = {
    aiTotal: 19896,
    aiPass: 18156,
    aiRate: 91.3,
    manualTotal: 4974,
    manualPass: 4311,
    manualRate: 86.7,
  };

  return (
    <div className="h-screen bg-[var(--background)] flex flex-col overflow-hidden">
      {/* Header */}
      <header className="bg-[var(--surface)] border-b border-[var(--border)] px-4 py-2 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-[#1677FF] rounded-lg flex items-center justify-center">
            <BarChart3 className="w-4 h-4 text-white" />
          </div>
          <a href="/" className="p-1.5 hover:bg-gray-50 rounded-lg">
            <Home size={18} className="text-[var(--text-secondary)]" />
          </a>
          <span className="text-base font-semibold text-[var(--text-primary)]">统计分析</span>
        </div>
        <div className="flex items-center gap-2">
          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value as typeof period)}
            className="px-2 py-1.5 text-xs border border-[var(--border)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20"
          >
            <option value="month">近30天</option>
            <option value="quarter">近90天</option>
            <option value="year">近一年</option>
          </select>
          <button className="flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] bg-[var(--surface-hover)] border border-[var(--border)] rounded-lg hover:bg-[var(--background)]">
            <Download size={12} /> 导出
          </button>
        </div>
      </header>

      {/* Content */}
      <div className="flex-1 overflow-auto p-3">
        <div className="flex flex-col gap-3">
          {/* Overview Cards */}
          <div className="grid grid-cols-4 gap-3 shrink-0">
            <div className="bg-[var(--surface)] rounded-lg p-3 border border-[var(--border)]">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-lg bg-[var(--primary)]/10 flex items-center justify-center">
                  <FileText size={16} className="text-[var(--primary)]" />
                </div>
                <span className="text-[10px] text-[var(--success)] font-medium flex items-center gap-0.5">
                  <TrendingUp size={10} /> +5.2%
                </span>
              </div>
              <p className="text-xl font-semibold text-[var(--text-primary)]">24,870</p>
              <p className="text-[10px] text-[var(--text-secondary)] mt-0.5">累计病历总数</p>
            </div>

            <div className="bg-[var(--surface)] rounded-lg p-3 border border-[var(--border)]">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-lg bg-[var(--success)]/10 flex items-center justify-center">
                  <CheckCircle size={16} className="text-[var(--success)]" />
                </div>
                <span className="text-[10px] text-[var(--success)] font-medium flex items-center gap-0.5">
                  <TrendingUp size={10} /> +2.1%
                </span>
              </div>
              <p className="text-xl font-semibold text-[var(--text-primary)]">91.0%</p>
              <p className="text-[10px] text-[var(--text-secondary)] mt-0.5">累计合格率</p>
            </div>

            <div className="bg-[var(--surface)] rounded-lg p-3 border border-[var(--border)]">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-lg bg-[var(--error)]/10 flex items-center justify-center">
                  <AlertTriangle size={16} className="text-[var(--error)]" />
                </div>
                <span className="text-[10px] text-[var(--error)] font-medium flex items-center gap-0.5">
                  <TrendingUp size={10} /> +1.3%
                </span>
              </div>
              <p className="text-xl font-semibold text-[var(--text-primary)]">2,238</p>
              <p className="text-[10px] text-[var(--text-secondary)] mt-0.5">发现问题总数</p>
            </div>

            <div className="bg-[var(--surface)] rounded-lg p-3 border border-[var(--border)]">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-lg bg-[var(--warning)]/10 flex items-center justify-center">
                  <Clock size={16} className="text-[var(--warning)]" />
                </div>
              </div>
              <p className="text-xl font-semibold text-[var(--text-primary)]">96.2%</p>
              <p className="text-[10px] text-[var(--text-secondary)] mt-0.5">整改完成率</p>
            </div>
          </div>

          {/* Middle Section */}
          <div className="grid grid-cols-3 gap-3">
            {/* Problem Top 5 */}
            <div className="col-span-2 bg-[var(--surface)] rounded-lg p-3 border border-[var(--border)]">
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-sm font-medium text-[var(--text-primary)]">问题类型TOP5</h2>
                <div className="flex items-center gap-3 text-[10px]">
                  <span className="text-[var(--error)]">↑ 上升</span>
                  <span className="text-[var(--success)]">↓ 下降</span>
                </div>
              </div>
              <div className="space-y-2">
                {problemTop5.map((item, index) => (
                  <div key={index} className="flex items-center gap-3 p-2 bg-[var(--background)] rounded">
                    <span className={`w-5 h-5 rounded flex items-center justify-center text-[10px] font-medium ${
                      index < 2 ? 'bg-red-50 text-[#FF4D4F]' :
                      index < 4 ? 'bg-amber-50 text-[#D48806]' :
                      'bg-blue-50 text-[#1677FF]'
                    }`}>
                      {index + 1}
                    </span>
                    <span className="flex-1 text-xs text-[var(--text-primary)]">{item.name}</span>
                    <span className="text-xs text-[var(--text-secondary)]">{item.count}份</span>
                    <span className="text-xs text-[var(--text-disabled)]">{item.rate}%</span>
                    <span className={`inline-flex items-center gap-0.5 text-[10px] ${
                      item.trend.startsWith('+') ? 'text-[#FF4D4F]' : 'text-[#52C41A]'
                    }`}>
                      {item.trend.startsWith('+') ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Problem Distribution */}
            <div className="bg-[var(--surface)] rounded-lg p-3 border border-[var(--border)]">
              <h2 className="text-sm font-medium text-[var(--text-primary)] mb-3">问题分布</h2>
              <div className="space-y-3">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-[var(--text-primary)]">形式质控</span>
                    <span className="text-xs font-medium text-[var(--text-primary)]">320</span>
                  </div>
                  <div className="h-2 bg-[var(--background)] rounded-full overflow-hidden">
                    <div className="h-full bg-[var(--primary)] rounded-full" style={{ width: '58%' }} />
                  </div>
                  <span className="text-[9px] text-[var(--text-disabled)]">58%</span>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-[var(--text-primary)]">内涵质控</span>
                    <span className="text-xs font-medium text-[var(--text-primary)]">230</span>
                  </div>
                  <div className="h-2 bg-[var(--background)] rounded-full overflow-hidden">
                    <div className="h-full bg-[var(--warning)] rounded-full" style={{ width: '42%' }} />
                  </div>
                  <span className="text-[9px] text-[var(--text-disabled)]">42%</span>
                </div>
              </div>
              <div className="mt-4 pt-3 border-t border-[var(--border)]">
                <h3 className="text-xs font-medium text-[var(--text-primary)] mb-2">问题分类</h3>
                <div className="grid grid-cols-2 gap-2">
                  <div className="p-2 bg-[var(--background)] rounded text-center">
                    <p className="text-sm font-bold text-[var(--primary)]">120</p>
                    <p className="text-[9px] text-[var(--text-disabled)]">主诉不规范</p>
                  </div>
                  <div className="p-2 bg-[var(--background)] rounded text-center">
                    <p className="text-sm font-bold text-[var(--primary)]">95</p>
                    <p className="text-[9px] text-[var(--text-disabled)]">诊断依据不充分</p>
                  </div>
                  <div className="p-2 bg-[var(--background)] rounded text-center">
                    <p className="text-sm font-bold text-[var(--warning)]">85</p>
                    <p className="text-[9px] text-[var(--text-disabled)]">知情同意缺失</p>
                  </div>
                  <div className="p-2 bg-[var(--background)] rounded text-center">
                    <p className="text-sm font-bold text-[var(--warning)]">68</p>
                    <p className="text-[9px] text-[var(--text-disabled)]">病程记录不及时</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="grid grid-cols-3 gap-3">
            {/* Department Ranking */}
            <div className="bg-[var(--surface)] rounded-lg p-3 border border-[var(--border)]">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm font-medium text-[var(--text-primary)]">科室质量排名</h2>
              </div>
              <div className="space-y-2">
                {deptComparison.map((dept, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <span className={`w-4 text-xs font-medium ${index < 3 ? 'text-[var(--primary)]' : 'text-[var(--text-secondary)]'}`}>
                      {index + 1}
                    </span>
                    <span className="w-20 text-xs text-[var(--text-primary)] truncate">{dept.name}</span>
                    <div className="flex-1 h-1.5 bg-[var(--background)] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#1677FF] rounded-full"
                        style={{ width: `${dept.passRate}%` }}
                      />
                    </div>
                    <span className={`w-10 text-xs font-medium ${dept.passRate >= 90 ? 'text-[var(--success)]' : dept.passRate >= 85 ? 'text-[var(--warning)]' : 'text-[var(--error)]'}`}>
                      {dept.passRate}%
                    </span>
                    <span className="w-8 text-[10px] text-[var(--text-disabled)]">{dept.problems}份</span>
                    <span className={`inline-flex items-center ${dept.trend === 'up' ? 'text-[#52C41A]' : 'text-[#FF4D4F]]'}`}>
                      {dept.trend === 'up' ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Monthly Trend */}
            <div className="bg-[var(--surface)] rounded-lg p-3 border border-[var(--border)]">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm font-medium text-[var(--text-primary)]">月度合格率趋势</h2>
                <span className="text-[10px] text-[var(--success)]">近6个月</span>
              </div>
              <div className="flex items-end gap-1 h-28">
                {monthlyTrend.map((item, index) => (
                  <div key={index} className="flex-1 flex flex-col items-center gap-1">
                    <div className="w-full flex flex-col items-center">
                      <span className="text-[9px] text-[#1677FF] font-medium">{item.passRate}%</span>
                      <div
                        className="w-full bg-[#1677FF] rounded-t"
                        style={{ height: `${(item.passRate / 100) * 80}px` }}
                      />
                    </div>
                    <span className="text-[9px] text-[var(--text-disabled)]">{item.month}</span>
                  </div>
                ))}
              </div>
              <div className="mt-2 pt-2 border-t border-[var(--border)] flex items-center justify-between">
                <span className="text-[10px] text-[var(--text-secondary)]">平均: 89.9%</span>
                <span className="text-[10px] text-[#52C41A]">↑ +2.5%</span>
              </div>
            </div>

            {/* AI vs Manual */}
            <div className="bg-[var(--surface)] rounded-lg p-3 border border-[var(--border)]">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm font-medium text-[var(--text-primary)]">AI vs 人工审核</h2>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-purple-50 border border-purple-100 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Brain size={14} className="text-[#722ED1]" />
                    <span className="text-xs text-[#722ED1]">AI智能审核</span>
                  </div>
                  <p className="text-lg font-bold text-[#722ED1]">{aiVsManual.aiRate}%</p>
                  <p className="text-[10px] text-[var(--text-secondary)] mt-1">
                    {aiVsManual.aiTotal.toLocaleString()} 份 / 合格率
                  </p>
                  <div className="mt-2 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-[#722ED1] rounded-full" style={{ width: `${aiVsManual.aiRate}%` }} />
                  </div>
                </div>
                <div className="p-3 bg-amber-50 border border-amber-100 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <UserCheck size={14} className="text-[#D48806]" />
                    <span className="text-xs text-[#D48806]">人工复核</span>
                  </div>
                  <p className="text-lg font-bold text-[#D48806]">{aiVsManual.manualRate}%</p>
                  <p className="text-[10px] text-[var(--text-secondary)] mt-1">
                    {aiVsManual.manualTotal.toLocaleString()} 份 / 合格率
                  </p>
                  <div className="mt-2 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-[#FAAD14] rounded-full" style={{ width: `${aiVsManual.manualRate}%` }} />
                  </div>
                </div>
              </div>
              <div className="mt-3 p-2 bg-[var(--background)] rounded border border-[var(--border)]">
                <div className="flex items-center justify-between text-[10px]">
                  <div className="flex items-center gap-2">
                    <Zap size={10} className="text-[#722ED1]" />
                    <span className="text-[var(--text-secondary)]">AI效率提升</span>
                  </div>
                  <span className="text-[#722ED1] font-medium">+4.6% 合格率</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
