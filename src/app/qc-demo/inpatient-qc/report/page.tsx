'use client';
import { useState } from 'react';

const tabs = ['质控概况', '病案指标', '缺陷分布', '病历质量', '科室统计', '医师统计'];

const gradeData = [
  { item: '甲级病历数', current: 0, yoy: '+100.00%', mom: '+100.00%', prev: 2 },
  { item: '甲级占比', current: '0%', yoy: '-', mom: '-', prev: '100%' },
  { item: '乙级病历数', current: 2, yoy: '-', mom: '-', prev: 0 },
  { item: '乙级占比', current: '100%', yoy: '-', mom: '-', prev: '0%' },
  { item: '丙级病历数', current: 0, yoy: '-', mom: '-', prev: 0 },
  { item: '丙级占比', current: '0%', yoy: '-', mom: '-', prev: '0%' },
];

const defectDist = [
  { rank: 1, category: '知情同意书问题', count: 8, pct: '25.0%' },
  { rank: 2, category: '首页填写缺陷', count: 7, pct: '21.9%' },
  { rank: 3, category: '病程记录缺陷', count: 6, pct: '18.8%' },
  { rank: 4, category: '入院记录缺陷', count: 5, pct: '15.6%' },
  { rank: 5, category: '医嘱问题', count: 4, pct: '12.5%' },
  { rank: 6, category: '出院小结缺陷', count: 2, pct: '6.3%' },
];

const deptData = [
  { dept: '骨科', total: 1, defect: 1, rate: '100%', grade: '乙' },
  { dept: '内科', total: 1, defect: 1, rate: '100%', grade: '乙' },
];

