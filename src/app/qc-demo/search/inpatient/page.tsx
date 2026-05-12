'use client';
const fields = [
  { label: '入院日期', type: 'daterange' }, { label: '出院日期', type: 'daterange' },
  { label: '科室', type: 'select', opts: ['请选择', '骨科', '内科', '外科'] },
  { label: '患者姓名', type: 'input' }, { label: '病案号', type: 'input' },
];
const rows = [
  { id: 1, caseNo: '20260301001', name: '张三', dept: '骨科', admDate: '2026-03-01', disDate: '2026-03-18', days: 18, diag: '腰椎间盘突出', doctor: '李主任' },
  { id: 2, caseNo: '20260305002', name: '李四', dept: '内科', admDate: '2026-03-05', disDate: '2026-03-19', days: 14, diag: '高血压病3级', doctor: '王主任' },
  { id: 3, caseNo: '20260310003', name: '王五', dept: '外科', admDate: '2026-03-10', disDate: '2026-03-19', days: 9, diag: '急性阑尾炎', doctor: '张主任' },
];
export default function InpatientSearchPage() {
  return (
    <div className="rounded-lg" style={{ background: '#fff', border: '1px solid #e8e8e8' }}>
      <div className="p-5 text-center" style={{ borderBottom: '1px solid #f0f0f0' }}>
        <h2 className="text-base font-bold" style={{ color: '#333' }}>住院病历查询</h2>
      </div>
      <div className="p-5">
        <div className="grid grid-cols-3 gap-4 mb-4">
          {fields.map((f) => (
            <div key={f.label}>
              <label className="block text-sm mb-1" style={{ color: '#666' }}>{f.label}</label>
              {f.type === 'daterange' ? (
                <div className="flex gap-1">
                  <input placeholder="开始" className="text-xs px-2 py-1.5 rounded flex-1" style={{ border: '1px solid #d9d9d9' }} />
                  <input placeholder="结束" className="text-xs px-2 py-1.5 rounded flex-1" style={{ border: '1px solid #d9d9d9' }} />
                </div>
              ) : f.type === 'select' ? (
                <select className="w-full text-xs px-2 py-1.5 rounded" style={{ border: '1px solid #d9d9d9' }}>
                  {f.opts?.map(o => <option key={o}>{o}</option>)}
                </select>
              ) : (
                <input placeholder="请输入" className="w-full text-xs px-2 py-1.5 rounded" style={{ border: '1px solid #d9d9d9' }} />
              )}
            </div>
          ))}
          <div className="flex items-end gap-2">
            <button className="text-sm px-4 py-1.5 rounded text-white" style={{ background: '#1890ff' }}>查询</button>
            <button className="text-sm px-4 py-1.5 rounded" style={{ border: '1px solid #d9d9d9', color: '#666' }}>重置</button>
          </div>
        </div>
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm" style={{ color: '#666' }}>共 <span style={{ color: '#1890ff' }}>3</span> 条记录</span>
          <button className="text-sm px-3 py-1 rounded text-white" style={{ background: '#1890ff' }}>↓ 导出数据</button>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr style={{ background: '#fafafa' }}>
              {['序号', '病案号', '患者姓名', '科室', '入院日期', '出院日期', '住院天数', '主要诊断', '主治医师', '操作'].map(h => (
                <th key={h} className="px-3 py-2 text-left font-medium text-xs" style={{ color: '#666', border: '1px solid #f0f0f0' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(row => (
              <tr key={row.id} className="hover:bg-blue-50">
                <td className="px-3 py-2 text-xs" style={{ border: '1px solid #f0f0f0' }}>{row.id}</td>
                <td className="px-3 py-2 text-xs" style={{ border: '1px solid #f0f0f0', color: '#1890ff' }}>{row.caseNo}</td>
                <td className="px-3 py-2 text-xs" style={{ border: '1px solid #f0f0f0' }}>{row.name}</td>
                <td className="px-3 py-2 text-xs" style={{ border: '1px solid #f0f0f0' }}>{row.dept}</td>
                <td className="px-3 py-2 text-xs" style={{ border: '1px solid #f0f0f0' }}>{row.admDate}</td>
                <td className="px-3 py-2 text-xs" style={{ border: '1px solid #f0f0f0' }}>{row.disDate}</td>
                <td className="px-3 py-2 text-xs" style={{ border: '1px solid #f0f0f0' }}>{row.days}</td>
                <td className="px-3 py-2 text-xs" style={{ border: '1px solid #f0f0f0' }}>{row.diag}</td>
                <td className="px-3 py-2 text-xs" style={{ border: '1px solid #f0f0f0' }}>{row.doctor}</td>
                <td className="px-3 py-2 text-xs" style={{ border: '1px solid #f0f0f0' }}>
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
