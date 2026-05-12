const versions = [
  { ver: 'v2.5.0', date: '2026-04-01', type: '功能更新', desc: '新增神经系统指标监测模块；优化质控报表图表展示；修复首页质控导出问题。' },
  { ver: 'v2.4.2', date: '2026-03-15', type: '修复更新', desc: '修复门诊病历质控状态不同步问题；优化指标分析页面加载速度。' },
  { ver: 'v2.4.0', date: '2026-02-20', type: '功能更新', desc: '新增人工精准管控-科室质控功能；支持质控计划批量导入；优化用户权限管理界面。' },
  { ver: 'v2.3.1', date: '2026-01-10', type: '修复更新', desc: '修复病案首页查询精确搜索问题；优化预警信息推送速度。' },
  { ver: 'v2.3.0', date: '2025-12-15', type: '功能更新', desc: '新增对外接口管理模块；支持首页数据批量导入；增加版本更新日志功能。' },
  { ver: 'v2.2.0', date: '2025-11-01', type: '功能更新', desc: '新增门诊病历质控模块；支持复审问题查询；优化整体界面交互体验。' },
];
const typeColors: Record<string, { bg: string; color: string }> = {
  功能更新: { bg: '#e6f7ff', color: '#1890ff' },
  修复更新: { bg: '#fff2e8', color: '#fa8c16' },
};
export default function VersionPage() {
  return (
    <div className="rounded-lg" style={{ background: '#fff', border: '1px solid #e8e8e8', padding: 24 }}>
      <h2 className="text-base font-bold mb-5" style={{ color: '#333' }}>版本更新记录</h2>
      <div className="space-y-4">
        {versions.map((v, i) => (
          <div key={i} className="flex gap-4">
            <div className="flex flex-col items-center">
              <div className="w-3 h-3 rounded-full mt-1" style={{ background: i === 0 ? '#1890ff' : '#d9d9d9', flexShrink: 0 }} />
              {i < versions.length - 1 && <div className="flex-1 w-0.5 mt-1" style={{ background: '#f0f0f0', minHeight: 40 }} />}
            </div>
            <div className="flex-1 pb-4">
              <div className="flex items-center gap-3 mb-1">
                <span className="text-base font-bold" style={{ color: '#333' }}>{v.ver}</span>
                <span className="px-2 py-0.5 rounded text-xs" style={typeColors[v.type]}>{v.type}</span>
                <span className="text-xs" style={{ color: '#999' }}>{v.date}</span>
              </div>
              <p className="text-sm" style={{ color: '#666' }}>{v.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
