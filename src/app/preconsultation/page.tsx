'use client';

import { useState, useRef, useEffect } from 'react';
import {
  ClipboardList,
  Clock,
  CheckCircle,
  User,
  Phone,
  Heart,
  Thermometer,
  Activity,
  AlertCircle,
  Search,
  Filter,
  RefreshCw,
  Home,
  ChevronRight,
  FileText,
  Stethoscope,
  Pill,
  AlertTriangle,
  ArrowRight,
  Sparkles,
  Mic,
  MicOff,
  Send,
  Trash2,
  Copy,
  FileSpreadsheet,
  UserCheck,
  StethoscopeIcon,
} from 'lucide-react';

type TabType = '全部' | '待问诊' | '进行中' | '已完成';
type PriorityType = 'urgent' | 'high' | 'normal';

interface PreconsultPatient {
  id: string;
  name: string;
  gender: '男' | '女';
  age: number;
  phone: string;
  chiefComplaint: string;
  symptoms: string[];
  history: string[];
  vitalSigns?: {
    bloodPressure?: string;
    heartRate?: number;
    temperature?: number;
    breathingRate?: number;
  };
  priority: PriorityType;
  status: TabType;
  department: string;
  waitTime: string;
  aiCompleted: boolean;
  medicalHistory: string[];
  allergyHistory: string[];
  progress: number;
}

const mockPatients: PreconsultPatient[] = [
  {
    id: 'P001',
    name: '王小明',
    gender: '男',
    age: 45,
    phone: '138****1234',
    chiefComplaint: '胸闷心悸3天，加重1天',
    symptoms: ['胸闷', '心悸', '活动后呼吸困难'],
    history: ['高血压病史5年', '吸烟史10年'],
    vitalSigns: { bloodPressure: '145/95mmHg', heartRate: 98, temperature: 36.8, breathingRate: 20 },
    priority: 'urgent',
    status: '待问诊',
    department: '心内科',
    waitTime: '15分钟',
    aiCompleted: false,
    medicalHistory: ['高血压', '脂肪肝'],
    allergyHistory: ['青霉素'],
    progress: 0,
  },
  {
    id: 'P002',
    name: '刘芳',
    gender: '女',
    age: 28,
    phone: '139****5678',
    chiefComplaint: '发热咳嗽1周',
    symptoms: ['发热', '咳嗽', '咳痰', '乏力'],
    history: [],
    vitalSigns: { bloodPressure: '120/80mmHg', heartRate: 85, temperature: 38.2, breathingRate: 22 },
    priority: 'high',
    status: '待问诊',
    department: '呼吸内科',
    waitTime: '12分钟',
    aiCompleted: false,
    medicalHistory: [],
    allergyHistory: [],
    progress: 0,
  },
  {
    id: 'P003',
    name: '陈建国',
    gender: '男',
    age: 62,
    phone: '137****9012',
    chiefComplaint: '腹痛腹泻2天',
    symptoms: ['腹痛', '腹泻', '恶心'],
    history: ['糖尿病史3年'],
    vitalSigns: { bloodPressure: '130/85mmHg', heartRate: 78, temperature: 37.1, breathingRate: 18 },
    priority: 'normal',
    status: '进行中',
    department: '消化内科',
    waitTime: '8分钟',
    aiCompleted: true,
    medicalHistory: ['2型糖尿病', '慢性胃炎'],
    allergyHistory: ['磺胺类'],
    progress: 65,
  },
  {
    id: 'P004',
    name: '张伟',
    gender: '男',
    age: 55,
    phone: '136****3456',
    chiefComplaint: '头晕头痛2周',
    symptoms: ['头晕', '头痛', '失眠'],
    history: ['高血压病史8年'],
    vitalSigns: { bloodPressure: '160/100mmHg', heartRate: 72, temperature: 36.5, breathingRate: 16 },
    priority: 'high',
    status: '进行中',
    department: '神经内科',
    waitTime: '20分钟',
    aiCompleted: true,
    medicalHistory: ['高血压', '高脂血症'],
    allergyHistory: [],
    progress: 80,
  },
  {
    id: 'P005',
    name: '李娜',
    gender: '女',
    age: 26,
    phone: '135****7890',
    chiefComplaint: '妊娠期检查',
    symptoms: [],
    history: ['孕2产1'],
    priority: 'normal',
    status: '进行中',
    department: '妇产科',
    waitTime: '5分钟',
    aiCompleted: true,
    medicalHistory: ['妊娠12周'],
    allergyHistory: [],
    progress: 45,
  },
  {
    id: 'P006',
    name: '周明',
    gender: '男',
    age: 50,
    phone: '134****2345',
    chiefComplaint: '体检报告解读',
    symptoms: [],
    history: [],
    priority: 'normal',
    status: '已完成',
    department: '健康管理中心',
    waitTime: '',
    aiCompleted: true,
    medicalHistory: ['脂肪肝', '高尿酸血症'],
    allergyHistory: [],
    progress: 100,
  },
  {
    id: 'P007',
    name: '吴静',
    gender: '女',
    age: 38,
    phone: '133****6789',
    chiefComplaint: '头痛待查',
    symptoms: ['头痛', '视物模糊'],
    history: [],
    priority: 'high',
    status: '已完成',
    department: '神经内科',
    waitTime: '',
    aiCompleted: true,
    medicalHistory: [],
    allergyHistory: ['芒果'],
    progress: 100,
  },
  {
    id: 'P008',
    name: '赵强',
    gender: '男',
    age: 65,
    phone: '132****0123',
    chiefComplaint: '糖尿病复诊',
    symptoms: ['多饮', '多尿', '体重下降'],
    history: ['2型糖尿病10年'],
    vitalSigns: { bloodPressure: '135/88mmHg', heartRate: 80, temperature: 36.6, breathingRate: 18 },
    priority: 'normal',
    status: '待问诊',
    department: '内分泌科',
    waitTime: '25分钟',
    aiCompleted: false,
    medicalHistory: ['2型糖尿病', '糖尿病肾病'],
    allergyHistory: [],
    progress: 0,
  },
];

