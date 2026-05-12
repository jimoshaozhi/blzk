'use client'

import Link from 'next/link'
import {
  FlaskConical,
  Target,
  FileCheck,
  AlertCircle,
  Plus,
  ClipboardCheck,
  ScrollText,
  BookOpen,
  ArrowRight,
} from 'lucide-react'

const statCards = [
  { label: '规则总数', value: '28', icon: FlaskConical, color: '#1677FF', bg: 'bg-blue-50' },
  { label: '今日命中', value: '156', icon: Target, color: '#52C41A', bg: 'bg-green-50' },
  { label: '已注解报告', value: '1,243', icon: FileCheck, color: '#FAAD14', bg: 'bg-amber-50' },
  { label: '待审核', value: '12', icon: AlertCircle, color: '#FF4D4F', bg: 'bg-red-50' },
]

const recentReports = [
  { id: 'LR-20260425-001', name: '张伟', project: '血常规', annotations: 3, risk: '高' as const, time: '2026-04-25 09:12' },
  { id: 'LR-20260425-002', name: '李娜', project: '肝功能', annotations: 1, risk: '低' as const, time: '2026-04-25 08:45' },
  { id: 'LR-20260425-003', name: '王芳', project: '肾功能', annotations: 2, risk: '中' as const, time: '2026-04-25 08:30' },
  { id: 'LR-20260424-018', name: '赵强', project: '血脂四项', annotations: 4, risk: '高' as const, time: '2026-04-24 17:55' },
  { id: 'LR-20260424-017', name: '陈敏', project: '甲状腺功能', annotations: 1, risk: '低' as const, time: '2026-04-24 16:20' },
]

const ruleRanking = [
  { name: '白细胞异常升高提示', hits: 42, max: 50 },
  { name: '肌酐超标肾功能预警', hits: 35, max: 50 },
  { name: '转氨酶联合升高解读', hits: 28, max: 50 },
  { name: '血红蛋白偏低贫血提示', hits: 26, max: 50 },
  { name: '甲状腺TSH异常解读', hits: 25, max: 50 },
]

const quickActions = [
  { label: '新增规则', desc: '创建新的检验解读规则', icon: Plus, href: '/lab-report/rules', color: '#1677FF' },
  { label: '报告审核', desc: '审核待处理的注解报告', icon: ClipboardCheck, href: '/lab-report/reports', color: '#52C41A' },
  { label: '修改日志', desc: '查看规则与注解变更记录', icon: ScrollText, href: '/lab-report/changelog', color: '#FAAD14' },
  { label: 'API文档', desc: '接口对接与集成说明', icon: BookOpen, href: '/lab-report/api-docs', color: '#FF4D4F' },
]

const riskBadge: Record<string, string> = {
  '高': 'bg-red-50 text-[#FF4D4F] border-red-200',
  '中': 'bg-orange-50 text-orange-600 border-orange-200',
  '低': 'bg-green-50 text-[#52C41A] border-green-200',
}

export default function LabReportPage() {
  return (
    <div className="min-h-screen bg-slate-50 p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900">AI检验报告解读</h1>
        <p className="text-slate-500 mt-1 text-sm">智能标注检验异常指标，辅助医生快速解读报告</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {statCards.map((card) => (
          <div key={card.label} className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm flex items-center gap-4">
            <div className={`${card.bg} w-12 h-12 rounded-lg flex items-center justify-center shrink-0`}>
              <card.icon size={22} style={{ color: card.color }} />
            </div>
            <div>
              <p className="text-sm text-slate-500">{card.label}</p>
              <p className="text-2xl font-semibold text-slate-900 mt-0.5">{card.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Recent Reports Table */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-semibold text-slate-900">最近注解报告</h2>
            <Link href="/lab-report/reports" className="text-sm text-[#1677FF] hover:underline flex items-center gap-1">
              查看全部 <ArrowRight size={14} />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-slate-500 border-b border-slate-100">
                  <th className="pb-3 font-medium">报告编号</th>
                  <th className="pb-3 font-medium">患者姓名</th>
                  <th className="pb-3 font-medium">检验项目</th>
                  <th className="pb-3 font-medium">注解数</th>
                  <th className="pb-3 font-medium">风险等级</th>
                  <th className="pb-3 font-medium">时间</th>
                </tr>
              </thead>
              <tbody>
                {recentReports.map((r) => (
                  <tr key={r.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                    <td className="py-3 font-mono text-xs text-slate-600">{r.id}</td>
                    <td className="py-3 text-slate-900">{r.name}</td>
                    <td className="py-3 text-slate-700">{r.project}</td>
                    <td className="py-3 text-slate-700">{r.annotations}</td>
                    <td className="py-3">
                      <span className={`inline-block px-2 py-0.5 rounded border text-xs font-medium ${riskBadge[r.risk]}`}>
                        {r.risk}
                      </span>
                    </td>
                    <td className="py-3 text-slate-500 text-xs whitespace-nowrap">{r.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Rule Hit Ranking */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-semibold text-slate-900">规则命中排行</h2>
            <Link href="/lab-report/rules" className="text-sm text-[#1677FF] hover:underline flex items-center gap-1">
              全部规则 <ArrowRight size={14} />
            </Link>
          </div>
          <div className="space-y-4">
            {ruleRanking.map((rule, idx) => (
              <div key={rule.name}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm text-slate-700 flex items-center gap-2">
                    <span className="text-xs font-semibold text-slate-400 w-5">#{idx + 1}</span>
                    {rule.name}
                  </span>
                  <span className="text-xs font-medium text-slate-500">{rule.hits}次</span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{
                      width: `${(rule.hits / rule.max) * 100}%`,
                      backgroundColor: '#1677FF',
                      opacity: 1 - idx * 0.12,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {quickActions.map((action) => (
          <Link
            key={action.label}
            href={action.href}
            className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:shadow-md hover:border-slate-300 transition-all group"
          >
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center mb-3"
              style={{ backgroundColor: action.color + '12' }}
            >
              <action.icon size={20} style={{ color: action.color }} />
            </div>
            <h3 className="text-sm font-semibold text-slate-900 group-hover:text-[#1677FF] transition-colors">
              {action.label}
            </h3>
            <p className="text-xs text-slate-500 mt-1">{action.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}
