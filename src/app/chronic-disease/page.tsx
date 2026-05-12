'use client';

import { useState } from 'react';
import { Search, Filter, Plus, ChevronRight, Heart, Calendar, AlertCircle, Database, Shield, Clock, Pill, FileText, Bell, CheckCircle, AlertTriangle, Settings, RefreshCw, Download, Upload, Link2, Activity, TrendingUp, Sparkles, Brain, MessageSquare, Zap, TrendingDown, AlertOctagon, Lightbulb, Target, Layers, User, Phone, Home as HomeIcon, ArrowRight } from 'lucide-react';

const mockPatients = [
  { id: 'P001', name: '王建国', age: 68, gender: '男', disease: '2型糖尿病', stage: '规范管理', risk: '中', lastVisit: '2026-03-25', phone: '138****5678', idCard: '310***********1234', address: '上海市浦东新区', enrollmentDate: '2023-06-15' },
  { id: 'P002', name: '李秀英', age: 72, gender: '女', disease: '高血压', stage: '强化管理', risk: '高', lastVisit: '2026-03-24', phone: '139****8765', idCard: '320***********5678', address: '上海市徐汇区', enrollmentDate: '2022-11-20' },
  { id: 'P003', name: '张德明', age: 65, gender: '男', disease: '冠心病', stage: '规范管理', risk: '中', lastVisit: '2026-03-23', phone: '136****2345', idCard: '330***********9012', address: '上海市静安区', enrollmentDate: '2023-01-08' },
  { id: 'P004', name: '陈丽华', age: 58, gender: '女', disease: '2型糖尿病', stage: '常规管理', risk: '低', lastVisit: '2026-03-22', phone: '137****6789', idCard: '340***********3456', address: '上海市杨浦区', enrollmentDate: '2024-03-12' },
  { id: 'P005', name: '刘国庆', age: 75, gender: '男', disease: '慢阻肺', stage: '规范管理', risk: '高', lastVisit: '2026-03-21', phone: '135****4321', idCard: '350***********7890', address: '上海市长宁区', enrollmentDate: '2022-08-25' },
  { id: 'P006', name: '赵小红', age: 62, gender: '女', disease: '高血脂', stage: '强化管理', risk: '高', lastVisit: '2026-03-20', phone: '158****1122', idCard: '360***********2345', address: '上海市虹口区', enrollmentDate: '2023-09-01' },
  { id: 'P007', name: '孙伟', age: 55, gender: '男', disease: '高尿酸血症', stage: '常规管理', risk: '低', lastVisit: '2026-03-19', phone: '159****9988', idCard: '370***********6789', address: '上海市普陀区', enrollmentDate: '2024-01-15' },
];

const stages = ['全部', '筛查', '规范管理', '强化管理', '常规管理'];
const risks = ['全部', '低', '中', '高'];

const dataSources = [
  { name: '医院HIS系统', status: 'connected', records: 12580, lastSync: '2026-03-29 10:30' },
  { name: '区域健康档案库', status: 'connected', records: 8920, lastSync: '2026-03-29 09:15' },
  { name: '可穿戴设备', status: 'connected', records: 4580, lastSync: '2026-03-29 08:00' },
  { name: '第三方体检平台', status: 'disconnected', records: 2340, lastSync: '2026-03-28 18:00' },
];

const riskModels = [
  { name: '心血管疾病风险评估', patients: 456, highRisk: 89 },
  { name: '糖尿病并发症风险', patients: 312, highRisk: 67 },
  { name: '慢阻肺急性加重风险', patients: 198, highRisk: 34 },
  { name: '综合老年评估(CGA)', patients: 156, highRisk: 28 },
];

const followUpTasks = [
  { id: 1, patient: '王建国', task: '血糖监测复查', template: '糖尿病随访', dueDate: '2026-03-30', status: 'pending', priority: 'high' },
  { id: 2, patient: '李秀英', task: '血压监测记录', template: '高血压随访', dueDate: '2026-03-29', status: 'pending', priority: 'high' },
  { id: 3, patient: '张德明', task: '血脂检查提醒', template: '冠心病随访', dueDate: '2026-04-01', status: 'pending', priority: 'medium' },
  { id: 4, patient: '陈丽华', task: '糖化血红蛋白', template: '糖尿病随访', dueDate: '2026-03-28', status: 'completed', priority: 'low' },
  { id: 5, patient: '刘国庆', task: '肺功能评估', template: '慢阻肺随访', dueDate: '2026-03-31', status: 'pending', priority: 'medium' },
];

