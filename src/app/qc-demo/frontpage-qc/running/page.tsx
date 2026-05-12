'use client';

const records = [
  { id: 1, caseNo: '11111111', name: '张三', dept: '骨科', disDate: '2026-04-10', defects: 5, level: '轻度', status: '待处理' },
  { id: 2, caseNo: '22222222', name: '李四', dept: '内科', disDate: '2026-04-12', defects: 2, level: '轻度', status: '已整改' },
  { id: 3, caseNo: '33333333', name: '王五', dept: '外科', disDate: '2026-04-15', defects: 8, level: '中度', status: '待处理' },
];

const statusStyle: Record<string, { bg: string; color: string }> = {
  待处理: { bg: '#fff2e8', color: '#fa541c' },
  已整改: { bg: '#f6ffed', color: '#52c41a' },
};

export default function RunningFrontPage() {
  return (
    <div className="rounded-lg" style={{ background: '#fff', border: '1px solid #e8e8e8' }}>
      <div className="p-4" style={{ borderBottom: '1px solid #f0f0f0' }}>
        <div className="grid grid-cols-3 gap-4 mb-3">
          <div>
            <label className="block text-xs mb-1" style={{ color: '#666' }}>质控时间</label>
            <div className="flex gap-2">
              <input type="text" defaultValue="2026年04月01日" className="text-xs px-2 py-1.5 rounded flex-1" style={{ border: '1px solid #d9d9d9' }} />
              <input type="text" defaultValue="2026年04月19日" className="text-xs px-2 py-1.5 rounded flex-1" style={{ border: '1px solid #d9d9d9' }} />
            </div>
          </div>
          <div>
            <label className="block text-xs mb-1" style={{ color: '#666' }}>出院时间</label>
            <div className="flex gap-2">
              <input type="text" placeholder="出院开始时间" className="text-xs px-2 py-1.5 rounded flex-1" style={{ border: '1px solid #d9d9d9' }} />
              <input type="text" placeholder="出院结束时间" className="text-xs px-2 py-1.5 rounded flex-1" style={{ border: '1px solid #d9d9d9' }} />
            </div>
          </div>
          <div>
            <label className="block text-xs mb-1" style={{ color: '#666' }}>入院时间</label>
            <div className="flex gap-2">
              <input type="text" placeholder="入院开始时间" className="text-xs px-2 py-1.5 rounded flex-1" style={{ border: '1px solid #d9d9d9' }} />
              <input type="text" placeholder="入院结束时间" className="text-xs px-2 py-1.5 rounded flex-1" style={{ border: '1px solid #d9d9d9' }} />
            </div>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4 mb-3">
          <div>
            <label className="block text-xs mb-1" style={{ color: '#666' }}>出院科室</label>
            <select className="w-full text-xs px-2 py-1.5 rounded" style={{ border: '1px solid #d9d9d9' }}>
              <option>请选择</option><option>骨科</option><option>内科</option>
            </select>
          </div>
          <div>
            <label className="block text-xs mb-1" style={{ color: '#666' }}>缺陷描述</label>
            <input type="text" placeholder="请输入" className="w-full text-xs px-2 py-1.5 rounded" style={{ border: '1px solid #d9d9d9' }} />
          </div>
          <div>
            <label className="block text-xs mb-1" style={{ color: '#666' }}>缺陷分级</label>
            <select className="w-full text-xs px-2 py-1.5 rounded" style={{ border: '1px solid #d9d9d9' }}>
              <option>请选择</option><option>轻度</option><option>中度</option><option>重度</option>
            </select>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4 mb-3">
          <div>
            <label className="block text-xs mb-1" style={{ color: '#666' }}>缺陷归类</label>
            <select className="w-full text-xs px-2 py-1.5 rounded" style={{ border: '1px solid #d9d9d9' }}>
              <option>请选择</option>
            </select>
          </div>
          <div>
            <label className="block text-xs mb-1" style={{ color: '#666' }}>缺陷字段</label>
            <input type="text" placeholder="请输入" className="w-full text-xs px-2 py-1.5 rounded" style={{ border: '1px solid #d9d9d9' }} />
          </div>
          <div>
            <label className="block text-xs mb-1" style={{ color: '#666' }}>住院号码</label>
            <input type="text" placeholder="请输入" className="w-full text-xs px-2 py-1.5 rounded" style={{ border: '1px solid #d9d9d9' }} />
          </div>
        </div>
        <div className="flex justify-end gap-2">
          <button className="text-sm px-4 py-1.5 rounded text-white" style={{ background: '#1890ff' }}>查询</button>
          <button className="text-sm px-4 py-1.5 rounded" style={{ border: '1px solid #d9d9d9', color: '#666' }}>重置</button>
        </div>
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm" style={{ color: '#666' }}>共找到 <span style={{ color: '#ff4d4f' }}>3</span> 条结果</span>
          <button className="text-sm px-3 py-1 rounded text-white flex items-center gap-1" style={{ background: '#1890ff' }}>↓ 导出数据</button>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr style={{ background: '#fafafa' }}>
              {['序号', '住院号', '患者姓名', '出院科室', '出院日期', '缺陷数量', '缺陷级别', '处理状态', '操作'].map((h) => (
                <th key={h} className="px-3 py-2 text-left font-medium" style={{ color: '#666', border: '1px solid #f0f0f0' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {records.map((row) => (
              <tr key={row.id}>
                <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0', color: '#333' }}>{row.id}</td>
                <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0', color: '#1890ff' }}>{row.caseNo}</td>
                <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0', color: '#333' }}>{row.name}</td>
                <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0', color: '#333' }}>{row.dept}</td>
                <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0', color: '#333' }}>{row.disDate}</td>
                <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0', color: '#ff4d4f', fontWeight: 600 }}>{row.defects}</td>
                <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0', color: row.level === '中度' ? '#fa8c16' : '#faad14' }}>{row.level}</td>
                <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0' }}>
                  <span className="px-2 py-0.5 rounded text-xs" style={statusStyle[row.status]}>{row.status}</span>
                </td>
                <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0' }}>
                  <button className="text-xs mr-2" style={{ color: '#1890ff' }}>查看</button>
                  <button className="text-xs" style={{ color: '#fa541c' }}>整改</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
