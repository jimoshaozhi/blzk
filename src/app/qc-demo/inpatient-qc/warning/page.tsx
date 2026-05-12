'use client';
import { useState } from 'react';

const warningData = [
  { id: 1, caseNo: '11111111', name: '张三', dept: '骨科', admDate: '2026-03-01', type: '入院记录超时', level: '橙色', status: '未处理' },
  { id: 2, caseNo: '22222222', name: '李四', dept: '内科', admDate: '2026-03-05', type: '病程记录缺失', level: '红色', status: '已处理' },
  { id: 3, caseNo: '33333333', name: '王五', dept: '外科', admDate: '2026-03-10', type: '知情同意书未签', level: '红色', status: '未处理' },
  { id: 4, caseNo: '44444444', name: '赵六', dept: '妇科', admDate: '2026-03-12', type: '首页填写不规范', level: '黄色', status: '已处理' },
  { id: 5, caseNo: '55555555', name: '孙七', dept: '儿科', admDate: '2026-03-15', type: '出院小结超时', level: '橙色', status: '未处理' },
];

const levelColors: Record<string, string> = { 红色: '#ff4d4f', 橙色: '#fa8c16', 黄色: '#faad14' };
const statusColors: Record<string, { bg: string; color: string }> = {
  未处理: { bg: '#fff2e8', color: '#fa541c' },
  已处理: { bg: '#f6ffed', color: '#52c41a' },
};

export default function WarningPage() {
  const [status, setStatus] = useState('全部');
  return (
    <div className="rounded-lg" style={{ background: '#fff', border: '1px solid #e8e8e8' }}>
      <div className="p-4 flex items-center gap-3 flex-wrap" style={{ borderBottom: '1px solid #f0f0f0' }}>
        <div className="flex items-center gap-2">
          <label className="text-sm" style={{ color: '#666' }}>处理状态</label>
          <select value={status} onChange={(e) => setStatus(e.target.value)} className="text-sm px-2 py-1 rounded" style={{ border: '1px solid #d9d9d9' }}>
            {['全部', '未处理', '已处理'].map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
        <div className="flex items-center gap-2">
          <label className="text-sm" style={{ color: '#666' }}>预警等级</label>
          <select className="text-sm px-2 py-1 rounded" style={{ border: '1px solid #d9d9d9' }}>
            <option>全部</option><option>红色</option><option>橙色</option><option>黄色</option>
          </select>
        </div>
        <div className="flex items-center gap-2">
          <label className="text-sm" style={{ color: '#666' }}>科室</label>
          <select className="text-sm px-2 py-1 rounded" style={{ border: '1px solid #d9d9d9' }}>
            <option>请选择</option><option>骨科</option><option>内科</option><option>外科</option>
          </select>
        </div>
        <button className="text-sm px-4 py-1.5 rounded text-white" style={{ background: '#1890ff' }}>查询</button>
        <button className="text-sm px-4 py-1.5 rounded" style={{ border: '1px solid #d9d9d9', color: '#666' }}>重置</button>
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm" style={{ color: '#666' }}>共找到 <span style={{ color: '#1890ff' }}>5</span> 条结果</span>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr style={{ background: '#fafafa' }}>
              {['序号', '病案号', '患者姓名', '科室', '入院日期', '预警类型', '预警等级', '状态', '操作'].map((h) => (
                <th key={h} className="px-3 py-2 text-left font-medium" style={{ color: '#666', border: '1px solid #f0f0f0' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {warningData.map((row) => (
              <tr key={row.id}>
                <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0', color: '#333' }}>{row.id}</td>
                <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0', color: '#1890ff' }}>{row.caseNo}</td>
                <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0', color: '#333' }}>{row.name}</td>
                <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0', color: '#333' }}>{row.dept}</td>
                <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0', color: '#333' }}>{row.admDate}</td>
                <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0', color: '#333' }}>{row.type}</td>
                <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0' }}>
                  <span className="flex items-center gap-1 text-xs font-medium" style={{ color: levelColors[row.level] }}>
                    <span className="w-2 h-2 rounded-full" style={{ background: levelColors[row.level] }} />
                    {row.level}
                  </span>
                </td>
                <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0' }}>
                  <span className="px-2 py-0.5 rounded text-xs" style={statusColors[row.status]}>{row.status}</span>
                </td>
                <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0' }}>
                  <button className="text-xs" style={{ color: '#1890ff' }}>处理</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
