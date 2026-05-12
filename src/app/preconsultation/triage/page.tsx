'use client';

import { useState } from 'react';
import {
  Sparkles,
  User,
  Heart,
  Activity,
  Stethoscope,
  Brain,
  Home,
  Search,
  Filter,
  RefreshCw,
  TrendingUp,
  Clock,
  AlertCircle,
  CheckCircle,
  Users,
  Building2,
  Calendar,
  Phone,
  Video,
  FileText,
  Mic,
  ChevronRight,
  ArrowUpRight,
  Zap,
  Shield,
  Info,
  X,
  BarChart3,
  PieChart,
} from 'lucide-react';

type TriageStatus = 'pending' | 'triaged' | 'completed';
type PriorityType = 'urgent' | 'high' | 'normal';

interface TriagePatient {
  id: string;
  patientName: string;
  age: number;
  gender: '男' | '女';
  phone: string;
  complaint: string;
  suggestedDept: string;
  confidence: number;
  reasons: string[];
  status: TriageStatus;
  priority: PriorityType;
  appointmentTime: string;
  waitCount: number;
  estimatedTime: string;
  hasHistory: boolean;
  riskFactors: string[];
  tags: string[];
}

const mockPatients: TriagePatient[] = [
  {
    id: 'T001',
    patientName: '王小明',
    age: 45,
    gender: '男',
    phone: '138****1234',
    complaint: '胸闷心悸3天，加重1天',
    suggestedDept: '心内科',
    confidence: 92,
    reasons: ['症状指向心血管问题', '有高血压病史', '心电图异常可能性'],
    status: 'pending',
    priority: 'urgent',
    appointmentTime: '10:30',
    waitCount: 5,
    estimatedTime: '约15分钟',
    hasHistory: true,
    riskFactors: ['高血压家族史', '吸烟史'],
    tags: ['胸闷', '心悸', '高血压'],
  },
  {
    id: 'T002',
    patientName: '刘芳',
    age: 28,
    gender: '女',
    phone: '139****5678',
    complaint: '发热咳嗽1周',
    suggestedDept: '呼吸内科',
    confidence: 88,
    reasons: ['呼吸道症状明显', '发热持续一周', '可能肺部感染'],
    status: 'triaged',
    priority: 'high',
    appointmentTime: '11:00',
    waitCount: 8,
    estimatedTime: '约20分钟',
    hasHistory: false,
    riskFactors: [],
    tags: ['发热', '咳嗽', '乏力'],
  },
  {
    id: 'T003',
    patientName: '陈建国',
    age: 62,
    gender: '男',
    phone: '137****9012',
    complaint: '腹痛腹泻2天',
    suggestedDept: '消化内科',
    confidence: 85,
    reasons: ['消化道症状', '年龄因素', '需排除胃肠炎'],
    status: 'pending',
    priority: 'normal',
    appointmentTime: '14:00',
    waitCount: 12,
    estimatedTime: '约30分钟',
    hasHistory: true,
    riskFactors: ['糖尿病史'],
    tags: ['腹痛', '腹泻'],
  },
  {
    id: 'T004',
    patientName: '张伟',
    age: 55,
    gender: '男',
    phone: '136****3456',
    complaint: '头晕头痛2周',
    suggestedDept: '神经内科',
    confidence: 78,
    reasons: ['神经系统症状', '需排除脑血管疾病'],
    status: 'triaged',
    priority: 'high',
    appointmentTime: '15:30',
    waitCount: 3,
    estimatedTime: '约10分钟',
    hasHistory: true,
    riskFactors: ['高脂血症'],
    tags: ['头晕', '头痛', '失眠'],
  },
  {
    id: 'T005',
    patientName: '李娜',
    age: 26,
    gender: '女',
    phone: '135****7890',
    complaint: '妊娠期检查',
    suggestedDept: '妇产科',
    confidence: 95,
    reasons: ['孕12周产检', '常规检查'],
    status: 'completed',
    priority: 'normal',
    appointmentTime: '09:00',
    waitCount: 0,
    estimatedTime: '已完成',
    hasHistory: true,
    riskFactors: [],
    tags: ['妊娠', '产检'],
  },
  {
    id: 'T006',
    patientName: '周明',
    age: 50,
    gender: '男',
    phone: '134****2345',
    complaint: '体检报告解读',
    suggestedDept: '健康管理中心',
    confidence: 90,
    reasons: ['健康体检', '报告解读需求'],
    status: 'pending',
    priority: 'normal',
    appointmentTime: '16:00',
    waitCount: 6,
    estimatedTime: '约18分钟',
    hasHistory: true,
    riskFactors: ['脂肪肝', '高尿酸血症'],
    tags: ['体检', '报告解读'],
  },
  {
    id: 'T007',
    patientName: '吴静',
    age: 38,
    gender: '女',
    phone: '133****6789',
    complaint: '头痛待查',
    suggestedDept: '神经内科',
    confidence: 82,
    reasons: ['头痛症状', '需进一步检查'],
    status: 'completed',
    priority: 'high',
    appointmentTime: '10:00',
    waitCount: 0,
    estimatedTime: '已完成',
    hasHistory: false,
    riskFactors: [],
    tags: ['头痛', '视物模糊'],
  },
  {
    id: 'T008',
    patientName: '赵强',
    age: 65,
    gender: '男',
    phone: '132****0123',
    complaint: '糖尿病复诊',
    suggestedDept: '内分泌科',
    confidence: 96,
    reasons: ['糖尿病复诊', '血糖控制评估'],
    status: 'pending',
    priority: 'normal',
    appointmentTime: '11:30',
    waitCount: 10,
    estimatedTime: '约25分钟',
    hasHistory: true,
    riskFactors: ['糖尿病肾病'],
    tags: ['糖尿病', '复诊', '多饮', '多尿'],
  },
];

