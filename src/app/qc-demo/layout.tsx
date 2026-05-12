'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutGrid,
  Search,
  FileText,
  ClipboardList,
  BarChart3,
  Stethoscope,
  UserCheck,
  Users,
  BookOpen,
  ScrollText,
  History,
  ChevronDown,
  ChevronRight,
  Globe,
  Bell,
} from 'lucide-react';

interface NavChild {
  label: string;
  href: string;
}

interface NavGroup {
  key: string;
  label: string;
  icon: React.ReactNode;
  children?: NavChild[];
  href?: string;
}

const navGroups: NavGroup[] = [
  { key: 'home', label: '导航页', icon: <LayoutGrid size={16} />, href: '/qc-demo' },
  {
    key: 'search',
    label: '院内搜索引擎',
    icon: <Search size={16} />,
    children: [
      { label: '病案首页查询', href: '/qc-demo/search/record-index' },
      { label: '住院病历查询', href: '/qc-demo/search/inpatient' },
      { label: '住院医嘱查询', href: '/qc-demo/search/orders' },
      { label: '门诊病历查询', href: '/qc-demo/search/outpatient' },
    ],
  },
  {
    key: 'frontpage-qc',
    label: '病案首页质控',
    icon: <FileText size={16} />,
    children: [
      { label: '运行首页质控', href: '/qc-demo/frontpage-qc/running' },
      { label: '编目首页质控', href: '/qc-demo/frontpage-qc/catalog' },
    ],
  },
  {
    key: 'inpatient-qc',
    label: '住院病历质控',
    icon: <ClipboardList size={16} />,
    children: [
      { label: '质控报表', href: '/qc-demo/inpatient-qc/report' },
      { label: '预警信息查询', href: '/qc-demo/inpatient-qc/warning' },
      { label: '运行病历质控', href: '/qc-demo/inpatient-qc/running' },
      { label: '终末病历质控', href: '/qc-demo/inpatient-qc/terminal' },
    ],
  },
  {
    key: 'indicators',
    label: '指标质量监测',
    icon: <BarChart3 size={16} />,
    children: [
      { label: '指标分析', href: '/qc-demo/indicators/analysis' },
      { label: '指标概括', href: '/qc-demo/indicators/overview' },
      { label: '指标上报', href: '/qc-demo/indicators/report' },
      { label: '病案管理指标', href: '/qc-demo/indicators/record-mgmt' },
      { label: '神经系统指标', href: '/qc-demo/indicators/neuro' },
      { label: '评审评价指标', href: '/qc-demo/indicators/review' },
      { label: '评审指标维护', href: '/qc-demo/indicators/maintain' },
    ],
  },
  {
    key: 'outpatient-qc',
    label: '门诊病历质控',
    icon: <Stethoscope size={16} />,
    children: [
      { label: '门诊病历质控', href: '/qc-demo/outpatient-qc/main' },
      { label: '复审问题查询', href: '/qc-demo/outpatient-qc/review' },
    ],
  },
  {
    key: 'manual-qc',
    label: '人工精准管控',
    icon: <UserCheck size={16} />,
    children: [
      { label: '专家质控', href: '/qc-demo/manual-qc/expert' },
      { label: '质控计划', href: '/qc-demo/manual-qc/plan' },
      { label: '科室质控', href: '/qc-demo/manual-qc/dept' },
      { label: '审核列表', href: '/qc-demo/manual-qc/audit' },
      { label: '运行首页申诉', href: '/qc-demo/manual-qc/appeal-front' },
      { label: '运行病历申诉', href: '/qc-demo/manual-qc/appeal-record' },
    ],
  },
  {
    key: 'account',
    label: '账号权限管理',
    icon: <Users size={16} />,
    children: [
      { label: '用户管理', href: '/qc-demo/account/users' },
      { label: '角色管理', href: '/qc-demo/account/roles' },
    ],
  },
  { key: 'knowledge', label: '知识库', icon: <BookOpen size={16} />, href: '/qc-demo/knowledge' },
  { key: 'operation-log', label: '运营日志', icon: <ScrollText size={16} />, href: '/qc-demo/operation-log' },
  { key: 'version', label: '版本记录', icon: <History size={16} />, href: '/qc-demo/version' },
  {
    key: 'external',
    label: '对外接口',
    icon: <Globe size={16} />,
    children: [
      { label: '首页数据导入', href: '/qc-demo/external/import' },
      { label: '首页数据分析', href: '/qc-demo/external/analysis' },
    ],
  },
];

