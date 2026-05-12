'use client';

import React, { useState, useMemo } from 'react';
import {
  Search,
  Filter,
  Download,
  Eye,
  FileText,
  CheckCircle,
  XCircle,
  Clock,
  AlertTriangle,
  X,
  ChevronDown,
} from 'lucide-react';

interface OutpatientRecord {
  id: string;
  patientName: string;
  gender: string;
  age: number;
  serialNo: string;
  department: string;
  doctor: string;
  visitDate: string;
  campus: string;
  score: number;
  grade: '甲' | '乙' | '丙' | '丁';
  defectCount: number;
  qcStatus: '待质控' | '已质控' | '待整改' | '已整改';
  qcStaff?: string;
  qcDate?: string;
  isObservation: boolean;
}

const mockRecords: OutpatientRecord[] = [
  { id: 'OPR001', patientName: '张三', gender: '男', age: 45, serialNo: 'MZ20260401001', department: '心内科', doctor: '李医生', visitDate: '2026-04-15', campus: '本部', score: 95, grade: '甲', defectCount: 1, qcStatus: '已质控', qcStaff: '王质控', qcDate: '2026-04-15', isObservation: false },
  { id: 'OPR002', patientName: '李四', gender: '女', age: 32, serialNo: 'MZ20260401002', department: '呼吸内科', doctor: '王医生', visitDate: '2026-04-15', campus: '本部', score: 72, grade: '丙', defectCount: 5, qcStatus: '待整改', qcStaff: '王质控', qcDate: '2026-04-15', isObservation: false },
  { id: 'OPR003', patientName: '王五', gender: '男', age: 56, serialNo: 'MZ20260401003', department: '神经内科', doctor: '赵医生', visitDate: '2026-04-14', campus: '东院', score: 88, grade: '乙', defectCount: 3, qcStatus: '已质控', qcStaff: '张质控', qcDate: '2026-04-14', isObservation: false },
  { id: 'OPR004', patientName: '赵六', gender: '女', age: 28, serialNo: 'MZ20260401004', department: '内分泌科', doctor: '陈医生', visitDate: '2026-04-14', campus: '本部', score: 60, grade: '丁', defectCount: 8, qcStatus: '待整改', qcStaff: '王质控', qcDate: '2026-04-14', isObservation: true },
  { id: 'OPR005', patientName: '孙七', gender: '男', age: 62, serialNo: 'MZ20260401005', department: '消化内科', doctor: '刘医生', visitDate: '2026-04-13', campus: '东院', score: 92, grade: '甲', defectCount: 2, qcStatus: '已质控', qcStaff: '张质控', qcDate: '2026-04-13', isObservation: false },
  { id: 'OPR006', patientName: '周八', gender: '女', age: 38, serialNo: 'MZ20260401006', department: '妇产科', doctor: '孙医生', visitDate: '2026-04-13', campus: '本部', score: 0, grade: '丁', defectCount: 0, qcStatus: '待质控', isObservation: false },
  { id: 'OPR007', patientName: '吴九', gender: '男', age: 55, serialNo: 'MZ20260401007', department: '骨科', doctor: '周医生', visitDate: '2026-04-12', campus: '本部', score: 85, grade: '乙', defectCount: 3, qcStatus: '已整改', qcStaff: '王质控', qcDate: '2026-04-12', isObservation: false },
  { id: 'OPR008', patientName: '郑十', gender: '女', age: 42, serialNo: 'MZ20260401008', department: '急诊科', doctor: '吴医生', visitDate: '2026-04-12', campus: '东院', score: 78, grade: '乙', defectCount: 4, qcStatus: '已质控', qcStaff: '张质控', qcDate: '2026-04-12', isObservation: true },
  { id: 'OPR009', patientName: '冯十一', gender: '男', age: 70, serialNo: 'MZ20260401009', department: '心内科', doctor: '李医生', visitDate: '2026-04-11', campus: '本部', score: 90, grade: '甲', defectCount: 2, qcStatus: '已质控', qcStaff: '王质控', qcDate: '2026-04-11', isObservation: false },
  { id: 'OPR010', patientName: '卫十二', gender: '女', age: 25, serialNo: 'MZ20260401010', department: '皮肤科', doctor: '郑医生', visitDate: '2026-04-11', campus: '东院', score: 68, grade: '丙', defectCount: 6, qcStatus: '待整改', qcStaff: '张质控', qcDate: '2026-04-11', isObservation: false },
];

