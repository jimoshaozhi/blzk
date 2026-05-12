'use client';

import { useState, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  Home,
  Search,
  Filter,
  RefreshCw,
  FileText,
  User,
  Phone,
  Calendar,
  Clock,
  CheckCircle,
  AlertCircle,
  MoreVertical,
  Eye,
  Edit,
  Trash2,
  ArrowLeft,
} from 'lucide-react';

interface Patient {
  id: string;
  name: string;
  gender: string;
  age: number;
  phone: string;
  idCard: string;
  department: string;
  doctor: string;
  admissionDate: string;
  diagnosis: string;
  recordStatus: '已完成' | '待完善' | '待审核';
  qcStatus: '通过' | '待整改' | '未检查';
  lastRecord: string;
}

const mockPatients: Patient[] = [
  // 今日入院患者 (2026-03-26)
  { id: 'P001', name: '王小明', gender: '男', age: 45, phone: '138****1234', idCard: '110101*******1234', department: '心内科', doctor: '张医生', admissionDate: '2026-03-26', diagnosis: '冠心病', recordStatus: '已完成', qcStatus: '通过', lastRecord: '2026-03-26' },
  { id: 'P002', name: '刘芳', gender: '女', age: 28, phone: '139****5678', idCard: '110101*******5678', department: '呼吸内科', doctor: '李医生', admissionDate: '2026-03-26', diagnosis: '肺炎', recordStatus: '待完善', qcStatus: '待整改', lastRecord: '2026-03-26' },
  { id: 'P003', name: '李娜', gender: '女', age: 26, phone: '135****7890', idCard: '110101*******7890', department: '妇产科', doctor: '孙医生', admissionDate: '2026-03-26', diagnosis: '妊娠检查', recordStatus: '已完成', qcStatus: '通过', lastRecord: '2026-03-26' },
  { id: 'P004', name: '孙磊', gender: '男', age: 35, phone: '137****4567', idCard: '110101*******4567', department: '骨科', doctor: '陈医生', admissionDate: '2026-03-26', diagnosis: '骨折', recordStatus: '待审核', qcStatus: '未检查', lastRecord: '2026-03-26' },
  { id: 'P005', name: '赵敏', gender: '女', age: 42, phone: '136****8901', idCard: '110101*******8901', department: '内分泌科', doctor: '刘医生', admissionDate: '2026-03-26', diagnosis: '甲状腺功能亢进', recordStatus: '已完成', qcStatus: '通过', lastRecord: '2026-03-26' },
  { id: 'P006', name: '钱伟', gender: '男', age: 55, phone: '135****2345', idCard: '110101*******2345', department: '肾内科', doctor: '王医生', admissionDate: '2026-03-26', diagnosis: '慢性肾炎', recordStatus: '待完善', qcStatus: '待整改', lastRecord: '2026-03-26' },
  // 昨日入院患者 (2026-03-25)
  { id: 'P007', name: '陈建国', gender: '男', age: 62, phone: '137****9012', idCard: '110101*******9012', department: '消化内科', doctor: '王医生', admissionDate: '2026-03-25', diagnosis: '胃溃疡', recordStatus: '已完成', qcStatus: '通过', lastRecord: '2026-03-26' },
  { id: 'P008', name: '周莉', gender: '女', age: 38, phone: '134****6789', idCard: '110101*******6789', department: '神经内科', doctor: '赵医生', admissionDate: '2026-03-25', diagnosis: '癫痫', recordStatus: '已完成', qcStatus: '通过', lastRecord: '2026-03-26' },
  { id: 'P009', name: '吴昊', gender: '男', age: 48, phone: '133****0123', idCard: '110101*******0123', department: '心内科', doctor: '张医生', admissionDate: '2026-03-25', diagnosis: '心律失常', recordStatus: '待审核', qcStatus: '未检查', lastRecord: '2026-03-25' },
  { id: 'P010', name: '郑鑫', gender: '男', age: 29, phone: '132****3456', idCard: '110101*******3456', department: '普外科', doctor: '李医生', admissionDate: '2026-03-25', diagnosis: '阑尾炎', recordStatus: '已完成', qcStatus: '通过', lastRecord: '2026-03-26' },
  // 3天前入院患者 (2026-03-24)
  { id: 'P011', name: '冯雪', gender: '女', age: 31, phone: '131****7890', idCard: '110101*******7890', department: '妇产科', doctor: '孙医生', admissionDate: '2026-03-24', diagnosis: '子宫肌瘤', recordStatus: '已完成', qcStatus: '通过', lastRecord: '2026-03-25' },
  { id: 'P012', name: '卫强', gender: '男', age: 67, phone: '130****1234', idCard: '110101*******1234', department: '呼吸内科', doctor: '李医生', admissionDate: '2026-03-24', diagnosis: '慢性阻塞性肺疾病', recordStatus: '待完善', qcStatus: '待整改', lastRecord: '2026-03-25' },
  { id: 'P013', name: '蒋涛', gender: '男', age: 52, phone: '129****5678', idCard: '110101*******5678', department: '骨科', doctor: '陈医生', admissionDate: '2026-03-24', diagnosis: '腰椎间盘突出', recordStatus: '已完成', qcStatus: '通过', lastRecord: '2026-03-26' },
  // 更早入院患者
  { id: 'P014', name: '张伟', gender: '男', age: 55, phone: '136****3456', idCard: '110101*******3456', department: '神经内科', doctor: '赵医生', admissionDate: '2026-03-21', diagnosis: '脑梗死', recordStatus: '待审核', qcStatus: '未检查', lastRecord: '2026-03-23' },
  { id: 'P015', name: '周明', gender: '男', age: 50, phone: '134****2345', idCard: '110101*******2345', department: '内分泌科', doctor: '刘医生', admissionDate: '2026-03-19', diagnosis: '糖尿病', recordStatus: '待完善', qcStatus: '待整改', lastRecord: '2026-03-22' },
  { id: 'P016', name: '吴静', gender: '女', age: 38, phone: '133****6789', idCard: '110101*******6789', department: '神经内科', doctor: '赵医生', admissionDate: '2026-03-23', diagnosis: '头痛待查', recordStatus: '已完成', qcStatus: '通过', lastRecord: '2026-03-25' },
  { id: 'P017', name: '赵强', gender: '男', age: 65, phone: '132****0123', idCard: '110101*******0123', department: '内分泌科', doctor: '刘医生', admissionDate: '2026-03-17', diagnosis: '糖尿病复诊', recordStatus: '待审核', qcStatus: '未检查', lastRecord: '2026-03-20' },
  { id: 'P018', name: '孙华', gender: '女', age: 45, phone: '131****4567', idCard: '110101*******4567', department: '肿瘤科', doctor: '周医生', admissionDate: '2026-03-15', diagnosis: '肺癌术后复查', recordStatus: '已完成', qcStatus: '通过', lastRecord: '2026-03-24' },
  { id: 'P019', name: '周杰', gender: '男', age: 72, phone: '130****8901', idCard: '110101*******8901', department: '心内科', doctor: '张医生', admissionDate: '2026-03-10', diagnosis: '心力衰竭', recordStatus: '已完成', qcStatus: '通过', lastRecord: '2026-03-22' },
  { id: 'P020', name: '吴倩', gender: '女', age: 28, phone: '129****2345', idCard: '110101*******2345', department: '血液科', doctor: '王医生', admissionDate: '2026-03-08', diagnosis: '贫血待查', recordStatus: '待完善', qcStatus: '待整改', lastRecord: '2026-03-20' },
];

