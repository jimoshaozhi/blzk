'use client';

const records = [
  { id: 1, caseNo: '11111111', name: '张三', dept: '骨科', ward: '骨科病区', admDate: '2026-03-01 10:00:00', days: 1, totalFee: '100.00', status: '在院' },
  { id: 2, caseNo: '22222222', name: '李四', dept: '内科', ward: '内科病区', admDate: '2026-03-05 08:30:00', days: 5, totalFee: '3520.00', status: '在院' },
  { id: 3, caseNo: '33333333', name: '王五', dept: '外科', ward: '外科病区', admDate: '2026-02-28 14:20:00', days: 19, totalFee: '12800.00', status: '出院' },
  { id: 4, caseNo: '44444444', name: '赵六', dept: '妇科', ward: '妇科病区', admDate: '2026-03-10 09:00:00', days: 9, totalFee: '5600.00', status: '在院' },
];

export default function ExpertQcPage() {
  return (
    <div className="rounded-lg" style={{ background: '#fff', border: '1px solid #e8e8e8' }}>
      <div className="p-4" style={{ borderBottom: '1px solid #f0f0f0' }}>
        <div className="flex gap-2 mb-3">
          {['全部', '出院', '在院'].map((t, i) => (
            <button key={t} className="px-4 py-1.5 rounded text-sm" style={{ background: i === 0 ? '#1890ff' : '#f5f5f5', color: i === 0 ? '#fff' : '#666' }}>{t}</button>
          ))}
          <div className="ml-auto text-sm" style={{ color: '#1890ff', cursor: 'pointer' }}>★ 常用查询条件</div>
        </div>
        <div className="grid grid-cols-4 gap-3">
          <div>
            <label className="block text-xs mb-1" style={{ color: '#666' }}>出院日期</label>
            <div className="flex gap-1">
              <input type="text" placeholder="📅" className="text-xs px-2 py-1.5 rounded flex-1" style={{ border: '1px solid #d9d9d9' }} />
              <input type="text" placeholder="📅" className="text-xs px-2 py-1.5 rounded flex-1" style={{ border: '1px solid #d9d9d9' }} />
            </div>
          </div>
          <div>
            <label className="block text-xs mb-1" style={{ color: '#666' }}>出院科室</label>
            <select className="w-full text-xs px-2 py-1.5 rounded" style={{ border: '1px solid #d9d9d9' }}>
              <option>请选择</option>
            </select>
          </div>
          <div>
            <label className="block text-xs mb-1" style={{ color: '#666' }}>出院病区</label>
            <select className="w-full text-xs px-2 py-1.5 rounded" style={{ border: '1px solid #d9d9d9' }}>
              <option>请选择</option>
            </select>
          </div>
          <div>
            <label className="block text-xs mb-1" style={{ color: '#666' }}>医嘱名称</label>
            <input type="text" placeholder="请输入" className="w-full text-xs px-2 py-1.5 rounded" style={{ border: '1px solid #d9d9d9' }} />
          </div>
        </div>
        <div className="grid grid-cols-4 gap-3 mt-3">
          <div>
            <label className="block text-xs mb-1" style={{ color: '#666' }}>费用名称</label>
            <input type="text" placeholder="请输入" className="w-full text-xs px-2 py-1.5 rounded" style={{ border: '1px solid #d9d9d9' }} />
          </div>
          <div>
            <label className="block text-xs mb-1" style={{ color: '#666' }}>病案号</label>
            <input type="text" placeholder="请输入" className="w-full text-xs px-2 py-1.5 rounded" style={{ border: '1px solid #d9d9d9' }} />
          </div>
          <div className="flex items-end gap-2 col-span-2">
            <button className="text-sm px-4 py-1.5 rounded" style={{ border: '1px solid #faad14', color: '#faad14' }}>☆ 收藏</button>
            <button className="text-sm px-4 py-1.5 rounded text-white" style={{ background: '#1890ff' }}>查询</button>
            <button className="text-sm px-4 py-1.5 rounded" style={{ border: '1px solid #d9d9d9', color: '#666' }}>重置</button>
          </div>
        </div>
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm" style={{ color: '#666' }}>共 <span style={{ color: '#1890ff' }}>4</span> 条记录 第1/1页</span>
          <button className="text-sm px-3 py-1 rounded text-white" style={{ background: '#1890ff' }}>全屏显示</button>
        </div>
        {/* Split view like original */}
        <div className="flex gap-4">
          {/* Left list */}
          <div style={{ width: 320 }}>
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: '#fafafa' }}>
                  {['序号', '病案号', '患者姓名', '入院时间'].map((h) => (
                    <th key={h} className="px-2 py-2 text-left font-medium text-xs" style={{ color: '#666', border: '1px solid #f0f0f0' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {records.map((row) => (
                  <tr key={row.id} className={row.id === 1 ? 'bg-blue-50' : 'hover:bg-gray-50'}>
                    <td className="px-2 py-2 text-xs" style={{ border: '1px solid #f0f0f0' }}>{row.id}</td>
                    <td className="px-2 py-2 text-xs" style={{ border: '1px solid #f0f0f0', color: '#1890ff' }}>{row.caseNo}</td>
                    <td className="px-2 py-2 text-xs" style={{ border: '1px solid #f0f0f0' }}>{row.name}</td>
                    <td className="px-2 py-2 text-xs" style={{ border: '1px solid #f0f0f0' }}>{row.admDate.split(' ')[0]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {/* Right detail */}
          <div className="flex-1 rounded-lg p-4" style={{ border: '1px solid #f0f0f0', background: '#fafafa' }}>
            <div className="grid grid-cols-3 gap-3 mb-4">
              <div><span className="text-xs" style={{ color: '#999' }}>病案号：</span><span className="text-xs font-medium" style={{ color: '#1890ff' }}>11111111</span></div>
              <div><span className="text-xs" style={{ color: '#999' }}>床号：</span><span className="text-xs">12-16</span></div>
              <div><span className="text-xs" style={{ color: '#999' }}>管床医师：</span><span className="text-xs">韩立</span></div>
              <div><span className="text-xs" style={{ color: '#999' }}>住院天数：</span><span className="text-xs">1</span></div>
              <div><span className="text-xs" style={{ color: '#999' }}>总费用：</span><span className="text-xs">100.00</span></div>
            </div>
            <div className="rounded p-3" style={{ background: '#fff', border: '1px solid #e8e8e8' }}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium" style={{ color: '#333' }}>病案首页 (1)</span>
                <span className="text-xs" style={{ color: '#999' }}>▼</span>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="px-2 py-0.5 rounded text-xs" style={{ background: '#fff2e8', color: '#fa541c' }}>首页填写不规范</span>
                <span className="px-2 py-0.5 rounded text-xs" style={{ background: '#fff2e8', color: '#fa541c' }}>ICD编码错误</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
