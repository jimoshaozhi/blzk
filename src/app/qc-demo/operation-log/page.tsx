'use client';
const logs = [
  { id: 1, user: 'admin', action: '登录系统', module: '系统', ip: '192.168.1.100', time: '2026-04-19 10:22:47', result: '成功' },
  { id: 2, user: 'admin', action: '查询病历列表', module: '住院病历质控', ip: '192.168.1.100', time: '2026-04-19 10:23:15', result: '成功' },
  { id: 3, user: 'admin', action: '导出质控报表', module: '住院病历质控', ip: '192.168.1.100', time: '2026-04-19 10:25:00', result: '成功' },
  { id: 4, user: '01', action: '修改用户信息', module: '账号权限管理', ip: '192.168.1.101', time: '2026-04-18 15:30:22', result: '成功' },
  { id: 5, user: 'doctor001', action: '查看病历详情', module: '院内搜索引擎', ip: '192.168.1.102', time: '2026-04-18 14:15:08', result: '成功' },
  { id: 6, user: 'qc001', action: '提交质控结果', module: '专家质控', ip: '192.168.1.103', time: '2026-04-18 11:40:55', result: '成功' },
];
export default function OperationLogPage() {
  return (
    <div className="rounded-lg" style={{ background: '#fff', border: '1px solid #e8e8e8' }}>
      <div className="p-4" style={{ borderBottom: '1px solid #f0f0f0' }}>
        <div className="grid grid-cols-4 gap-3">
          <div><label className="block text-xs mb-1" style={{ color: '#666' }}>操作用户</label>
            <input placeholder="请输入" className="w-full text-xs px-2 py-1.5 rounded" style={{ border: '1px solid #d9d9d9' }} /></div>
          <div><label className="block text-xs mb-1" style={{ color: '#666' }}>操作模块</label>
            <select className="w-full text-xs px-2 py-1.5 rounded" style={{ border: '1px solid #d9d9d9' }}>
              <option>全部</option><option>系统</option><option>住院病历质控</option><option>专家质控</option>
            </select></div>
          <div><label className="block text-xs mb-1" style={{ color: '#666' }}>操作时间</label>
            <div className="flex gap-1">
              <input placeholder="开始" className="text-xs px-2 py-1.5 rounded flex-1" style={{ border: '1px solid #d9d9d9' }} />
              <input placeholder="结束" className="text-xs px-2 py-1.5 rounded flex-1" style={{ border: '1px solid #d9d9d9' }} />
            </div></div>
          <div className="flex items-end gap-2">
            <button className="text-sm px-4 py-1.5 rounded text-white" style={{ background: '#1890ff' }}>查询</button>
            <button className="text-sm px-4 py-1.5 rounded" style={{ border: '1px solid #d9d9d9', color: '#666' }}>重置</button>
          </div>
        </div>
      </div>
      <div className="p-4">
        <table className="w-full text-sm">
          <thead>
            <tr style={{ background: '#fafafa' }}>
              {['序号', '操作用户', '操作行为', '操作模块', 'IP地址', '操作时间', '结果'].map(h => (
                <th key={h} className="px-3 py-2 text-left font-medium" style={{ color: '#666', border: '1px solid #f0f0f0' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {logs.map(row => (
              <tr key={row.id} className="hover:bg-blue-50">
                <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0' }}>{row.id}</td>
                <td className="px-3 py-2 font-medium" style={{ border: '1px solid #f0f0f0', color: '#1890ff' }}>{row.user}</td>
                <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0' }}>{row.action}</td>
                <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0' }}>
                  <span className="px-2 py-0.5 rounded text-xs" style={{ background: '#f5f5f5', color: '#666' }}>{row.module}</span>
                </td>
                <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0', color: '#666' }}>{row.ip}</td>
                <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0', color: '#999' }}>{row.time}</td>
                <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0' }}>
                  <span className="px-2 py-0.5 rounded text-xs" style={{ background: '#f6ffed', color: '#52c41a' }}>{row.result}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
