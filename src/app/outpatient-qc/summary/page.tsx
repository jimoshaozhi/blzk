'use client';

import React, { useState } from 'react';
import {
  Table2,
  Download,
  Filter,
  TrendingUp,
  TrendingDown,
  FileText,
  Users,
  AlertTriangle,
  BarChart3,
  Brain,
} from 'lucide-react';

type TabType = '科室维度' | '医生维度' | '缺陷维度';

interface DeptStat {
  department: string;
  total: number;
  gradeA: number;
  gradeB: number;
  gradeC: number;
  gradeD: number;
  defectCount: number;
  avgScore: number;
}

interface DoctorStat {
  doctor: string;
  department: string;
  total: number;
  gradeA: number;
  gradeB: number;
  gradeC: number;
  gradeD: number;
  defectCount: number;
  avgScore: number;
}

interface DefectStat {
  name: string;
  count: number;
  percentage: number;
  trend: 'up' | 'down' | 'flat';
}

const mockDeptStats: DeptStat[] = [
  { department: '心内科', total: 320, gradeA: 240, gradeB: 52, gradeC: 22, gradeD: 6, defectCount: 186, avgScore: 91.2 },
  { department: '呼吸内科', total: 280, gradeA: 196, gradeB: 50, gradeC: 28, gradeD: 6, defectCount: 198, avgScore: 88.5 },
  { department: '神经内科', total: 245, gradeA: 186, gradeB: 38, gradeC: 17, gradeD: 4, defectCount: 142, avgScore: 90.8 },
  { department: '消化内科', total: 310, gradeA: 220, gradeB: 56, gradeC: 28, gradeD: 6, defectCount: 210, avgScore: 89.2 },
  { department: '内分泌科', total: 180, gradeA: 145, gradeB: 24, gradeC: 9, gradeD: 2, defectCount: 78, avgScore: 93.5 },
  { department: '骨科', total: 260, gradeA: 192, gradeB: 44, gradeC: 20, gradeD: 4, defectCount: 156, avgScore: 90.1 },
  { department: '妇产科', total: 290, gradeA: 210, gradeB: 50, gradeC: 24, gradeD: 6, defectCount: 178, avgScore: 89.8 },
  { department: '急诊科', total: 350, gradeA: 238, gradeB: 66, gradeC: 35, gradeD: 11, defectCount: 268, avgScore: 86.3 },
];

const mockDoctorStats: DoctorStat[] = [
  { doctor: '李医生', department: '心内科', total: 85, gradeA: 72, gradeB: 10, gradeC: 3, gradeD: 0, defectCount: 28, avgScore: 94.2 },
  { doctor: '王医生', department: '呼吸内科', total: 72, gradeA: 48, gradeB: 14, gradeC: 8, gradeD: 2, defectCount: 56, avgScore: 86.8 },
  { doctor: '赵医生', department: '神经内科', total: 68, gradeA: 54, gradeB: 10, gradeC: 4, gradeD: 0, defectCount: 32, avgScore: 91.5 },
  { doctor: '陈医生', department: '内分泌科', total: 55, gradeA: 46, gradeB: 7, gradeC: 2, gradeD: 0, defectCount: 18, avgScore: 93.8 },
  { doctor: '刘医生', department: '消化内科', total: 78, gradeA: 56, gradeB: 14, gradeC: 6, gradeD: 2, defectCount: 48, avgScore: 88.5 },
  { doctor: '孙医生', department: '妇产科', total: 65, gradeA: 50, gradeB: 10, gradeC: 4, gradeD: 1, defectCount: 34, avgScore: 90.2 },
  { doctor: '周医生', department: '骨科', total: 60, gradeA: 44, gradeB: 10, gradeC: 5, gradeD: 1, defectCount: 38, avgScore: 89.0 },
  { doctor: '吴医生', department: '急诊科', total: 90, gradeA: 58, gradeB: 18, gradeC: 10, gradeD: 4, defectCount: 72, avgScore: 85.2 },
];

