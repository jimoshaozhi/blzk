'use client';

import { CheckCircle, User, Phone, Calendar, Home } from 'lucide-react';

const mockCompletedPatients = [
  { id: 'P006', name: '周明', gender: '男', age: 50, phone: '134****2345', chiefComplaint: '体检报告解读', department: '健康管理中心', completedTime: '2026-03-26 10:30' },
  { id: 'P007', name: '吴静', gender: '女', age: 38, phone: '133****6789', chiefComplaint: '头痛待查', department: '神经内科', completedTime: '2026-03-26 09:45' },
];

export default function CompletedPage() {
  return (
    <div className="h-screen bg-[var(--background)] flex flex-col overflow-hidden">
      <header className="bg-[var(--surface)] border-b border-[var(--border)] px-4 py-2 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-[#52C41A] rounded-lg flex items-center justify-center">
            <CheckCircle className="w-4 h-4 text-[var(--text-primary)]" />
          </div>
          <a href="/" className="p-1.5 hover:bg-[var(--surface-hover)] rounded-lg">
            <Home size={18} className="text-[var(--text-secondary)]" />
          </a>
          <span className="text-base font-semibold text-[var(--text-primary)]">已完成的预问诊</span>
        </div>
      </header>

      <div className="flex-1 overflow-auto p-4">
        <div className="bg-[var(--surface)] rounded-lg border border-[var(--border)] overflow-hidden">
          <table className="w-full">
            <thead className="bg-[var(--background)]">
              <tr>
                <th className="text-left px-3 py-2.5 text-[10px] font-medium text-[var(--text-secondary)]">患者信息</th>
                <th className="text-left px-3 py-2.5 text-[10px] font-medium text-[var(--text-secondary)]">主诉</th>
                <th className="text-left px-3 py-2.5 text-[10px] font-medium text-[var(--text-secondary)]">科室</th>
                <th className="text-left px-3 py-2.5 text-[10px] font-medium text-[var(--text-secondary)]">完成时间</th>
              </tr>
            </thead>
            <tbody>
              {mockCompletedPatients.map((patient) => (
                <tr key={patient.id} className="border-t border-[var(--border)] hover:bg-[var(--background)]/50 cursor-pointer">
                  <td className="px-3 py-2.5">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-green-50 flex items-center justify-center">
                        <User size={14} className="text-[#52C41A]" />
                      </div>
                      <div>
                        <p className="text-xs font-medium text-[var(--text-primary)]">{patient.name}</p>
                        <p className="text-[10px] text-[var(--text-secondary)]">{patient.gender} / {patient.age}岁</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-3 py-2.5">
                    <p className="text-xs text-[var(--text-primary)]">{patient.chiefComplaint}</p>
                  </td>
                  <td className="px-3 py-2.5">
                    <p className="text-xs text-[var(--text-secondary)]">{patient.department}</p>
                  </td>
                  <td className="px-3 py-2.5">
                    <span className="text-xs text-[#52C41A] flex items-center gap-1">
                      <CheckCircle size={10} /> {patient.completedTime}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