const departmentStats = [
  { name: '心内科', count: 15, percentage: 22, color: 'bg-red-500' },
  { name: '呼吸内科', count: 12, percentage: 18, color: 'bg-blue-500' },
  { name: '消化内科', count: 10, percentage: 15, color: 'bg-green-500' },
  { name: '神经内科', count: 8, percentage: 12, color: 'bg-purple-500' },
  { name: '内分泌科', count: 7, percentage: 10, color: 'bg-amber-500' },
  { name: '其他', count: 16, percentage: 23, color: 'bg-gray-500' },
];

const priorityConfig: Record<PriorityType, { bg: string; text: string; border: string; label: string; badge: string }> = {
  urgent: { bg: 'bg-red-50', text: 'text-[#FF4D4F]', border: 'border-red-200', label: '紧急', badge: 'bg-red-500' },
  high: { bg: 'bg-amber-50', text: 'text-[#FAAD14]', border: 'border-amber-200', label: '优先', badge: 'bg-amber-500' },
  normal: { bg: 'bg-blue-50', text: 'text-[#1677FF]', border: 'border-blue-200', label: '普通', badge: 'bg-blue-500' },
};

const statusConfig: Record<TriageStatus, { bg: string; text: string; label: string; icon: typeof Clock }> = {
  pending: { bg: 'bg-amber-50', text: 'text-[#FAAD14]', label: '待分诊', icon: Clock },
  triaged: { bg: 'bg-cyan-500/20', text: 'text-[#13C2C2]', label: '已分诊', icon: CheckCircle },
  completed: { bg: 'bg-green-50', text: 'text-[#52C41A]', label: '已完成', icon: CheckCircle },
};