const mockDefectStats: DefectStat[] = [
  { name: '过敏史未填写', count: 342, percentage: 15.2, trend: 'down' },
  { name: '诊断未记录分级分期', count: 287, percentage: 12.8, trend: 'up' },
  { name: '既往史过于简单', count: 256, percentage: 11.4, trend: 'flat' },
  { name: '门急诊病历未在12小时内完成', count: 198, percentage: 8.8, trend: 'down' },
  { name: '体格检查脉搏与心率不一致', count: 167, percentage: 7.4, trend: 'up' },
  { name: '处理意见不具体', count: 145, percentage: 6.5, trend: 'flat' },
  { name: '主诉缺少时间要素', count: 134, percentage: 6.0, trend: 'down' },
  { name: '辅助检查结果未分析', count: 112, percentage: 5.0, trend: 'up' },
  { name: '体格检查不完整', count: 98, percentage: 4.4, trend: 'flat' },
  { name: '其他', count: 507, percentage: 22.5, trend: 'flat' },
];

const totalRecords = mockDeptStats.reduce((s, d) => s + d.total, 0);
const totalGradeA = mockDeptStats.reduce((s, d) => s + d.gradeA, 0);
const totalGradeB = mockDeptStats.reduce((s, d) => s + d.gradeB, 0);
const totalGradeC = mockDeptStats.reduce((s, d) => s + d.gradeC, 0);
const totalDefects = mockDeptStats.reduce((s, d) => s + d.defectCount, 0);
const avgScore = (mockDeptStats.reduce((s, d) => s + d.avgScore * d.total, 0) / totalRecords).toFixed(1);

