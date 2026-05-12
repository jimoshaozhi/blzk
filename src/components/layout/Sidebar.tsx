'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import {
  Activity,
  BarChart3,
  Bell,
  Bot,
  Brain,
  BrainCircuit,
  Briefcase,
  Building2,
  ChevronRight,
  ClipboardList,
  Clock,
  Cpu,
  FileText,
  FlaskConical,
  Hospital,
  Heart,
  Home,
  LayoutDashboard,
  Library,
  Network,
  Scan,
  Search,
  Settings,
  Shield,
  Smartphone,
  Sparkles,
  Stethoscope,
  Table2,
  Target,
  Upload,
  UserCheck,
  UserPen,
  Users,
  CalendarClock,
  TrendingUp,
  Waypoints,
  Zap,
  MessageSquare,
  AlertTriangle,
  GitBranch,
  Handshake,
  Globe,
} from 'lucide-react';

interface NavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
  children?: NavItem[];
}

interface SidebarProps {
  module:
    | 'doctor'
    | 'qc'
    | 'system'
    | 'preconsultation'
    | 'chronic-disease'
    | 'outpatient-qc'
    | 'education'
    | 'ai-decision'
    | 'ai-nursing'
    | 'lab-report'
    | 'smart-lab';
}

// AI 主题渐变图标容器
function IconWrap({ children, active }: { children: React.ReactNode; active: boolean }) {
  return (
    <span
      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition-all ${
        active
          ? 'bg-gradient-to-br from-[#4c8df6] to-[#1677FF] text-white shadow-[0_2px_8px_rgba(22,119,255,0.4)]'
          : 'bg-slate-100 text-slate-400 group-hover:bg-blue-50 group-hover:text-blue-500'
      }`}
    >
      {children}
    </span>
  );
}

export default function Sidebar({ module }: SidebarProps) {
  const pathname = usePathname();

  const navItems: Record<string, NavItem[]> = {
    doctor: [
      { label: '患者列表', href: '/doctor/patient-list', icon: <ClipboardList size={15} /> },
      { label: '病历编辑', href: '/doctor/record', icon: <FileText size={15} /> },
      { label: 'AI生成', href: '/doctor/aigenerate', icon: <Stethoscope size={15} /> },
      { label: '质控面板', href: '/doctor/qcpanel', icon: <Shield size={15} /> },
    ],
    preconsultation: [
      { label: '智能预问诊', href: '/preconsultation', icon: <Clock size={15} /> },
      { label: '智能分诊', href: '/preconsultation/triage', icon: <Sparkles size={15} /> },
    ],
    qc: [
      { label: '工作台', href: '/qc/dashboard', icon: <LayoutDashboard size={15} /> },
      { label: '病历查询', href: '/qc/query', icon: <Search size={15} /> },
      { label: '规则配置', href: '/qc/rules', icon: <Settings size={15} /> },
      { label: '统计分析', href: '/qc/statistics', icon: <BarChart3 size={15} /> },
    ],
    system: [
      { label: '用户权限', href: '/system/users', icon: <Users size={15} /> },
      { label: '科室管理', href: '/system/departments', icon: <Building2 size={15} /> },
      { label: '模板配置', href: '/system/templates', icon: <FileText size={15} /> },
      { label: '生成统计', href: '/system/statistics', icon: <BarChart3 size={15} /> },
    ],
    'chronic-disease': [
      { label: '全周期管理', href: '/chronic-disease/full-cycle', icon: <ClipboardList size={15} /> },
      { label: '临床决策支持', href: '/chronic-disease/clinical-support', icon: <Brain size={15} /> },
      { label: '患者教育', href: '/chronic-disease/patient-education', icon: <UserCheck size={15} /> },
      { label: '移动端管理', href: '/chronic-disease/patient-education/mobile-app', icon: <Smartphone size={15} /> },
      { label: 'H5数据上传', href: '/chronic-disease/h5-upload', icon: <Upload size={15} /> },
      { label: '分级诊疗', href: '/chronic-disease/tiered-treatment', icon: <Activity size={15} /> },
    ],
    'outpatient-qc': [
      { label: '病历查询', href: '/outpatient-qc/record-query', icon: <Search size={15} /> },
      { label: '医生自查', href: '/outpatient-qc/doctor-check', icon: <Scan size={15} /> },
      { label: '机器质控', href: '/outpatient-qc/machine-qc', icon: <Bot size={15} /> },
      { label: '人工质控', href: '/outpatient-qc/manual-qc', icon: <UserPen size={15} /> },
      { label: '整改通知', href: '/outpatient-qc/rectification', icon: <Bell size={15} /> },
      { label: '统计汇总', href: '/outpatient-qc/summary', icon: <Table2 size={15} /> },
      { label: '质控引擎', href: '/outpatient-qc/engine', icon: <Cpu size={15} /> },
    ],
    education: [
      { label: '教育概览', href: '/education', icon: <LayoutDashboard size={15} /> },
      { label: 'AI课程资源开发', href: '/education/course-dev', icon: <Sparkles size={15} /> },
      { label: '专业建设规划', href: '/education/major-planning', icon: <Building2 size={15} /> },
      { label: '人培方案', href: '/education/talent-plan', icon: <Users size={15} /> },
      { label: '课题申报', href: '/education/project-apply', icon: <FlaskConical size={15} /> },
    ],
    'ai-decision': [
      { label: 'AI决策对话', href: '/ai-decision', icon: <Brain size={15} /> },
      { label: '决策方向配置', href: '/ai-decision/config', icon: <Sparkles size={15} /> },
      { label: '知识库维护', href: '/ai-decision/knowledge-maintenance', icon: <Library size={15} /> },
      { label: '上传管理', href: '/ai-decision/uploads', icon: <Upload size={15} /> },
    ],
    'ai-nursing': [
      { label: '概览', href: '/ai-nursing', icon: <LayoutDashboard size={15} /> },
      { label: '用户管理', href: '/ai-nursing/users', icon: <Users size={15} /> },
      { label: '服务对象', href: '/ai-nursing/care-targets', icon: <Heart size={15} /> },
      { label: '科室库管理', href: '/ai-nursing/departments', icon: <Building2 size={15} /> },
      { label: '医院管理', href: '/ai-nursing/hospitals', icon: <Hospital size={15} /> },
      { label: '订单管理', href: '/ai-nursing/orders', icon: <CalendarClock size={15} /> },
      { label: '经营分析', href: '/ai-nursing/analytics', icon: <TrendingUp size={15} /> },
      { label: 'AI运营分析', href: '/ai-nursing/ai-analytics', icon: <Bot size={15} /> },
    ],
    'lab-report': [
      { label: '工作台', href: '/lab-report', icon: <LayoutDashboard size={15} /> },
      { label: '规则管理', href: '/lab-report/rules', icon: <Settings size={15} /> },
      { label: '报告审核', href: '/lab-report/reports', icon: <ClipboardList size={15} /> },
      { label: '知识库管理', href: '/lab-report/knowledge', icon: <Library size={15} /> },
      { label: '修改日志', href: '/lab-report/changelog', icon: <FileText size={15} /> },
      { label: 'LIS接口文档', href: '/lab-report/api-docs', icon: <Network size={15} /> },
    ],
    'smart-lab': [
      { label: '系统看板', href: '/smart-lab/dashboard', icon: <BarChart3 size={13} /> },
      {
        label: 'AI工具',
        href: '/smart-lab/ai-interpret',
        icon: <Bot size={15} />,
        children: [
          { label: '报告解读', href: '/smart-lab/ai-interpret', icon: <Sparkles size={13} /> },
          { label: '报告详情', href: '/smart-lab/report-detail', icon: <FileText size={13} /> },
          { label: '总检报告', href: '/smart-lab/total-report', icon: <ClipboardList size={13} /> },
          { label: '重点监测', href: '/smart-lab/favorites', icon: <Heart size={13} /> },
        ],
      },
      {
        label: '知识应用',
        href: '/smart-lab/disease-search',
        icon: <Library size={15} />,
        children: [
          { label: '知识检索', href: '/smart-lab/knowledge-search', icon: <Search size={13} /> },
          { label: '重要指标管理', href: '/smart-lab/indicators', icon: <Shield size={13} /> },
          { label: '系统应用', href: '/smart-lab/system-apps', icon: <LayoutDashboard size={13} /> },
          { label: '专病应用', href: '/smart-lab/specialty-apps', icon: <Target size={13} /> },
          { label: '模型管理', href: '/smart-lab/model-manage', icon: <Bot size={13} /> },
        ],
      },
      {
        label: '科研平台',
        href: '/smart-lab/data-center',
        icon: <FlaskConical size={15} />,
        children: [
          { label: '数据中心', href: '/smart-lab/data-center', icon: <Building2 size={13} /> },
          { label: '科研项目管理', href: '/smart-lab/research', icon: <Briefcase size={13} /> },
        ],
      },

    ],
  };

  const moduleNames: Record<string, string> = {
    doctor: '医生工作站',
    preconsultation: '预问诊管理',
    qc: '质控管理',
    system: '数据管理',
    'chronic-disease': '慢病管理',
    'outpatient-qc': '门诊病历质控',
    education: 'AI教育管理',
    'ai-decision': '衔远AI决策Agent',
    'ai-nursing': 'AI护理全栈服务',
    'lab-report': 'AI检验报告解读',
    'smart-lab': '蚂蚁智慧检验',
  };

  const items = navItems[module] || [];

  // 展开状态：有子菜单的项默认全部展开
  const initialExpanded = items.reduce<Record<string, boolean>>((acc, it) => {
    if (it.children?.length) acc[it.href] = true;
    return acc;
  }, {});
  const [expanded, setExpanded] = useState<Record<string, boolean>>(initialExpanded);

  // 切换路由时，若子项命中，自动展开对应父级
  useEffect(() => {
    setExpanded((prev) => {
      const next = { ...prev };
      items.forEach((it) => {
        if (it.children?.some((c) => pathname === c.href || pathname.startsWith(c.href + '/'))) {
          next[it.href] = true;
        }
      });
      return next;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  const isItemActive = (it: NavItem) => pathname === it.href;
  const isBranchActive = (it: NavItem) =>
    isItemActive(it) || (it.children?.some((c) => pathname === c.href || pathname.startsWith(c.href + '/')) ?? false);

  return (
    <aside
      className="relative flex h-full w-60 flex-col text-slate-700"
      style={{
        background: 'linear-gradient(180deg, #f0f4ff 0%, #e8eeff 50%, #f5f7ff 100%)',
      }}
    >
      {/* 顶部装饰光晕 */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#1677FF]/10 via-[#1677FF]/4 to-transparent" />

      {/* Logo */}
      <div className="relative border-b border-slate-200 px-4 py-4">
        <div className="flex items-center gap-2.5">
          <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#4c8df6] to-[#1557ba] shadow-[0_4px_14px_rgba(22,119,255,0.5)]">
            <BrainCircuit className="h-5 w-5 text-white" />
            <span className="absolute -right-0.5 -top-0.5 flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4cd4ff] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#4cd4ff]" />
            </span>
          </div>
          <div className="min-w-0">
            <h1 className="truncate text-sm font-semibold leading-tight text-slate-800">
              {module === 'education' ? 'AI教育管理平台' : module === 'ai-decision' ? '衔远AI决策Agent' : module === 'ai-nursing' ? 'AI护理服务平台' : module === 'lab-report' ? 'AI检验报告解读' : module === 'smart-lab' ? '蚂蚁智慧检验' : '电子病历系统'}
            </h1>
            <p className="mt-0.5 flex items-center gap-1 text-[10px] text-blue-500/70">
              <Zap size={9} className="text-blue-400" />
              {moduleNames[module]}
            </p>
          </div>
        </div>
      </div>

      {/* 返回首页 */}
      <div className="relative px-3 pb-1 pt-3">
        <Link
          href="/"
          className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs text-slate-500 transition-colors hover:bg-blue-50 hover:text-blue-600"
        >
          <Home size={13} />
          <span>返回首页</span>
        </Link>
      </div>

      <div className="relative flex items-center gap-2 px-5 pb-2 pt-3">
        <span className="h-px flex-1 bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
        <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-slate-400">导航</span>
        <span className="h-px flex-1 bg-gradient-to-l from-transparent via-slate-200 to-transparent" />
      </div>

      {/* 菜单 */}
      <nav className="relative flex-1 space-y-1 overflow-y-auto px-3 pb-4">
        {items.map((item) => {
          const active = isItemActive(item);
          const branchActive = isBranchActive(item);
          const hasChildren = !!item.children?.length;
          const isOpen = expanded[item.href] ?? branchActive;

          return (
            <div key={item.href} className="group/parent">
              <div
                className={`group relative flex items-center gap-2 rounded-xl px-2 py-2 text-sm transition-all ${
                  branchActive
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-slate-600 hover:bg-blue-50 hover:text-blue-600'
                }`}
              >
                {/* 左侧高亮条 */}
                {active && (
                  <span className="absolute left-0 top-1/2 h-5 w-0.5 -translate-y-1/2 rounded-r bg-blue-500 shadow-[0_0_6px_rgba(22,119,255,0.5)]" />
                )}

                <Link href={item.href} className="flex min-w-0 flex-1 items-center gap-2">
                  <IconWrap active={branchActive}>{item.icon}</IconWrap>
                  <span className={`truncate ${active ? 'font-medium' : ''}`}>{item.label}</span>
                </Link>

                {hasChildren && (
                  <button
                    onClick={() => setExpanded((p) => ({ ...p, [item.href]: !isOpen }))}
                    className="flex h-6 w-6 items-center justify-center rounded-md text-slate-400 hover:bg-blue-50 hover:text-blue-500"
                    aria-label={isOpen ? '收起' : '展开'}
                  >
                    <ChevronRight size={13} className={`transition-transform ${isOpen ? 'rotate-90' : ''}`} />
                  </button>
                )}
              </div>

              {/* 子菜单 */}
              {hasChildren && isOpen && (
                <div className="relative ml-4 mt-1 space-y-0.5 border-l border-slate-200 pl-3">
                  {item.children!.map((child) => {
                    const childActive = pathname === child.href;
                    return (
                      <Link
                        key={child.href}
                        href={child.href}
                        className={`relative flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-[12.5px] transition-all ${
                          childActive
                            ? 'bg-blue-50 text-blue-700'
                            : 'text-slate-500 hover:bg-blue-50 hover:text-blue-600'
                        }`}
                      >
                        {childActive && (
                          <span className="absolute -left-3 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-blue-500 shadow-[0_0_6px_rgba(22,119,255,0.4)]" />
                        )}
                        <span className={childActive ? 'text-blue-500' : 'text-slate-400'}>{child.icon}</span>
                        <span className="truncate">{child.label}</span>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* 用户 */}
      <div className="relative border-t border-slate-200 p-3">
        <div className="flex items-center gap-2.5 rounded-xl bg-white border border-slate-200 px-3 py-2 shadow-sm">
          <div className="relative flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#4c8df6] to-[#1557ba] text-xs font-medium text-white shadow-sm">
            管
            <span className="absolute -bottom-0.5 -right-0.5 h-2 w-2 rounded-full border border-white bg-emerald-400" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[13px] font-medium text-slate-700">系统管理员</p>
            <p className="flex items-center gap-1 text-[10px] text-slate-400">
              <Network size={9} />
              平台账号
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}
