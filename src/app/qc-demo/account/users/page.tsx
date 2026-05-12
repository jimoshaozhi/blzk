'use client';
import { useState } from 'react';

const users = [
  { id: 1, jobNo: 'admin', name: '超级管理员', dept: '医务处', role: '超管', phone: '', note: '', updateTime: '2026-04-19 10:22:47' },
  { id: 2, jobNo: '01', name: '超级管理员111', dept: '医务处', role: '超管', phone: '', note: '', updateTime: '2025-06-19 13:12:57' },
  { id: 3, jobNo: 'doctor001', name: '张医生', dept: '骨科', role: '质控医师', phone: '13800138001', note: '', updateTime: '2026-01-15 09:00:00' },
  { id: 4, jobNo: 'doctor002', name: '李医生', dept: '内科', role: '普通医师', phone: '13800138002', note: '', updateTime: '2026-01-16 10:30:00' },
  { id: 5, jobNo: 'qc001', name: '王质控', dept: '质控科', role: '质控专员', phone: '13900139001', note: '兼职编码', updateTime: '2026-02-01 08:00:00' },
];

export default function UsersPage() {
  const [showAdd, setShowAdd] = useState(false);
  return (
    <div className="rounded-lg" style={{ background: '#fff', border: '1px solid #e8e8e8' }}>
      <div className="p-4" style={{ borderBottom: '1px solid #f0f0f0' }}>
        <div className="grid grid-cols-4 gap-3">
          <div>
            <label className="block text-xs mb-1" style={{ color: '#666' }}>工号</label>
            <div className="flex gap-2">
              <input type="text" placeholder="请输入工号" className="flex-1 text-xs px-2 py-1.5 rounded" style={{ border: '1px solid #d9d9d9' }} />
              <input type="text" placeholder="请输入姓名" className="flex-1 text-xs px-2 py-1.5 rounded" style={{ border: '1px solid #d9d9d9' }} />
            </div>
          </div>
          <div>
            <label className="block text-xs mb-1" style={{ color: '#666' }}>科室</label>
            <select className="w-full text-xs px-2 py-1.5 rounded" style={{ border: '1px solid #d9d9d9' }}>
              <option>请选择科室</option><option>骨科</option><option>内科</option><option>质控科</option>
            </select>
          </div>
          <div>
            <label className="block text-xs mb-1" style={{ color: '#666' }}>更新时间</label>
            <div className="flex gap-1">
              <input type="text" placeholder="📅 开始日期" className="flex-1 text-xs px-2 py-1.5 rounded" style={{ border: '1px solid #d9d9d9' }} />
              <input type="text" placeholder="📅 结束日期" className="flex-1 text-xs px-2 py-1.5 rounded" style={{ border: '1px solid #d9d9d9' }} />
            </div>
          </div>
          <div className="flex items-end gap-2">
            <button className="text-sm px-4 py-1.5 rounded text-white" style={{ background: '#1890ff' }}>查询</button>
            <button className="text-sm px-4 py-1.5 rounded" style={{ border: '1px solid #d9d9d9', color: '#666' }}>↺ 重置</button>
          </div>
        </div>
      </div>
      <div className="p-4">
        <div className="flex justify-end mb-3">
          <button onClick={() => setShowAdd(true)} className="text-sm px-4 py-1.5 rounded text-white flex items-center gap-1" style={{ background: '#1890ff' }}>
            + 新增
          </button>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr style={{ background: '#fafafa' }}>
              {['序号', '工号', '姓名', '科室名称', '角色名称', '手机号', '备注', '更新时间', '操作'].map((h) => (
                <th key={h} className="px-3 py-2 text-left font-medium" style={{ color: '#666', border: '1px solid #f0f0f0' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {users.map((row) => (
              <tr key={row.id} className="hover:bg-blue-50">
                <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0' }}>{row.id}</td>
                <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0', color: '#1890ff' }}>{row.jobNo}</td>
                <td className="px-3 py-2 text-center" style={{ border: '1px solid #f0f0f0' }}>{row.name}</td>
                <td className="px-3 py-2 text-center" style={{ border: '1px solid #f0f0f0' }}>{row.dept}</td>
                <td className="px-3 py-2 text-center" style={{ border: '1px solid #f0f0f0' }}>{row.role}</td>
                <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0' }}>{row.phone}</td>
                <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0' }}>{row.note}</td>
                <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0', color: '#999' }}>{row.updateTime}</td>
                <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0' }}>
                  <div className="flex gap-1">
                    <button className="w-7 h-7 rounded-full bg-red-100 flex items-center justify-center text-xs" style={{ color: '#ff4d4f' }}>🗑</button>
                    <button className="w-7 h-7 rounded-full bg-blue-100 flex items-center justify-center text-xs" style={{ color: '#1890ff' }}>✏</button>
                    <button className="w-7 h-7 rounded-full bg-orange-100 flex items-center justify-center text-xs" style={{ color: '#fa8c16' }}>🔑</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
