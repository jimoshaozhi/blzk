'use client';
const indicators = [
  { name: '病案归档率', target: '≥95%', current: '97.3%', status: '达标' },
  { name: '病案编码正确率', target: '≥90%', current: '88.5%', status: '未达标' },
  { name: '病案首页完整率', target: '≥98%', current: '98.7%', status: '达标' },
  { name: '出院病历7天归档率', target: '≥90%', current: '92.1%', status: '达标' },
  { name: '主要诊断正确率', target: '≥95%', current: '94.2%', status: '未达标' },
];
export default function RecordMgmtPage() {
  return (
    <div className="rounded-lg" style={{ background: '#fff', border: '1px solid #e8e8e8', padding: 20 }}>
      <h2 className="text-base font-bold mb-4" style={{ color: '#333' }}>病案管理指标</h2>
      <div className="grid grid-cols-5 gap-4 mb-6">
        {[{ label: '本月归档总数', val: '1,248', color: '#1890ff' }, { label: '达标指标', val: '4', color: '#52c41a' }, { label: '未达标指标', val: '1', color: '#ff4d4f' }, { label: '平均达标率', val: '94.2%', color: '#faad14' }, { label: '较上月', val: '+2.3%', color: '#52c41a' }].map(k => (
          <div key={k.label} className="rounded-lg p-4 text-center" style={{ border: '1px solid #f0f0f0' }}>
            <div className="text-xs mb-1" style={{ color: '#999' }}>{k.label}</div>
            <div className="text-2xl font-bold" style={{ color: k.color }}>{k.val}</div>
          </div>
        ))}
      </div>
      <table className="w-full text-sm">
        <thead>
          <tr style={{ background: '#fafafa' }}>
            {['指标名称', '目标值', '当期值', '达标状态', '操作'].map(h => (
              <th key={h} className="px-3 py-2 text-left font-medium" style={{ color: '#666', border: '1px solid #f0f0f0' }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {indicators.map((row, i) => (
            <tr key={i}>
              <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0' }}>{row.name}</td>
              <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0', color: '#666' }}>{row.target}</td>
              <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0', color: row.status === '达标' ? '#52c41a' : '#ff4d4f', fontWeight: 600 }}>{row.current}</td>
              <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0' }}>
                <span className="px-2 py-0.5 rounded text-xs" style={{ background: row.status === '达标' ? '#f6ffed' : '#fff2e8', color: row.status === '达标' ? '#52c41a' : '#fa541c' }}>{row.status}</span>
              </td>
              <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0' }}>
                <button className="text-xs" style={{ color: '#1890ff' }}>详情</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
