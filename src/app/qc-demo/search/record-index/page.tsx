'use client';

export default function SearchRecordIndexPage() {
  return (
    <div className="rounded-lg" style={{ background: '#fff', border: '1px solid #e8e8e8' }}>
      <div className="p-5 text-center" style={{ borderBottom: '1px solid #f0f0f0' }}>
        <h2 className="text-base font-bold" style={{ color: '#333' }}>病案首页查询</h2>
      </div>
      <div className="p-5">
        <div className="flex gap-3 mb-4">
          <select className="text-sm px-3 py-2 rounded" style={{ border: '1px solid #d9d9d9', minWidth: 80 }}><option>且</option><option>或</option></select>
          <select className="text-sm px-3 py-2 rounded flex-1" style={{ border: '1px solid #d9d9d9' }}><option>请选择</option><option>主要诊断</option><option>科室</option><option>主治医师</option></select>
          <input type="text" placeholder="请输入" className="text-sm px-3 py-2 rounded flex-1" style={{ border: '1px solid #d9d9d9' }} />
          <select className="text-sm px-3 py-2 rounded" style={{ border: '1px solid #d9d9d9' }}><option>精确</option><option>模糊</option></select>
          <button className="px-3 py-2 rounded text-sm" style={{ background: '#f0f0f0', color: '#666' }}>-</button>
          <button className="px-3 py-2 rounded text-white text-sm" style={{ background: '#1890ff' }}>+</button>
        </div>
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm mb-1" style={{ color: '#666' }}>患者年龄</label>
            <div className="flex items-center gap-2">
              <input type="text" placeholder="&lt;28天" className="text-sm px-3 py-2 rounded flex-1" style={{ border: '1px solid #d9d9d9' }} />
              <select className="text-sm px-2 py-2 rounded" style={{ border: '1px solid #d9d9d9' }}><option>岁</option></select>
              <span style={{ color: '#ccc' }}>—</span>
            </div>
            <div className="flex items-center gap-2 mt-2">
              <input type="text" placeholder="1-150岁" className="text-sm px-3 py-2 rounded flex-1" style={{ border: '1px solid #d9d9d9' }} />
              <select className="text-sm px-2 py-2 rounded" style={{ border: '1px solid #d9d9d9' }}><option>岁</option></select>
            </div>
          </div>
          <div>
            <label className="block text-sm mb-1" style={{ color: '#666' }}>住院天数</label>
            <div className="flex items-center gap-2">
              <input type="text" className="text-sm px-3 py-2 rounded flex-1" style={{ border: '1px solid #d9d9d9' }} />
              <span className="text-sm" style={{ color: '#666' }}>天</span>
              <span style={{ color: '#ccc' }}>—</span>
              <input type="text" className="text-sm px-3 py-2 rounded flex-1" style={{ border: '1px solid #d9d9d9' }} />
              <span className="text-sm" style={{ color: '#666' }}>天</span>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm mb-1" style={{ color: '#666' }}>出院日期</label>
            <div className="flex gap-2">
              <input type="text" placeholder="📅 开始日期" className="text-sm px-3 py-2 rounded flex-1" style={{ border: '1px solid #d9d9d9' }} />
              <input type="text" placeholder="📅 结束日期" className="text-sm px-3 py-2 rounded flex-1" style={{ border: '1px solid #d9d9d9' }} />
            </div>
          </div>
          <div>
            <label className="block text-sm mb-1" style={{ color: '#666' }}>入院日期</label>
            <div className="flex gap-2">
              <input type="text" placeholder="📅 开始日期" className="text-sm px-3 py-2 rounded flex-1" style={{ border: '1px solid #d9d9d9' }} />
              <input type="text" placeholder="📅 结束日期" className="text-sm px-3 py-2 rounded flex-1" style={{ border: '1px solid #d9d9d9' }} />
            </div>
          </div>
        </div>
        <div className="flex justify-end gap-3">
          <button className="text-sm px-6 py-2 rounded text-white" style={{ background: '#1890ff' }}>查询</button>
          <button className="text-sm px-6 py-2 rounded" style={{ border: '1px solid #d9d9d9', color: '#666' }}>重置</button>
        </div>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-sm" style={{ color: '#666' }}>共找到 <span style={{ color: '#ff4d4f' }}>0</span> 条结果</span>
          <button className="text-sm px-3 py-1.5 rounded text-white" style={{ background: '#1890ff' }}>↓ 导出数据</button>
        </div>
        <div className="mt-4 flex items-center justify-center" style={{ height: 80, color: '#ccc', border: '1px dashed #d9d9d9', borderRadius: 8 }}>
          暂无数据，请输入查询条件后点击查询
        </div>
      </div>
    </div>
  );
}