const priorityColors: Record<PriorityType, { bg: string; text: string; label: string }> = {
  urgent: { bg: 'bg-red-50 text-[#FF4D4F]', text: 'border-red-200', label: '紧急' },
  high: { bg: 'bg-amber-50 text-[#FAAD14]', text: 'border-amber-200', label: '优先' },
  normal: { bg: 'bg-blue-50 text-[#1677FF]', text: 'border-blue-200', label: '普通' },
};

interface VoiceMessage {
  id: string;
  role: 'ai' | 'user';
  content: string;
  timestamp: string;
}

interface MedicalRecord {
  chiefComplaint: string;
  presentIllness: string;
  symptoms: string[];
  vitalSigns: {
    bloodPressure: string;
    heartRate: string;
    temperature: string;
    breathingRate: string;
  };
  medicalHistory: string[];
  allergyHistory: string[];
  physicalExamination: string;
  preliminaryDiagnosis: string;
  suggestions: string;
}

export default function PreconsultationPage() {
  const [activeTab, setActiveTab] = useState<TabType>('全部');
  const [selectedPatient, setSelectedPatient] = useState<PreconsultPatient | null>(null);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [voiceMessages, setVoiceMessages] = useState<VoiceMessage[]>([]);
  const [currentInput, setCurrentInput] = useState('');
  const [showMedicalRecord, setShowMedicalRecord] = useState(false);
  const [medicalRecord, setMedicalRecord] = useState<MedicalRecord>({
    chiefComplaint: '',
    presentIllness: '',
    symptoms: [],
    vitalSigns: { bloodPressure: '', heartRate: '', temperature: '', breathingRate: '' },
    medicalHistory: [],
    allergyHistory: [],
    physicalExamination: '',
    preliminaryDiagnosis: '',
    suggestions: '',
  });
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [voiceMessages]);

  const filteredPatients = mockPatients.filter((p) => {
    if (activeTab !== '全部' && p.status !== activeTab) return false;
    if (searchKeyword && !p.name.includes(searchKeyword) && !p.phone.includes(searchKeyword)) return false;
    return true;
  });

  const stats = {
    total: mockPatients.length,
    pending: mockPatients.filter((p) => p.status === '待问诊').length,
    inProgress: mockPatients.filter((p) => p.status === '进行中').length,
    completed: mockPatients.filter((p) => p.status === '已完成').length,
  };

  const handleStartConsultation = (patient: PreconsultPatient) => {
    setSelectedPatient(patient);
  };

  const handleRefresh = () => {
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 1000);
  };

  const handleStartRecording = () => {
    setIsRecording(true);
    const newMessage: VoiceMessage = {
      id: Date.now().toString(),
      role: 'ai',
      content: '您好，我是AI智能问诊助手。请问您今天哪里不舒服？',
      timestamp: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }),
    };
    setVoiceMessages([newMessage]);
  };

  const handleStopRecording = () => {
    setIsRecording(false);
  };

  const handleSendMessage = () => {
    if (!currentInput.trim()) return;

    const userMessage: VoiceMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: currentInput,
      timestamp: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }),
    };
    setVoiceMessages([...voiceMessages, userMessage]);
    setCurrentInput('');

    // Simulate AI response
    setTimeout(() => {
      const aiResponses = [
        '好的，这个症状持续多久了？有没有什么诱发因素？',
        '请问您之前有没有类似的情况？',
        '您有没有服用过什么药物？',
        '好的，我记录下来了。还有其他不舒服的地方吗？',
        '感谢您的配合，信息已记录。',
      ];
      const randomResponse = aiResponses[Math.floor(Math.random() * aiResponses.length)];
      const aiMessage: VoiceMessage = {
        id: (Date.now() + 1).toString(),
        role: 'ai',
        content: randomResponse,
        timestamp: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }),
      };
      setVoiceMessages((prev) => [...prev, aiMessage]);
    }, 1000);
  };

  const handleGenerateRecord = () => {
    if (!selectedPatient) return;

    // Auto-fill medical record from patient data
    const newRecord: MedicalRecord = {
      chiefComplaint: selectedPatient.chiefComplaint,
      presentIllness: selectedPatient.symptoms.join('、'),
      symptoms: selectedPatient.symptoms,
      vitalSigns: selectedPatient.vitalSigns ? {
        bloodPressure: selectedPatient.vitalSigns.bloodPressure || '',
        heartRate: selectedPatient.vitalSigns.heartRate?.toString() || '',
        temperature: selectedPatient.vitalSigns.temperature?.toString() || '',
        breathingRate: selectedPatient.vitalSigns.breathingRate?.toString() || '',
      } : { bloodPressure: '', heartRate: '', temperature: '', breathingRate: '' },
      medicalHistory: selectedPatient.medicalHistory,
      allergyHistory: selectedPatient.allergyHistory,
      physicalExamination: '',
      preliminaryDiagnosis: '',
      suggestions: '',
    };
    setMedicalRecord(newRecord);
    setShowMedicalRecord(true);
  };

  const handleFillFromVoice = () => {
    // Parse voice messages and fill into medical record
    const allContent = voiceMessages.map((m) => m.content).join(' ');
    const updatedRecord = { ...medicalRecord };

    // Simple keyword extraction
    if (allContent.includes('头痛') || allContent.includes('头晕')) {
      updatedRecord.symptoms = [...updatedRecord.symptoms, '头痛/头晕'].filter((s, i, arr) => arr.indexOf(s) === i);
    }
    if (allContent.includes('胸闷') || allContent.includes('心悸')) {
      updatedRecord.symptoms = [...updatedRecord.symptoms, '胸闷心悸'].filter((s, i, arr) => arr.indexOf(s) === i);
    }
    if (allContent.includes('发热') || allContent.includes('发烧')) {
      updatedRecord.symptoms = [...updatedRecord.symptoms, '发热'].filter((s, i, arr) => arr.indexOf(s) === i);
    }
    if (allContent.includes('咳嗽')) {
      updatedRecord.symptoms = [...updatedRecord.symptoms, '咳嗽'].filter((s, i, arr) => arr.indexOf(s) === i);
    }

    // Extract duration patterns
    const durationMatch = allContent.match(/(\d+)(天|周|月|年)/);
    if (durationMatch) {
      updatedRecord.presentIllness = `${durationMatch[0]}，${updatedRecord.presentIllness}`;
    }

    setMedicalRecord(updatedRecord);
  };

  const handleClearVoice = () => {
    setVoiceMessages([]);
    setCurrentInput('');
  };

  const tabs: { key: TabType; label: string; count: number }[] = [
    { key: '全部', label: '全部', count: stats.total },
    { key: '待问诊', label: '待问诊', count: stats.pending },
    { key: '进行中', label: '进行中', count: stats.inProgress },
    { key: '已完成', label: '已完成', count: stats.completed },
  ];

  return (
    <div className="h-screen bg-[var(--background)] flex flex-col overflow-hidden">
      {/* Header */}
      <header className="bg-[var(--surface)] border-b border-[var(--border)] px-4 py-2 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-cyan-500 to-teal-600 rounded-lg flex items-center justify-center">
            <ClipboardList className="w-4 h-4 text-[var(--text-primary)]" />
          </div>
          <a href="/" className="p-1.5 hover:bg-[var(--surface-hover)] rounded-lg">
            <Home size={18} className="text-[var(--text-secondary)]" />
          </a>
          <span className="text-base font-semibold text-[var(--text-primary)]">预问诊管理</span>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs text-[var(--text-secondary)] bg-[var(--surface-hover)] border border-[var(--border)] rounded-lg hover:bg-[var(--background)]">
            <Filter size={12} /> 筛选
          </button>
          <button onClick={handleRefresh} className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs text-[var(--text-secondary)] bg-[var(--surface-hover)] border border-[var(--border)] rounded-lg hover:bg-[var(--background)]">
            <RefreshCw size={12} className={isLoading ? 'animate-spin' : ''} /> 刷新
          </button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Left Panel - Patient List */}
        <div className="w-[400px] bg-[var(--surface)] border-r border-[var(--border)] flex flex-col shrink-0">
          {/* Stats */}
          <div className="p-3 border-b border-[var(--border)]">
            <div className="grid grid-cols-3 gap-2">
              <div className="bg-[var(--background)] rounded-lg p-2 text-center">
                <p className="text-lg font-bold text-[#FAAD14]">{stats.pending}</p>
                <p className="text-[10px] text-[var(--text-secondary)]">待问诊</p>
              </div>
              <div className="bg-[var(--background)] rounded-lg p-2 text-center">
                <p className="text-lg font-bold text-[#1677FF]">{stats.inProgress}</p>
                <p className="text-[10px] text-[var(--text-secondary)]">进行中</p>
              </div>
              <div className="bg-[var(--background)] rounded-lg p-2 text-center">
                <p className="text-lg font-bold text-[#52C41A]">{stats.completed}</p>
                <p className="text-[10px] text-[var(--text-secondary)]">已完成</p>
              </div>
            </div>
          </div>

          {/* Search */}
          <div className="p-3 border-b border-[var(--border)]">
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[var(--text-secondary)]" />
              <input
                type="text"
                placeholder="搜索患者姓名或电话"
                value={searchKeyword}
                onChange={(e) => setSearchKeyword(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 text-xs bg-[var(--background)] border border-[var(--border)] rounded text-[var(--text-primary)] placeholder:text-[var(--text-disabled)] focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
              />
            </div>
          </div>

          {/* Tabs */}
          <div className="px-3 py-2 border-b border-[var(--border)] flex gap-1">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`px-2.5 py-1 text-xs font-medium rounded-lg transition-colors ${
                  activeTab === tab.key
                    ? 'bg-cyan-500 text-white'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--surface-hover)]'
                }`}
              >
                {tab.label}
                <span className={`ml-1 px-1 py-0.5 text-[10px] rounded ${
                  activeTab === tab.key ? 'bg-white/20' : 'bg-[var(--surface-hover)]'
                }`}>
                  {tab.count}
                </span>
              </button>
            ))}
          </div>

          {/* Patient List */}
          <div className="flex-1 overflow-auto">
            {filteredPatients.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-[var(--text-secondary)]">
                <ClipboardList className="w-10 h-10 mb-2 opacity-50" />
                <p className="text-sm">暂无患者</p>
              </div>
            ) : (
              <div className="p-2 space-y-2">
                {filteredPatients.map((patient) => (
                  <div
                    key={patient.id}
                    onClick={() => handleStartConsultation(patient)}
                    className={`p-3 rounded-lg border cursor-pointer transition-all hover:-translate-y-0.5 ${
                      selectedPatient?.id === patient.id
                        ? 'border-cyan-500 bg-cyan-50'
                        : 'border-[var(--border)] bg-[var(--background)] hover:border-[var(--border-light)]'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[var(--text-primary)] text-xs font-medium ${
                          patient.gender === '男' ? 'bg-[#1677FF]' : 'bg-gradient-to-br from-pink-500 to-pink-700'
                        }`}>
                          {patient.name.charAt(0)}
                        </div>
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="text-sm font-medium text-[var(--text-primary)]">{patient.name}</span>
                            <span className={`px-1.5 py-0.5 text-[9px] rounded ${priorityColors[patient.priority].bg}`}>
                              {priorityColors[patient.priority].label}
                            </span>
                          </div>
                          <p className="text-[10px] text-[var(--text-secondary)]">{patient.gender}/{patient.age}岁</p>
                        </div>
                      </div>
                      {patient.status === '进行中' && (
                        <div className="text-right">
                          <p className="text-[10px] text-[#1677FF]">{patient.progress}%</p>
                          <div className="w-12 h-1 bg-[var(--border)] rounded-full overflow-hidden mt-0.5">
                            <div className="h-full bg-blue-500 rounded-full" style={{ width: `${patient.progress}%` }} />
                          </div>
                        </div>
                      )}
                      {patient.status === '已完成' && (
                        <CheckCircle className="w-4 h-4 text-[#52C41A]" />
                      )}
                    </div>

                    <div className="space-y-1">
                      <p className="text-xs text-[var(--text-primary)] truncate">{patient.chiefComplaint}</p>
                      <div className="flex items-center gap-2 text-[10px] text-[var(--text-secondary)]">
                        <span className="flex items-center gap-0.5">
                          <Stethoscope className="w-3 h-3" /> {patient.department}
                        </span>
                        {patient.waitTime && (
                          <span className="flex items-center gap-0.5">
                            <Clock className="w-3 h-3" /> {patient.waitTime}
                          </span>
                        )}
                      </div>
                    </div>

                    {patient.aiCompleted && patient.status !== '已完成' && (
                      <div className="mt-2 pt-2 border-t border-[var(--border)]">
                        <div className="flex items-center gap-1 text-[10px] text-[#13C2C2]">
                          <Sparkles className="w-3 h-3" /> AI预问诊已完成
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Panel - Detail */}
        <div className="flex-1 overflow-auto">
          {selectedPatient ? (
            <div className="p-4">
              {/* Patient Info Header */}
              <div className="bg-[var(--surface)] rounded-lg p-4 border border-[var(--border)] mb-4">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center text-[var(--text-primary)] text-lg font-bold ${
                      selectedPatient.gender === '男' ? 'bg-[#1677FF]' : 'bg-gradient-to-br from-pink-500 to-pink-700'
                    }`}>
                      {selectedPatient.name.charAt(0)}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h2 className="text-lg font-semibold text-[var(--text-primary)]">{selectedPatient.name}</h2>
                        <span className={`px-2 py-0.5 text-xs rounded ${priorityColors[selectedPatient.priority].bg}`}>
                          {priorityColors[selectedPatient.priority].label}
                        </span>
                        <span className={`px-2 py-0.5 text-xs rounded ${
                          selectedPatient.status === '待问诊' ? 'bg-amber-50 text-[#FAAD14]' :
                          selectedPatient.status === '进行中' ? 'bg-blue-50 text-[#1677FF]' :
                          'bg-green-50 text-[#52C41A]'
                        }`}>
                          {selectedPatient.status}
                        </span>
                      </div>
                      <p className="text-sm text-[var(--text-secondary)]">
                        {selectedPatient.gender} · {selectedPatient.age}岁 · {selectedPatient.phone}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-[var(--text-secondary)]">{selectedPatient.department}</p>
                    {selectedPatient.waitTime && (
                      <p className="text-xs text-[#FAAD14]">等待 {selectedPatient.waitTime}</p>
                    )}
                  </div>
                </div>

                {selectedPatient.status === '进行中' && (
                  <div className="mb-4">
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="text-[var(--text-secondary)]">预问诊进度</span>
                      <span className="text-[#1677FF]">{selectedPatient.progress}%</span>
                    </div>
                    <div className="h-2 bg-[var(--background)] rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full transition-all" style={{ width: `${selectedPatient.progress}%` }} />
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-5 gap-2">
                  <button
                    onClick={isRecording ? handleStopRecording : handleStartRecording}
                    className={`flex items-center justify-center gap-1.5 py-2 px-3 text-xs rounded-lg border ${
                      isRecording
                        ? 'bg-red-50 text-[#FF4D4F] border-red-200 animate-pulse'
                        : 'bg-cyan-50 text-[#13C2C2] border-cyan-100 hover:bg-cyan-500/20'
                    }`}
                  >
                    {isRecording ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
                    {isRecording ? '停止录音' : '语音采集'}
                  </button>
                  <button onClick={handleGenerateRecord} className="flex items-center justify-center gap-1.5 py-2 px-3 bg-green-50 text-[#52C41A] text-xs rounded-lg hover:bg-green-50 border border-green-100">
                    <FileSpreadsheet className="w-3.5 h-3.5" /> 生成病历
                  </button>
                  <button className="flex items-center justify-center gap-1.5 py-2 px-3 bg-cyan-50 text-[#13C2C2] text-xs rounded-lg hover:bg-cyan-500/20 border border-cyan-100">
                    <ClipboardList className="w-3.5 h-3.5" /> 症状采集
                  </button>
                  <button className="flex items-center justify-center gap-1.5 py-2 px-3 bg-blue-50 text-[#1677FF] text-xs rounded-lg hover:bg-blue-50 border border-blue-100">
                    <Heart className="w-3.5 h-3.5" /> 体征测量
                  </button>
                  <button className="flex items-center justify-center gap-1.5 py-2 px-3 bg-green-50 text-[#52C41A] text-xs rounded-lg hover:bg-green-50 border border-green-100">
                    <CheckCircle className="w-3.5 h-3.5" /> 提交预问诊
                  </button>
                </div>
              </div>

              {/* Voice History Collection - 语音病史采集 - 放在显眼位置 */}
              <div className="bg-[var(--surface)] rounded-lg p-4 border border-cyan-500/30 mb-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-medium text-[var(--text-primary)] flex items-center gap-2">
                    <Mic className="w-4 h-4 text-[#13C2C2] animate-pulse" /> 语音病史采集
                    {isRecording && <span className="text-xs text-[#FF4D4F] animate-pulse">● 录音中</span>}
                  </h3>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={voiceMessages.length > 0 ? handleFillFromVoice : undefined}
                      disabled={voiceMessages.length === 0}
                      className={`px-3 py-1.5 text-xs rounded-lg flex items-center gap-1 ${
                        voiceMessages.length > 0
                          ? 'bg-green-50 text-[#52C41A] hover:bg-green-500/30'
                          : 'bg-[var(--background)] text-[var(--text-disabled)] cursor-not-allowed'
                      }`}
                    >
                      <Copy className="w-3 h-3" /> 一键填入病历
                    </button>
                    <button
                      onClick={handleClearVoice}
                      className="p-1.5 text-[var(--text-secondary)] hover:text-[#FF4D4F] hover:bg-[var(--background)] rounded"
                      title="清空对话"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Voice Messages */}
                <div className="h-40 overflow-auto mb-3 space-y-2">
                  {voiceMessages.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-full text-[var(--text-disabled)]">
                      <Mic className="w-10 h-10 mb-2 opacity-50" />
                      <p className="text-sm">点击麦克风开始语音问诊</p>
                      <p className="text-xs mt-1">AI将引导您完成病史采集</p>
                    </div>
                  ) : (
                    voiceMessages.map((msg) => (
                      <div
                        key={msg.id}
                        className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className={`max-w-[85%] px-4 py-2.5 rounded-lg ${
                            msg.role === 'ai'
                              ? 'bg-[var(--background)] text-[var(--text-primary)] border border-[var(--border)]'
                              : 'bg-cyan-500/20 text-[#13C2C2] border border-cyan-500/30'
                          }`}
                        >
                          <p className="text-sm">{msg.content}</p>
                          <p className="text-[10px] text-[var(--text-disabled)] mt-1">{msg.timestamp}</p>
                        </div>
                      </div>
                    ))
                  )}
                  <div ref={messagesEndRef} />
                </div>

                {/* Voice Input */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={isRecording ? handleStopRecording : handleStartRecording}
                    className={`p-3 rounded-full ${
                      isRecording
                        ? 'bg-red-50 text-[#FF4D4F] animate-pulse'
                        : 'bg-cyan-500/20 text-[#13C2C2] hover:bg-cyan-500/30'
                    }`}
                  >
                    {isRecording ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
                  </button>
                  <input
                    type="text"
                    value={currentInput}
                    onChange={(e) => setCurrentInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                    placeholder={isRecording ? '正在录音...' : '输入文字消息，按回车发送'}
                    className="flex-1 px-4 py-2.5 text-sm bg-[var(--background)] border border-[var(--border)] rounded-lg text-[var(--text-primary)] placeholder:text-[var(--text-disabled)] focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
                  />
                  <button
                    onClick={handleSendMessage}
                    disabled={!currentInput.trim()}
                    className={`p-3 rounded-lg ${
                      currentInput.trim()
                        ? 'bg-cyan-500/20 text-[#13C2C2] hover:bg-cyan-500/30'
                        : 'bg-[var(--background)] text-[var(--text-disabled)] cursor-not-allowed'
                    }`}
                  >
                    <Send className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Chief Complaint & Symptoms */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="bg-[var(--surface)] rounded-lg p-4 border border-[var(--border)]">
                  <h3 className="text-sm font-medium text-[var(--text-primary)] mb-3 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-[#FAAD14]" /> 主诉
                  </h3>
                  <p className="text-sm text-[var(--text-primary)]">{selectedPatient.chiefComplaint}</p>
                </div>

                <div className="bg-[var(--surface)] rounded-lg p-4 border border-[var(--border)]">
                  <h3 className="text-sm font-medium text-[var(--text-primary)] mb-3 flex items-center gap-2">
                    <Activity className="w-4 h-4 text-[#1677FF]" /> 症状
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedPatient.symptoms.map((symptom, index) => (
                      <span key={index} className="px-2 py-0.5 bg-blue-50 text-[#1677FF] text-xs rounded border border-blue-100">
                        {symptom}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Vital Signs */}
              {selectedPatient.vitalSigns && (
                <div className="bg-[var(--surface)] rounded-lg p-4 border border-[var(--border)] mb-4">
                  <h3 className="text-sm font-medium text-[var(--text-primary)] mb-3 flex items-center gap-2">
                    <Heart className="w-4 h-4 text-[#FF4D4F]" /> 生命体征
                  </h3>
                  <div className="grid grid-cols-4 gap-3">
                    <div className="bg-[var(--background)] rounded-lg p-3 text-center">
                      <p className="text-lg font-bold text-[var(--text-primary)]">{selectedPatient.vitalSigns.bloodPressure}</p>
                      <p className="text-[10px] text-[var(--text-secondary)]">血压</p>
                    </div>
                    <div className="bg-[var(--background)] rounded-lg p-3 text-center">
                      <p className="text-lg font-bold text-[var(--text-primary)]">{selectedPatient.vitalSigns.heartRate}</p>
                      <p className="text-[10px] text-[var(--text-secondary)]">心率 (bpm)</p>
                    </div>
                    <div className="bg-[var(--background)] rounded-lg p-3 text-center">
                      <p className="text-lg font-bold text-[var(--text-primary)]">{selectedPatient.vitalSigns.temperature}°C</p>
                      <p className="text-[10px] text-[var(--text-secondary)]">体温</p>
                    </div>
                    <div className="bg-[var(--background)] rounded-lg p-3 text-center">
                      <p className="text-lg font-bold text-[var(--text-primary)]">{selectedPatient.vitalSigns.breathingRate}</p>
                      <p className="text-[10px] text-[var(--text-secondary)]">呼吸 (次/分)</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Medical History & Allergy */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="bg-[var(--surface)] rounded-lg p-4 border border-[var(--border)]">
                  <h3 className="text-sm font-medium text-[var(--text-primary)] mb-3 flex items-center gap-2">
                    <FileText className="w-4 h-4 text-[#722ED1]" /> 既往病史
                  </h3>
                  {selectedPatient.medicalHistory.length > 0 ? (
                    <div className="space-y-1">
                      {selectedPatient.medicalHistory.map((history, index) => (
                        <div key={index} className="flex items-center gap-2 text-sm text-[var(--text-primary)]">
                          <div className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                          {history}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-[var(--text-disabled)]">暂无记录</p>
                  )}
                </div>

                <div className="bg-[var(--surface)] rounded-lg p-4 border border-[var(--border)]">
                  <h3 className="text-sm font-medium text-[var(--text-primary)] mb-3 flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-[#FF4D4F]" /> 过敏史
                  </h3>
                  {selectedPatient.allergyHistory.length > 0 ? (
                    <div className="flex flex-wrap gap-1.5">
                      {selectedPatient.allergyHistory.map((allergy, index) => (
                        <span key={index} className="px-2 py-0.5 bg-red-50 text-[#FF4D4F] text-xs rounded border border-red-100">
                          {allergy}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-[var(--text-disabled)]">无过敏史</p>
                  )}
                </div>
              </div>

              {/* Smart Consultation Checklist - 智能问诊清单 */}
              <div className="bg-[var(--surface)] rounded-lg p-4 border border-[var(--border)]">
                <h3 className="text-sm font-medium text-[var(--text-primary)] mb-3 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#13C2C2]" /> 智能问诊清单
                </h3>
                <div className="space-y-2">
                  <div className="flex items-center gap-3 p-2 bg-[var(--background)] rounded-lg">
                    <input type="checkbox" className="w-4 h-4 rounded border-cyan-500/50 text-cyan-500" />
                    <div className="flex-1">
                      <p className="text-xs text-[var(--text-primary)]">询问胸闷发作频率和持续时间</p>
                      <p className="text-[10px] text-[var(--text-disabled)]">鉴别心绞痛和胃食管反流</p>
                    </div>
                    <span className="px-1.5 py-0.5 bg-cyan-500/20 text-[#13C2C2] text-[9px] rounded">关键</span>
                  </div>
                  <div className="flex items-center gap-3 p-2 bg-[var(--background)] rounded-lg">
                    <input type="checkbox" className="w-4 h-4 rounded border-cyan-500/50 text-cyan-500" />
                    <div className="flex-1">
                      <p className="text-xs text-[var(--text-primary)]">询问高血压病史及用药情况</p>
                      <p className="text-[10px] text-[var(--text-disabled)]">评估心血管风险</p>
                    </div>
                    <span className="px-1.5 py-0.5 bg-blue-50 text-[#1677FF] text-[9px] rounded">常规</span>
                  </div>
                  <div className="flex items-center gap-3 p-2 bg-[var(--background)] rounded-lg">
                    <input type="checkbox" className="w-4 h-4 rounded border-cyan-500/50 text-cyan-500" />
                    <div className="flex-1">
                      <p className="text-xs text-[var(--text-primary)]">建议完善心电图检查</p>
                      <p className="text-[10px] text-[var(--text-disabled)]">排除心肌缺血</p>
                    </div>
                    <span className="px-1.5 py-0.5 bg-amber-50 text-[#FAAD14] text-[9px] rounded">建议</span>
                  </div>
                  <div className="flex items-center gap-3 p-2 bg-[var(--background)] rounded-lg">
                    <input type="checkbox" className="w-4 h-4 rounded border-cyan-500/50 text-cyan-500" />
                    <div className="flex-1">
                      <p className="text-xs text-[var(--text-primary)]">询问家族史（心脏病、高血压）</p>
                      <p className="text-[10px] text-[var(--text-disabled)]">评估遗传风险</p>
                    </div>
                    <span className="px-1.5 py-0.5 bg-blue-50 text-[#1677FF] text-[9px] rounded">常规</span>
                  </div>
                </div>
                <div className="mt-3 pt-3 border-t border-[var(--border)]">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[var(--text-secondary)]">已完成 1/4 项问诊检查</span>
                    <button className="px-3 py-1 bg-cyan-500/20 text-[#13C2C2] text-xs rounded hover:bg-cyan-500/30">
                      开始接诊
                    </button>
                  </div>
                </div>
              </div>

              {/* Medical Record Generation - 门诊病历生成 */}
              {showMedicalRecord && (
                <div className="bg-[var(--surface)] rounded-lg p-4 border border-green-200">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-sm font-medium text-[var(--text-primary)] flex items-center gap-2">
                      <FileSpreadsheet className="w-4 h-4 text-[#52C41A]" /> 门诊病历
                    </h3>
                    <div className="flex items-center gap-2">
                      <button className="px-2 py-1 text-[10px] bg-blue-50 text-[#1677FF] rounded hover:bg-blue-500/30 flex items-center gap-1">
                        <Copy className="w-3 h-3" /> 复制
                      </button>
                      <button className="px-2 py-1 text-[10px] bg-green-50 text-[#52C41A] rounded hover:bg-green-500/30 flex items-center gap-1">
                        <UserCheck className="w-3 h-3" /> 提交病历
                      </button>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {/* Chief Complaint */}
                    <div>
                      <label className="text-[10px] text-[var(--text-secondary)] mb-1 block">主诉</label>
                      <input
                        type="text"
                        value={medicalRecord.chiefComplaint}
                        onChange={(e) => setMedicalRecord({ ...medicalRecord, chiefComplaint: e.target.value })}
                        className="w-full px-2 py-1.5 text-xs bg-[var(--background)] border border-[var(--border)] rounded text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-green-500/50"
                      />
                    </div>

                    {/* Present Illness */}
                    <div>
                      <label className="text-[10px] text-[var(--text-secondary)] mb-1 block">现病史</label>
                      <textarea
                        value={medicalRecord.presentIllness}
                        onChange={(e) => setMedicalRecord({ ...medicalRecord, presentIllness: e.target.value })}
                        rows={2}
                        className="w-full px-2 py-1.5 text-xs bg-[var(--background)] border border-[var(--border)] rounded text-[var(--text-primary)] resize-none focus:outline-none focus:ring-2 focus:ring-green-500/50"
                      />
                    </div>

                    {/* Symptoms */}
                    <div>
                      <label className="text-[10px] text-[var(--text-secondary)] mb-1 block">症状</label>
                      <div className="flex flex-wrap gap-1">
                        {medicalRecord.symptoms.map((symptom, index) => (
                          <span
                            key={index}
                            className="px-2 py-0.5 bg-blue-50 text-[#1677FF] text-[10px] rounded border border-blue-100"
                          >
                            {symptom}
                          </span>
                        ))}
                        {medicalRecord.symptoms.length === 0 && (
                          <span className="text-[10px] text-[var(--text-disabled)]">暂无</span>
                        )}
                      </div>
                    </div>

                    {/* Vital Signs */}
                    <div>
                      <label className="text-[10px] text-[var(--text-secondary)] mb-1 block">生命体征</label>
                      <div className="grid grid-cols-4 gap-2">
                        <div>
                          <input
                            type="text"
                            placeholder="血压"
                            value={medicalRecord.vitalSigns.bloodPressure}
                            onChange={(e) => setMedicalRecord({
                              ...medicalRecord,
                              vitalSigns: { ...medicalRecord.vitalSigns, bloodPressure: e.target.value }
                            })}
                            className="w-full px-2 py-1 text-xs bg-[var(--background)] border border-[var(--border)] rounded text-[var(--text-primary)] placeholder:text-[var(--text-disabled)] focus:outline-none focus:ring-2 focus:ring-green-500/50"
                          />
                        </div>
                        <div>
                          <input
                            type="text"
                            placeholder="心率"
                            value={medicalRecord.vitalSigns.heartRate}
                            onChange={(e) => setMedicalRecord({
                              ...medicalRecord,
                              vitalSigns: { ...medicalRecord.vitalSigns, heartRate: e.target.value }
                            })}
                            className="w-full px-2 py-1 text-xs bg-[var(--background)] border border-[var(--border)] rounded text-[var(--text-primary)] placeholder:text-[var(--text-disabled)] focus:outline-none focus:ring-2 focus:ring-green-500/50"
                          />
                        </div>
                        <div>
                          <input
                            type="text"
                            placeholder="体温"
                            value={medicalRecord.vitalSigns.temperature}
                            onChange={(e) => setMedicalRecord({
                              ...medicalRecord,
                              vitalSigns: { ...medicalRecord.vitalSigns, temperature: e.target.value }
                            })}
                            className="w-full px-2 py-1 text-xs bg-[var(--background)] border border-[var(--border)] rounded text-[var(--text-primary)] placeholder:text-[var(--text-disabled)] focus:outline-none focus:ring-2 focus:ring-green-500/50"
                          />
                        </div>
                        <div>
                          <input
                            type="text"
                            placeholder="呼吸"
                            value={medicalRecord.vitalSigns.breathingRate}
                            onChange={(e) => setMedicalRecord({
                              ...medicalRecord,
                              vitalSigns: { ...medicalRecord.vitalSigns, breathingRate: e.target.value }
                            })}
                            className="w-full px-2 py-1 text-xs bg-[var(--background)] border border-[var(--border)] rounded text-[var(--text-primary)] placeholder:text-[var(--text-disabled)] focus:outline-none focus:ring-2 focus:ring-green-500/50"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Medical History */}
                    <div>
                      <label className="text-[10px] text-[var(--text-secondary)] mb-1 block">既往病史</label>
                      <div className="flex flex-wrap gap-1">
                        {medicalRecord.medicalHistory.map((history, index) => (
                          <span
                            key={index}
                            className="px-2 py-0.5 bg-purple-50 text-[#722ED1] text-[10px] rounded border border-purple-100"
                          >
                            {history}
                          </span>
                        ))}
                        {medicalRecord.medicalHistory.length === 0 && (
                          <span className="text-[10px] text-[var(--text-disabled)]">暂无</span>
                        )}
                      </div>
                    </div>

                    {/* Allergy History */}
                    <div>
                      <label className="text-[10px] text-[var(--text-secondary)] mb-1 block">过敏史</label>
                      <div className="flex flex-wrap gap-1">
                        {medicalRecord.allergyHistory.map((allergy, index) => (
                          <span
                            key={index}
                            className="px-2 py-0.5 bg-red-50 text-[#FF4D4F] text-[10px] rounded border border-red-100"
                          >
                            {allergy}
                          </span>
                        ))}
                        {medicalRecord.allergyHistory.length === 0 && (
                          <span className="text-[10px] text-[var(--text-disabled)]">无过敏史</span>
                        )}
                      </div>
                    </div>

                    {/* Physical Examination */}
                    <div>
                      <label className="text-[10px] text-[var(--text-secondary)] mb-1 block">体格检查</label>
                      <input
                        type="text"
                        value={medicalRecord.physicalExamination}
                        onChange={(e) => setMedicalRecord({ ...medicalRecord, physicalExamination: e.target.value })}
                        placeholder="请输入体格检查结果"
                        className="w-full px-2 py-1.5 text-xs bg-[var(--background)] border border-[var(--border)] rounded text-[var(--text-primary)] placeholder:text-[var(--text-disabled)] focus:outline-none focus:ring-2 focus:ring-green-500/50"
                      />
                    </div>

                    {/* Preliminary Diagnosis */}
                    <div>
                      <label className="text-[10px] text-[var(--text-secondary)] mb-1 block">初步诊断</label>
                      <input
                        type="text"
                        value={medicalRecord.preliminaryDiagnosis}
                        onChange={(e) => setMedicalRecord({ ...medicalRecord, preliminaryDiagnosis: e.target.value })}
                        placeholder="请输入初步诊断"
                        className="w-full px-2 py-1.5 text-xs bg-[var(--background)] border border-[var(--border)] rounded text-[var(--text-primary)] placeholder:text-[var(--text-disabled)] focus:outline-none focus:ring-2 focus:ring-green-500/50"
                      />
                    </div>

                    {/* Suggestions */}
                    <div>
                      <label className="text-[10px] text-[var(--text-secondary)] mb-1 block">处理意见</label>
                      <input
                        type="text"
                        value={medicalRecord.suggestions}
                        onChange={(e) => setMedicalRecord({ ...medicalRecord, suggestions: e.target.value })}
                        placeholder="请输入处理意见"
                        className="w-full px-2 py-1.5 text-xs bg-[var(--background)] border border-[var(--border)] rounded text-[var(--text-primary)] placeholder:text-[var(--text-disabled)] focus:outline-none focus:ring-2 focus:ring-green-500/50"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-[var(--text-secondary)]">
              <ClipboardList className="w-16 h-16 mb-4 opacity-30" />
              <p className="text-lg">选择患者开始预问诊</p>
              <p className="text-sm mt-1">点击左侧列表中的患者查看详情</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
