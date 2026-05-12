'use client';

const records = [
  { id: 1, caseNo: '20260218001', name: '张三', dept: '骨科', disDate: '2026-02-18', coder: '王编码', icdMain: 'M51.1', diag: '腰椎间盘变性', status: '已编目' },
  { id: 2, caseNo: '20260220002', name: '李四', dept: '内科', disDate: '2026-02-20', coder: '李编码', icdMain: 'I10', diag: '高血压病', status: '质控中' },
  { id: 3, caseNo: '20260225003', name: '王五', dept: '外科', disDate: '2026-02-25', coder: '张编码', icdMain: 'K35.8', diag: '阑尾炎', status: '已编目' },
];

export default function CatalogFrontPage() {
  return (
    <div className="rounded-lg" style={{ background: '#fff', border: '1px solid #e8e8e8' }}>
      <div className="p-4" style={{ borderBottom: '1px solid #f0f0f0' }}>
        <div className="grid grid-cols-4 gap-4 mb-3">
          <div>
            <label className="block text-xs mb-1" style={{ color: '#666' }}>出院日期</label>
            <div className="flex gap-1">
              <input type="text" placeholder="开始日期" className="text-xs px-2 py-1.5 rounded flex-1" style={{ border: '1px solid #d9d9d9' }} />
              <input type="text" placeholder="结束日期" className="text-xs px-2 py-1.5 rounded flex-1" style={{ border: '1px solid #d9d9d9' }} />
            </div>
          </div>
          <div>
            <label className="block text-xs mb-1" style={{ color: '#666' }}>科室</label>
            <select className="w-full text-xs px-2 py-1.5 rounded" style={{ border: '1px solid #d9d9d9' }}>
              <option>请选择</option><option>骨科</option><option>内科</option>
            </select>
          </div>
          <div>
            <label className="block text-xs mb-1" style={{ color: '#666' }}>编码员</label>
            <select className="w-full text-xs px-2 py-1.5 rounded" style={{ border: '1px solid #d9d9d9' }}>
              <option>请选择</option>
            </select>
          </div>
          <div>
            <label className="block text-xs mb-1" style={{ color: '#666' }}>编目状态</label>
            <select className="w-full text-xs px-2 py-1.5 rounded" style={{ border: '1px solid #d9d9d9' }}>
              <option>全部</option><option>已编目</option><option>质控中</option><option>待编目</option>
            </select>
          </div>
        </div>
        <div className="flex justify-end gap-2">
          <button className="text-sm px-4 py-1.5 rounded text-white" style={{ background: '#1890ff' }}>查询</button>
          <button className="text-sm px-4 py-1.5 rounded" style={{ border: '1px solid #d9d9d9', color: '#666' }}>重置</button>
        </div>
      </div>
      <div className="p-4">
        <table className="w-full text-sm">
          <thead>
            <tr style={{ background: '#fafafa' }}>
              {['序号', '病案号', '患者姓名', '科室', '出院日期', '编码员', '主要ICD编码', '主要诊断', '编目状态', '操作'].map((h) => (
                <th key={h} className="px-3 py-2 text-left font-medium" style={{ color: '#666', border: '1px solid #f0f0f0' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {records.map((row) => (
              <tr key={row.id}>
                <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0' }}>{row.id}</td>
                <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0', color: '#1890ff' }}>{row.caseNo}</td>
                <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0' }}>{row.name}</td>
                <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0' }}>{row.dept}</td>
                <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0' }}>{row.disDate}</td>
                <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0' }}>{row.coder}</td>
                <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0', color: '#722ed1' }}>{row.icdMain}</td>
                <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0' }}>{row.diag}</td>
                <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0' }}>
                  <span className="px-2 py-0.5 rounded text-xs" style={{ background: row.status === '已编目' ? '#f6ffed' : '#e6f7ff', color: row.status === '已编目' ? '#52c41a' : '#1890ff' }}>{row.status}</span>
                </td>
                <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0' }}>
                  <button className="text-xs" style={{ color: '#1890ff' }}>查看</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