export const todayDate = '2026-03-26';
export const todayPatientCount = mockPatients.filter(p => p.admissionDate === todayDate).length;

export default function PatientListPage() {
  return (
    <Suspense fallback={<div>加载中...</div>}>
      <PatientList />
    </Suspense>
  );
}

function PatientList() {
  const searchParams = useSearchParams();
  const isToday = searchParams.get('today') === '1';

  const [patients] = useState<Patient[]>(mockPatients);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [statusFilter, setStatusFilter] = useState<'全部' | '已完成' | '待完善' | '待审核'>('全部');
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);

  const today = todayDate;

  const filteredPatients = useMemo(() => {
    return patients.filter((patient) => {
      const matchesSearch = patient.name.includes(searchKeyword) ||
        patient.phone.includes(searchKeyword) ||
        patient.id.includes(searchKeyword);
      const matchesStatus = statusFilter === '全部' || patient.recordStatus === statusFilter;
      const matchesToday = !isToday || patient.admissionDate === today;
      return matchesSearch && matchesStatus && matchesToday;
    });
  }, [patients, searchKeyword, statusFilter, isToday]);

  const displayPatients = isToday
    ? filteredPatients
    : patients.filter(p => filteredPatients.includes(p));

  const statusStats = isToday ? {
    total: filteredPatients.length,
    completed: filteredPatients.filter(p => p.recordStatus === '已完成').length,
    pending: filteredPatients.filter(p => p.recordStatus === '待完善').length,
    pendingReview: filteredPatients.filter(p => p.recordStatus === '待审核').length,
  } : {
    total: patients.length,
    completed: patients.filter(p => p.recordStatus === '已完成').length,
    pending: patients.filter(p => p.recordStatus === '待完善').length,
    pendingReview: patients.filter(p => p.recordStatus === '待审核').length,
  };

  return (
    <div className="h-screen bg-[var(--background)] flex flex-col overflow-hidden">
      {/* Header */}
      <header className="bg-[var(--surface)] border-b border-[var(--border)] px-4 py-2 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-[#1677FF] rounded-lg flex items-center justify-center">
            <FileText className="w-4 h-4 text-white" />
          </div>
          {isToday ? (
            <>
              <a href="/doctor/patient-list" className="p-1.5 hover:bg-gray-50 rounded-lg">
                <ArrowLeft size={18} className="text-[var(--text-secondary)]" />
              </a>
              <span className="text-base font-semibold text-[var(--text-primary)]">今日病历</span>
            </>
          ) : (
            <>
              <a href="/" className="p-1.5 hover:bg-gray-50 rounded-lg">
                <Home size={18} className="text-[var(--text-secondary)]" />
              </a>
              <span className="text-base font-semibold text-[var(--text-primary)]">患者列表</span>
            </>
          )}
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-1 px-2.5 py-1.5 text-xs text-[var(--text-secondary)] bg-gray-50 border border-[var(--border)] rounded-lg hover:bg-gray-100">
            <RefreshCw size={12} /> 刷新
          </button>
        </div>
      </header>

      {/* Stats Bar */}
      <div className="bg-[var(--surface)] border-b border-[var(--border)] px-4 py-3 flex items-center gap-6 shrink-0">
        <div className="flex items-center gap-2">
          <span className="text-xs text-[var(--text-secondary)]">患者总数</span>
          <span className="text-lg font-semibold text-[var(--text-primary)]">{statusStats.total}</span>
        </div>
        <div className="flex items-center gap-2">
          <CheckCircle size={14} className="text-[#52C41A]" />
          <span className="text-xs text-[var(--text-secondary)]">已完成</span>
          <span className="text-sm font-medium text-[#52C41A]">{statusStats.completed}</span>
        </div>
        <div className="flex items-center gap-2">
          <Clock size={14} className="text-[#FAAD14]" />
          <span className="text-xs text-[var(--text-secondary)]">待完善</span>
          <span className="text-sm font-medium text-[#FAAD14]">{statusStats.pending}</span>
        </div>
        <div className="flex items-center gap-2">
          <AlertCircle size={14} className="text-[#1677FF]" />
          <span className="text-xs text-[var(--text-secondary)]">待审核</span>
          <span className="text-sm font-medium text-[#1677FF]">{statusStats.pendingReview}</span>
        </div>
      </div>

      {/* Toolbar */}
      <div className="bg-[var(--surface)] border-b border-[var(--border)] px-4 py-2 flex items-center gap-3 shrink-0">
        <div className="flex-1 relative">
          <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[var(--text-disabled)]" />
          <input
            type="text"
            placeholder="搜索患者姓名、电话或ID..."
            value={searchKeyword}
            onChange={(e) => setSearchKeyword(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 text-xs border border-[var(--border)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 focus:border-[var(--primary)]"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as typeof statusFilter)}
          className="px-2.5 py-1.5 text-xs border border-[var(--border)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20"
        >
          <option value="全部">全部状态</option>
          <option value="已完成">已完成</option>
          <option value="待完善">待完善</option>
          <option value="待审核">待审核</option>
        </select>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-4">
        <div className="bg-[var(--surface)] rounded-lg border border-[var(--border)] overflow-hidden">
          <table className="w-full">
            <thead className="bg-[var(--background)]">
              <tr>
                <th className="text-left px-3 py-2.5 text-[10px] font-medium text-[var(--text-secondary)]">患者信息</th>
                <th className="text-left px-3 py-2.5 text-[10px] font-medium text-[var(--text-secondary)]">科室/医生</th>
                <th className="text-left px-3 py-2.5 text-[10px] font-medium text-[var(--text-secondary)]">入院日期</th>
                <th className="text-left px-3 py-2.5 text-[10px] font-medium text-[var(--text-secondary)]">诊断</th>
                <th className="text-left px-3 py-2.5 text-[10px] font-medium text-[var(--text-secondary)]">病历状态</th>
                <th className="text-left px-3 py-2.5 text-[10px] font-medium text-[var(--text-secondary)]">质控状态</th>
                <th className="text-left px-3 py-2.5 text-[10px] font-medium text-[var(--text-secondary)]">最后记录</th>
                <th className="text-right px-3 py-2.5 text-[10px] font-medium text-[var(--text-secondary)]">操作</th>
              </tr>
            </thead>
            <tbody>
              {filteredPatients.map((patient) => (
                <tr
                  key={patient.id}
                  className="border-t border-[var(--border)] hover:bg-gray-50 cursor-pointer"
                  onClick={() => setSelectedPatient(patient)}
                >
                  <td className="px-3 py-2.5">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center">
                        <User size={14} className="text-[#1677FF]" />
                      </div>
                      <div>
                        <p className="text-xs font-medium text-[var(--text-primary)]">{patient.name}</p>
                        <p className="text-[10px] text-[var(--text-secondary)]">{patient.gender} / {patient.age}岁</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-3 py-2.5">
                    <p className="text-xs text-[var(--text-primary)]">{patient.department}</p>
                    <p className="text-[10px] text-[var(--text-secondary)]">{patient.doctor}</p>
                  </td>
                  <td className="px-3 py-2.5">
                    <p className="text-xs text-[var(--text-secondary)]">{patient.admissionDate}</p>
                  </td>
                  <td className="px-3 py-2.5">
                    <p className="text-xs text-[var(--text-primary)]">{patient.diagnosis}</p>
                  </td>
                  <td className="px-3 py-2.5">
                    <span className={`inline-flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded ${
                      patient.recordStatus === '已完成'
                        ? 'bg-green-50 text-[#52C41A]'
                        : patient.recordStatus === '待完善'
                        ? 'bg-amber-50 text-[#FAAD14]'
                        : 'bg-blue-50 text-[#1677FF]'
                    }`}>
                      {patient.recordStatus === '已完成' && <CheckCircle size={10} />}
                      {patient.recordStatus === '待完善' && <Clock size={10} />}
                      {patient.recordStatus === '待审核' && <AlertCircle size={10} />}
                      {patient.recordStatus}
                    </span>
                  </td>
                  <td className="px-3 py-2.5">
                    <span className={`inline-flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded ${
                      patient.qcStatus === '通过'
                        ? 'bg-green-50 text-[#52C41A]'
                        : patient.qcStatus === '待整改'
                        ? 'bg-red-50 text-[#FF4D4F]'
                        : 'bg-gray-50 text-[var(--text-secondary)]'
                    }`}>
                      {patient.qcStatus}
                    </span>
                  </td>
                  <td className="px-3 py-2.5">
                    <p className="text-xs text-[var(--text-secondary)]">{patient.lastRecord}</p>
                  </td>
                  <td className="px-3 py-2.5">
                    <div className="flex items-center justify-end gap-0.5" onClick={(e) => e.stopPropagation()}>
                      <button className="p-1 hover:bg-gray-50 rounded text-[var(--text-secondary)] hover:text-[#1677FF]" title="查看详情">
                        <Eye size={12} />
                      </button>
                      <button className="p-1 hover:bg-gray-50 rounded text-[var(--text-secondary)] hover:text-[var(--primary)]" title="编辑">
                        <Edit size={12} />
                      </button>
                      <button className="p-1 hover:bg-gray-50 rounded text-[var(--text-secondary)] hover:text-[#FF4D4F]" title="删除">
                        <Trash2 size={12} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredPatients.length === 0 && (
            <div className="flex flex-col items-center justify-center py-12 text-[var(--text-secondary)]">
              <User size={32} className="mb-2 opacity-20" />
              <p className="text-xs">暂无患者数据</p>
            </div>
          )}
        </div>
      </div>

      {/* Patient Detail Modal */}
      {selectedPatient && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50" onClick={() => setSelectedPatient(null)}>
          <div className="bg-[var(--surface)] rounded-xl w-full max-w-md shadow-xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border)]">
              <h3 className="text-sm font-semibold text-[var(--text-primary)]">患者详情</h3>
              <button
                onClick={() => setSelectedPatient(null)}
                className="text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                ✕
              </button>
            </div>
            <div className="p-4 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center">
                  <User size={24} className="text-[#1677FF]" />
                </div>
                <div>
                  <p className="text-base font-medium text-[var(--text-primary)]">{selectedPatient.name}</p>
                  <p className="text-xs text-[var(--text-secondary)]">{selectedPatient.gender} / {selectedPatient.age}岁</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <p className="text-[10px] text-[var(--text-disabled)] mb-1">联系电话</p>
                  <p className="text-xs text-[var(--text-primary)] flex items-center gap-1"><Phone size={10} /> {selectedPatient.phone}</p>
                </div>
                <div>
                  <p className="text-[10px] text-[var(--text-disabled)] mb-1">身份证号</p>
                  <p className="text-xs text-[var(--text-primary)]">{selectedPatient.idCard}</p>
                </div>
                <div>
                  <p className="text-[10px] text-[var(--text-disabled)] mb-1">科室</p>
                  <p className="text-xs text-[var(--text-primary)]">{selectedPatient.department}</p>
                </div>
                <div>
                  <p className="text-[10px] text-[var(--text-disabled)] mb-1">主治医生</p>
                  <p className="text-xs text-[var(--text-primary)]">{selectedPatient.doctor}</p>
                </div>
                <div>
                  <p className="text-[10px] text-[var(--text-disabled)] mb-1">入院日期</p>
                  <p className="text-xs text-[var(--text-primary)] flex items-center gap-1"><Calendar size={10} /> {selectedPatient.admissionDate}</p>
                </div>
                <div>
                  <p className="text-[10px] text-[var(--text-disabled)] mb-1">最后记录</p>
                  <p className="text-xs text-[var(--text-primary)] flex items-center gap-1"><Clock size={10} /> {selectedPatient.lastRecord}</p>
                </div>
              </div>

              <div>
                <p className="text-[10px] text-[var(--text-disabled)] mb-1">诊断</p>
                <p className="text-sm text-[var(--text-primary)] bg-[var(--background)] p-2 rounded">{selectedPatient.diagnosis}</p>
              </div>

              <div className="flex gap-2 pt-2">
                <button className="flex-1 flex items-center justify-center gap-1 px-3 py-2 text-xs font-medium text-[var(--text-primary)] bg-[var(--primary)] rounded-lg hover:bg-[var(--primary-dark)]">
                  <Edit size={12} /> 编辑病历
                </button>
                <button className="flex-1 flex items-center justify-center gap-1 px-3 py-2 text-xs font-medium text-[var(--text-secondary)] border border-[var(--border)] rounded-lg hover:bg-gray-50">
                  <FileText size={12} /> 查看历史
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
