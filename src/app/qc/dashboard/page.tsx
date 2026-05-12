'use client';

import { useState } from 'react';
import {
  FileText,
  CheckCircle,
  XCircle,
  Clock,
  TrendingUp,
  AlertTriangle,
  Info,
  ChevronRight,
  Settings,
  BarChart3,
  Home,
  AlertCircle,
  ClipboardList,
  UserCheck,
  Bell,
  ShieldAlert,
  CheckSquare,
  XSquare,
  AlertOctagon,
} from 'lucide-react';
import Link from 'next/link';

export default function QCDashboard() {
  const [selectedPeriod, setSelectedPeriod] = useState<'today' | 'week' | 'month'>('today');

  const stats = {
    todayOverview: {
      totalRecords: 156,
      qcPassed: 142,
      qcFailed: 8,
      pending: 6,
    },
    problemStats: {
      formalIssues: 12,
      clinicalIssues: 5,
      blockingIssues: 3,
      pendingReview: 8,
    },
    problemTypes: [
      { name: '主诉不完整', count: 8, type: '形式', severity: '阻断' },
      { name: '知情同意缺失', count: 5, type: '形式', severity: '阻断' },
      { name: '过敏史未填', count: 4, type: '形式', severity: '警告' },
      { name: '诊断依据不足', count: 3, type: '内涵', severity: '提示' },
      { name: '用药不规范', count: 2, type: '内涵', severity: '提示' },
    ],
    deptRanking: [
      { department: '内分泌科', passRate: 96.1, total: 22 },
      { department: '心内科', passRate: 94.5, total: 45 },
      { department: '肾内科', passRate: 93.2, total: 15 },
      { department: '骨科', passRate: 92.3, total: 35 },
      { department: '神经内科', passRate: 91.8, total: 28 },
    ],
    pendingRecords: [
      { id: 'R001', patient: '张三', dept: '心内科', type: '门诊病历', time: '10:30', level: '阻断' },
      { id: 'R002', patient: '李四', dept: '呼吸内科', type: '入院记录', time: '09:45', level: '警告' },
      { id: 'R003', patient: '王五', dept: '消化内科', type: '病程记录', time: '09:20', level: '提示' },
      { id: 'R004', patient: '赵六', dept: '神经内科', type: '出院小结', time: '08:50', level: '警告' },
    ],
    overdueRectifications: [
      { id: 'O001', patient: '孙七', dept: '骨科', type: '手术记录', days: 3, issue: '知情同意缺失' },
      { id: 'O002', patient: '周八', dept: '泌尿外科', type: '入院记录', days: 5, issue: '主诉不完整' },
    ],
    realTimeAlerts: [
      { id: 'A001', type: '阻断', message: '心内科王主任提交病历存在3个阻断问题', time: '2分钟前', urgent: true },
      { id: 'A002', type: '逾期', message: '骨科手术记录整改逾期3天', time: '15分钟前', urgent: true },
      { id: 'A003', type: '警告', message: '内分泌科今日合格率下降至89%', time: '30分钟前', urgent: false },
    ],
  };

  const getAlertIcon = (level: string) => {
    switch (level) {
      case '阻断':
        return <XCircle size={14} className="text-[#FF4D4F]" />;
      case '警告':
        return <AlertTriangle size={14} className="text-[#FAAD14]" />;
      default:
        return <Info size={14} className="text-[#1677FF]" />;
    }
  };

  const getLevelStyle = (level: string) => {
    switch (level) {
      case '阻断':
        return 'bg-red-50 border-red-200';
      case '警告':
        return 'bg-amber-50 border-amber-200';
      default:
        return 'bg-blue-50 border-blue-200';
    }
  };

  return (
    <div className="h-screen bg-[var(--background)] flex flex-col overflow-hidden">
      {/* Header */}
      <header className="bg-white border-b border-[var(--border)] px-5 py-3 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-[#1677FF] rounded-lg flex items-center justify-center">
            <FileText className="w-4 h-4 text-white" />
          </div>
          <a href="/" className="p-1.5 hover:bg-gray-50 rounded-lg">
            <Home size={18} className="text-[var(--text-secondary)]" />
          </a>
          <span className="text-base font-semibold text-[var(--text-primary)]">质控科工作台</span>
        </div>
        <div className="flex gap-1.5">
          {(['today', 'week', 'month'] as const).map((period) => (
            <button
              key={period}
              onClick={() => setSelectedPeriod(period)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                selectedPeriod === period
                  ? 'bg-[#1677FF] text-white'
                  : 'bg-white text-[var(--text-secondary)] border border-[var(--border)] hover:border-[#1677FF] hover:text-[#1677FF]'
              }`}
            >
              {period === 'today' ? '今日' : period === 'week' ? '本周' : '本月'}
            </button>
          ))}
        </div>
      </header>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="flex flex-col gap-4 min-h-0">
          {/* Stats Cards */}
          <div className="grid grid-cols-4 gap-4 shrink-0">
            {/* Real-time Alerts */}
            <div className="bg-white rounded-lg p-4 border border-red-100">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm font-medium text-[var(--text-primary)] flex items-center gap-1.5">
                  <Bell size={14} className="text-[#FF4D4F]" />
                  实时预警
                </h2>
                <span className="text-[11px] px-2 py-0.5 bg-red-50 text-[#FF4D4F] rounded-md">{stats.realTimeAlerts.length}条</span>
              </div>
              <div className="space-y-2">
                {stats.realTimeAlerts.map((alert) => (
                  <div key={alert.id} className={`p-2.5 rounded-md border ${alert.urgent ? 'bg-red-50 border-red-200' : 'bg-gray-50 border-[var(--border)]'}`}>
                    <div className="flex items-center gap-1.5 mb-1">
                      <AlertOctagon size={12} className={alert.urgent ? 'text-[#FF4D4F]' : 'text-[#FAAD14]'} />
                      <span className={`text-[11px] px-1.5 py-0.5 rounded ${alert.urgent ? 'bg-red-100 text-[#FF4D4F]' : 'bg-amber-100 text-[#D48806]'}`}>
                        {alert.type}
                      </span>
                      <span className="text-[10px] text-[var(--text-disabled)] ml-auto">{alert.time}</span>
                    </div>
                    <p className="text-xs text-[var(--text-primary)] line-clamp-2">{alert.message}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Overdue Rectifications */}
            <div className="bg-white rounded-lg p-4 border border-amber-100">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm font-medium text-[var(--text-primary)] flex items-center gap-1.5">
                  <AlertTriangle size={14} className="text-[#FAAD14]" />
                  逾期整改
                </h2>
                <span className="text-[11px] px-2 py-0.5 bg-amber-50 text-[#D48806] rounded-md">{stats.overdueRectifications.length}份</span>
              </div>
              <div className="space-y-2">
                {stats.overdueRectifications.map((item) => (
                  <div key={item.id} className="p-2.5 bg-gray-50 rounded-md border border-[var(--border)]">
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-1.5">
                        <XSquare size={12} className="text-[#FAAD14]" />
                        <span className="text-xs font-medium text-[var(--text-primary)]">{item.patient}</span>
                      </div>
                      <span className="text-[11px] text-[#FF4D4F] font-medium">{item.days}天逾期</span>
                    </div>
                    <div className="flex items-center gap-2 text-[11px] text-[var(--text-secondary)]">
                      <span>{item.dept}</span>
                      <span>·</span>
                      <span>{item.type}</span>
                    </div>
                    <div className="mt-1.5 pt-1.5 border-t border-[var(--border)]">
                      <span className="text-[11px] text-[#D48806]">{item.issue}</span>
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full mt-2 py-1.5 text-xs text-[#D48806] border border-amber-200 rounded-md hover:bg-amber-50">
                查看全部整改
              </button>
            </div>

            {/* Pending Review Records */}
            <div className="bg-white rounded-lg p-4 border border-[var(--border)] flex flex-col" style={{ minHeight: '200px' }}>
              <div className="flex items-center justify-between mb-3 shrink-0">
                <h2 className="text-sm font-medium text-[var(--text-primary)] flex items-center gap-1.5">
                  <ClipboardList size={14} className="text-[#FAAD14]" />
                  待审核病历
                </h2>
                <span className="text-[11px] px-2 py-0.5 bg-amber-50 text-[#D48806] rounded-md">{stats.problemStats.pendingReview}份</span>
              </div>
              <div className="flex-1 overflow-auto space-y-2 min-h-0">
                {stats.pendingRecords.map((record) => (
                  <div key={record.id} className={`p-2.5 rounded-md border ${getLevelStyle(record.level)}`}>
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-1.5">
                        {getAlertIcon(record.level)}
                        <span className={`text-[11px] px-1.5 py-0.5 rounded ${
                          record.level === '阻断' ? 'bg-red-100 text-[#FF4D4F]' :
                          record.level === '警告' ? 'bg-amber-100 text-[#D48806]' :
                          'bg-blue-100 text-[#1677FF]'
                        }`}>{record.level}</span>
                        <span className="text-xs font-medium text-[var(--text-primary)]">{record.patient}</span>
                      </div>
                      <span className="text-[10px] text-[var(--text-disabled)]">{record.time}</span>
                    </div>
                    <div className="flex items-center gap-2 text-[11px] text-[var(--text-secondary)]">
                      <span>{record.dept}</span>
                      <span>·</span>
                      <span>{record.type}</span>
                      <span className="ml-auto text-[#1677FF] cursor-pointer hover:underline">查看</span>
                    </div>
                  </div>
                ))}
              </div>
              <Link
                href="/qc/query"
                className="mt-2 flex items-center justify-center gap-1 py-1.5 text-xs text-[#1677FF] border border-blue-200 rounded-md hover:bg-blue-50 shrink-0"
              >
                前往审核 <ChevronRight size={12} />
              </Link>
            </div>

            {/* Problem Distribution */}
            <div className="bg-white rounded-lg p-4 border border-[var(--border)] flex flex-col min-h-0 h-full">
              <div className="flex items-center justify-between mb-3 shrink-0">
                <h2 className="text-sm font-medium text-[var(--text-primary)] flex items-center gap-1.5">
                  <AlertCircle size={14} className="text-[#FF4D4F]" />
                  问题分布
                </h2>
              </div>
              <div className="flex-1 overflow-auto min-h-0">
                <div className="space-y-2.5">
                  {stats.problemTypes.map((problem, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <div className="w-5 h-5 rounded flex items-center justify-center" style={{ backgroundColor: index < 2 ? '#FFF1F0' : index < 4 ? '#FFFBE6' : '#E6F4FF' }}>
                        <span className="text-[10px] font-medium" style={{ color: index < 2 ? '#FF4D4F' : index < 4 ? '#D48806' : '#1677FF' }}>{index + 1}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs text-[var(--text-primary)] truncate">{problem.name}</span>
                          <div className="flex items-center gap-1.5">
                            <span className={`text-[10px] px-1.5 py-0.5 rounded ${
                              problem.severity === '阻断' ? 'bg-red-50 text-[#FF4D4F]' :
                              problem.severity === '警告' ? 'bg-amber-50 text-[#D48806]' :
                              'bg-blue-50 text-[#1677FF]'
                            }`}>{problem.severity}</span>
                            <span className="text-xs text-[var(--text-secondary)]">{problem.count}份</span>
                          </div>
                        </div>
                        <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full"
                            style={{
                              width: `${(problem.count / stats.problemTypes[0].count) * 100}%`,
                              backgroundColor: index < 2 ? '#FF4D4F' : index < 4 ? '#FAAD14' : '#1677FF'
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-3 pt-3 border-t border-[var(--border)] flex items-center justify-between text-[11px] shrink-0">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 rounded-sm bg-[#FF4D4F]" />
                    <span className="text-[var(--text-secondary)]">阻断</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 rounded-sm bg-[#FAAD14]" />
                    <span className="text-[var(--text-secondary)]">警告</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 rounded-sm bg-[#1677FF]" />
                    <span className="text-[var(--text-secondary)]">提示</span>
                  </div>
                </div>
                <span className="text-[var(--text-disabled)]">共{stats.problemTypes.reduce((sum, p) => sum + p.count, 0)}项问题</span>
              </div>
            </div>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-3 gap-4 shrink-0" style={{ minHeight: '280px' }}>
            {/* QC Stats Summary */}
            <div className="bg-white rounded-lg p-4 border border-[var(--border)] flex flex-col min-h-0">
              <div className="flex items-center justify-between mb-3 shrink-0">
                <h2 className="text-sm font-medium text-[var(--text-primary)] flex items-center gap-1.5">
                  <BarChart3 size={14} className="text-[#1677FF]" />
                  质控统计
                </h2>
              </div>
              <div className="flex-1 grid grid-cols-2 gap-3 content-start min-h-0">
                <div className="p-3 bg-red-50 border border-red-100 rounded-lg text-center">
                  <p className="text-lg font-bold text-[#FF4D4F]">{stats.problemStats.blockingIssues}</p>
                  <p className="text-[11px] text-[var(--text-secondary)]">阻断问题</p>
                  <p className="text-[10px] text-[#FF4D4F]/60 mt-0.5">需立即处理</p>
                </div>
                <div className="p-3 bg-amber-50 border border-amber-100 rounded-lg text-center">
                  <p className="text-lg font-bold text-[#D48806]">{stats.problemStats.formalIssues}</p>
                  <p className="text-[11px] text-[var(--text-secondary)]">形式问题</p>
                  <p className="text-[10px] text-[#D48806]/60 mt-0.5">形式质控检出</p>
                </div>
                <div className="p-3 bg-blue-50 border border-blue-100 rounded-lg text-center">
                  <p className="text-lg font-bold text-[#1677FF]">{stats.problemStats.clinicalIssues}</p>
                  <p className="text-[11px] text-[var(--text-secondary)]">内涵问题</p>
                  <p className="text-[10px] text-[#1677FF]/60 mt-0.5">内涵质控检出</p>
                </div>
                <div className="p-3 bg-green-50 border border-green-100 rounded-lg text-center">
                  <p className="text-lg font-bold text-[#52C41A]">{Math.round(stats.todayOverview.qcPassed / stats.todayOverview.totalRecords * 100)}%</p>
                  <p className="text-[11px] text-[var(--text-secondary)]">合格率</p>
                  <p className="text-[10px] text-[#52C41A]/60 mt-0.5">今日通过率</p>
                </div>
              </div>
              <div className="mt-3 p-2.5 bg-gray-50 rounded-md border border-[var(--border)] shrink-0">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-[var(--text-secondary)]">本周完成进度</span>
                  <span className="text-xs text-[#1677FF] font-medium">68%</span>
                </div>
                <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-[#1677FF] rounded-full" style={{ width: '68%' }} />
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-lg p-4 border border-[var(--border)] flex flex-col min-h-0">
              <div className="flex items-center justify-between mb-3 shrink-0">
                <h2 className="text-sm font-medium text-[var(--text-primary)] flex items-center gap-1.5">
                  <Clock size={14} className="text-[#52C41A]" />
                  最近操作
                </h2>
              </div>
              <div className="flex-1 overflow-auto min-h-0 space-y-2">
                {[
                  { action: '审核通过', user: '张质控', target: '王五-入院记录', time: '5分钟前', icon: <CheckCircle size={12} className="text-[#52C41A]" /> },
                  { action: '发回修改', user: '李质控', target: '赵六-病程记录', time: '15分钟前', icon: <AlertTriangle size={12} className="text-[#FAAD14]" /> },
                  { action: '提交整改', user: '周医生', target: '孙七-手术记录', time: '30分钟前', icon: <Clock size={12} className="text-[#1677FF]" /> },
                  { action: '审核通过', user: '张质控', target: '吴九-门诊病历', time: '45分钟前', icon: <CheckCircle size={12} className="text-[#52C41A]" /> },
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-2 p-2.5 bg-gray-50 rounded-md border border-[var(--border)]">
                    {item.icon}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-medium text-[var(--text-primary)]">{item.action}</span>
                        <span className="text-[10px] text-[var(--text-disabled)]">·</span>
                        <span className="text-[11px] text-[var(--text-secondary)]">{item.user}</span>
                      </div>
                      <p className="text-[11px] text-[var(--text-secondary)] truncate">{item.target}</p>
                    </div>
                    <span className="text-[10px] text-[var(--text-disabled)] shrink-0">{item.time}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Stats */}
            <div className="bg-white rounded-lg p-4 border border-[var(--border)] flex flex-col min-h-0">
              <div className="flex items-center justify-between mb-3 shrink-0">
                <h2 className="text-sm font-medium text-[var(--text-primary)] flex items-center gap-1.5">
                  <TrendingUp size={14} className="text-[#722ED1]" />
                  今日概览
                </h2>
              </div>
              <div className="flex-1 grid grid-cols-2 gap-3 content-start min-h-0">
                <div className="p-3 bg-blue-50 border border-blue-100 rounded-lg text-center">
                  <p className="text-lg font-bold text-[#1677FF]">{stats.todayOverview.totalRecords}</p>
                  <p className="text-[11px] text-[var(--text-secondary)]">病历总数</p>
                </div>
                <div className="p-3 bg-green-50 border border-green-100 rounded-lg text-center">
                  <p className="text-lg font-bold text-[#52C41A]">{stats.todayOverview.qcPassed}</p>
                  <p className="text-[11px] text-[var(--text-secondary)]">已通过</p>
                </div>
                <div className="p-3 bg-red-50 border border-red-100 rounded-lg text-center">
                  <p className="text-lg font-bold text-[#FF4D4F]">{stats.todayOverview.qcFailed}</p>
                  <p className="text-[11px] text-[var(--text-secondary)]">不合格</p>
                </div>
                <div className="p-3 bg-amber-50 border border-amber-100 rounded-lg text-center">
                  <p className="text-lg font-bold text-[#D48806]">{stats.todayOverview.pending}</p>
                  <p className="text-[11px] text-[var(--text-secondary)]">待质控</p>
                </div>
              </div>
              <div className="mt-3 p-2.5 bg-gray-50 rounded-md border border-[var(--border)] shrink-0">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[var(--text-secondary)]">今日合格率</span>
                  <span className="text-[#52C41A] font-medium">
                    {Math.round(stats.todayOverview.qcPassed / stats.todayOverview.totalRecords * 100)}%
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="grid grid-cols-3 gap-4 shrink-0">
            {/* Department Ranking */}
            <div className="col-span-2 bg-white rounded-lg p-4 border border-[var(--border)]">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm font-medium text-[var(--text-primary)]">科室合格率排名</h2>
                <button className="flex items-center gap-0.5 text-xs text-[#1677FF] hover:underline transition-colors">
                  查看全部 <ChevronRight size={12} />
                </button>
              </div>
              <div className="space-y-2.5">
                {stats.deptRanking.map((dept, index) => (
                  <div key={dept.department} className="flex items-center gap-3">
                    <span className={`w-5 h-5 rounded flex items-center justify-center text-xs font-medium ${index < 3 ? 'bg-blue-50 text-[#1677FF]' : 'bg-gray-50 text-[var(--text-secondary)]'}`}>
                      {index + 1}
                    </span>
                    <span className="w-20 text-sm text-[var(--text-primary)] truncate">{dept.department}</span>
                    <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#1677FF] rounded-full"
                        style={{ width: `${dept.passRate}%` }}
                      />
                    </div>
                    <span className="w-12 text-sm font-medium text-[var(--text-primary)] text-right">
                      {dept.passRate}%
                    </span>
                    <span className="w-10 text-xs text-[var(--text-secondary)] text-right">
                      {dept.total}份
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 gap-3">
              <Link
                href="/qc/query"
                className="bg-white rounded-lg p-3 border border-[var(--border)] text-left hover:border-[#1677FF] hover:shadow-sm transition-all"
              >
                <div className="w-9 h-9 rounded-lg bg-blue-50 flex items-center justify-center mb-2">
                  <ClipboardList size={16} className="text-[#1677FF]" />
                </div>
                <p className="text-sm font-medium text-[var(--text-primary)]">病历查询</p>
                <p className="text-xs text-[var(--text-secondary)] mt-0.5">多条件筛选</p>
              </Link>

              <button className="bg-white rounded-lg p-3 border border-[var(--border)] text-left hover:border-[#52C41A] hover:shadow-sm transition-all">
                <div className="w-9 h-9 rounded-lg bg-green-50 flex items-center justify-center mb-2">
                  <UserCheck size={16} className="text-[#52C41A]" />
                </div>
                <p className="text-sm font-medium text-[var(--text-primary)]">批量审核</p>
                <p className="text-xs text-[var(--text-secondary)] mt-0.5">快速审核</p>
              </button>

              <Link
                href="/qc/rules"
                className="bg-white rounded-lg p-3 border border-[var(--border)] text-left hover:border-[#FAAD14] hover:shadow-sm transition-all"
              >
                <div className="w-9 h-9 rounded-lg bg-amber-50 flex items-center justify-center mb-2">
                  <Settings size={16} className="text-[#FAAD14]" />
                </div>
                <p className="text-sm font-medium text-[var(--text-primary)]">规则配置</p>
                <p className="text-xs text-[var(--text-secondary)] mt-0.5">管理规则</p>
              </Link>

              <Link
                href="/qc/statistics"
                className="bg-white rounded-lg p-3 border border-[var(--border)] text-left hover:border-[#722ED1] hover:shadow-sm transition-all"
              >
                <div className="w-9 h-9 rounded-lg bg-purple-50 flex items-center justify-center mb-2">
                  <BarChart3 size={16} className="text-[#722ED1]" />
                </div>
                <p className="text-sm font-medium text-[var(--text-primary)]">数据报表</p>
                <p className="text-xs text-[var(--text-secondary)] mt-0.5">统计分析</p>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
