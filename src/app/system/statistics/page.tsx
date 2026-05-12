'use client';

import { useState } from 'react';
import {
  BarChart3,
  TrendingUp,
  Download,
  FileText,
  Sparkles,
  Home,
} from 'lucide-react';
import { mockTemplates } from '@/lib/mock-data';

export default function SystemStatistics() {
  const [period, setPeriod] = useState<'week' | 'month' | 'quarter'>('month');

  const stats = {
    totalGenerated: 45820,
    aiGenerated: 38560,
    manualCreated: 7260,
    avgTime: '2.5分钟',
    passRate: 94.2,
    templatesUsed: mockTemplates.length,
  };

  const usageData = [
    { month: '10月', ai: 5200, manual: 980 },
    { month: '11月', ai: 5800, manual: 1050 },
    { month: '12月', ai: 6200, manual: 1100 },
    { month: '01月', ai: 6800, manual: 1200 },
    { month: '02月', ai: 7200, manual: 1250 },
    { month: '03月', ai: 7360, manual: 1680 },
  ];

  return (
    <div className="h-screen bg-[var(--background)] flex flex-col overflow-hidden">
      {/* Header */}
      <header className="bg-[var(--surface)] border-b border-[var(--border)] px-4 py-2 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-[#722ED1] rounded-lg flex items-center justify-center">
            <BarChart3 className="w-4 h-4 text-white" />
          </div>
          <a href="/" className="p-1.5 hover:bg-[var(--surface-hover)] rounded-lg">
            <Home size={18} className="text-[var(--text-secondary)]" />
          </a>
          <span className="text-base font-semibold text-[var(--text-primary)]">病历生成统计</span>
        </div>
        <div className="flex items-center gap-2">
          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value as typeof period)}
            className="px-2 py-1.5 text-xs border border-[var(--border)] rounded-lg bg-[var(--surface)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20"
          >
            <option value="week">近7天</option>
            <option value="month">近30天</option>
            <option value="quarter">近90天</option>
          </select>
          <button className="flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] bg-[var(--surface)] border border-[var(--border)] rounded-lg hover:bg-[var(--background)]">
            <Download size={12} /> 导出
          </button>
        </div>
      </header>

      {/* Content */}
      <div className="flex-1 overflow-hidden p-3">
        <div className="h-full flex flex-col gap-3">
          {/* Stats Cards */}
          <div className="grid grid-cols-3 gap-3 shrink-0">
            <div className="bg-[var(--primary)] rounded-lg p-3 text-white">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
                  <Sparkles size={16} />
                </div>
                <span className="text-xs opacity-80">AI生成病历总数</span>
              </div>
              <p className="text-2xl font-semibold">{stats.aiGenerated.toLocaleString()}</p>
              <div className="flex items-center gap-1 mt-1 text-xs opacity-80">
                <TrendingUp size={12} />
                <span>+12.5% 较上期</span>
              </div>
            </div>

            <div className="bg-[var(--surface)] rounded-lg p-3 border border-[var(--border)]">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center">
                  <FileText size={16} className="text-[#52C41A]" />
                </div>
                <span className="text-xs text-[var(--text-secondary)]">病历生成总数</span>
              </div>
              <p className="text-xl font-semibold text-[var(--text-primary)]">{stats.totalGenerated.toLocaleString()}</p>
              <div className="flex items-center gap-3 mt-1">
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 rounded-full bg-[#1677FF]" />
                  <span className="text-[10px] text-[var(--text-secondary)]">AI {Math.round(stats.aiGenerated / stats.totalGenerated * 100)}%</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 rounded-full bg-[var(--text-secondary)]" />
                  <span className="text-[10px] text-[var(--text-secondary)]">手动 {Math.round(stats.manualCreated / stats.totalGenerated * 100)}%</span>
                </div>
              </div>
            </div>

            <div className="bg-[var(--surface)] rounded-lg p-3 border border-[var(--border)]">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-lg bg-amber-50 flex items-center justify-center">
                  <BarChart3 size={16} className="text-[#FAAD14]" />
                </div>
                <span className="text-xs text-[var(--text-secondary)]">平均生成时间</span>
              </div>
              <p className="text-xl font-semibold text-[var(--text-primary)]">{stats.avgTime}</p>
              <p className="text-[10px] text-[#52C41A] mt-1">较上期缩短 0.3分钟</p>
            </div>
          </div>

          {/* Charts Row */}
          <div className="flex-1 grid grid-cols-2 gap-3 min-h-0">
            {/* Template Usage */}
            <div className="bg-[var(--surface)] rounded-lg p-3 border border-[var(--border)] flex flex-col">
              <h2 className="text-sm font-medium text-[var(--text-primary)] mb-2 shrink-0">模板使用排行</h2>
              <div className="flex-1 space-y-2 overflow-auto">
                {mockTemplates.slice(0, 8).map((template, index) => (
                  <div key={template.id} className="flex items-center gap-2">
                    <span className={`w-4 text-[10px] font-medium ${index < 3 ? 'text-[#1677FF]' : 'text-[var(--text-secondary)]'}`}>
                      {index + 1}
                    </span>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-0.5">
                        <span className="text-xs text-[var(--text-primary)] truncate">{template.name}</span>
                        <span className="text-[10px] text-[var(--text-secondary)]">{template.usageCount}</span>
                      </div>
                      <div className="h-1 bg-[var(--background)] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#1677FF] rounded-full"
                          style={{ width: `${(template.usageCount / mockTemplates[0].usageCount) * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* AI Effect Analysis */}
            <div className="bg-[var(--surface)] rounded-lg p-3 border border-[var(--border)] flex flex-col">
              <h2 className="text-sm font-medium text-[var(--text-primary)] mb-2 shrink-0">AI生成效果分析</h2>
              <div className="grid grid-cols-2 gap-2 flex-1">
                <div className="text-center p-3 bg-[var(--background)] rounded-lg flex flex-col justify-center">
                  <p className="text-xl font-semibold text-[#52C41A]">94.2%</p>
                  <p className="text-[10px] text-[var(--text-secondary)] mt-0.5">AI生成病历合格率</p>
                </div>
                <div className="text-center p-3 bg-[var(--background)] rounded-lg flex flex-col justify-center">
                  <p className="text-xl font-semibold text-[#1677FF]">68%</p>
                  <p className="text-[10px] text-[var(--text-secondary)] mt-0.5">医生采纳率</p>
                </div>
                <div className="text-center p-3 bg-[var(--background)] rounded-lg flex flex-col justify-center">
                  <p className="text-xl font-semibold text-[#FAAD14]">4.2</p>
                  <p className="text-[10px] text-[var(--text-secondary)] mt-0.5">平均修改次数</p>
                </div>
                <div className="text-center p-3 bg-[var(--background)] rounded-lg flex flex-col justify-center">
                  <p className="text-xl font-semibold text-[var(--text-primary)]">85%</p>
                  <p className="text-[10px] text-[var(--text-secondary)] mt-0.5">节省时间比例</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
