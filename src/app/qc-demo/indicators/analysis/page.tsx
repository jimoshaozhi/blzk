'use client';
import { useState } from 'react';

const indicators = [
  '指标1：患者入院48小时内转科率',
  '指标2：患者入院8小时内查房率',
  '指标3：三级医师查房频次达标率',
  '指标4：二级医师查房频次达标率',
  '指标5：术者术前24小时内查房完成率',
  '指标6：术者术后24小时内查房完成率',
  '指标7：手术知情同意书签署完成率',
  '指标8：手术知情同意书签署时间规范率',
  '指标9：手术知情同意书签署顺序规范率',
  '指标10：诊疗方案决策权医师审核率',
  '指标11：抢救记录及时完成率',
  '指标12：术后首次病程记录及时完成率',
  '指标13：手术安全核查表完成率',
  '指标14：出院记录及时完成率',
  '指标15：死亡病历讨论及时完成率',
];

const monthData = [
  { month: '2026-01', val: 92.5, count: 40, total: 42 },
  { month: '2026-02', val: 88.0, count: 36, total: 41 },
  { month: '2026-03', val: 95.1, count: 58, total: 61 },
];

export default function IndicatorAnalysisPage() {
  const [selected, setSelected] = useState(0);
  const [viewMode, setViewMode] = useState<'月' | '季' | '年'>('月');

  return (
    <div className="flex gap-4 h-full">
      {/* Left panel */}
      <div className="rounded-lg flex flex-col" style={{ width: 280, background: '#fff', border: '1px solid #e8e8e8', flexShrink: 0 }}>
        <div className="p-3" style={{ borderBottom: '1px solid #f0f0f0' }}>
          <input type="text" placeholder="请输入关键词进行查询" className="w-full text-xs px-3 py-2 rounded" style={{ border: '1px solid #d9d9d9', background: '#fafafa' }} />
        </div>
        <div className="flex-1 overflow-auto py-1">
          {indicators.map((ind, i) => (
            <button
              key={i}
              onClick={() => setSelected(i)}
              className="w-full text-left px-4 py-2.5 text-xs transition-colors"
              style={{
                background: selected === i ? '#e6f7ff' : 'transparent',
                color: selected === i ? '#1890ff' : i % 3 === 0 ? '#ff4d4f' : '#333',
                borderLeft: selected === i ? '3px solid #1890ff' : '3px solid transparent',
              }}
            >
              {ind}
            </button>
          ))}
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 rounded-lg" style={{ background: '#fff', border: '1px solid #e8e8e8' }}>
        <div className="p-4" style={{ borderBottom: '1px solid #f0f0f0' }}>
          <div className="grid grid-cols-4 gap-3">
            <div>
              <label className="block text-xs mb-1" style={{ color: '#666' }}>出院日期</label>
              <input type="text" defaultValue="2026" className="w-full text-xs px-2 py-1.5 rounded" style={{ border: '1px solid #d9d9d9' }} />
            </div>
            <div>
              <label className="block text-xs mb-1" style={{ color: '#666' }}>出院科室</label>
              <select className="w-full text-xs px-2 py-1.5 rounded" style={{ border: '1px solid #d9d9d9' }}>
                <option>请选择出院科室</option>
              </select>
            </div>
            <div>
              <label className="block text-xs mb-1" style={{ color: '#666' }}>责任医师</label>
              <select className="w-full text-xs px-2 py-1.5 rounded" style={{ border: '1px solid #d9d9d9' }}>
                <option>请选</option>
              </select>
            </div>
            <div className="flex items-end gap-2">
              <button className="text-sm px-4 py-1.5 rounded text-white" style={{ background: '#1890ff' }}>查询</button>
              <button className="text-sm px-4 py-1.5 rounded" style={{ border: '1px solid #d9d9d9', color: '#666' }}>重置</button>
              <button className="text-sm px-4 py-1.5 rounded text-white" style={{ background: '#52c41a' }}>导出</button>
            </div>
          </div>
        </div>

        <div className="p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold" style={{ color: '#333' }}>{indicators[selected]}</h3>
            <div className="flex rounded overflow-hidden" style={{ border: '1px solid #d9d9d9' }}>
              {(['年', '季', '月'] as const).map((m) => (
                <button key={m} onClick={() => setViewMode(m)} className="px-3 py-1 text-xs" style={{ background: viewMode === m ? '#1890ff' : '#fff', color: viewMode === m ? '#fff' : '#666' }}>{m}</button>
              ))}
            </div>
          </div>

          {/* KPIs */}
          <div className="grid grid-cols-3 gap-3 mb-4">
            <div className="rounded-lg p-3 text-center" style={{ border: '1px solid #f0f0f0', background: '#f9f9f9' }}>
              <div className="text-xs mb-1" style={{ color: '#999' }}>最新达标率</div>
              <div className="text-2xl font-bold" style={{ color: '#52c41a' }}>95.1%</div>
            </div>
            <div className="rounded-lg p-3 text-center" style={{ border: '1px solid #f0f0f0', background: '#f9f9f9' }}>
              <div className="text-xs mb-1" style={{ color: '#999' }}>分子（达标数）</div>
              <div className="text-2xl font-bold" style={{ color: '#1890ff' }}>58</div>
            </div>
            <div className="rounded-lg p-3 text-center" style={{ border: '1px solid #f0f0f0', background: '#f9f9f9' }}>
              <div className="text-xs mb-1" style={{ color: '#999' }}>分母（总数）</div>
              <div className="text-2xl font-bold" style={{ color: '#666' }}>61</div>
            </div>
          </div>

          {/* Trend chart */}
          <div className="mb-4">
            <h4 className="text-xs font-medium mb-3" style={{ color: '#666' }}>月度趋势</h4>
            <div className="flex items-end gap-4" style={{ height: 120 }}>
              {monthData.map((d) => (
                <div key={d.month} className="flex flex-col items-center gap-1 flex-1">
                  <span className="text-xs font-medium" style={{ color: '#1890ff' }}>{d.val}%</span>
                  <div className="w-full rounded-t" style={{ height: d.val * 1.1, background: '#1890ff', opacity: 0.8, maxHeight: 100 }} />
                  <span className="text-xs" style={{ color: '#999' }}>{d.month}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Detail table */}
          <table className="w-full text-sm">
            <thead>
              <tr style={{ background: '#fafafa' }}>
                {['统计周期', '达标数', '总数', '达标率', '目标值', '达标状态'].map((h) => (
                  <th key={h} className="px-3 py-2 text-left font-medium" style={{ color: '#666', border: '1px solid #f0f0f0' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {monthData.map((row) => (
                <tr key={row.month}>
                  <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0', color: '#333' }}>{row.month}</td>
                  <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0', color: '#1890ff' }}>{row.count}</td>
                  <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0', color: '#666' }}>{row.total}</td>
                  <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0', color: '#52c41a', fontWeight: 600 }}>{row.val}%</td>
                  <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0', color: '#666' }}>90%</td>
                  <td className="px-3 py-2" style={{ border: '1px solid #f0f0f0' }}>
                    <span className="px-2 py-0.5 rounded text-xs" style={{ background: row.val >= 90 ? '#f6ffed' : '#fff2e8', color: row.val >= 90 ? '#52c41a' : '#fa541c' }}>
                      {row.val >= 90 ? '✓ 达标' : '✗ 未达标'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
