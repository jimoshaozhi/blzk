'use client';
const plans = [
  { id: 1, name: '2026年第一季度专项质控计划', type: '专项质控', dept: '全院', startDate: '2026-01-01', endDate: '2026-03-31', status: '已完成', creator: '超级管理员' },
  { id: 2, name: '2026年4月住院病历质控', type: '常规质控', dept: '全院', startDate: '2026-04-01', endDate: '2026-04-30', status: '进行中', creator: '超级管理员' },
  { id: 3, name: '骨科专项病历质控', type: '专项质控', dept: '骨科', startDate: '2026-04-10', endDate: '2026-04-25', status: '进行中', creator: '超级管理员' },
];
const statusStyle: Record<string, { bg: string; color: string }> = {
  已完成: { bg: '#f6ffed', color: '#52c41a' },
  进行中: { bg: '#e6f7ff', color: '#1890ff' },
  待开始: { bg: '#fffbe6', color: '#faad14' },
};
export default function PlanPage() {
  return (
    <div className="rounded-lg" style={{ background: '#fff', border: '1px solid #e8e8e8' }}>
      <div className="p-4 flex justify-end" style={{ borderBottom: '1px solid #f0f0f0' }}>
        <button className="text-sm px-4 py-1.5 rounded text-white" style={{ background: '#1890ff' }}>+ 新建计划</button>
      </div>
      <div className="p-4">
        <table className="w-full text-sm">
          <thead>
            <tr style={{ background: '#fafafa' }}>
              {['序号', '计划名称', '质控类型', '覆盖科室', '开始日期', '结束日期', '状态', '创建人', '操作'].map(h => (
                <th key={h} className="px-3 py-2 text-left font-medium" style={{ color: '#666', border: '1px solid #f0f0f0' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {plans.map(row => (
              <tr key={row.id} className="hover:bg-blue-50">
                <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0' }}>{row.id}</td>
                <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0', color: '#1890ff' }}>{row.name}</td>
                <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0' }}>{row.type}</td>
                <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0' }}>{row.dept}</td>
                <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0' }}>{row.startDate}</td>
                <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0' }}>{row.endDate}</td>
                <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0' }}>
                  <span className="px-2 py-0.5 rounded text-xs" style={statusStyle[row.status]}>{row.status}</span>
                </td>
                <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0' }}>{row.creator}</td>
                <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0' }}>
                  <button className="text-xs mr-2" style={{ color: '#1890ff' }}>查看</button>
                  <button className="text-xs mr-2" style={{ color: '#faad14' }}>编辑</button>
                  <button className="text-xs" style={{ color: '#ff4d4f' }}>删除</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