export default function ReportPage() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div>
      {/* Filter Bar */}
      <div className="rounded-lg p-3 mb-4 flex items-center gap-4" style={{ background: '#fff', border: '1px solid #e8e8e8' }}>
        <button className="flex items-center gap-1 text-sm px-3 py-1.5 rounded" style={{ border: '1px solid #d9d9d9', color: '#666' }}>
          ⚙️ 筛选 ▼
        </button>
        <div className="flex-1" />
        <div className="flex items-center gap-2">
          <span className="text-sm" style={{ color: '#666' }}>📅 2026年03月</span>
        </div>
        <button className="text-sm px-4 py-1.5 rounded text-white" style={{ background: '#1890ff' }}>导出报告</button>
      </div>

      {/* Report Card */}
      <div className="rounded-lg" style={{ background: '#fff', border: '1px solid #e8e8e8' }}>
        <div className="p-6 pb-3 text-center" style={{ borderBottom: '1px solid #f0f0f0' }}>
          <h2 className="text-xl font-bold mb-1" style={{ color: '#333' }}>病历质量分析报告</h2>
          <div className="flex items-center justify-center gap-4 text-sm" style={{ color: '#666' }}>
            <span>2026年 第5期（总第5期）</span>
            <span className="px-2 py-0.5 rounded text-xs" style={{ color: '#1890ff', background: '#e6f7ff' }}>医务处</span>
            <span>2026年03月</span>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b" style={{ borderColor: '#f0f0f0' }}>
          {tabs.map((t, i) => (
            <button
              key={t}
              onClick={() => setActiveTab(i)}
              className="px-6 py-3 text-sm font-medium transition-colors"
              style={{
                color: activeTab === i ? '#1890ff' : '#666',
                borderBottom: activeTab === i ? '2px solid #1890ff' : '2px solid transparent',
                marginBottom: -1,
              }}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="p-6">
          {activeTab === 0 && (
            <div>
              {/* KPI Cards */}
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="rounded-lg p-4" style={{ border: '1px solid #f0f0f0' }}>
                  <div className="text-sm mb-2" style={{ color: '#999' }}>质控病历数（例）</div>
                  <div className="text-3xl font-bold" style={{ color: '#1890ff' }}>2</div>
                </div>
                <div className="rounded-lg p-4" style={{ border: '1px solid #f0f0f0' }}>
                  <div className="text-sm mb-2" style={{ color: '#999' }}>缺陷病历数（例）</div>
                  <div className="text-3xl font-bold" style={{ color: '#ff4d4f' }}>2</div>
                </div>
                <div className="rounded-lg p-4" style={{ border: '1px solid #f0f0f0' }}>
                  <div className="text-sm mb-2" style={{ color: '#999' }}>缺陷占比</div>
                  <div className="text-3xl font-bold mb-1" style={{ color: '#ff4d4f' }}>100%</div>
                  <div className="flex gap-3 text-xs" style={{ color: '#52c41a' }}>
                    <span>↑ 同比 +100.00%</span>
                    <span>↑ 环比 +100.00%</span>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="rounded-lg p-4" style={{ border: '1px solid #f0f0f0' }}>
                  <div className="text-sm mb-2" style={{ color: '#999' }}>缺陷数量（个）</div>
                  <div className="text-3xl font-bold" style={{ color: '#ff4d4f' }}>32</div>
                </div>
                <div className="rounded-lg p-4" style={{ border: '1px solid #f0f0f0' }}>
                  <div className="text-sm mb-2" style={{ color: '#999' }}>人均缺陷（个/例）</div>
                  <div className="text-3xl font-bold" style={{ color: '#fa8c16' }}>16.0</div>
                </div>
                <div className="rounded-lg p-4" style={{ border: '1px solid #f0f0f0' }}>
                  <div className="text-sm mb-2" style={{ color: '#999' }}>甲级病历率</div>
                  <div className="text-3xl font-bold" style={{ color: '#999' }}>0%</div>
                </div>
              </div>

              {/* Charts placeholder */}
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="rounded-lg p-4 flex flex-col items-center" style={{ border: '1px solid #f0f0f0' }}>
                  <div className="text-sm font-medium mb-3" style={{ color: '#333' }}>病历等级分布</div>
                  <div className="w-32 h-32 rounded-full flex items-center justify-center" style={{ background: 'conic-gradient(#faad14 0% 100%)', position: 'relative' }}>
                    <div className="w-20 h-20 rounded-full bg-white flex flex-col items-center justify-center">
                      <span className="text-xs" style={{ color: '#666' }}>乙级</span>
                      <span className="text-sm font-bold" style={{ color: '#faad14' }}>100%</span>
                    </div>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2 text-xs">
                    <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full inline-block" style={{ background: '#52c41a' }} />甲级 0%</span>
                    <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full inline-block" style={{ background: '#faad14' }} />乙级 100%</span>
                    <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full inline-block" style={{ background: '#ff4d4f' }} />丙级 0%</span>
                  </div>
                </div>
                <div className="col-span-2 rounded-lg p-4" style={{ border: '1px solid #f0f0f0' }}>
                  <div className="text-sm font-medium mb-3" style={{ color: '#333' }}>质控趋势分析</div>
                  <div className="flex items-end gap-3 h-24">
                    {[
                      { month: '11月', val: 0 }, { month: '12月', val: 80 },
                      { month: '1月', val: 60 }, { month: '2月', val: 100 },
                      { month: '3月', val: 100 }, { month: '4月', val: 0 },
                    ].map((d) => (
                      <div key={d.month} className="flex flex-col items-center gap-1 flex-1">
                        <div className="w-full rounded-t" style={{ height: d.val * 0.8, background: '#1890ff', minHeight: d.val ? 4 : 0 }} />
                        <span className="text-xs" style={{ color: '#999' }}>{d.month}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Grade Table */}
              <div>
                <h3 className="text-sm font-semibold mb-3" style={{ color: '#333' }}>病历等级统计</h3>
                <table className="w-full text-sm">
                  <thead>
                    <tr style={{ background: '#fafafa' }}>
                      <th className="px-3 py-2 text-left font-medium" style={{ color: '#666', border: '1px solid #f0f0f0' }}>统计项目</th>
                      <th className="px-3 py-2 text-center font-medium" style={{ color: '#666', border: '1px solid #f0f0f0' }}>当期</th>
                      <th className="px-3 py-2 text-center font-medium" style={{ color: '#666', border: '1px solid #f0f0f0' }}>同比</th>
                      <th className="px-3 py-2 text-center font-medium" style={{ color: '#666', border: '1px solid #f0f0f0' }}>环比</th>
                      <th className="px-3 py-2 text-center font-medium" style={{ color: '#666', border: '1px solid #f0f0f0' }}>前一期</th>
                    </tr>
                  </thead>
                  <tbody>
                    {gradeData.map((row, i) => (
                      <tr key={i}>
                        <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0', color: '#333' }}>{row.item}</td>
                        <td className="px-3 py-2 text-center" style={{ border: '1px solid #f0f0f0', color: '#333' }}>{row.current}</td>
                        <td className="px-3 py-2 text-center" style={{ border: '1px solid #f0f0f0', color: '#52c41a' }}>{row.yoy}</td>
                        <td className="px-3 py-2 text-center" style={{ border: '1px solid #f0f0f0', color: '#52c41a' }}>{row.mom}</td>
                        <td className="px-3 py-2 text-center" style={{ border: '1px solid #f0f0f0', color: '#666' }}>{row.prev}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 2 && (
            <div>
              <h3 className="text-sm font-semibold mb-3" style={{ color: '#333' }}>缺陷类别分布 TOP10</h3>
              <table className="w-full text-sm">
                <thead>
                  <tr style={{ background: '#fafafa' }}>
                    <th className="px-3 py-2 text-left font-medium" style={{ color: '#666', border: '1px solid #f0f0f0' }}>排名</th>
                    <th className="px-3 py-2 text-left font-medium" style={{ color: '#666', border: '1px solid #f0f0f0' }}>缺陷类别</th>
                    <th className="px-3 py-2 text-center font-medium" style={{ color: '#666', border: '1px solid #f0f0f0' }}>缺陷数量</th>
                    <th className="px-3 py-2 text-center font-medium" style={{ color: '#666', border: '1px solid #f0f0f0' }}>占比</th>
                    <th className="px-3 py-2 text-left font-medium" style={{ color: '#666', border: '1px solid #f0f0f0' }}>占比图示</th>
                  </tr>
                </thead>
                <tbody>
                  {defectDist.map((row) => (
                    <tr key={row.rank}>
                      <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0', color: '#333' }}>{row.rank}</td>
                      <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0', color: '#1890ff' }}>{row.category}</td>
                      <td className="px-3 py-2 text-center" style={{ border: '1px solid #f0f0f0', color: '#ff4d4f' }}>{row.count}</td>
                      <td className="px-3 py-2 text-center" style={{ border: '1px solid #f0f0f0', color: '#333' }}>{row.pct}</td>
                      <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0' }}>
                        <div className="h-4 rounded" style={{ width: row.pct, background: '#1890ff', opacity: 0.7 }} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 4 && (
            <div>
              <h3 className="text-sm font-semibold mb-3" style={{ color: '#333' }}>科室统计汇总</h3>
              <table className="w-full text-sm">
                <thead>
                  <tr style={{ background: '#fafafa' }}>
                    {['科室', '质控总数', '缺陷数', '缺陷率', '平均等级'].map((h) => (
                      <th key={h} className="px-3 py-2 text-left font-medium" style={{ color: '#666', border: '1px solid #f0f0f0' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {deptData.map((row, i) => (
                    <tr key={i}>
                      <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0', color: '#1890ff' }}>{row.dept}</td>
                      <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0', color: '#333' }}>{row.total}</td>
                      <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0', color: '#ff4d4f' }}>{row.defect}</td>
                      <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0', color: '#fa8c16' }}>{row.rate}</td>
                      <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0', color: '#faad14' }}>{row.grade}级</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {(activeTab === 1 || activeTab === 3 || activeTab === 5) && (
            <div className="flex items-center justify-center h-48" style={{ color: '#ccc' }}>
              <div className="text-center">
                <div className="text-4xl mb-2">📊</div>
                <div className="text-sm">暂无数据</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
