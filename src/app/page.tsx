import Link from 'next/link';
import {
  Stethoscope,
  Shield,
  Settings,
  ArrowRight,
  FileText,
  Sparkles,
  ClipboardList,
  Heart,
  ShieldCheck,
  Activity,
  Scan,
  Bot,
  UserPen,
  Cpu,
  FlaskConical,
  GraduationCap,
  Building2,
  Users,
  HandHeart,
  CalendarClock,
  Hospital,
  Microscope,
  Network,
  Search,
  Brain,
  MessageSquare,
  GitBranch,
  Handshake,
  AlertTriangle,
  Globe,
} from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-[var(--background)]">
      {/* Header */}
      <header className="bg-[#001529] text-white">
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-[#1677FF] rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
              </svg>
            </div>
            <div>
              <h1 className="text-base font-semibold">智慧医疗管理平台</h1>
              <p className="text-[11px] text-blue-200/60">Smart Healthcare Management Platform</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-white/70">管理员</span>
            <div className="w-8 h-8 bg-[#1677FF] rounded-full flex items-center justify-center text-white text-sm font-medium">
              管
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-6">
        {/* 医疗健康模块 */}
        <div className="flex items-center gap-2 mb-4">
          <div className="w-1 h-4 bg-[#1677FF] rounded-full" />
          <h2 className="text-base font-semibold text-[var(--text-primary)]">医疗健康模块</h2>
        </div>

        {/* Top Large Cards */}
        <div className="grid grid-cols-4 gap-4 mb-4">
          <Link
            href="/outpatient-qc/record-query"
            className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-lg border-2 border-[#EB2F96]/30 p-6 hover:shadow-lg hover:border-[#EB2F96] transition-all group"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 rounded-xl bg-[#EB2F96] flex items-center justify-center group-hover:scale-105 transition-transform">
                <ShieldCheck className="w-7 h-7 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[var(--text-primary)] mb-1">门诊病历质控</h3>
                <p className="text-xs text-[var(--text-secondary)]">门诊/急诊病历质控 · 70+质控规则</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="flex items-center gap-1 px-2.5 py-1 bg-white/80 text-[#EB2F96] text-xs rounded-full border border-[#EB2F96]/20">
                <Scan size={12} /> 医生自查
              </span>
              <span className="flex items-center gap-1 px-2.5 py-1 bg-white/80 text-[#EB2F96] text-xs rounded-full border border-[#EB2F96]/20">
                <Bot size={12} /> 机器质控
              </span>
              <span className="flex items-center gap-1 px-2.5 py-1 bg-white/80 text-[#EB2F96] text-xs rounded-full border border-[#EB2F96]/20">
                <UserPen size={12} /> 人工质控
              </span>
              <span className="flex items-center gap-1 px-2.5 py-1 bg-white/80 text-[#EB2F96] text-xs rounded-full border border-[#EB2F96]/20">
                <Cpu size={12} /> 质控引擎
              </span>
            </div>
            <div className="flex items-center gap-1 text-[#EB2F96] text-xs font-medium mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
              进入质控平台 <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </Link>

          <Link
            href="/lab-report"
            className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg border-2 border-amber-200 p-6 hover:shadow-lg hover:border-amber-400 transition-all group"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 rounded-xl bg-amber-500 flex items-center justify-center group-hover:scale-105 transition-transform">
                <Microscope className="w-7 h-7 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[var(--text-primary)] mb-1">AI数据接口配置</h3>
                <p className="text-xs text-[var(--text-secondary)]">智能注解 · 风险提示 · LIS对接</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="flex items-center gap-1 px-2.5 py-1 bg-white/80 text-amber-700 text-xs rounded-full border border-amber-200">
                <Settings size={12} /> 规则管理
              </span>
              <span className="flex items-center gap-1 px-2.5 py-1 bg-white/80 text-amber-700 text-xs rounded-full border border-amber-200">
                <ClipboardList size={12} /> 报告审核
              </span>
              <span className="flex items-center gap-1 px-2.5 py-1 bg-white/80 text-amber-700 text-xs rounded-full border border-amber-200">
                <FileText size={12} /> 修改日志
              </span>
              <span className="flex items-center gap-1 px-2.5 py-1 bg-white/80 text-amber-700 text-xs rounded-full border border-amber-200">
                <Network size={12} /> LIS接口
              </span>
            </div>
            <div className="flex items-center gap-1 text-amber-600 text-xs font-medium mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
              进入报告解读 <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </Link>

          <Link
            href="/ai-nursing"
            className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-lg border-2 border-emerald-200 p-6 hover:shadow-lg hover:border-emerald-400 transition-all group"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 rounded-xl bg-emerald-500 flex items-center justify-center group-hover:scale-105 transition-transform">
                <HandHeart className="w-7 h-7 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[var(--text-primary)] mb-1">AI护理全栈服务</h3>
                <p className="text-xs text-[var(--text-secondary)]">AI智能派单 · 订单结算 · 经营分析</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="flex items-center gap-1 px-2.5 py-1 bg-white/80 text-emerald-700 text-xs rounded-full border border-emerald-200">
                <Users size={12} /> 用户管理
              </span>
              <span className="flex items-center gap-1 px-2.5 py-1 bg-white/80 text-emerald-700 text-xs rounded-full border border-emerald-200">
                <Hospital size={12} /> 医院管理
              </span>
              <span className="flex items-center gap-1 px-2.5 py-1 bg-white/80 text-emerald-700 text-xs rounded-full border border-emerald-200">
                <CalendarClock size={12} /> 订单管理
              </span>
              <span className="flex items-center gap-1 px-2.5 py-1 bg-white/80 text-emerald-700 text-xs rounded-full border border-emerald-200">
                <Bot size={12} /> AI智能派单
              </span>
            </div>
            <div className="flex items-center gap-1 text-emerald-600 text-xs font-medium mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
              进入护理平台 <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </Link>

          <Link
            href="/smart-lab"
            className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border-2 border-blue-200 p-6 hover:shadow-lg hover:border-blue-400 transition-all group"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 rounded-xl bg-[#1677FF] flex items-center justify-center group-hover:scale-105 transition-transform">
                <FlaskConical className="w-7 h-7 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[var(--text-primary)] mb-1">智慧检验平台</h3>
                <p className="text-xs text-[var(--text-secondary)]">AI报告解读 · 百科知识 · 专病应用</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="flex items-center gap-1 px-2.5 py-1 bg-white/80 text-blue-700 text-xs rounded-full border border-blue-200">
                <Sparkles size={12} /> AI解读
              </span>
              <span className="flex items-center gap-1 px-2.5 py-1 bg-white/80 text-blue-700 text-xs rounded-full border border-blue-200">
                <Search size={12} /> 查疾病
              </span>
              <span className="flex items-center gap-1 px-2.5 py-1 bg-white/80 text-blue-700 text-xs rounded-full border border-blue-200">
                <Activity size={12} /> 系统看板
              </span>
              <span className="flex items-center gap-1 px-2.5 py-1 bg-white/80 text-blue-700 text-xs rounded-full border border-blue-200">
                <FlaskConical size={12} /> 科研平台
              </span>
            </div>
            <div className="flex items-center gap-1 text-[#1677FF] text-xs font-medium mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
              进入检验平台 <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </Link>
        </div>

        {/* Secondary cards */}
        <div className="grid grid-cols-4 gap-4">
          <Link
            href="/preconsultation"
            className="bg-white rounded-lg border border-[var(--border)] p-5 hover:shadow-md hover:border-[#13C2C2] transition-all group"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-cyan-50 flex items-center justify-center group-hover:bg-cyan-100 transition-colors">
                <ClipboardList className="w-5 h-5 text-[#13C2C2]" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[var(--text-primary)]">预问诊</h3>
                <p className="text-xs text-[var(--text-secondary)]">AI预问诊 / 智能分诊</p>
              </div>
            </div>
            <div className="flex items-center gap-1 text-[#13C2C2] text-xs font-medium">
              进入预问诊 <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </Link>

          <Link
            href="/doctor/patient-list"
            className="bg-white rounded-lg border border-[var(--border)] p-5 hover:shadow-md hover:border-[#1677FF] transition-all group"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center group-hover:bg-blue-100 transition-colors">
                <Stethoscope className="w-5 h-5 text-[#1677FF]" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[var(--text-primary)]">医生工作站</h3>
                <p className="text-xs text-[var(--text-secondary)]">病历书写 / AI辅助生成</p>
              </div>
            </div>
            <div className="flex items-center gap-1 text-[#1677FF] text-xs font-medium">
              进入工作台 <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </Link>

          <Link
            href="/chronic-disease"
            className="bg-white rounded-lg border border-[var(--border)] p-5 hover:shadow-md hover:border-[#FA541C] transition-all group"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-orange-50 flex items-center justify-center group-hover:bg-orange-100 transition-colors">
                <Heart className="w-5 h-5 text-[#FA541C]" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[var(--text-primary)]">慢病管理</h3>
                <p className="text-xs text-[var(--text-secondary)]">全周期管理 / 临床决策</p>
              </div>
            </div>
            <div className="flex items-center gap-1 text-[#FA541C] text-xs font-medium">
              进入慢病中心 <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </Link>

          <Link
            href="/qc/dashboard"
            className="bg-white rounded-lg border border-[var(--border)] p-5 hover:shadow-md hover:border-[#52C41A] transition-all group"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-green-50 flex items-center justify-center group-hover:bg-green-100 transition-colors">
                <Shield className="w-5 h-5 text-[#52C41A]" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[var(--text-primary)]">质控管理</h3>
                <p className="text-xs text-[var(--text-secondary)]">病历审核 / 规则配置</p>
              </div>
            </div>
            <div className="flex items-center gap-1 text-[#52C41A] text-xs font-medium">
              进入管理后台 <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </Link>
        </div>

        {/* AI教育模块 */}
        <div className="flex items-center gap-2 mt-8 mb-4">
          <div className="w-1 h-4 bg-indigo-500 rounded-full" />
          <h2 className="text-base font-semibold text-[var(--text-primary)]">AI教育模块</h2>
          <span className="text-xs px-2 py-0.5 bg-indigo-50 text-indigo-600 rounded-full border border-indigo-100 ml-1">NEW</span>
        </div>

        <div className="grid grid-cols-4 gap-4">
          {/* Education Hub - Large Card spanning 2 cols */}
          <Link
            href="/education"
            className="col-span-2 bg-gradient-to-r from-indigo-50 to-violet-50 rounded-lg border-2 border-indigo-200 p-6 hover:shadow-lg hover:border-indigo-400 transition-all group"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 rounded-xl bg-indigo-500 flex items-center justify-center group-hover:scale-105 transition-transform">
                <GraduationCap className="w-7 h-7 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[var(--text-primary)] mb-1">AI教育管理平台</h3>
                <p className="text-xs text-[var(--text-secondary)]">AI课程资源开发 · 专业建设规划 · 人培方案 · 课题申报</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="flex items-center gap-1 px-3 py-1 bg-white/80 text-indigo-600 text-xs rounded-full border border-indigo-200">
                <Sparkles size={12} /> AI课程生成
              </span>
              <span className="flex items-center gap-1 px-3 py-1 bg-white/80 text-indigo-600 text-xs rounded-full border border-indigo-200">
                <Building2 size={12} /> 专业规划
              </span>
              <span className="flex items-center gap-1 px-3 py-1 bg-white/80 text-indigo-600 text-xs rounded-full border border-indigo-200">
                <Users size={12} /> 人才培养
              </span>
              <span className="flex items-center gap-1 px-3 py-1 bg-white/80 text-indigo-600 text-xs rounded-full border border-indigo-200">
                <FlaskConical size={12} /> 课题申报
              </span>
            </div>
            <div className="flex items-center gap-1 text-indigo-500 text-xs font-medium mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
              进入教育平台 <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </Link>

          <Link
            href="/education/course-dev"
            className="bg-white rounded-lg border border-[var(--border)] p-5 hover:shadow-md hover:border-indigo-300 transition-all group"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-indigo-50 flex items-center justify-center group-hover:bg-indigo-100 transition-colors">
                <Sparkles className="w-5 h-5 text-indigo-500" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[var(--text-primary)]">AI课程资源开发</h3>
                <p className="text-xs text-[var(--text-secondary)]">智能生成课程内容</p>
              </div>
            </div>
            <div className="flex items-center gap-1 text-indigo-500 text-xs font-medium">
              进入课程开发 <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </Link>

          <Link
            href="/education/major-planning"
            className="bg-white rounded-lg border border-[var(--border)] p-5 hover:shadow-md hover:border-cyan-400 transition-all group"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-cyan-50 flex items-center justify-center group-hover:bg-cyan-100 transition-colors">
                <Building2 className="w-5 h-5 text-cyan-500" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[var(--text-primary)]">专业建设规划</h3>
                <p className="text-xs text-[var(--text-secondary)]">专业定位 / 课程体系</p>
              </div>
            </div>
            <div className="flex items-center gap-1 text-cyan-500 text-xs font-medium">
              进入专业规划 <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </Link>

          <Link
            href="/education/talent-plan"
            className="bg-white rounded-lg border border-[var(--border)] p-5 hover:shadow-md hover:border-emerald-300 transition-all group"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center group-hover:bg-emerald-100 transition-colors">
                <Users className="w-5 h-5 text-emerald-500" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[var(--text-primary)]">人培方案</h3>
                <p className="text-xs text-[var(--text-secondary)]">人才培养目标 / 学分管理</p>
              </div>
            </div>
            <div className="flex items-center gap-1 text-emerald-500 text-xs font-medium">
              查看方案 <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </Link>

          <Link
            href="/education/project-apply"
            className="bg-white rounded-lg border border-[var(--border)] p-5 hover:shadow-md hover:border-amber-300 transition-all group"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-amber-50 flex items-center justify-center group-hover:bg-amber-100 transition-colors">
                <FlaskConical className="w-5 h-5 text-amber-500" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[var(--text-primary)]">课题申报</h3>
                <p className="text-xs text-[var(--text-secondary)]">AI材料生成 / 进度管理</p>
              </div>
            </div>
            <div className="flex items-center gap-1 text-amber-500 text-xs font-medium">
              查看课题 <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </Link>

          <Link
            href="/education/knowledge-base"
            className="bg-white rounded-lg border border-[var(--border)] p-5 hover:shadow-md hover:border-violet-300 transition-all group"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-violet-50 flex items-center justify-center group-hover:bg-violet-100 transition-colors">
                <Search className="w-5 h-5 text-violet-500" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[var(--text-primary)]">知识库</h3>
                <p className="text-xs text-[var(--text-secondary)]">教学资源 / 知识管理</p>
              </div>
            </div>
            <div className="flex items-center gap-1 text-violet-500 text-xs font-medium">
              进入知识库 <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </Link>

          <Link
            href="/ai-decision"
            className="bg-white rounded-lg border border-[var(--border)] p-5 hover:shadow-md hover:border-orange-400 transition-all group"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-orange-50 flex items-center justify-center group-hover:bg-orange-100 transition-colors">
                <Brain className="w-5 h-5 text-orange-500" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[var(--text-primary)]">会议决策分析</h3>
                <p className="text-xs text-[var(--text-secondary)]">AI决策助手 / 风险预警</p>
              </div>
            </div>
            <div className="flex items-center gap-1 text-orange-500 text-xs font-medium">
              进入决策平台 <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </Link>
        </div>

        {/* AI决策助手模块 */}
        <div className="flex items-center gap-2 mt-8 mb-4">
          <div className="w-1 h-4 bg-orange-500 rounded-full" />
          <h2 className="text-base font-semibold text-[var(--text-primary)]">AI决策助手</h2>
          <span className="text-xs px-2 py-0.5 bg-orange-50 text-orange-600 rounded-full border border-orange-100 ml-1">NEW</span>
        </div>

        {/* 衔远AI决策Agent - Large Card */}
        <Link
          href="/ai-decision"
          className="block bg-gradient-to-r from-orange-50 via-amber-50 to-yellow-50 rounded-lg border-2 border-orange-200 p-6 hover:shadow-xl hover:border-orange-400 transition-all group mb-4"
        >
          <div className="flex items-start gap-5">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-400 to-amber-500 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform shrink-0">
              <Brain className="w-8 h-8 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 mb-2">
                <h3 className="text-xl font-bold text-[var(--text-primary)]">衔远 AI 决策 Agent</h3>
                <span className="text-xs px-2 py-0.5 bg-white text-orange-600 rounded-full border border-orange-200 font-medium">企业专属</span>
              </div>
              <p className="text-sm text-[var(--text-secondary)] mb-3">企业专属的合规会议秘书 + CEO 决策辅助工具。帮你记准每一次会议、跟进每一项决策，规避经营风险、选对发展路径。</p>
              <div className="flex flex-wrap gap-3">
                <span className="flex items-center gap-1.5 px-3 py-1.5 bg-white/90 text-orange-700 text-xs rounded-lg border border-orange-200">
                  <AlertTriangle size={13} className="text-orange-500" /> 风险预警
                </span>
                <span className="flex items-center gap-1.5 px-3 py-1.5 bg-white/90 text-orange-700 text-xs rounded-lg border border-orange-200">
                  <MessageSquare size={13} className="text-orange-500" /> 会议分析
                </span>
                <span className="flex items-center gap-1.5 px-3 py-1.5 bg-white/90 text-orange-700 text-xs rounded-lg border border-orange-200">
                  <GitBranch size={13} className="text-orange-500" /> 决策跟进
                </span>
                <span className="flex items-center gap-1.5 px-3 py-1.5 bg-white/90 text-orange-700 text-xs rounded-lg border border-orange-200">
                  <Handshake size={13} className="text-orange-500" /> 跨境合作
                </span>
                <span className="flex items-center gap-1.5 px-3 py-1.5 bg-white/90 text-orange-700 text-xs rounded-lg border border-orange-200">
                  <Shield size={13} className="text-orange-500" /> 合规安全
                </span>
              </div>
            </div>
            <div className="flex items-center gap-1 text-orange-500 text-sm font-medium shrink-0">
              <span className="hidden group-hover:inline">立即体验</span>
              <ArrowRight className="w-5 h-5" />
            </div>
          </div>
        </Link>

        {/* Feature Cards Row */}
        <div className="grid grid-cols-4 gap-4">
          <Link
            href="/ai-decision"
            className="bg-white rounded-lg border border-[var(--border)] p-5 hover:shadow-md hover:border-orange-300 transition-all group"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-orange-50 flex items-center justify-center group-hover:bg-orange-100 transition-colors">
                <AlertTriangle className="w-5 h-5 text-orange-500" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[var(--text-primary)]">风险预警</h3>
                <p className="text-xs text-[var(--text-secondary)]">谈判风险实时预警</p>
              </div>
            </div>
            <div className="flex items-center gap-1 text-orange-500 text-xs font-medium">
              立即使用 <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </Link>

          <Link
            href="/ai-decision"
            className="bg-white rounded-lg border border-[var(--border)] p-5 hover:shadow-md hover:border-blue-300 transition-all group"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center group-hover:bg-blue-100 transition-colors">
                <MessageSquare className="w-5 h-5 text-blue-500" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[var(--text-primary)]">会议分析</h3>
                <p className="text-xs text-[var(--text-secondary)]">智能生成会议纪要</p>
              </div>
            </div>
            <div className="flex items-center gap-1 text-blue-500 text-xs font-medium">
              立即使用 <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </Link>

          <Link
            href="/ai-decision"
            className="bg-white rounded-lg border border-[var(--border)] p-5 hover:shadow-md hover:border-emerald-300 transition-all group"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center group-hover:bg-emerald-100 transition-colors">
                <GitBranch className="w-5 h-5 text-emerald-500" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[var(--text-primary)]">决策跟进</h3>
                <p className="text-xs text-[var(--text-secondary)]">任务分解进度跟踪</p>
              </div>
            </div>
            <div className="flex items-center gap-1 text-emerald-500 text-xs font-medium">
              立即使用 <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </Link>

          <Link
            href="/ai-decision"
            className="bg-white rounded-lg border border-[var(--border)] p-5 hover:shadow-md hover:border-violet-300 transition-all group"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-violet-50 flex items-center justify-center group-hover:bg-violet-100 transition-colors">
                <Handshake className="w-5 h-5 text-violet-500" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[var(--text-primary)]">跨境合作</h3>
                <p className="text-xs text-[var(--text-secondary)]">跨国伙伴评估协同</p>
              </div>
            </div>
            <div className="flex items-center gap-1 text-violet-500 text-xs font-medium">
              立即使用 <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-[var(--border)] mt-8 bg-white">
        <div className="max-w-7xl mx-auto px-6 py-4 text-center text-sm text-[var(--text-secondary)]">
          智慧医疗管理平台 v2.0 &copy; 2026
        </div>
      </footer>
    </div>
  );
}