export default function SummaryPage() {
  const [activeTab, setActiveTab] = useState<TabType>('科室维度');

  return (
    <div className="h-screen bg-[var(--background)] flex flex-col overflow-hidden">
      <header className="bg-[var(--surface)] border-b border-[var(--border)] px-4 py-2 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-[#EB2F96] rounded-lg flex items-center justify-center">
            <Table2 className="w-4 h-4 text-white" />
          </div>
          <span className="text-base font-semibold text-[var(--text-primary)]">统计汇总</span>
        </div>
        <button className="flex items-center gap-1 px-2.5 py-1.5 text-xs text-[var(--text-secondary)] bg-gray-50 border border-[var(--border)] rounded-lg hover:bg-gray-100">
          <Download size={12} /> 导出
        </button>
      </header>

      {/* Overview Cards */}
      <div className="bg-[var(--surface)] border-b border-[var(--border)] px-4 py-3 shrink-0">
        <div className="grid grid-cols-8 gap-3 max-w-5xl">
          <div className="text-center">
            <p className="text-lg font-bold text-[var(--text-primary)]">{totalRecords}</p>
            <p className="text-[10px] text-[var(--text-secondary)]">总病历数</p>
          </div>
          <div className="text-center">
            <p className="text-lg font-bold text-[#52C41A]">{(totalGradeA / totalRecords * 100).toFixed(1)}%</p>
            <p className="text-[10px] text-[var(--text-secondary)]">甲级占比</p>
          </div>
          <div className="text-center">
            <p className="text-lg font-bold text-[#1677FF]">{(totalGradeB / totalRecords * 100).toFixed(1)}%</p>
            <p className="text-[10px] text-[var(--text-secondary)]">乙级占比</p>
          </div>
          <div className="text-center">
            <p className="text-lg font-bold text-[#FAAD14]">{(totalGradeC / totalRecords * 100).toFixed(1)}%</p>
            <p className="text-[10px] text-[var(--text-secondary)]">丙级占比</p>
          </div>
          <div className="text-center">
            <p className="text-lg font-bold text-[#FF4D4F]">{totalDefects}</p>
            <p className="text-[10px] text-[var(--text-secondary)]">缺陷总数</p>
          </div>
          <div className="text-center">
            <p className="text-lg font-bold text-[#EB2F96]">{avgScore}</p>
            <p className="text-[10px] text-[var(--text-secondary)]">平均分</p>
          </div>
          <div className="text-center bg-gradient-to-b from-purple-50 to-transparent rounded-lg py-1">
            <p className="text-lg font-bold text-[#722ED1]">87.3%</p>
            <p className="text-[10px] text-[#722ED1] flex items-center justify-center gap-0.5"><Brain size={8} /> AI覆盖率</p>
          </div>
          <div className="text-center bg-gradient-to-b from-purple-50 to-transparent rounded-lg py-1">
            <p className="text-lg font-bold text-[#722ED1]">23.6%</p>
            <p className="text-[10px] text-[#722ED1] flex items-center justify-center gap-0.5"><Brain size={8} /> AI发现率</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-[var(--surface)] border-b border-[var(--border)] px-4 py-1.5 flex items-center gap-1 shrink-0">
        {(['科室维度', '医生维度', '缺陷维度'] as TabType[]).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-1.5 text-xs font-medium rounded ${activeTab === tab ? 'bg-[#EB2F96] text-white' : 'text-[var(--text-secondary)] hover:bg-gray-50'}`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-4">
        {activeTab === '科室维度' && (
          <div className="bg-[var(--surface)] rounded-lg border border-[var(--border)] overflow-hidden">
            <table className="w-full">
              <thead className="bg-[var(--background)]">
                <tr>
                  <th className="text-left px-3 py-2.5 text-[10px] font-medium text-[var(--text-secondary)]">科室</th>
                  <th className="text-left px-3 py-2.5 text-[10px] font-medium text-[var(--text-secondary)]">总数</th>
                  <th className="text-left px-3 py-2.5 text-[10px] font-medium text-[var(--text-secondary)]">甲级</th>
                  <th className="text-left px-3 py-2.5 text-[10px] font-medium text-[var(--text-secondary)]">乙级</th>
                  <th className="text-left px-3 py-2.5 text-[10px] font-medium text-[var(--text-secondary)]">丙级</th>
                  <th className="text-left px-3 py-2.5 text-[10px] font-medium text-[var(--text-secondary)]">丁级</th>
                  <th className="text-left px-3 py-2.5 text-[10px] font-medium text-[var(--text-secondary)]">缺陷数</th>
                  <th className="text-left px-3 py-2.5 text-[10px] font-medium text-[var(--text-secondary)]">平均分</th>
                </tr>
              </thead>
              <tbody>
                {mockDeptStats.map(dept => (
                  <tr key={dept.department} className="border-t border-[var(--border)] hover:bg-gray-50">
                    <td className="px-3 py-2.5 text-xs font-medium text-[var(--text-primary)]">{dept.department}</td>
                    <td className="px-3 py-2.5 text-xs text-[var(--text-secondary)]">{dept.total}</td>
                    <td className="px-3 py-2.5 text-xs"><span className="text-[#52C41A]">{dept.gradeA}</span> <span className="text-[10px] text-[var(--text-disabled)]">({(dept.gradeA/dept.total*100).toFixed(0)}%)</span></td>
                    <td className="px-3 py-2.5 text-xs"><span className="text-[#1677FF]">{dept.gradeB}</span> <span className="text-[10px] text-[var(--text-disabled)]">({(dept.gradeB/dept.total*100).toFixed(0)}%)</span></td>
                    <td className="px-3 py-2.5 text-xs"><span className="text-[#FAAD14]">{dept.gradeC}</span> <span className="text-[10px] text-[var(--text-disabled)]">({(dept.gradeC/dept.total*100).toFixed(0)}%)</span></td>
                    <td className="px-3 py-2.5 text-xs"><span className="text-[#FF4D4F]">{dept.gradeD}</span></td>
                    <td className="px-3 py-2.5 text-xs text-[#FF4D4F]">{dept.defectCount}</td>
                    <td className="px-3 py-2.5 text-xs font-medium text-[var(--text-primary)]">{dept.avgScore}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === '医生维度' && (
          <div className="bg-[var(--surface)] rounded-lg border border-[var(--border)] overflow-hidden">
            <table className="w-full">
              <thead className="bg-[var(--background)]">
                <tr>
                  <th className="text-left px-3 py-2.5 text-[10px] font-medium text-[var(--text-secondary)]">医生</th>
                  <th className="text-left px-3 py-2.5 text-[10px] font-medium text-[var(--text-secondary)]">科室</th>
                  <th className="text-left px-3 py-2.5 text-[10px] font-medium text-[var(--text-secondary)]">总数</th>
                  <th className="text-left px-3 py-2.5 text-[10px] font-medium text-[var(--text-secondary)]">甲级</th>
                  <th className="text-left px-3 py-2.5 text-[10px] font-medium text-[var(--text-secondary)]">乙级</th>
                  <th className="text-left px-3 py-2.5 text-[10px] font-medium text-[var(--text-secondary)]">丙级</th>
                  <th className="text-left px-3 py-2.5 text-[10px] font-medium text-[var(--text-secondary)]">丁级</th>
                  <th className="text-left px-3 py-2.5 text-[10px] font-medium text-[var(--text-secondary)]">缺陷数</th>
                  <th className="text-left px-3 py-2.5 text-[10px] font-medium text-[var(--text-secondary)]">平均分</th>
                </tr>
              </thead>
              <tbody>
                {mockDoctorStats.map(doc => (
                  <tr key={doc.doctor} className="border-t border-[var(--border)] hover:bg-gray-50">
                    <td className="px-3 py-2.5 text-xs font-medium text-[var(--text-primary)]">{doc.doctor}</td>
                    <td className="px-3 py-2.5 text-xs text-[var(--text-secondary)]">{doc.department}</td>
                    <td className="px-3 py-2.5 text-xs text-[var(--text-secondary)]">{doc.total}</td>
                    <td className="px-3 py-2.5 text-xs text-[#52C41A]">{doc.gradeA} <span className="text-[10px] text-[var(--text-disabled)]">({(doc.gradeA/doc.total*100).toFixed(0)}%)</span></td>
                    <td className="px-3 py-2.5 text-xs text-[#1677FF]">{doc.gradeB}</td>
                    <td className="px-3 py-2.5 text-xs text-[#FAAD14]">{doc.gradeC}</td>
                    <td className="px-3 py-2.5 text-xs text-[#FF4D4F]">{doc.gradeD}</td>
                    <td className="px-3 py-2.5 text-xs text-[#FF4D4F]">{doc.defectCount}</td>
                    <td className="px-3 py-2.5 text-xs font-medium text-[var(--text-primary)]">{doc.avgScore}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === '缺陷维度' && (
          <div className="bg-[var(--surface)] rounded-lg border border-[var(--border)] overflow-hidden">
            <table className="w-full">
              <thead className="bg-[var(--background)]">
                <tr>
                  <th className="text-left px-3 py-2.5 text-[10px] font-medium text-[var(--text-secondary)]">#</th>
                  <th className="text-left px-3 py-2.5 text-[10px] font-medium text-[var(--text-secondary)]">缺陷名称</th>
                  <th className="text-left px-3 py-2.5 text-[10px] font-medium text-[var(--text-secondary)]">报出数量</th>
                  <th className="text-left px-3 py-2.5 text-[10px] font-medium text-[var(--text-secondary)]">占比</th>
                  <th className="text-left px-3 py-2.5 text-[10px] font-medium text-[var(--text-secondary)]">趋势</th>
                </tr>
              </thead>
              <tbody>
                {mockDefectStats.map((defect, i) => (
                  <tr key={defect.name} className="border-t border-[var(--border)] hover:bg-gray-50">
                    <td className="px-3 py-2.5 text-xs text-[var(--text-disabled)]">{i + 1}</td>
                    <td className="px-3 py-2.5 text-xs text-[var(--text-primary)]">{defect.name}</td>
                    <td className="px-3 py-2.5 text-xs font-medium text-[#FF4D4F]">{defect.count}</td>
                    <td className="px-3 py-2.5 text-xs text-[var(--text-secondary)]">
                      <div className="flex items-center gap-2">
                        <div className="w-20 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                          <div className="h-full bg-[#EB2F96] rounded-full" style={{ width: `${defect.percentage}%` }} />
                        </div>
                        <span>{defect.percentage}%</span>
                      </div>
                    </td>
                    <td className="px-3 py-2.5">
                      {defect.trend === 'up' && <TrendingUp size={14} className="text-[#FF4D4F]" />}
                      {defect.trend === 'down' && <TrendingDown size={14} className="text-[#52C41A]" />}
                      {defect.trend === 'flat' && <span className="text-[10px] text-[var(--text-disabled)]">—</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
