import Link from 'next/link';
import { Search, FileText, ClipboardList, BarChart3, Stethoscope, UserCheck, Users, BookOpen, ScrollText, History, Globe } from 'lucide-react';

const modules = [
  {
    key: 'search',
    label: '院内搜索引擎',
    href: '/qc-demo/search/record-index',
    icon: '🔍',
    color: '#1890ff',
    bg: '#e6f7ff',
    border: '#91d5ff',
    desc: '病案首页 · 住院病历 · 医嘱 · 门诊查询',
  },
  {
    key: 'frontpage-qc',
    label: '病案首页质控',
    href: '/qc-demo/frontpage-qc/running',
    icon: '📋',
    color: '#52c41a',
    bg: '#f6ffed',
    border: '#b7eb8f',
    desc: '运行首页质控 · 编目首页质控',
  },
  {
    key: 'inpatient-qc',
    label: '住院病历质控',
    href: '/qc-demo/inpatient-qc/report',
    icon: '🏥',
    color: '#fa541c',
    bg: '#fff2e8',
    border: '#ffbb96',
    desc: '质控报表 · 预警查询 · 运行/终末病历',
  },
  {
    key: 'indicators',
    label: '指标质量监测',
    href: '/qc-demo/indicators/analysis',
    icon: '📊',
    color: '#722ed1',
    bg: '#f9f0ff',
    border: '#d3adf7',
    desc: '核心制度 · 病案管理 · 神经系统指标',
  },
  {
    key: 'outpatient-qc',
    label: '门诊病历质控',
    href: '/qc-demo/outpatient-qc/main',
    icon: '🩺',
    color: '#eb2f96',
    bg: '#fff0f6',
    border: '#ffadd2',
    desc: '门诊质控 · 复审问题查询',
  },
  {
    key: 'manual-qc',
    label: '人工精准管控',
    href: '/qc-demo/manual-qc/expert',
    icon: '👨‍⚕️',
    color: '#13c2c2',
    bg: '#e6fffb',
    border: '#87e8de',
    desc: '专家质控 · 质控计划 · 科室质控 · 申诉',
  },
  {
    key: 'account',
    label: '权限配置管理',
    href: '/qc-demo/account/users',
    icon: '🔐',
    color: '#faad14',
    bg: '#fffbe6',
    border: '#ffe58f',
    desc: '用户管理 · 角色权限配置',
  },
  {
    key: 'external',
    label: '接口协同服务',
    href: '/qc-demo/external/import',
    icon: '🔗',
    color: '#1890ff',
    bg: '#e6f7ff',
    border: '#91d5ff',
    desc: '首页数据导入 · 数据分析',
  },
];

export default function QcDemoPage() {
  return (
    <div>
      {/* Hospital Header Banner */}
      <div className="rounded-lg mb-5 p-4 flex items-center justify-between" style={{ background: '#fff', border: '1px solid #e8e8e8' }}>
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center">
            <span className="text-2xl">🏛️</span>
          </div>
          <div>
            <div className="text-sm font-semibold" style={{ color: '#333' }}>滨州医学院附属医院</div>
            <div className="text-xs" style={{ color: '#999' }}>滨州医学院第二临床医学院</div>
          </div>
        </div>
        <div className="flex items-center gap-4 text-sm" style={{ color: '#666' }}>
          <span>超级管理员</span>
        </div>
      </div>

      {/* Title */}
      <div className="rounded-lg mb-5 flex items-center justify-center" style={{ background: '#fff', border: '2px solid #d9d9d9', padding: '20px' }}>
        <h2 className="text-xl font-bold" style={{ color: '#333' }}>数据治理与服务平台</h2>
      </div>

      {/* Module Cards */}
      <div className="grid grid-cols-4 gap-4">
        {modules.map((mod) => (
          <Link
            key={mod.key}
            href={mod.href}
            className="rounded-lg p-5 flex flex-col items-center text-center transition-all hover:shadow-md"
            style={{ background: mod.bg, border: `1px solid ${mod.border}` }}
          >
            <div className="text-4xl mb-3">{mod.icon}</div>
            <div className="text-sm font-semibold mb-1" style={{ color: mod.color }}>{mod.label}</div>
            <div className="text-xs" style={{ color: '#999' }}>{mod.desc}</div>
          </Link>
        ))}
      </div>

      {/* Quick Links */}
      <div className="grid grid-cols-3 gap-4 mt-4">
        <Link href="/qc-demo/knowledge" className="rounded-lg p-3 flex items-center gap-3 hover:shadow-md transition-shadow" style={{ background: '#fff', border: '1px solid #e8e8e8' }}>
          <BookOpen size={20} style={{ color: '#1890ff' }} />
          <span className="text-sm font-medium" style={{ color: '#333' }}>知识库</span>
        </Link>
        <Link href="/qc-demo/operation-log" className="rounded-lg p-3 flex items-center gap-3 hover:shadow-md transition-shadow" style={{ background: '#fff', border: '1px solid #e8e8e8' }}>
          <ScrollText size={20} style={{ color: '#52c41a' }} />
          <span className="text-sm font-medium" style={{ color: '#333' }}>运营日志</span>
        </Link>
        <Link href="/qc-demo/version" className="rounded-lg p-3 flex items-center gap-3 hover:shadow-md transition-shadow" style={{ background: '#fff', border: '1px solid #e8e8e8' }}>
          <History size={20} style={{ color: '#fa541c' }} />
          <span className="text-sm font-medium" style={{ color: '#333' }}>版本记录</span>
        </Link>
      </div>
    </div>
  );
}