export default function QcDemoLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [openGroups, setOpenGroups] = useState<Set<string>>(() => {
    const initial = new Set<string>();
    navGroups.forEach((g) => {
      if (g.children?.some((c) => pathname.startsWith(c.href))) {
        initial.add(g.key);
      }
    });
    return initial;
  });

  const toggle = (key: string) => {
    setOpenGroups((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  // Find breadcrumb
  let breadcrumb = '导航页';
  navGroups.forEach((g) => {
    g.children?.forEach((c) => {
      if (pathname === c.href) breadcrumb = c.label;
    });
  });

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: '#f0f2f5' }}>
      {/* Sidebar */}
      <aside className="flex flex-col shrink-0 overflow-y-auto" style={{ width: 200, background: '#1a3a6b', color: '#fff' }}>
        {/* Logo */}
        <div className="flex items-center gap-2 px-4 py-4" style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
          <div className="w-9 h-9 rounded-full overflow-hidden flex items-center justify-center" style={{ background: '#fff' }}>
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <circle cx="14" cy="14" r="14" fill="#1a3a6b" />
              <text x="14" y="19" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">医</text>
            </svg>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 py-2">
          {navGroups.map((group) => {
            const isActive = group.href ? pathname === group.href : false;
            const isGroupOpen = openGroups.has(group.key);
            const hasActive = group.children?.some((c) => pathname === c.href || pathname.startsWith(c.href + '/'));

            if (!group.children) {
              return (
                <Link
                  key={group.key}
                  href={group.href!}
                  className="flex items-center gap-2.5 px-4 py-2.5 text-sm transition-colors"
                  style={{
                    color: isActive ? '#fff' : 'rgba(255,255,255,0.75)',
                    background: isActive ? '#1890ff' : 'transparent',
                  }}
                >
                  <span style={{ color: isActive ? '#fff' : 'rgba(255,255,255,0.6)' }}>{group.icon}</span>
                  <span>{group.label}</span>
                </Link>
              );
            }

            return (
              <div key={group.key}>
                <button
                  onClick={() => toggle(group.key)}
                  className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-left transition-colors"
                  style={{
                    color: hasActive ? '#fff' : 'rgba(255,255,255,0.75)',
                    background: hasActive && !isGroupOpen ? 'rgba(24,144,255,0.15)' : 'transparent',
                  }}
                >
                  <span style={{ color: hasActive ? '#40a9ff' : 'rgba(255,255,255,0.6)' }}>{group.icon}</span>
                  <span className="flex-1">{group.label}</span>
                  {isGroupOpen ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
                </button>
                {isGroupOpen && (
                  <div style={{ background: 'rgba(0,0,0,0.2)' }}>
                    {group.children.map((child) => {
                      const childActive = pathname === child.href;
                      return (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="flex items-center pl-10 pr-4 py-2 text-xs transition-colors"
                          style={{
                            color: childActive ? '#fff' : 'rgba(255,255,255,0.65)',
                            background: childActive ? '#1890ff' : 'transparent',
                          }}
                        >
                          {child.label}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      </aside>

      {/* Main */}
      <div className="flex flex-col flex-1 min-w-0">
        {/* Top bar */}
        <header className="flex items-center justify-between px-5 shrink-0" style={{ height: 48, background: '#fff', borderBottom: '1px solid #e8e8e8' }}>
          <div className="flex items-center gap-1 text-sm" style={{ color: '#999' }}>
            <span>测试环境</span>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative">
              <Bell size={18} style={{ color: '#666' }} />
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-500 text-white text-[10px] flex items-center justify-center">99</span>
            </button>
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-blue-100 flex items-center justify-center text-xs font-medium text-blue-600">管</div>
              <span className="text-sm" style={{ color: '#333' }}>超级管理员</span>
            </div>
          </div>
        </header>

        {/* Tab bar */}
        <div className="flex items-center px-4 py-1.5 gap-2" style={{ background: '#fff', borderBottom: '1px solid #e8e8e8', minHeight: 36 }}>
          <Link href="/qc-demo" className="text-xs px-3 py-1 rounded" style={{ color: pathname === '/qc-demo' ? '#1890ff' : '#666', background: pathname === '/qc-demo' ? '#e6f7ff' : 'transparent' }}>
            导航页
          </Link>
          {breadcrumb !== '导航页' && (
            <span className="text-xs px-3 py-1 rounded" style={{ color: '#1890ff', background: '#e6f7ff' }}>
              {breadcrumb}
            </span>
          )}
        </div>

        {/* Content */}
        <main className="flex-1 overflow-auto p-4">
          {children}
        </main>
      </div>
    </div>
  );
}
