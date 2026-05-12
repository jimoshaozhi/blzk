'use client';
const indicators = [
  { name: '脑卒中溶栓率', target: '≥50%', current: '62.5%', status: '达标' },
  { name: '颅内压监测率', target: '≥80%', current: '78.3%', status: '未达标' },
  { name: '神经系统疾病规范化治疗率', target: '≥90%', current: '91.4%', status: '达标' },
  { name: '出院时神经功能评分完整率', target: '≥95%', current: '96.2%', status: '达标' },
];
export default function NeuroPage() {
  return (
    <div className="rounded-lg" style={{ background: '#fff', border: '1px solid #e8e8e8', padding: 20 }}>
      <h2 className="text-base font-bold mb-4" style={{ color: '#333' }}>神经系统指标</h2>
      <div className="grid grid-cols-4 gap-4 mb-6">
        {[{ label: '监测病例数', val: '86' }, { label: '达标率', val: '75%' }, { label: '达标指标', val: '3' }, { label: '未达标', val: '1' }].map(k => (
          <div key={k.label} className="rounded-lg p-4 text-center" style={{ border: '1px solid #f0f0f0' }}>
            <div className="text-xs mb-1" style={{ color: '#999' }}>{k.label}</div>
            <div className="text-2xl font-bold" style={{ color: '#1890ff' }}>{k.val}</div>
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
              <td className="px-3 py-2 font-semibold" style={{ border: '1px solid #f0f0f0', color: row.status === '达标' ? '#52c41a' : '#ff4d4f' }}>{row.current}</td>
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
