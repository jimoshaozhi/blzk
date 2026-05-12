'use client';
import { useState } from 'react';

const records = [
  { id: 1, caseNo: '11111111', name: '张三', dept: '骨科', ward: '骨科病区', admDate: '2026-03-01 10:00:00', days: 18, status: '在院', grade: '乙级' },
  { id: 2, caseNo: '22222222', name: '李四', dept: '内科', ward: '内科病区', admDate: '2026-03-05 08:30:00', days: 14, status: '在院', grade: '甲级' },
  { id: 3, caseNo: '33333333', name: '王五', dept: '外科', ward: '外科病区', admDate: '2026-03-10 14:00:00', days: 9, status: '在院', grade: '乙级' },
  { id: 4, caseNo: '44444444', name: '赵六', dept: '妇科', ward: '妇科病区', admDate: '2026-02-15 09:00:00', days: 32, status: '出院', grade: '甲级' },
];

const gradeColors: Record<string, { bg: string; color: string }> = {
  甲级: { bg: '#f6ffed', color: '#52c41a' },
  乙级: { bg: '#fffbe6', color: '#faad14' },
  丙级: { bg: '#fff2e8', color: '#ff4d4f' },
};

export default function RunningQcPage() {
  const [tab, setTab] = useState('全部');
  return (
    <div className="rounded-lg" style={{ background: '#fff', border: '1px solid #e8e8e8' }}>
      <div className="p-4" style={{ borderBottom: '1px solid #f0f0f0' }}>
        <div className="flex gap-2 mb-4">
          {['全部', '出院', '在院'].map((t) => (
            <button key={t} onClick={() => setTab(t)} className="px-4 py-1.5 rounded text-sm" style={{ background: tab === t ? '#1890ff' : '#f5f5f5', color: tab === t ? '#fff' : '#666' }}>{t}</button>
          ))}
          <div className="ml-auto text-sm" style={{ color: '#1890ff', cursor: 'pointer' }}>★ 常用查询条件</div>
        </div>
        <div className="grid grid-cols-4 gap-3">
          <div className="flex flex-col gap-1">
            <label className="text-xs" style={{ color: '#666' }}>出院日期</label>
            <div className="flex gap-1">
              <input type="text" placeholder="开始" className="text-xs px-2 py-1 rounded flex-1" style={{ border: '1px solid #d9d9d9' }} />
              <input type="text" placeholder="结束" className="text-xs px-2 py-1 rounded flex-1" style={{ border: '1px solid #d9d9d9' }} />
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs" style={{ color: '#666' }}>出院科室</label>
            <select className="text-xs px-2 py-1.5 rounded" style={{ border: '1px solid #d9d9d9' }}>
              <option>请选择</option><option>骨科</option><option>内科</option>
            </select>
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs" style={{ color: '#666' }}>出院病区</label>
            <select className="text-xs px-2 py-1.5 rounded" style={{ border: '1px solid #d9d9d9' }}>
              <option>请选择</option>
            </select>
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs" style={{ color: '#666' }}>病案号</label>
            <input type="text" placeholder="请输入" className="text-xs px-2 py-1.5 rounded" style={{ border: '1px solid #d9d9d9' }} />
          </div>
        </div>
        <div className="flex justify-end gap-2 mt-3">
          <button className="text-sm px-4 py-1.5 rounded text-white" style={{ background: '#1890ff' }}>查询</button>
          <button className="text-sm px-4 py-1.5 rounded" style={{ border: '1px solid #d9d9d9', color: '#666' }}>重置</button>
        </div>
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm" style={{ color: '#666' }}>共 <span style={{ color: '#1890ff' }}>4</span> 条记录</span>
          <button className="text-sm px-3 py-1 rounded text-white" style={{ background: '#52c41a' }}>全屏显示</button>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr style={{ background: '#fafafa' }}>
              {['序号', '病案号', '患者姓名', '科室', '病区', '入院时间', '住院天数', '状态', '病历等级', '操作'].map((h) => (
                <th key={h} className="px-3 py-2 text-left font-medium" style={{ color: '#666', border: '1px solid #f0f0f0' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {records.map((row) => (
              <tr key={row.id} className="hover:bg-blue-50 transition-colors">
                <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0', color: '#333' }}>{row.id}</td>
                <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0', color: '#1890ff', cursor: 'pointer' }}>{row.caseNo}</td>
                <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0', color: '#333' }}>{row.name}</td>
                <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0', color: '#333' }}>{row.dept}</td>
                <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0', color: '#333' }}>{row.ward}</td>
                <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0', color: '#333' }}>{row.admDate}</td>
                <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0', color: '#333' }}>{row.days}</td>
                <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0' }}>
                  <span className="px-2 py-0.5 rounded text-xs" style={{ background: row.status === '在院' ? '#e6f7ff' : '#f6ffed', color: row.status === '在院' ? '#1890ff' : '#52c41a' }}>{row.status}</span>
                </td>
                <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0' }}>
                  <span className="px-2 py-0.5 rounded text-xs" style={gradeColors[row.grade]}>{row.grade}</span>
                </td>
                <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0' }}>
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