const departments = ['全部', '心内科', '呼吸内科', '神经内科', '内分泌科', '消化内科', '妇产科', '骨科', '急诊科', '皮肤科'];
const gradeOptions = ['全部', '甲', '乙', '丙', '丁'];
const statusOptions = ['全部', '待质控', '已质控', '待整改', '已整改'];

export default function RecordQueryPage() {
  const [records] = useState<OutpatientRecord[]>(mockRecords);
  const [keyword, setKeyword] = useState('');
  const [deptFilter, setDeptFilter] = useState('全部');
  const [gradeFilter, setGradeFilter] = useState('全部');
  const [statusFilter, setStatusFilter] = useState('全部');
  const [selectedRecord, setSelectedRecord] = useState<OutpatientRecord | null>(null);

  const filtered = useMemo(() => {
    return records.filter(r => {
      const matchKeyword = !keyword || r.patientName.includes(keyword) || r.serialNo.includes(keyword) || r.doctor.includes(keyword);
      const matchDept = deptFilter === '全部' || r.department === deptFilter;
      const matchGrade = gradeFilter === '全部' || r.grade === gradeFilter;
      const matchStatus = statusFilter === '全部' || r.qcStatus === statusFilter;
      return matchKeyword && matchDept && matchGrade && matchStatus;
    });
  }, [records, keyword, deptFilter, gradeFilter, statusFilter]);

  const gradeColor = (grade: string) => {
    switch (grade) {
      case '甲': return 'bg-green-50 text-[#52C41A]';
      case '乙': return 'bg-blue-50 text-[#1677FF]';
      case '丙': return 'bg-amber-50 text-[#FAAD14]';
      case '丁': return 'bg-red-50 text-[#FF4D4F]';
      default: return '';
    }
  };

  const statusColor = (status: string) => {
    switch (status) {
      case '已质控': return 'bg-green-50 text-[#52C41A]';
      case '已整改': return 'bg-blue-50 text-[#1677FF]';
      case '待质控': return 'bg-gray-50 text-[var(--text-secondary)]';
      case '待整改': return 'bg-amber-50 text-[#FAAD14]';
      default: return '';
    }
  };

  return (
    <div className="h-screen bg-[var(--background)] flex flex-col overflow-hidden">
      <header className="bg-[var(--surface)] border-b border-[var(--border)] px-4 py-2 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-[#EB2F96] rounded-lg flex items-center justify-center">
            <Search className="w-4 h-4 text-white" />
          </div>
          <span className="text-base font-semibold text-[var(--text-primary)]">病历查询</span>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-1 px-2.5 py-1.5 text-xs text-[var(--text-secondary)] bg-gray-50 border border-[var(--border)] rounded-lg hover:bg-gray-100">
            <Download size={12} /> 导出
          </button>
        </div>
      </header>

      {/* Filters */}
      <div className="bg-[var(--surface)] border-b border-[var(--border)] px-4 py-2 flex items-center gap-3 flex-wrap shrink-0">
        <div className="relative flex-1 min-w-[200px] max-w-xs">
          <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[var(--text-disabled)]" />
          <input
            value={keyword}
            onChange={e => setKeyword(e.target.value)}
            placeholder="患者姓名 / 流水号 / 医师..."
            className="w-full pl-9 pr-3 py-1.5 text-xs border border-[var(--border)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#EB2F96]/20 focus:border-[#EB2F96]"
          />
        </div>
        <select value={deptFilter} onChange={e => setDeptFilter(e.target.value)} className="px-2.5 py-1.5 text-xs border border-[var(--border)] rounded-lg">
          {departments.map(d => <option key={d} value={d}>{d === '全部' ? '全部科室' : d}</option>)}
        </select>
        <select value={gradeFilter} onChange={e => setGradeFilter(e.target.value)} className="px-2.5 py-1.5 text-xs border border-[var(--border)] rounded-lg">
          {gradeOptions.map(g => <option key={g} value={g}>{g === '全部' ? '全部级别' : `${g}级`}</option>)}
        </select>
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="px-2.5 py-1.5 text-xs border border-[var(--border)] rounded-lg">
          {statusOptions.map(s => <option key={s} value={s}>{s === '全部' ? '全部状态' : s}</option>)}
        </select>
        <span className="text-[10px] text-[var(--text-disabled)]">共 {filtered.length} 条</span>
      </div>

      {/* Table */}
      <div className="flex-1 overflow-auto p-4">
        <div className="bg-[var(--surface)] rounded-lg border border-[var(--border)] overflow-hidden">
          <table className="w-full">
            <thead className="bg-[var(--background)]">
              <tr>
                <th className="text-left px-3 py-2.5 text-[10px] font-medium text-[var(--text-secondary)]">患者信息</th>
                <th className="text-left px-3 py-2.5 text-[10px] font-medium text-[var(--text-secondary)]">流水号</th>
                <th className="text-left px-3 py-2.5 text-[10px] font-medium text-[var(--text-secondary)]">科室/医师</th>
                <th className="text-left px-3 py-2.5 text-[10px] font-medium text-[var(--text-secondary)]">就诊日期</th>
                <th className="text-left px-3 py-2.5 text-[10px] font-medium text-[var(--text-secondary)]">院区</th>
                <th className="text-left px-3 py-2.5 text-[10px] font-medium text-[var(--text-secondary)]">评分/级别</th>
                <th className="text-left px-3 py-2.5 text-[10px] font-medium text-[var(--text-secondary)]">缺陷数</th>
                <th className="text-left px-3 py-2.5 text-[10px] font-medium text-[var(--text-secondary)]">质控状态</th>
                <th className="text-left px-3 py-2.5 text-[10px] font-medium text-[var(--text-secondary)]">质控员</th>
                <th className="text-right px-3 py-2.5 text-[10px] font-medium text-[var(--text-secondary)]">操作</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(record => (
                <tr key={record.id} className="border-t border-[var(--border)] hover:bg-gray-50 cursor-pointer" onDoubleClick={() => setSelectedRecord(record)}>
                  <td className="px-3 py-2.5">
                    <p className="text-xs font-medium text-[var(--text-primary)]">{record.patientName}</p>
                    <p className="text-[10px] text-[var(--text-secondary)]">{record.gender} / {record.age}岁</p>
                  </td>
                  <td className="px-3 py-2.5 text-xs text-[var(--text-secondary)]">{record.serialNo}</td>
                  <td className="px-3 py-2.5">
                    <p className="text-xs text-[var(--text-primary)]">{record.department}</p>
                    <p className="text-[10px] text-[var(--text-secondary)]">{record.doctor}</p>
                  </td>
                  <td className="px-3 py-2.5 text-xs text-[var(--text-secondary)]">{record.visitDate}</td>
                  <td className="px-3 py-2.5 text-xs text-[var(--text-secondary)]">{record.campus}</td>
                  <td className="px-3 py-2.5">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-medium text-[var(--text-primary)]">{record.score || '-'}</span>
                      {record.grade && <span className={`px-1.5 py-0.5 text-[10px] rounded ${gradeColor(record.grade)}`}>{record.grade}</span>}
                    </div>
                  </td>
                  <td className="px-3 py-2.5">
                    <span className={`text-xs ${record.defectCount > 0 ? 'text-[#FF4D4F] font-medium' : 'text-[var(--text-secondary)]'}`}>{record.defectCount}</span>
                  </td>
                  <td className="px-3 py-2.5">
                    <span className={`px-1.5 py-0.5 text-[10px] rounded ${statusColor(record.qcStatus)}`}>{record.qcStatus}</span>
                  </td>
                  <td className="px-3 py-2.5 text-xs text-[var(--text-secondary)]">{record.qcStaff || '-'}</td>
                  <td className="px-3 py-2.5 text-right">
                    <button onClick={() => setSelectedRecord(record)} className="p-1 hover:bg-gray-50 rounded text-[var(--text-secondary)] hover:text-[#EB2F96]">
                      <Eye size={12} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="flex flex-col items-center justify-center py-12 text-[var(--text-disabled)]">
              <FileText size={32} className="mb-2 opacity-20" />
              <p className="text-xs">暂无符合条件的病历</p>
            </div>
          )}
        </div>
      </div>

      {/* Detail Modal */}
      {selectedRecord && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50" onClick={() => setSelectedRecord(null)}>
          <div className="bg-[var(--surface)] rounded-xl w-full max-w-lg shadow-xl" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border)]">
              <h3 className="text-sm font-semibold text-[var(--text-primary)]">病历详情</h3>
              <button onClick={() => setSelectedRecord(null)} className="text-[var(--text-secondary)] hover:text-[var(--text-primary)]"><X size={16} /></button>
            </div>
            <div className="p-4 space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-pink-50 flex items-center justify-center text-[#EB2F96] text-sm font-medium">
                  {selectedRecord.patientName[0]}
                </div>
                <div>
                  <p className="text-sm font-medium text-[var(--text-primary)]">{selectedRecord.patientName}</p>
                  <p className="text-[10px] text-[var(--text-secondary)]">{selectedRecord.gender} / {selectedRecord.age}岁 / {selectedRecord.department} / {selectedRecord.doctor}</p>
                </div>
                <div className="ml-auto text-right">
                  <p className={`text-lg font-bold ${selectedRecord.score >= 90 ? 'text-[#52C41A]' : selectedRecord.score >= 70 ? 'text-[#FAAD14]' : 'text-[#FF4D4F]'}`}>{selectedRecord.score}分</p>
                  <span className={`px-1.5 py-0.5 text-[10px] rounded ${gradeColor(selectedRecord.grade)}`}>{selectedRecord.grade}级</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div><span className="text-[var(--text-disabled)]">流水号: </span><span className="text-[var(--text-primary)]">{selectedRecord.serialNo}</span></div>
                <div><span className="text-[var(--text-disabled)]">就诊日期: </span><span className="text-[var(--text-primary)]">{selectedRecord.visitDate}</span></div>
                <div><span className="text-[var(--text-disabled)]">缺陷数: </span><span className="text-[#FF4D4F]">{selectedRecord.defectCount}</span></div>
                <div><span className="text-[var(--text-disabled)]">质控状态: </span><span className={`px-1.5 py-0.5 text-[10px] rounded ${statusColor(selectedRecord.qcStatus)}`}>{selectedRecord.qcStatus}</span></div>
                {selectedRecord.qcStaff && <div><span className="text-[var(--text-disabled)]">质控员: </span><span className="text-[var(--text-primary)]">{selectedRecord.qcStaff}</span></div>}
                {selectedRecord.qcDate && <div><span className="text-[var(--text-disabled)]">质控日期: </span><span className="text-[var(--text-primary)]">{selectedRecord.qcDate}</span></div>}
              </div>
              {selectedRecord.isObservation && (
                <div className="px-2 py-1.5 bg-amber-50 border border-amber-200 rounded text-[10px] text-[#FAAD14] flex items-center gap-1">
                  <AlertTriangle size={10} /> 留观病历
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
