'use client';
import { useState } from 'react';
const records = [
  { id: 1, caseNo: 'OP20260401001', name: '陈患者', dept: '内科门诊', visitDate: '2026-04-01', doctor: '赵医生', diag: '急性上呼吸道感染', defects: 2, status: '待质控' },
  { id: 2, caseNo: 'OP20260402002', name: '刘患者', dept: '外科门诊', visitDate: '2026-04-02', doctor: '钱医生', diag: '软组织损伤', defects: 0, status: '质控通过' },
  { id: 3, caseNo: 'OP20260403003', name: '吴患者', dept: '儿科门诊', visitDate: '2026-04-03', doctor: '孙医生', diag: '小儿发热', defects: 3, status: '待整改' },
  { id: 4, caseNo: 'OP20260404004', name: '郑患者', dept: '心内科门诊', visitDate: '2026-04-04', doctor: '周医生', diag: '心律失常', defects: 1, status: '待质控' },
];
const statusStyle: Record<string, { bg: string; color: string }> = {
  待质控: { bg: '#e6f7ff', color: '#1890ff' },
  质控通过: { bg: '#f6ffed', color: '#52c41a' },
  待整改: { bg: '#fff2e8', color: '#fa541c' },
};
export default function OutpatientQcPage() {
  return (
    <div className="rounded-lg" style={{ background: '#fff', border: '1px solid #e8e8e8' }}>
      <div className="p-4" style={{ borderBottom: '1px solid #f0f0f0' }}>
        <div className="grid grid-cols-4 gap-3">
          <div><label className="block text-xs mb-1" style={{ color: '#666' }}>就诊日期</label>
            <div className="flex gap-1">
              <input placeholder="开始" className="text-xs px-2 py-1.5 rounded flex-1" style={{ border: '1px solid #d9d9d9' }} />
              <input placeholder="结束" className="text-xs px-2 py-1.5 rounded flex-1" style={{ border: '1px solid #d9d9d9' }} />
            </div></div>
          <div><label className="block text-xs mb-1" style={{ color: '#666' }}>就诊科室</label>
            <select className="w-full text-xs px-2 py-1.5 rounded" style={{ border: '1px solid #d9d9d9' }}>
              <option>请选择</option><option>内科门诊</option><option>外科门诊</option>
            </select></div>
          <div><label className="block text-xs mb-1" style={{ color: '#666' }}>质控状态</label>
            <select className="w-full text-xs px-2 py-1.5 rounded" style={{ border: '1px solid #d9d9d9' }}>
              <option>全部</option><option>待质控</option><option>质控通过</option><option>待整改</option>
            </select></div>
          <div className="flex items-end gap-2">
            <button className="text-sm px-4 py-1.5 rounded text-white" style={{ background: '#1890ff' }}>查询</button>
            <button className="text-sm px-4 py-1.5 rounded" style={{ border: '1px solid #d9d9d9', color: '#666' }}>重置</button>
          </div>
        </div>
      </div>
      <div className="p-4">
        <div className="grid grid-cols-3 gap-3 mb-4">
          {[{ label: '总门诊病历数', val: 4, color: '#1890ff' }, { label: '待质控数', val: 2, color: '#faad14' }, { label: '质控通过数', val: 1, color: '#52c41a' }].map(k => (
            <div key={k.label} className="rounded-lg p-3 text-center" style={{ border: '1px solid #f0f0f0' }}>
              <div className="text-xs mb-1" style={{ color: '#999' }}>{k.label}</div>
              <div className="text-2xl font-bold" style={{ color: k.color }}>{k.val}</div>
            </div>
          ))}
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr style={{ background: '#fafafa' }}>
              {['序号', '门诊号', '患者姓名', '就诊科室', '就诊日期', '接诊医生', '诊断', '缺陷数', '质控状态', '操作'].map(h => (
                <th key={h} className="px-3 py-2 text-left font-medium text-xs" style={{ color: '#666', border: '1px solid #f0f0f0' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {records.map(row => (
              <tr key={row.id} className="hover:bg-blue-50">
                <td className="px-3 py-2 text-xs" style={{ border: '1px solid #f0f0f0' }}>{row.id}</td>
                <td className="px-3 py-2 text-xs" style={{ border: '1px solid #f0f0f0', color: '#1890ff' }}>{row.caseNo}</td>
                <td className="px-3 py-2 text-xs" style={{ border: '1px solid #f0f0f0' }}>{row.name}</td>
                <td className="px-3 py-2 text-xs" style={{ border: '1px solid #f0f0f0' }}>{row.dept}</td>
                <td className="px-3 py-2 text-xs" style={{ border: '1px solid #f0f0f0' }}>{row.visitDate}</td>
                <td className="px-3 py-2 text-xs" style={{ border: '1px solid #f0f0f0' }}>{row.doctor}</td>
                <td className="px-3 py-2 text-xs" style={{ border: '1px solid #f0f0f0' }}>{row.diag}</td>
                <td className="px-3 py-2 text-xs" style={{ border: '1px solid #f0f0f0', color: row.defects > 0 ? '#ff4d4f' : '#52c41a', fontWeight: 600 }}>{row.defects}</td>
                <td className="px-3 py-2 text-xs" style={{ border: '1px solid #f0f0f0' }}>
                  <span className="px-2 py-0.5 rounded text-xs" style={statusStyle[row.status]}>{row.status}</span>
                </td>
                <td className="px-3 py-2 text-xs" style={{ border: '1px solid #f0f0f0' }}>
                  <button className="text-xs mr-2" style={{ color: '#1890ff' }}>查看</button>
                  <button className="text-xs" style={{ color: '#fa541c' }}>质控</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