const medications = [
  { patient: '王建国', drug: '二甲双胍', dosage: '500mg bid', startDate: '2024-01-15', status: 'active', reminders: 3, adherence: 92 },
  { patient: '王建国', drug: '阿卡波糖', dosage: '50mg tid', startDate: '2024-03-20', status: 'active', reminders: 2, adherence: 88 },
  { patient: '李秀英', drug: '氨氯地平', dosage: '5mg qd', startDate: '2023-06-10', status: 'active', reminders: 1, adherence: 95 },
  { patient: '李秀英', drug: '卡托普利', dosage: '25mg bid', startDate: '2023-06-10', status: 'active', reminders: 2, adherence: 90 },
  { patient: '张德明', drug: '阿司匹林', dosage: '100mg qd', startDate: '2022-11-05', status: 'active', reminders: 1, adherence: 98 },
  { patient: '张德明', drug: '阿托伐他汀', dosage: '20mg qn', startDate: '2022-11-05', status: 'active', reminders: 1, adherence: 95 },
];

const drugInteractions = [
  { drug1: '氨氯地平', drug2: '卡托普利', severity: 'medium', description: '联合使用可能增强降压效果，需监测血压' },
  { drug1: '阿司匹林', drug2: '华法林', severity: 'high', description: '增加出血风险，需密切监测凝血功能' },
  { drug1: '二甲双胍', drug2: '造影剂', severity: 'high', description: '使用碘造影剂前后需停用48小时' },
];

const stratificationLevels = [
  { level: '一级（高危）', color: 'red', patients: 45, colorClass: 'bg-red-50 text-[#FF4D4F]' },
  { level: '二级（中危）', color: 'orange', patients: 128, colorClass: 'bg-orange-500/20 text-[#FA541C]' },
  { level: '三级（低危）', color: 'green', patients: 267, colorClass: 'bg-green-50 text-[#52C41A]' },
];

const diseaseDistribution = [
  { name: '2型糖尿病', count: 342, percentage: 38 },
  { name: '高血压', count: 289, percentage: 32 },
  { name: '冠心病', count: 156, percentage: 17 },
  { name: '慢阻肺', count: 89, percentage: 10 },
  { name: '其他', count: 34, percentage: 3 },
];

