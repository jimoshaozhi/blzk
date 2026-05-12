'use client';
const articles = [
  { id: 1, title: '病案首页填写规范指南（2024版）', category: 'ICD编码', views: 1248, updateTime: '2024-12-01' },
  { id: 2, title: 'ICD-10主要诊断选择原则', category: 'ICD编码', views: 986, updateTime: '2024-11-15' },
  { id: 3, title: '住院病历书写基本规范', category: '病历规范', views: 2104, updateTime: '2024-10-20' },
  { id: 4, title: '手术记录书写要求', category: '病历规范', views: 756, updateTime: '2024-09-10' },
  { id: 5, title: '医疗核心制度汇编（2024）', category: '核心制度', views: 3201, updateTime: '2024-08-01' },
  { id: 6, title: '知情同意书签署流程规范', category: '核心制度', views: 1530, updateTime: '2024-07-20' },
];
const categories = ['全部', 'ICD编码', '病历规范', '核心制度', '质控规则', '操作指南'];
export default function KnowledgePage() {
  return (
    <div className="rounded-lg" style={{ background: '#fff', border: '1px solid #e8e8e8' }}>
      <div className="p-4" style={{ borderBottom: '1px solid #f0f0f0' }}>
        <div className="flex items-center gap-3">
          <input type="text" placeholder="搜索知识库..." className="text-sm px-3 py-2 rounded flex-1" style={{ border: '1px solid #d9d9d9' }} />
          <button className="text-sm px-4 py-2 rounded text-white" style={{ background: '#1890ff' }}>搜索</button>
        </div>
        <div className="flex gap-2 mt-3">
          {categories.map((c, i) => (
            <button key={c} className="text-xs px-3 py-1.5 rounded" style={{ background: i === 0 ? '#1890ff' : '#f5f5f5', color: i === 0 ? '#fff' : '#666' }}>{c}</button>
          ))}
        </div>
      </div>
      <div className="p-4">
        <div className="space-y-3">
          {articles.map(a => (
            <div key={a.id} className="flex items-start gap-3 p-3 rounded-lg cursor-pointer hover:bg-blue-50 transition-colors" style={{ border: '1px solid #f0f0f0' }}>
              <div className="w-8 h-8 rounded flex items-center justify-center shrink-0" style={{ background: '#e6f7ff' }}>
                <span className="text-base">📄</span>
              </div>
              <div className="flex-1">
                <div className="text-sm font-medium mb-1" style={{ color: '#1890ff' }}>{a.title}</div>
                <div className="flex items-center gap-3 text-xs" style={{ color: '#999' }}>
                  <span className="px-2 py-0.5 rounded" style={{ background: '#f5f5f5' }}>{a.category}</span>
                  <span>浏览 {a.views}</span>
                  <span>更新于 {a.updateTime}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
