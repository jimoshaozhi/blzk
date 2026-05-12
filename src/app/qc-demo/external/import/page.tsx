'use client';
import { useState } from 'react';

const batches = [
  { id: 1, fileName: '2026年3月病案首页数据.xlsx', fileSize: '2.4 MB', importTime: '2026-04-01 09:15:00', totalRows: 1248, successRows: 1230, failRows: 18, status: '导入完成', operator: '超级管理员' },
  { id: 2, fileName: '2026年2月病案首页数据.xlsx', fileSize: '1.9 MB', importTime: '2026-03-02 10:30:00', totalRows: 987, successRows: 987, failRows: 0, status: '导入完成', operator: '超级管理员' },
  { id: 3, fileName: '2026年1月病案首页数据.xlsx', fileSize: '2.1 MB', importTime: '2026-02-01 08:45:00', totalRows: 1056, successRows: 1040, failRows: 16, status: '导入完成', operator: '超级管理员' },
  { id: 4, fileName: '2025年12月病案首页数据.xlsx', fileSize: '2.3 MB', importTime: '2026-01-03 14:20:00', totalRows: 1124, successRows: 1124, failRows: 0, status: '导入完成', operator: '超级管理员' },
];

const statusStyle: Record<string, { bg: string; color: string }> = {
  导入完成: { bg: '#f6ffed', color: '#52c41a' },
  导入中: { bg: '#e6f7ff', color: '#1890ff' },
  导入失败: { bg: '#fff2e8', color: '#fa541c' },
};

export default function ExternalImportPage() {
  const [dragging, setDragging] = useState(false);

  return (
    <div className="space-y-4">
      {/* Upload Area */}
      <div
        className="rounded-lg p-8 flex flex-col items-center justify-center cursor-pointer transition-colors"
        style={{
          background: dragging ? '#e6f7ff' : '#fafafa',
          border: `2px dashed ${dragging ? '#1890ff' : '#d9d9d9'}`,
        }}
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={() => setDragging(false)}
      >
        <div className="text-4xl mb-3">📤</div>
        <div className="text-sm font-medium mb-1" style={{ color: '#333' }}>点击或拖拽文件到此区域上传</div>
        <div className="text-xs mb-4" style={{ color: '#999' }}>支持 .xlsx、.xls、.csv 格式，单次最大支持 50MB</div>
        <div className="flex gap-3">
          <button className="text-sm px-5 py-2 rounded text-white" style={{ background: '#1890ff' }}>选择文件</button>
          <button className="text-sm px-5 py-2 rounded" style={{ border: '1px solid #d9d9d9', color: '#666' }}>下载模板</button>
        </div>
      </div>

      {/* Import History */}
      <div className="rounded-lg" style={{ background: '#fff', border: '1px solid #e8e8e8' }}>
        <div className="p-4 flex items-center justify-between" style={{ borderBottom: '1px solid #f0f0f0' }}>
          <h3 className="text-sm font-semibold" style={{ color: '#333' }}>导入记录</h3>
          <div className="flex gap-2">
            <select className="text-xs px-2 py-1.5 rounded" style={{ border: '1px solid #d9d9d9' }}>
              <option>全部状态</option>
              <option>导入完成</option>
              <option>导入失败</option>
            </select>
            <button className="text-xs px-3 py-1.5 rounded" style={{ border: '1px solid #d9d9d9', color: '#666' }}>刷新</button>
          </div>
        </div>
        <div className="p-4">
          <div className="grid grid-cols-4 gap-3 mb-4">
            {[
              { label: '累计导入批次', val: 4, color: '#1890ff' },
              { label: '累计导入记录', val: '4,415', color: '#722ed1' },
              { label: '导入成功', val: '4,381', color: '#52c41a' },
              { label: '导入失败', val: 34, color: '#ff4d4f' },
            ].map(k => (
              <div key={k.label} className="rounded-lg p-3 text-center" style={{ border: '1px solid #f0f0f0' }}>
                <div className="text-xs mb-1" style={{ color: '#999' }}>{k.label}</div>
                <div className="text-xl font-bold" style={{ color: k.color }}>{k.val}</div>
              </div>
            ))}
          </div>
          <table className="w-full text-sm">
            <thead>
              <tr style={{ background: '#fafafa' }}>
                {['序号', '文件名', '文件大小', '导入时间', '总行数', '成功', '失败', '状态', '操作人', '操作'].map(h => (
                  <th key={h} className="px-3 py-2 text-left font-medium text-xs" style={{ color: '#666', border: '1px solid #f0f0f0' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {batches.map(row => (
                <tr key={row.id} className="hover:bg-blue-50">
                  <td className="px-3 py-2 text-xs" style={{ border: '1px solid #f0f0f0' }}>{row.id}</td>
                  <td className="px-3 py-2 text-xs" style={{ border: '1px solid #f0f0f0', color: '#1890ff' }}>{row.fileName}</td>
                  <td className="px-3 py-2 text-xs" style={{ border: '1px solid #f0f0f0' }}>{row.fileSize}</td>
                  <td className="px-3 py-2 text-xs" style={{ border: '1px solid #f0f0f0' }}>{row.importTime}</td>
                  <td className="px-3 py-2 text-xs" style={{ border: '1px solid #f0f0f0' }}>{row.totalRows.toLocaleString()}</td>
                  <td className="px-3 py-2 text-xs" style={{ border: '1px solid #f0f0f0', color: '#52c41a', fontWeight: 600 }}>{row.successRows.toLocaleString()}</td>
                  <td className="px-3 py-2 text-xs" style={{ border: '1px solid #f0f0f0', color: row.failRows > 0 ? '#ff4d4f' : '#999', fontWeight: row.failRows > 0 ? 600 : 400 }}>{row.failRows}</td>
                  <td className="px-3 py-2 text-xs" style={{ border: '1px solid #f0f0f0' }}>
                    <span className="px-2 py-0.5 rounded text-xs" style={statusStyle[row.status]}>{row.status}</span>
                  </td>
                  <td className="px-3 py-2 text-xs" style={{ border: '1px solid #f0f0f0' }}>{row.operator}</td>
                  <td className="px-3 py-2 text-xs" style={{ border: '1px solid #f0f0f0' }}>
                    <button className="text-xs mr-2" style={{ color: '#1890ff' }}>详情</button>
                    {row.failRows > 0 && <button className="text-xs mr-2" style={{ color: '#faad14' }}>查看失败</button>}
                    <button className="text-xs" style={{ color: '#ff4d4f' }}>删除</button>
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