export default function ChronicDiseasePage() {
  const [activeTab, setActiveTab] = useState('patients');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStage, setSelectedStage] = useState('全部');
  const [selectedRisk, setSelectedRisk] = useState('全部');
  const [selectedPatient, setSelectedPatient] = useState<string | null>(null);

  const filteredPatients = mockPatients.filter(p => {
    const matchSearch = p.name.includes(searchTerm) || p.id.includes(searchTerm);
    const matchStage = selectedStage === '全部' || p.stage === selectedStage;
    const matchRisk = selectedRisk === '全部' || p.risk === selectedRisk;
    return matchSearch && matchStage && matchRisk;
  });

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-[var(--text-primary)] mb-2">患者全周期管理</h1>
        <p className="text-[var(--text-secondary)]">从筛查、诊断、治疗到随访的完整患者生命周期管理追踪</p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="card p-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-orange-50 flex items-center justify-center">
              <Heart className="w-6 h-6 text-[#FA541C]" />
            </div>
            <div>
              <p className="text-2xl font-bold text-[var(--text-primary)]">1,248</p>
              <p className="text-xs text-[var(--text-secondary)]">建档患者</p>
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500/20 to-emerald-600/20 flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-[#52C41A]" />
            </div>
            <div>
              <p className="text-2xl font-bold text-[var(--text-primary)]">892</p>
              <p className="text-xs text-[var(--text-secondary)]">在管患者</p>
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-600/20 flex items-center justify-center">
              <Activity className="w-6 h-6 text-[#1677FF]" />
            </div>
            <div>
              <p className="text-2xl font-bold text-[var(--text-primary)]">156</p>
              <p className="text-xs text-[var(--text-secondary)]">本月新增</p>
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500/20 to-indigo-600/20 flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-[#722ED1]" />
            </div>
            <div>
              <p className="text-2xl font-bold text-[var(--text-primary)]">94.5%</p>
              <p className="text-xs text-[var(--text-secondary)]">规范管理率</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6">
        {[
          { id: 'patients', label: '患者列表', icon: <Heart className="w-4 h-4" /> },
          { id: 'ehr', label: '健康档案', icon: <Database className="w-4 h-4" /> },
          { id: 'risk', label: '风险评估', icon: <Shield className="w-4 h-4" /> },
          { id: 'followup', label: '随访管理', icon: <Clock className="w-4 h-4" /> },
          { id: 'medication', label: '用药管理', icon: <Pill className="w-4 h-4" /> },
          { id: 'ai', label: 'AI智能', icon: <Sparkles className="w-4 h-4" /> },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-2 text-sm rounded-lg transition-colors ${
              activeTab === tab.id
                ? 'bg-orange-500/20 text-[#FA541C] border border-orange-500/30'
                : 'bg-[var(--surface)] text-[var(--text-secondary)] hover:bg-[var(--surface-hover)]'
            }`}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      {/* Patient List Tab */}
      {activeTab === 'patients' && (
        <>
          <div className="card p-4 mb-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-secondary)]" />
                <input
                  type="text"
                  placeholder="搜索患者姓名或ID..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-[var(--background)] border border-[var(--border)] rounded-lg text-[var(--text-primary)] placeholder-[var(--text-secondary)] focus:outline-none focus:border-[var(--primary)]"
                />
              </div>
              <button className="flex items-center gap-2 px-4 py-2 border border-[var(--border)] rounded-lg text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] transition-colors">
                <Filter className="w-4 h-4" /> 筛选
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-[var(--primary)] text-[var(--text-primary)] rounded-lg hover:bg-red-700 transition-colors">
                <Plus className="w-4 h-4" /> 新建档案
              </button>
            </div>

            <div className="flex gap-4">
              <div className="flex items-center gap-2">
                <span className="text-sm text-[var(--text-secondary)]">管理阶段:</span>
                <div className="flex gap-2">
                  {stages.map(stage => (
                    <button
                      key={stage}
                      onClick={() => setSelectedStage(stage)}
                      className={`px-3 py-1 text-sm rounded-full transition-colors ${
                        selectedStage === stage
                          ? 'bg-orange-500/20 text-[#FA541C] border border-orange-500/30'
                          : 'bg-[var(--background)] text-[var(--text-secondary)] border border-[var(--border)] hover:bg-[var(--surface-hover)]'
                      }`}
                    >
                      {stage}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-[var(--text-secondary)]">风险等级:</span>
                <div className="flex gap-2">
                  {risks.map(risk => (
                    <button
                      key={risk}
                      onClick={() => setSelectedRisk(risk)}
                      className={`px-3 py-1 text-sm rounded-full transition-colors ${
                        selectedRisk === risk
                          ? 'bg-orange-500/20 text-[#FA541C] border border-orange-500/30'
                          : 'bg-[var(--background)] text-[var(--text-secondary)] border border-[var(--border)] hover:bg-[var(--surface-hover)]'
                      }`}
                    >
                      {risk}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="card overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[var(--border)] bg-[var(--surface)]">
                  <th className="px-4 py-3 text-left text-sm font-medium text-[var(--text-secondary)]">患者信息</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-[var(--text-secondary)]">联系方式</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-[var(--text-secondary)]">病种</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-[var(--text-secondary)]">管理阶段</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-[var(--text-secondary)]">风险等级</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-[var(--text-secondary)]">建档日期</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-[var(--text-secondary)]">最近随访</th>
                  <th className="px-4 py-3 text-right text-sm font-medium text-[var(--text-secondary)]">操作</th>
                </tr>
              </thead>
              <tbody>
                {filteredPatients.map((patient) => (
                  <tr key={patient.id} className="border-b border-[var(--border)] hover:bg-[var(--surface-hover)] transition-colors cursor-pointer" onClick={() => setSelectedPatient(patient.id)}>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center">
                          <User className="w-5 h-5 text-[#FA541C]" />
                        </div>
                        <div>
                          <p className="text-[var(--text-primary)] font-medium">{patient.name}</p>
                          <p className="text-xs text-[var(--text-secondary)]">{patient.id} · {patient.age}岁 · {patient.gender}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-2 text-[var(--text-secondary)]">
                          <Phone className="w-3 h-3" />
                          <span className="text-sm">{patient.phone}</span>
                        </div>
                        <div className="flex items-center gap-2 text-[var(--text-secondary)]">
                          <HomeIcon className="w-3 h-3" />
                          <span className="text-xs">{patient.address}</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-[var(--text-primary)]">{patient.disease}</td>
                    <td className="px-4 py-4">
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        patient.stage === '强化管理' ? 'bg-red-50 text-[#FF4D4F]' :
                        patient.stage === '规范管理' ? 'bg-orange-500/20 text-[#FA541C]' :
                        'bg-green-50 text-[#52C41A]'
                      }`}>
                        {patient.stage}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-1">
                        {[1, 2, 3].map(i => (
                          <AlertCircle
                            key={i}
                            className={`w-4 h-4 ${
                              i <= (patient.risk === '高' ? 3 : patient.risk === '中' ? 2 : 1)
                                ? patient.risk === '高' ? 'text-[#FF4D4F]' : patient.risk === '中' ? 'text-[#FA541C]' : 'text-[#52C41A]'
                                : 'text-[var(--border)]'
                            }`}
                          />
                        ))}
                        <span className="ml-1 text-sm text-[var(--text-secondary)]">{patient.risk}</span>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-[var(--text-secondary)]">{patient.enrollmentDate}</td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2 text-[var(--text-secondary)]">
                        <Calendar className="w-4 h-4" />
                        <span>{patient.lastVisit}</span>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-right">
                      <button className="flex items-center gap-1 text-[#FA541C] hover:text-orange-300 transition-colors ml-auto">
                        查看 <ChevronRight className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {/* EHR Tab */}
      {activeTab === 'ehr' && (
        <>
          <div className="grid grid-cols-4 gap-4 mb-6">
            <div className="card p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
                  <Database className="w-5 h-5 text-[#1677FF]" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[var(--text-primary)]">28,420</p>
                  <p className="text-xs text-[var(--text-secondary)]">数据总量</p>
                </div>
              </div>
            </div>
            <div className="card p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-[#52C41A]" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[var(--text-primary)]">3</p>
                  <p className="text-xs text-[var(--text-secondary)]">已连接数据源</p>
                </div>
              </div>
            </div>
            <div className="card p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center">
                  <RefreshCw className="w-5 h-5 text-[#722ED1]" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[var(--text-primary)]">10:30</p>
                  <p className="text-xs text-[var(--text-secondary)]">最后同步时间</p>
                </div>
              </div>
            </div>
            <div className="card p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500/20 to-orange-600/20 flex items-center justify-center">
                  <AlertTriangle className="w-5 h-5 text-[#FA541C]" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[var(--text-primary)]">12</p>
                  <p className="text-xs text-[var(--text-secondary)]">数据质量预警</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {/* Data Sources */}
            <div className="card p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-[var(--text-primary)] font-medium">数据源管理</h3>
                <div className="flex gap-2">
                  <button className="flex items-center gap-2 px-3 py-1.5 text-sm bg-blue-50 text-[#1677FF] border border-blue-200 rounded-lg hover:bg-blue-500/30 transition-colors">
                    <RefreshCw className="w-4 h-4" /> 全部同步
                  </button>
                  <button className="flex items-center gap-2 px-3 py-1.5 text-sm bg-[var(--surface-hover)] text-[var(--text-secondary)] border border-[var(--border)] rounded-lg hover:bg-[var(--background)] transition-colors">
                    <Settings className="w-4 h-4" /> 配置
                  </button>
                </div>
              </div>
              <div className="space-y-3">
                {dataSources.map((source, idx) => (
                  <div key={idx} className="p-4 bg-[var(--background)] rounded-lg border border-[var(--border)]">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                          source.status === 'connected' ? 'bg-green-50' : 'bg-red-50'
                        }`}>
                          <Link2 className={`w-5 h-5 ${source.status === 'connected' ? 'text-[#52C41A]' : 'text-[#FF4D4F]'}`} />
                        </div>
                        <div>
                          <p className="text-[var(--text-primary)] font-medium">{source.name}</p>
                          <p className={`text-xs ${source.status === 'connected' ? 'text-[#52C41A]' : 'text-[#FF4D4F]'}`}>
                            {source.status === 'connected' ? '已连接' : '未连接'}
                          </p>
                        </div>
                      </div>
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        source.status === 'connected' ? 'bg-green-50 text-[#52C41A]' : 'bg-red-50 text-[#FF4D4F]'
                      }`}>
                        {source.status === 'connected' ? '在线' : '离线'}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="text-center p-2 bg-[var(--surface)] rounded">
                        <p className="text-lg font-bold text-[var(--text-primary)]">{source.records.toLocaleString()}</p>
                        <p className="text-xs text-[var(--text-secondary)]">记录数</p>
                      </div>
                      <div className="text-center p-2 bg-[var(--surface)] rounded">
                        <p className="text-sm font-bold text-[var(--text-primary)]">{source.lastSync}</p>
                        <p className="text-xs text-[var(--text-secondary)]">最后同步</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Disease Distribution */}
            <div className="card p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-[var(--text-primary)] font-medium">病种分布</h3>
                <span className="px-2 py-1 text-xs bg-orange-500/20 text-[#FA541C] rounded">共910人</span>
              </div>
              <div className="space-y-3">
                {diseaseDistribution.map((disease, idx) => (
                  <div key={idx} className="p-3 bg-[var(--background)] rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-white text-sm font-medium">{disease.name}</span>
                      <span className="text-[#FA541C] text-sm font-bold">{disease.count}人</span>
                    </div>
                    <div className="h-2 bg-[var(--surface)] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-orange-500 to-red-500 rounded-full"
                        style={{ width: `${disease.percentage}%` }}
                      />
                    </div>
                    <p className="text-xs text-[var(--text-secondary)] mt-1">{disease.percentage}%</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      )}

      {/* Risk Tab */}
      {activeTab === 'risk' && (
        <>
          <div className="grid grid-cols-4 gap-4 mb-6">
            {stratificationLevels.map((level, idx) => (
              <div key={idx} className="card p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className={`px-2 py-1 text-xs rounded-full ${level.colorClass}`}>{level.level}</span>
                  <AlertTriangle className={`w-4 h-4 ${level.color === 'red' ? 'text-[#FF4D4F]' : level.color === 'orange' ? 'text-[#FA541C]' : 'text-[#52C41A]'}`} />
                </div>
                <p className="text-3xl font-bold text-[var(--text-primary)]">{level.patients}</p>
                <p className="text-xs text-[var(--text-secondary)]">患者数</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="card p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-[var(--text-primary)] font-medium">内置风险评估模型</h3>
                <button className="flex items-center gap-2 px-3 py-1.5 text-sm bg-blue-50 text-[#1677FF] border border-blue-200 rounded-lg hover:bg-blue-500/30 transition-colors">
                  <Plus className="w-4 h-4" /> 新建模型
                </button>
              </div>
              <div className="space-y-3">
                {riskModels.map((model, idx) => (
                  <div key={idx} className="p-4 bg-[var(--background)] rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-500/20 to-orange-600/20 flex items-center justify-center">
                          <TrendingUp className="w-5 h-5 text-[#FA541C]" />
                        </div>
                        <div>
                          <p className="text-[var(--text-primary)] font-medium">{model.name}</p>
                          <p className="text-xs text-[var(--text-secondary)]">{model.patients} 名患者</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-bold text-[#FF4D4F]">{model.highRisk}</p>
                        <p className="text-xs text-[var(--text-secondary)]">高危人数</p>
                      </div>
                    </div>
                    <div className="h-2 bg-[var(--surface)] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#1677FF] rounded-full"
                        style={{ width: `${(model.highRisk / model.patients) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card p-4">
              <h3 className="text-[var(--text-primary)] font-medium mb-4">自定义分层方案</h3>
              <div className="space-y-3">
                {[
                  { name: '糖尿病视网膜病变风险', levels: 4, patients: 156 },
                  { name: '心脑血管事件风险', levels: 3, patients: 234 },
                  { name: '骨质疏松风险', levels: 3, patients: 89 },
                ].map((plan, idx) => (
                  <div key={idx} className="p-4 bg-[var(--background)] rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-[var(--text-primary)] font-medium">{plan.name}</p>
                      <div className="flex gap-2">
                        <span className="px-2 py-0.5 text-xs bg-blue-50 text-[#1677FF] rounded">{plan.levels} 层</span>
                        <span className="px-2 py-0.5 text-xs bg-purple-500/20 text-[#722ED1] rounded">{plan.patients} 人</span>
                      </div>
                    </div>
                    <div className="flex gap-1 mt-2">
                      {Array.from({ length: plan.levels }).map((_, i) => (
                        <div key={i} className="flex-1 h-6 rounded bg-gradient-to-r from-green-500/30 via-yellow-500/30 to-red-500/30" />
                      ))}
                    </div>
                  </div>
                ))}
                <button className="w-full p-3 border border-dashed border-[var(--border)] rounded-lg text-[var(--text-secondary)] hover:border-orange-500/50 hover:text-[#FA541C] transition-colors flex items-center justify-center gap-2">
                  <Plus className="w-4 h-4" /> 创建新分层方案
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Followup Tab */}
      {activeTab === 'followup' && (
        <>
          <div className="grid grid-cols-4 gap-4 mb-6">
            <div className="card p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-[#1677FF]" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[var(--text-primary)]">{followUpTasks.filter(t => t.status === 'pending').length}</p>
                  <p className="text-xs text-[var(--text-secondary)]">待执行任务</p>
                </div>
              </div>
            </div>
            <div className="card p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-500/20 to-red-600/20 flex items-center justify-center">
                  <AlertTriangle className="w-5 h-5 text-[#FF4D4F]" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[var(--text-primary)]">{followUpTasks.filter(t => t.priority === 'high').length}</p>
                  <p className="text-xs text-[var(--text-secondary)]">高优先级</p>
                </div>
              </div>
            </div>
            <div className="card p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-[#52C41A]" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[var(--text-primary)]">{followUpTasks.filter(t => t.status === 'completed').length}</p>
                  <p className="text-xs text-[var(--text-secondary)]">已完成</p>
                </div>
              </div>
            </div>
            <div className="card p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center">
                  <Bell className="w-5 h-5 text-[#722ED1]" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[var(--text-primary)]">3</p>
                  <p className="text-xs text-[var(--text-secondary)]">逾期未完成</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="card p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-[var(--text-primary)] font-medium">随访任务列表</h3>
                <div className="flex gap-2">
                  <button className="flex items-center gap-2 px-3 py-1.5 text-sm bg-blue-50 text-[#1677FF] border border-blue-200 rounded-lg hover:bg-blue-500/30 transition-colors">
                    <Plus className="w-4 h-4" /> 创建任务
                  </button>
                  <button className="flex items-center gap-2 px-3 py-1.5 text-sm bg-green-50 text-[#52C41A] border border-green-200 rounded-lg hover:bg-green-500/30 transition-colors">
                    <RefreshCw className="w-4 h-4" /> 自动分配
                  </button>
                </div>
              </div>
              <div className="space-y-3">
                {followUpTasks.map((task) => (
                  <div key={task.id} className="p-4 bg-[var(--background)] rounded-lg">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                          task.priority === 'high' ? 'bg-red-50' :
                          task.priority === 'medium' ? 'bg-orange-500/20' : 'bg-green-50'
                        }`}>
                          {task.status === 'completed' ? (
                            <CheckCircle className="w-5 h-5 text-[#52C41A]" />
                          ) : (
                            <Clock className={`w-5 h-5 ${
                              task.priority === 'high' ? 'text-[#FF4D4F]' :
                              task.priority === 'medium' ? 'text-[#FA541C]' : 'text-[#52C41A]'
                            }`} />
                          )}
                        </div>
                        <div>
                          <p className="text-[var(--text-primary)] font-medium">{task.patient}</p>
                          <p className="text-sm text-[var(--text-secondary)]">{task.task}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="px-2 py-0.5 text-xs bg-purple-500/20 text-[#722ED1] rounded">{task.template}</span>
                            <span className="text-xs text-[var(--text-secondary)]">{task.dueDate}</span>
                          </div>
                        </div>
                      </div>
                      {task.status === 'pending' ? (
                        <button className="px-3 py-1 text-sm bg-[var(--primary)] text-[var(--text-primary)] rounded hover:bg-red-700 transition-colors">
                          执行
                        </button>
                      ) : (
                        <span className="px-2 py-1 text-xs bg-green-50 text-[#52C41A] rounded">已完成</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-[var(--text-primary)] font-medium">随访模板库</h3>
                <button className="flex items-center gap-2 px-3 py-1.5 text-sm bg-[var(--surface-hover)] text-[var(--text-secondary)] border border-[var(--border)] rounded-lg hover:bg-[var(--background)] transition-colors">
                  <Settings className="w-4 h-4" /> 管理
                </button>
              </div>
              <div className="space-y-3">
                {[
                  { name: '糖尿病常规随访', items: 12, frequency: '每月' },
                  { name: '高血压随访', items: 8, frequency: '每季度' },
                  { name: '冠心病随访', items: 15, frequency: '每半年' },
                  { name: '慢阻肺随访', items: 10, frequency: '每季度' },
                ].map((template, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 bg-[var(--background)] rounded-lg hover:border-orange-500/50 border border-transparent transition-colors cursor-pointer">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500/20 to-emerald-600/20 flex items-center justify-center">
                        <FileText className="w-5 h-5 text-[#13C2C2]" />
                      </div>
                      <div>
                        <p className="text-[var(--text-primary)] font-medium">{template.name}</p>
                        <p className="text-xs text-[var(--text-secondary)]">{template.items} 个检查项</p>
                      </div>
                    </div>
                    <span className="px-2 py-1 text-xs bg-blue-50 text-[#1677FF] rounded">{template.frequency}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      )}

      {/* Medication Tab */}
      {activeTab === 'medication' && (
        <>
          <div className="grid grid-cols-4 gap-4 mb-6">
            <div className="card p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
                  <Pill className="w-5 h-5 text-[#1677FF]" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[var(--text-primary)]">{medications.length}</p>
                  <p className="text-xs text-[var(--text-secondary)]">在用药物</p>
                </div>
              </div>
            </div>
            <div className="card p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-500/20 to-red-600/20 flex items-center justify-center">
                  <AlertTriangle className="w-5 h-5 text-[#FF4D4F]" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[var(--text-primary)]">{drugInteractions.filter(d => d.severity === 'high').length}</p>
                  <p className="text-xs text-[var(--text-secondary)]">高危相互作用</p>
                </div>
              </div>
            </div>
            <div className="card p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-[#52C41A]" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[var(--text-primary)]">94.2%</p>
                  <p className="text-xs text-[var(--text-secondary)]">平均依从性</p>
                </div>
              </div>
            </div>
            <div className="card p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center">
                  <Bell className="w-5 h-5 text-[#722ED1]" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[var(--text-primary)]">{medications.reduce((sum, m) => sum + m.reminders, 0)}</p>
                  <p className="text-xs text-[var(--text-secondary)]">活跃提醒</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="card p-4">
              <h3 className="text-[var(--text-primary)] font-medium mb-4">用药记录</h3>
              <div className="space-y-3">
                {medications.map((med, idx) => (
                  <div key={idx} className="p-4 bg-[var(--background)] rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
                          <Pill className="w-5 h-5 text-[#1677FF]" />
                        </div>
                        <div>
                          <p className="text-[var(--text-primary)] font-medium">{med.patient}</p>
                          <p className="text-sm text-[#1677FF]">{med.drug} {med.dosage}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className={`px-2 py-1 text-xs rounded-full ${
                          med.status === 'active' ? 'bg-green-50 text-[#52C41A]' : 'bg-gray-500/20 text-gray-400'
                        }`}>
                          {med.status === 'active' ? '在用' : '停用'}
                        </span>
                        <p className="text-xs text-[var(--text-secondary)] mt-1">{med.startDate}</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1">
                          <Bell className="w-4 h-4 text-[#722ED1]" />
                          <span className="text-sm text-[var(--text-secondary)]">{med.reminders} 次/日</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <CheckCircle className="w-4 h-4 text-[#52C41A]" />
                          <span className="text-sm text-[#52C41A]">{med.adherence}% 依从</span>
                        </div>
                      </div>
                      <div className="flex gap-1">
                        <button className="px-2 py-1 text-xs bg-blue-50 text-[#1677FF] rounded hover:bg-blue-500/30 transition-colors">调整</button>
                        <button className="px-2 py-1 text-xs bg-red-50 text-[#FF4D4F] rounded hover:bg-red-500/30 transition-colors">停用</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card p-4">
              <h3 className="text-[var(--text-primary)] font-medium mb-4">药物相互作用预警</h3>
              <div className="space-y-3">
                {drugInteractions.map((interaction, idx) => (
                  <div key={idx} className={`p-4 rounded-lg border ${
                    interaction.severity === 'high' ? 'bg-red-50 border-red-200' : 'bg-orange-50 border-orange-500/30'
                  }`}>
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <AlertTriangle className={`w-5 h-5 ${interaction.severity === 'high' ? 'text-[#FF4D4F]' : 'text-[#FA541C]'}`} />
                        <span className={`px-2 py-0.5 text-xs rounded-full ${
                          interaction.severity === 'high' ? 'bg-red-50 text-[#FF4D4F]' : 'bg-orange-500/20 text-[#FA541C]'
                        }`}>
                          {interaction.severity === 'high' ? '高风险' : '中风险'}
                        </span>
                      </div>
                      <button className={`px-2 py-1 text-xs rounded ${
                        interaction.severity === 'high' ? 'bg-red-50 text-[#FF4D4F] hover:bg-red-500/30' : 'bg-orange-500/20 text-[#FA541C] hover:bg-orange-500/30'
                      } transition-colors`}>
                        查看
                      </button>
                    </div>
                    <p className="text-[var(--text-primary)] font-medium mb-1">{interaction.drug1} + {interaction.drug2}</p>
                    <p className="text-sm text-[var(--text-secondary)]">{interaction.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      )}

      {/* AI Tab */}
      {activeTab === 'ai' && (
        <>
          <div className="grid grid-cols-6 gap-4 mb-6">
            <div className="card p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center">
                  <Brain className="w-5 h-5 text-[#722ED1]" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[var(--text-primary)]">5</p>
                  <p className="text-xs text-[var(--text-secondary)]">AI模型</p>
                </div>
              </div>
            </div>
            <div className="card p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
                  <MessageSquare className="w-5 h-5 text-[#1677FF]" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[var(--text-primary)]">1,247</p>
                  <p className="text-xs text-[var(--text-secondary)]">语义查询</p>
                </div>
              </div>
            </div>
            <div className="card p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center">
                  <Target className="w-5 h-5 text-[#52C41A]" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[var(--text-primary)]">89%</p>
                  <p className="text-xs text-[var(--text-secondary)]">预测准确率</p>
                </div>
              </div>
            </div>
            <div className="card p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500/20 to-orange-600/20 flex items-center justify-center">
                  <Zap className="w-5 h-5 text-[#FA541C]" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[var(--text-primary)]">234</p>
                  <p className="text-xs text-[var(--text-secondary)]">自动生成随访</p>
                </div>
              </div>
            </div>
            <div className="card p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-500/20 to-red-600/20 flex items-center justify-center">
                  <TrendingDown className="w-5 h-5 text-[#FF4D4F]" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[var(--text-primary)]">23</p>
                  <p className="text-xs text-[var(--text-secondary)]">脱落预警</p>
                </div>
              </div>
            </div>
            <div className="card p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500/20 to-cyan-600/20 flex items-center justify-center">
                  <Lightbulb className="w-5 h-5 text-[#13C2C2]" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[var(--text-primary)]">156</p>
                  <p className="text-xs text-[var(--text-secondary)]">用药建议</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="card p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-[var(--text-primary)] font-medium flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-[#722ED1]" /> 语义搜索
                </h3>
                <span className="px-2 py-1 text-xs bg-purple-500/20 text-[#722ED1] rounded">AI驱动</span>
              </div>
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-secondary)]" />
                <input
                  type="text"
                  placeholder="用自然语言搜索患者，如：最近有糖尿病患者血糖控制不好..."
                  className="w-full pl-10 pr-4 py-3 bg-[var(--background)] border border-[var(--border)] rounded-lg text-[var(--text-primary)] placeholder-[var(--text-secondary)] focus:outline-none focus:border-purple-500"
                />
                <Sparkles className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#722ED1]" />
              </div>
              <div className="space-y-2">
                <p className="text-xs text-[var(--text-secondary)] mb-2">推荐查询：</p>
                {[
                  '血压控制不佳的糖尿病患者',
                  '最近漏服药物的高危患者',
                  '需要调整降糖方案的老人',
                  '依从性下降的冠心病患者'
                ].map((query, idx) => (
                  <div key={idx} className="flex items-center gap-2 p-2 bg-[var(--background)] rounded-lg hover:bg-[var(--surface-hover)] cursor-pointer transition-colors">
                    <Lightbulb className="w-3 h-3 text-[#13C2C2] shrink-0" />
                    <span className="text-sm text-[var(--text-secondary)]">{query}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="card p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-[var(--text-primary)] font-medium flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-[#FA541C]" /> 动态风险评分
                </h3>
                <span className="px-2 py-1 text-xs bg-orange-500/20 text-[#FA541C] rounded">ML模型</span>
              </div>
              <div className="space-y-3">
                {[
                  { patient: '王建国', risk: 78, trend: 'up', factors: ['血糖波动', '用药依从性下降'] },
                  { patient: '李秀英', risk: 65, trend: 'stable', factors: ['血压偶有波动'] },
                  { patient: '刘国庆', risk: 89, trend: 'up', factors: ['肺功能下降', '急性加重史'] },
                ].map((item, idx) => (
                  <div key={idx} className="p-3 bg-[var(--background)] rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-[var(--text-primary)] font-medium">{item.patient}</span>
                        <span className={`px-2 py-0.5 text-xs rounded-full ${
                          item.risk >= 80 ? 'bg-red-50 text-[#FF4D4F]' :
                          item.risk >= 60 ? 'bg-orange-500/20 text-[#FA541C]' :
                          'bg-green-50 text-[#52C41A]'
                        }`}>
                          {item.risk}分
                        </span>
                      </div>
                      <div className="flex items-center gap-1">
                        {item.trend === 'up' && <TrendingUp className="w-4 h-4 text-[#FF4D4F]" />}
                        {item.trend === 'stable' && <Activity className="w-4 h-4 text-[#52C41A]" />}
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {item.factors.map((factor, i) => (
                        <span key={i} className="px-2 py-0.5 text-xs bg-blue-50 text-[#1677FF] rounded">{factor}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