export default function TriagePage() {
  const [searchKeyword, setSearchKeyword] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<TriageStatus | 'all'>('all');
  const [selectedPriority, setSelectedPriority] = useState<PriorityType | 'all'>('all');
  const [showFilters, setShowFilters] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const filteredPatients = mockPatients.filter((p) => {
    if (searchKeyword && !p.patientName.includes(searchKeyword) && !p.phone.includes(searchKeyword) && !p.complaint.includes(searchKeyword)) return false;
    if (selectedStatus !== 'all' && p.status !== selectedStatus) return false;
    if (selectedPriority !== 'all' && p.priority !== selectedPriority) return false;
    return true;
  });

  const stats = {
    total: mockPatients.length,
    pending: mockPatients.filter((p) => p.status === 'pending').length,
    triaged: mockPatients.filter((p) => p.status === 'triaged').length,
    completed: mockPatients.filter((p) => p.status === 'completed').length,
    urgent: mockPatients.filter((p) => p.priority === 'urgent').length,
    avgConfidence: Math.round(mockPatients.reduce((acc, p) => acc + p.confidence, 0) / mockPatients.length),
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 1500);
  };

  const clearFilters = () => {
    setSelectedStatus('all');
    setSelectedPriority('all');
    setSearchKeyword('');
  };

  const hasActiveFilters = selectedStatus !== 'all' || selectedPriority !== 'all' || searchKeyword !== '';

  return (
    <div className="h-screen bg-[var(--background)] flex flex-col overflow-hidden">
      {/* Header */}
      <header className="bg-[var(--surface)] border-b border-[var(--border)] px-4 py-2 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-[#13C2C2] rounded-lg flex items-center justify-center">
            <Brain className="w-4 h-4 text-[var(--text-primary)]" />
          </div>
          <a href="/" className="p-1.5 hover:bg-[var(--surface-hover)] rounded-lg">
            <Home size={18} className="text-[var(--text-secondary)]" />
          </a>
          <span className="text-base font-semibold text-[var(--text-primary)]">智能分诊</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 text-xs border rounded-lg transition-colors ${
              showFilters || hasActiveFilters
                ? 'bg-cyan-500/20 text-[#13C2C2] border-cyan-500/30'
                : 'text-[var(--text-secondary)] border-[var(--border)] hover:bg-[var(--surface-hover)]'
            }`}
          >
            <Filter size={12} /> 筛选
            {hasActiveFilters && <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full" />}
          </button>
          <button
            onClick={handleRefresh}
            className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs text-[var(--text-secondary)] bg-[var(--surface-hover)] border border-[var(--border)] rounded-lg hover:bg-[var(--background)]"
          >
            <RefreshCw size={12} className={isRefreshing ? 'animate-spin' : ''} /> 刷新
          </button>
        </div>
      </header>

      {/* Stats Dashboard */}
      <div className="bg-[var(--surface)] border-b border-[var(--border)] p-4">
        <div className="grid grid-cols-2 lg:grid-cols-6 gap-3">
          {/* Total Patients */}
          <div className="bg-gradient-to-br from-cyan-500/10 to-cyan-600/5 rounded-lg p-3 border border-cyan-100">
            <div className="flex items-center justify-between mb-2">
              <Users className="w-4 h-4 text-[#13C2C2]" />
              <span className="text-[10px] text-[#13C2C2] bg-cyan-500/20 px-1.5 py-0.5 rounded">今日</span>
            </div>
            <p className="text-2xl font-bold text-[var(--text-primary)]">{stats.total}</p>
            <p className="text-[10px] text-[var(--text-secondary)]">待分诊患者</p>
          </div>

          {/* Pending */}
          <div className="bg-gradient-to-br from-amber-500/10 to-amber-600/5 rounded-lg p-3 border border-amber-100">
            <div className="flex items-center justify-between mb-2">
              <Clock className="w-4 h-4 text-[#FAAD14]" />
              {stats.urgent > 0 && <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />}
            </div>
            <p className="text-2xl font-bold text-[var(--text-primary)]">{stats.pending}</p>
            <p className="text-[10px] text-[var(--text-secondary)]">待分诊</p>
          </div>

          {/* Triaged */}
          <div className="bg-gradient-to-br from-blue-500/10 to-blue-600/5 rounded-lg p-3 border border-blue-100">
            <div className="flex items-center justify-between mb-2">
              <Sparkles className="w-4 h-4 text-[#1677FF]" />
            </div>
            <p className="text-2xl font-bold text-[var(--text-primary)]">{stats.triaged}</p>
            <p className="text-[10px] text-[var(--text-secondary)]">已分诊</p>
          </div>

          {/* Completed */}
          <div className="bg-gradient-to-br from-green-500/10 to-green-600/5 rounded-lg p-3 border border-green-100">
            <div className="flex items-center justify-between mb-2">
              <CheckCircle className="w-4 h-4 text-[#52C41A]" />
            </div>
            <p className="text-2xl font-bold text-[var(--text-primary)]">{stats.completed}</p>
            <p className="text-[10px] text-[var(--text-secondary)]">已完成</p>
          </div>

          {/* Urgent Alert */}
          <div className="bg-gradient-to-br from-red-500/10 to-red-600/5 rounded-lg p-3 border border-red-100">
            <div className="flex items-center justify-between mb-2">
              <AlertCircle className="w-4 h-4 text-[#FF4D4F]" />
              {stats.urgent > 0 && <span className="text-[10px] text-[#FF4D4F] animate-pulse">需关注</span>}
            </div>
            <p className="text-2xl font-bold text-[#FF4D4F]">{stats.urgent}</p>
            <p className="text-[10px] text-[var(--text-secondary)]">紧急患者</p>
          </div>

          {/* AI Confidence */}
          <div className="bg-gradient-to-br from-purple-500/10 to-purple-600/5 rounded-lg p-3 border border-purple-100">
            <div className="flex items-center justify-between mb-2">
              <TrendingUp className="w-4 h-4 text-[#722ED1]" />
            </div>
            <p className="text-2xl font-bold text-[var(--text-primary)]">{stats.avgConfidence}%</p>
            <p className="text-[10px] text-[var(--text-secondary)]">AI准确率</p>
          </div>
        </div>

        {/* Department Distribution */}
        <div className="mt-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-xs font-medium text-[var(--text-primary)] flex items-center gap-1.5">
              <BarChart3 className="w-3.5 h-3.5 text-[var(--text-secondary)]" />
              科室分布
            </h3>
            <span className="text-[10px] text-[var(--text-disabled)]">实时更新</span>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-6 gap-2">
            {departmentStats.map((dept) => (
              <div key={dept.name} className="bg-[var(--background)] rounded-lg p-2">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] text-[var(--text-secondary)] truncate">{dept.name}</span>
                  <span className="text-[10px] text-[var(--text-primary)] font-medium">{dept.count}</span>
                </div>
                <div className="h-1 bg-[var(--border)] rounded-full overflow-hidden">
                  <div
                    className={`h-full ${dept.color} rounded-full transition-all`}
                    style={{ width: `${dept.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Filters */}
      {showFilters && (
        <div className="bg-[var(--surface)] border-b border-[var(--border)] px-4 py-3">
          <div className="flex flex-wrap items-center gap-3">
            {/* Search */}
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[var(--text-secondary)]" />
              <input
                type="text"
                placeholder="搜索患者姓名、电话、主诉..."
                value={searchKeyword}
                onChange={(e) => setSearchKeyword(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 text-xs bg-[var(--background)] border border-[var(--border)] rounded-lg text-[var(--text-primary)] placeholder:text-[var(--text-disabled)] focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
              />
              {searchKeyword && (
                <button
                  onClick={() => setSearchKeyword('')}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-0.5 hover:bg-[var(--surface-hover)] rounded"
                >
                  <X className="w-3 h-3 text-[var(--text-secondary)]" />
                </button>
              )}
            </div>

            {/* Status Filter */}
            <div className="flex items-center gap-1">
              <span className="text-[10px] text-[var(--text-secondary)]">状态:</span>
              {(['all', 'pending', 'triaged', 'completed'] as const).map((status) => (
                <button
                  key={status}
                  onClick={() => setSelectedStatus(status)}
                  className={`px-2 py-1 text-[10px] rounded-lg transition-colors ${
                    selectedStatus === status
                      ? 'bg-cyan-500 text-white'
                      : 'bg-[var(--background)] text-[var(--text-secondary)] hover:bg-[var(--surface-hover)]'
                  }`}
                >
                  {status === 'all' ? '全部' : statusConfig[status].label}
                </button>
              ))}
            </div>

            {/* Priority Filter */}
            <div className="flex items-center gap-1">
              <span className="text-[10px] text-[var(--text-secondary)]">优先级:</span>
              {(['all', 'urgent', 'high', 'normal'] as const).map((priority) => (
                <button
                  key={priority}
                  onClick={() => setSelectedPriority(priority)}
                  className={`px-2 py-1 text-[10px] rounded-lg transition-colors ${
                    selectedPriority === priority
                      ? priority === 'urgent' ? 'bg-red-500 text-white' : priority === 'high' ? 'bg-amber-500 text-white' : 'bg-blue-500 text-white'
                      : 'bg-[var(--background)] text-[var(--text-secondary)] hover:bg-[var(--surface-hover)]'
                  }`}
                >
                  {priority === 'all' ? '全部' : priorityConfig[priority].label}
                </button>
              ))}
            </div>

            {/* Clear Filters */}
            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className="flex items-center gap-1 px-2 py-1 text-[10px] text-[var(--text-secondary)] hover:text-white transition-colors"
              >
                <X className="w-3 h-3" /> 清除筛选
              </button>
            )}
          </div>
        </div>
      )}

      {/* Patient List */}
      <div className="flex-1 overflow-auto p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <h2 className="text-sm font-medium text-[var(--text-primary)]">分诊队列</h2>
            <span className="px-1.5 py-0.5 bg-[var(--surface)] border border-[var(--border)] rounded text-[10px] text-[var(--text-secondary)]">
              {filteredPatients.length} 条记录
            </span>
          </div>
          <div className="flex items-center gap-2 text-[10px] text-[var(--text-secondary)]">
            <span className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full" /> AI实时分析中
            </span>
          </div>
        </div>

        <div className="space-y-3">
          {filteredPatients.map((patient) => (
            <div
              key={patient.id}
              className={`bg-[var(--surface)] rounded-lg border ${priorityConfig[patient.priority].border} p-4 hover:border-cyan-500/30 transition-all cursor-pointer group`}
            >
              <div className="flex items-start gap-4">
                {/* Avatar */}
                <div className="relative shrink-0">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center text-[var(--text-primary)] text-lg font-bold ${
                    patient.gender === '男' ? 'bg-[#1677FF]' : 'bg-gradient-to-br from-pink-500 to-pink-700'
                  }`}>
                    {patient.patientName.charAt(0)}
                  </div>
                  {patient.priority === 'urgent' && (
                    <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse" />
                  )}
                </div>

                {/* Main Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-medium text-[var(--text-primary)]">{patient.patientName}</h3>
                      <span className={`px-1.5 py-0.5 text-[9px] rounded ${priorityConfig[patient.priority].bg} ${priorityConfig[patient.priority].text}`}>
                        {priorityConfig[patient.priority].label}
                      </span>
                      <span className={`px-1.5 py-0.5 text-[9px] rounded ${statusConfig[patient.status].bg} ${statusConfig[patient.status].text}`}>
                        {statusConfig[patient.status].label}
                      </span>
                      {patient.hasHistory && (
                        <span className="px-1.5 py-0.5 text-[9px] rounded bg-purple-500/20 text-[#722ED1]">
                          有病史
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1 px-2 py-1 bg-cyan-50 rounded-full">
                        <Zap className="w-3 h-3 text-[#13C2C2]" />
                        <span className="text-xs font-medium text-[#13C2C2]">{patient.confidence}%</span>
                      </div>
                    </div>
                  </div>

                  {/* Patient Info */}
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 mb-3">
                    <div className="flex items-center gap-1 text-[10px] text-[var(--text-secondary)]">
                      <User className="w-3 h-3" />
                      {patient.gender} / {patient.age}岁
                    </div>
                    <div className="flex items-center gap-1 text-[10px] text-[var(--text-secondary)]">
                      <Phone className="w-3 h-3" />
                      {patient.phone}
                    </div>
                    <div className="flex items-center gap-1 text-[10px] text-[var(--text-secondary)]">
                      <Calendar className="w-3 h-3" />
                      {patient.appointmentTime}
                    </div>
                    <div className="flex items-center gap-1 text-[10px] text-[var(--text-secondary)]">
                      <Users className="w-3 h-3" />
                      等待 {patient.waitCount} 人
                    </div>
                  </div>

                  {/* Complaint */}
                  <div className="mb-3">
                    <p className="text-xs text-[var(--text-primary)] mb-1">
                      <span className="text-[var(--text-secondary)]">主诉:</span> {patient.complaint}
                    </p>
                  </div>

                  {/* AI Triage Result */}
                  <div className="bg-[var(--background)] rounded-lg p-3 mb-3">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 bg-gradient-to-br from-cyan-500 to-teal-600 rounded flex items-center justify-center">
                          <Brain className="w-3 h-3 text-[var(--text-primary)]" />
                        </div>
                        <span className="text-xs font-medium text-[var(--text-primary)]">AI智能分诊</span>
                      </div>
                      <div className="flex items-center gap-1 text-[10px] text-[var(--text-secondary)]">
                        <Shield className="w-3 h-3 text-[#52C41A]" />
                        <span className="text-[#52C41A]">置信度 {patient.confidence}%</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 mb-2">
                      <Building2 className="w-3.5 h-3.5 text-[#1677FF]" />
                      <span className="text-xs text-[#1677FF]">推荐科室: {patient.suggestedDept}</span>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {patient.reasons.map((reason, idx) => (
                        <span key={idx} className="text-[10px] px-1.5 py-0.5 bg-[var(--surface)] border border-[var(--border)] rounded text-[var(--text-secondary)]">
                          {reason}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Tags & Risk Factors */}
                  <div className="flex flex-wrap gap-1 mb-3">
                    {patient.tags.map((tag, idx) => (
                      <span key={idx} className="text-[10px] px-1.5 py-0.5 bg-blue-50 text-[#1677FF] rounded border border-blue-100">
                        {tag}
                      </span>
                    ))}
                    {patient.riskFactors.map((risk, idx) => (
                      <span key={idx} className="text-[10px] px-1.5 py-0.5 bg-amber-50 text-[#FAAD14] rounded border border-amber-100">
                        {risk}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center justify-between pt-2 border-t border-[var(--border)]">
                    <div className="flex items-center gap-2">
                      <button className="flex items-center gap-1 px-2.5 py-1.5 text-[10px] bg-cyan-50 text-[#13C2C2] rounded-lg hover:bg-cyan-500/20 border border-cyan-100 transition-colors">
                        <Stethoscope className="w-3 h-3" /> 分诊
                      </button>
                      <button className="flex items-center gap-1 px-2.5 py-1.5 text-[10px] bg-blue-50 text-[#1677FF] rounded-lg hover:bg-blue-50 border border-blue-100 transition-colors">
                        <Mic className="w-3 h-3" /> 语音采集
                      </button>
                      <button className="flex items-center gap-1 px-2.5 py-1.5 text-[10px] bg-purple-50 text-[#722ED1] rounded-lg hover:bg-purple-500/20 border border-purple-100 transition-colors">
                        <FileText className="w-3 h-3" /> 病历
                      </button>
                    </div>
                    <div className="flex items-center gap-1 text-[10px] text-[var(--text-secondary)]">
                      <span>预计等待: {patient.estimatedTime}</span>
                      <ChevronRight className="w-3 h-3 text-[#13C2C2] group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {filteredPatients.length === 0 && (
            <div className="flex flex-col items-center justify-center py-12 text-[var(--text-secondary)]">
              <Brain className="w-12 h-12 mb-3 opacity-30" />
              <p className="text-sm">暂无符合条件的患者</p>
              <p className="text-[10px] mt-1">调整筛选条件查看更多</p>
            </div>
          )}
        </div>
      </div>

      {/* Quick Stats Footer */}
      <div className="bg-[var(--surface)] border-t border-[var(--border)] px-4 py-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4 text-[10px] text-[var(--text-secondary)]">
            <span className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-green-400 rounded-full" /> 分诊完成率 85%
            </span>
            <span className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full" /> 平均等待 18分钟
            </span>
            <span className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-blue-400 rounded-full" /> AI准确率 {stats.avgConfidence}%
            </span>
          </div>
          <div className="flex items-center gap-1 text-[10px] text-[var(--text-disabled)]">
            <span>最后更新: 刚刚</span>
          </div>
        </div>
      </div>
    </div>
  );
}
