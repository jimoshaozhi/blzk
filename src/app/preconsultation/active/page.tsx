'use client';

import { Clock, User, Phone, Heart, Activity, RefreshCw, Home } from 'lucide-react';

const mockActivePatients = [
  { id: 'P003', name: '陈建国', gender: '男', age: 62, phone: '137****9012', chiefComplaint: '腹痛腹泻2天', department: '消化内科', progress: 65, waitTime: '8分钟' },
  { id: 'P004', name: '张伟', gender: '男', age: 55, phone: '136****3456', chiefComplaint: '头晕头痛2周', department: '神经内科', progress: 80, waitTime: '20分钟' },
  { id: 'P005', name: '李娜', gender: '女', age: 26, phone: '135****7890', chiefComplaint: '妊娠期检查', department: '妇产科', progress: 45, waitTime: '5分钟' },
];

export default function ActivePage() {
  return (
    <div className="h-screen bg-[var(--background)] flex flex-col overflow-hidden">
      <header className="bg-[var(--surface)] border-b border-[var(--border)] px-4 py-2 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-[#1677FF] rounded-lg flex items-center justify-center">
            <Activity className="w-4 h-4 text-[var(--text-primary)]" />
          </div>
          <a href="/" className="p-1.5 hover:bg-[var(--surface-hover)] rounded-lg">
            <Home size={18} className="text-[var(--text-secondary)]" />
          </a>
          <span className="text-base font-semibold text-[var(--text-primary)]">进行中的预问诊</span>
        </div>
        <button className="flex items-center gap-1 px-2.5 py-1.5 text-xs text-[var(--text-secondary)] bg-[var(--surface-hover)] border border-[var(--border)] rounded-lg hover:bg-[var(--background)]">
          <RefreshCw size={12} /> 刷新
        </button>
      </header>

      <div className="flex-1 overflow-auto p-4">
        <div className="bg-[var(--surface)] rounded-lg border border-[var(--border)] overflow-hidden">
          <table className="w-full">
            <thead className="bg-[var(--background)]">
              <tr>
                <th className="text-left px-3 py-2.5 text-[10px] font-medium text-[var(--text-secondary)]">患者信息</th>
                <th className="text-left px-3 py-2.5 text-[10px] font-medium text-[var(--text-secondary)]">主诉</th>
                <th className="text-left px-3 py-2.5 text-[10px] font-medium text-[var(--text-secondary)]">科室</th>
                <th className="text-left px-3 py-2.5 text-[10px] font-medium text-[var(--text-secondary)]">进度</th>
                <th className="text-left px-3 py-2.5 text-[10px] font-medium text-[var(--text-secondary)]">等待时间</th>
              </tr>
            </thead>
            <tbody>
              {mockActivePatients.map((patient) => (
                <tr key={patient.id} className="border-t border-[var(--border)] hover:bg-[var(--background)]/50 cursor-pointer">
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
                    <p className="text-xs text-[var(--text-primary)]">{patient.chiefComplaint}</p>
                  </td>
                  <td className="px-3 py-2.5">
                    <p className="text-xs text-[var(--text-secondary)]">{patient.department}</p>
                  </td>
                  <td className="px-3 py-2.5">
                    <div className="flex items-center gap-2">
                      <div className="w-20 h-1.5 bg-[var(--background)] rounded-full overflow-hidden">
                        <div className="h-full bg-[#1677FF] rounded-full" style={{ width: `${patient.progress}%` }} />
                      </div>
                      <span className="text-xs text-[#1677FF]">{patient.progress}%</span>
                    </div>
                  </td>
                  <td className="px-3 py-2.5">
                    <span className="text-xs text-[#FAAD14] flex items-center gap-1">
                      <Clock size={10} /> {patient.waitTime}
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
