'use client';
const orders = [
  { id: 1, caseNo: '11111111', name: '张三', dept: '骨科', orderTime: '2026-03-01 10:30', orderType: '长期医嘱', content: '布洛芬缓释胶囊 0.3g 口服 bid', doctor: '李主任', status: '已执行' },
  { id: 2, caseNo: '11111111', name: '张三', dept: '骨科', orderTime: '2026-03-01 10:35', orderType: '长期医嘱', content: '0.9%氯化钠注射液 500ml 静脉滴注 qd', doctor: '李主任', status: '已执行' },
  { id: 3, caseNo: '22222222', name: '李四', dept: '内科', orderTime: '2026-03-05 09:00', orderType: '临时医嘱', content: '心电图检查', doctor: '王主任', status: '已执行' },
  { id: 4, caseNo: '22222222', name: '李四', dept: '内科', orderTime: '2026-03-05 09:10', orderType: '长期医嘱', content: '硝苯地平控释片 30mg 口服 qd', doctor: '王主任', status: '已执行' },
];
const statusStyle: Record<string, { bg: string; color: string }> = {
  已执行: { bg: '#f6ffed', color: '#52c41a' },
  待执行: { bg: '#e6f7ff', color: '#1890ff' },
};
export default function OrdersSearchPage() {
  return (
    <div className="rounded-lg" style={{ background: '#fff', border: '1px solid #e8e8e8' }}>
      <div className="p-5 text-center" style={{ borderBottom: '1px solid #f0f0f0' }}>
        <h2 className="text-base font-bold" style={{ color: '#333' }}>住院医嘱查询</h2>
      </div>
      <div className="p-5">
        <div className="grid grid-cols-4 gap-3 mb-4">
          <div><label className="block text-xs mb-1" style={{ color: '#666' }}>病案号</label>
            <input placeholder="请输入" className="w-full text-xs px-2 py-1.5 rounded" style={{ border: '1px solid #d9d9d9' }} /></div>
          <div><label className="block text-xs mb-1" style={{ color: '#666' }}>患者姓名</label>
            <input placeholder="请输入" className="w-full text-xs px-2 py-1.5 rounded" style={{ border: '1px solid #d9d9d9' }} /></div>
          <div><label className="block text-xs mb-1" style={{ color: '#666' }}>医嘱类型</label>
            <select className="w-full text-xs px-2 py-1.5 rounded" style={{ border: '1px solid #d9d9d9' }}>
              <option>全部</option><option>长期医嘱</option><option>临时医嘱</option>
            </select></div>
          <div><label className="block text-xs mb-1" style={{ color: '#666' }}>科室</label>
            <select className="w-full text-xs px-2 py-1.5 rounded" style={{ border: '1px solid #d9d9d9' }}>
              <option>请选择</option><option>骨科</option><option>内科</option>
            </select></div>
        </div>
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div><label className="block text-xs mb-1" style={{ color: '#666' }}>医嘱时间</label>
            <div className="flex gap-1">
              <input placeholder="开始" className="text-xs px-2 py-1.5 rounded flex-1" style={{ border: '1px solid #d9d9d9' }} />
              <input placeholder="结束" className="text-xs px-2 py-1.5 rounded flex-1" style={{ border: '1px solid #d9d9d9' }} />
            </div></div>
          <div className="flex items-end gap-2">
            <button className="text-sm px-4 py-1.5 rounded text-white" style={{ background: '#1890ff' }}>查询</button>
            <button className="text-sm px-4 py-1.5 rounded" style={{ border: '1px solid #d9d9d9', color: '#666' }}>重置</button>
          </div>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr style={{ background: '#fafafa' }}>
              {['序号', '病案号', '患者姓名', '科室', '开嘱时间', '医嘱类型', '医嘱内容', '开嘱医生', '状态'].map(h => (
                <th key={h} className="px-3 py-2 text-left font-medium text-xs" style={{ color: '#666', border: '1px solid #f0f0f0' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {orders.map(row => (
              <tr key={row.id} className="hover:bg-blue-50">
                <td className="px-3 py-2 text-xs" style={{ border: '1px solid #f0f0f0' }}>{row.id}</td>
                <td className="px-3 py-2 text-xs" style={{ border: '1px solid #f0f0f0', color: '#1890ff' }}>{row.caseNo}</td>
                <td className="px-3 py-2 text-xs" style={{ border: '1px solid #f0f0f0' }}>{row.name}</td>
                <td className="px-3 py-2 text-xs" style={{ border: '1px solid #f0f0f0' }}>{row.dept}</td>
                <td className="px-3 py-2 text-xs" style={{ border: '1px solid #f0f0f0' }}>{row.orderTime}</td>
                <td className="px-3 py-2 text-xs" style={{ border: '1px solid #f0f0f0' }}>
                  <span className="px-2 py-0.5 rounded" style={{ background: '#e6f7ff', color: '#1890ff' }}>{row.orderType}</span>
                </td>
                <td className="px-3 py-2 text-xs" style={{ border: '1px solid #f0f0f0' }}>{row.content}</td>
                <td className="px-3 py-2 text-xs" style={{ border: '1px solid #f0f0f0' }}>{row.doctor}</td>
                <td className="px-3 py-2 text-xs" style={{ border: '1px solid #f0f0f0' }}>
                  <span className="px-2 py-0.5 rounded text-xs" style={statusStyle[row.status] ?? { bg: '#f5f5f5', color: '#666' }}>{row.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
