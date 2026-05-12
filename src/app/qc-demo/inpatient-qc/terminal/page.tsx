'use client';

const records = [
  { id: 1, caseNo: '20260301001', name: '张三', dept: '骨科', disDate: '2026-03-18', days: 18, diag: '腰椎间盘突出', score: 88, grade: '乙级' },
  { id: 2, caseNo: '20260305002', name: '李四', dept: '内科', disDate: '2026-03-19', days: 14, diag: '高血压3级', score: 95, grade: '甲级' },
  { id: 3, caseNo: '20260310003', name: '王五', dept: '外科', disDate: '2026-03-19', days: 9, diag: '阑尾炎', score: 82, grade: '乙级' },
  { id: 4, caseNo: '20260215004', name: '赵六', dept: '妇科', disDate: '2026-03-19', days: 32, diag: '子宫肌瘤', score: 97, grade: '甲级' },
  { id: 5, caseNo: '20260101005', name: '孙七', dept: '儿科', disDate: '2026-03-10', days: 5, diag: '支气管炎', score: 91, grade: '甲级' },
];

const gradeColors: Record<string, { bg: string; color: string }> = {
  甲级: { bg: '#f6ffed', color: '#52c41a' },
  乙级: { bg: '#fffbe6', color: '#faad14' },
  丙级: { bg: '#fff2e8', color: '#ff4d4f' },
};

export default function TerminalQcPage() {
  return (
    <div className="rounded-lg" style={{ background: '#fff', border: '1px solid #e8e8e8' }}>
      <div className="p-4" style={{ borderBottom: '1px solid #f0f0f0' }}>
        <div className="grid grid-cols-5 gap-3">
          <div className="flex flex-col gap-1">
            <label className="text-xs" style={{ color: '#666' }}>出院日期</label>
            <div className="flex gap-1">
              <input type="text" placeholder="开始日期" className="text-xs px-2 py-1.5 rounded flex-1" style={{ border: '1px solid #d9d9d9' }} />
              <input type="text" placeholder="结束日期" className="text-xs px-2 py-1.5 rounded flex-1" style={{ border: '1px solid #d9d9d9' }} />
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs" style={{ color: '#666' }}>出院科室</label>
            <select className="text-xs px-2 py-1.5 rounded" style={{ border: '1px solid #d9d9d9' }}>
              <option>请选择科室</option><option>骨科</option><option>内科</option>
            </select>
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs" style={{ color: '#666' }}>病历等级</label>
            <select className="text-xs px-2 py-1.5 rounded" style={{ border: '1px solid #d9d9d9' }}>
              <option>全部</option><option>甲级</option><option>乙级</option><option>丙级</option>
            </select>
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs" style={{ color: '#666' }}>病案号</label>
            <input type="text" placeholder="请输入" className="text-xs px-2 py-1.5 rounded" style={{ border: '1px solid #d9d9d9' }} />
          </div>
          <div className="flex items-end gap-2">
            <button className="text-sm px-4 py-1.5 rounded text-white" style={{ background: '#1890ff' }}>查询</button>
            <button className="text-sm px-4 py-1.5 rounded" style={{ border: '1px solid #d9d9d9', color: '#666' }}>重置</button>
          </div>
        </div>
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm" style={{ color: '#666' }}>共 <span style={{ color: '#1890ff' }}>5</span> 条记录</span>
          <button className="text-sm px-3 py-1 rounded text-white flex items-center gap-1" style={{ background: '#1890ff' }}>
            ↓ 导出数据
          </button>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr style={{ background: '#fafafa' }}>
              {['序号', '病案号', '患者姓名', '科室', '出院日期', '住院天数', '主要诊断', '质控得分', '病历等级', '操作'].map((h) => (
                <th key={h} className="px-3 py-2 text-left font-medium" style={{ color: '#666', border: '1px solid #f0f0f0' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {records.map((row) => (
              <tr key={row.id} className="hover:bg-blue-50 transition-colors">
                <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0', color: '#333' }}>{row.id}</td>
                <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0', color: '#1890ff', cursor: 'pointer' }}>{row.caseNo}</td>
                <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0', color: '#333' }}>{row.name}</td>
                <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0', color: '#333' }}>{row.dept}</td>
                <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0', color: '#333' }}>{row.disDate}</td>
                <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0', color: '#333' }}>{row.days}</td>
                <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0', color: '#333' }}>{row.diag}</td>
                <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0' }}>
                  <span style={{ color: row.score >= 90 ? '#52c41a' : row.score >= 80 ? '#faad14' : '#ff4d4f' }}>{row.score}</span>
                </td>
                <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0' }}>
                  <span className="px-2 py-0.5 rounded text-xs" style={gradeColors[row.grade]}>{row.grade}</span>
                </td>
                <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0' }}>
                  <button className="text-xs mr-2" style={{ color: '#1890ff' }}>查看</button>
                  <button className="text-xs" style={{ color: '#fa541c' }}>评分详情</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="flex items-center justify-between mt-3">
          <span className="text-xs" style={{ color: '#999' }}>显示 10条/页</span>
          <div className="flex items-center gap-1">
            <button className="px-2 py-1 rounded text-xs" style={{ border: '1px solid #d9d9d9', color: '#666' }}>‹</button>
            <button className="px-2 py-1 rounded text-xs text-white" style={{ background: '#1890ff' }}>1</button>
            <button className="px-2 py-1 rounded text-xs" style={{ border: '1px solid #d9d9d9', color: '#666' }}>›</button>
          </div>
        </div>
      </div>
    </div>
  );
}
