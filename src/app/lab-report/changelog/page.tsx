'use client';

import { useState } from 'react';
import { Clock, User, FileText, ChevronDown, ChevronRight, Filter, Search, Edit3, Plus, Trash2 } from 'lucide-react';

interface RuleChangeLog {
  id: string;
  ruleId: string;
  ruleName: string;
  operator: string;
  operateTime: string;
  changeType: '新增' | '编辑' | '删除';
  changes: string;
  details?: { field: string; oldValue: string; newValue: string }[];
}

const mockLogs: RuleChangeLog[] = [
  {
    id: '1', ruleId: 'R001', ruleName: '空腹血糖偏高', operator: '张医生',
    operateTime: '2026-04-25 14:30:22', changeType: '编辑',
    changes: '修改阈值和提示语',
    details: [
      { field: '阈值', oldValue: '> 6.1 mmol/L', newValue: '> 7.0 mmol/L' },
      { field: '提示语', oldValue: '空腹血糖偏高，建议复查', newValue: '空腹血糖<b>明显偏高</b>，建议尽快复查并就诊' },
    ],
  },
  {
    id: '2', ruleId: 'R003', ruleName: '白细胞计数偏高', operator: '李主任',
    operateTime: '2026-04-25 10:15:08', changeType: '编辑',
    changes: '启用转诊配置',
    details: [
      { field: '转诊', oldValue: '关闭', newValue: '开启 → 总院-血液科' },
      { field: '优先级', oldValue: '3', newValue: '2' },
    ],
  },
  {
    id: '3', ruleId: 'R009', ruleName: '促甲状腺激素异常', operator: '王医生',
    operateTime: '2026-04-24 16:42:55', changeType: '新增',
    changes: '新增规则：TSH > 10 mIU/L',
  },
  {
    id: '4', ruleId: 'R005', ruleName: '肌酐升高', operator: '张医生',
    operateTime: '2026-04-24 09:20:11', changeType: '编辑',
    changes: '修改报告类型和推送配置',
    details: [
      { field: '报告类型', oldValue: '门诊', newValue: '全部' },
      { field: '微信推送', oldValue: '关闭', newValue: '开启 (住院)' },
    ],
  },
  {
    id: '5', ruleId: 'R010', ruleName: 'C反应蛋白升高', operator: '李主任',
    operateTime: '2026-04-23 15:33:40', changeType: '删除',
    changes: '删除规则：与白细胞规则重复',
  },
  {
    id: '6', ruleId: 'R006', ruleName: '总胆固醇偏高', operator: '赵医生',
    operateTime: '2026-04-23 11:05:30', changeType: '编辑',
    changes: '修改提示语加粗内容',
    details: [
      { field: '提示语', oldValue: '总胆固醇偏高，注意饮食', newValue: '总胆固醇<b>偏高</b>，建议<b>低脂饮食</b>并定期复查' },
    ],
  },
  {
    id: '7', ruleId: 'R008', ruleName: '尿酸偏高', operator: '王医生',
    operateTime: '2026-04-22 14:18:05', changeType: '编辑',
    changes: '修改阈值',
    details: [
      { field: '阈值', oldValue: '> 420 μmol/L', newValue: '> 400 μmol/L' },
    ],
  },
  {
    id: '8', ruleId: 'R002', ruleName: '糖化血红蛋白异常', operator: '张医生',
    operateTime: '2026-04-21 09:50:22', changeType: '编辑',
    changes: '新增转诊科室',
    details: [
      { field: '转诊科室', oldValue: '内分泌科', newValue: '内分泌科, 营养科' },
    ],
  },
];

const changeTypeStyle: Record<string, { bg: string; color: string; icon: React.ReactNode }> = {
  '新增': { bg: '#f6ffed', color: '#52C41A', icon: <Plus size={12} /> },
  '编辑': { bg: '#e6f7ff', color: '#1677FF', icon: <Edit3 size={12} /> },
  '删除': { bg: '#fff2f0', color: '#FF4D4F', icon: <Trash2 size={12} /> },
};

export default function ChangelogPage() {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('全部');

  const filtered = mockLogs.filter(log => {
    const matchSearch = !searchKeyword || log.ruleName.includes(searchKeyword) || log.operator.includes(searchKeyword);
    const matchType = typeFilter === '全部' || log.changeType === typeFilter;
    return matchSearch && matchType;
  });

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold text-slate-800">规则修改日志</h1>
        <span className="text-sm text-slate-500">共 {filtered.length} 条记录</span>
      </div>

      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="搜索规则名称或操作人..."
            value={searchKeyword}
            onChange={e => setSearchKeyword(e.target.value)}
            className="w-full pl-9 pr-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter size={14} className="text-slate-400" />
          {['全部', '新增', '编辑', '删除'].map(t => (
            <button
              key={t}
              onClick={() => setTypeFilter(t)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                typeFilter === t ? 'bg-[#1677FF] text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-50 text-slate-600">
              <th className="text-left px-4 py-3 font-medium w-10"></th>
              <th className="text-left px-4 py-3 font-medium">修改时间</th>
              <th className="text-left px-4 py-3 font-medium">操作人</th>
              <th className="text-left px-4 py-3 font-medium">规则名称</th>
              <th className="text-left px-4 py-3 font-medium">操作类型</th>
              <th className="text-left px-4 py-3 font-medium">修改摘要</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(log => {
              const style = changeTypeStyle[log.changeType];
              const isExpanded = expandedId === log.id;
              return (
                <tr key={log.id} className="border-t border-slate-100 hover:bg-slate-50 group">
                  <td className="px-4 py-3">
                    {log.details && (
                      <button onClick={() => setExpandedId(isExpanded ? null : log.id)} className="text-slate-400 hover:text-slate-600">
                        {isExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                      </button>
                    )}
                  </td>
                  <td className="px-4 py-3 text-slate-500 whitespace-nowrap">
                    <span className="flex items-center gap-1.5"><Clock size={13} className="text-slate-400" />{log.operateTime}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="flex items-center gap-1.5"><User size={13} className="text-slate-400" />{log.operator}</span>
                  </td>
                  <td className="px-4 py-3 font-medium text-slate-700">
                    <span className="flex items-center gap-1.5"><FileText size={13} className="text-slate-400" />{log.ruleName}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium" style={{ background: style.bg, color: style.color }}>
                      {style.icon}{log.changeType}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-slate-600">{log.changes}</td>
                </tr>
              );
            })}
            {filtered.length === 0 && (
              <tr><td colSpan={6} className="px-4 py-12 text-center text-slate-400">暂无日志记录</td></tr>
            )}
          </tbody>
        </table>

        {expandedId && (() => {
          const log = filtered.find(l => l.id === expandedId);
          if (!log?.details) return null;
          return (
            <div className="border-t border-slate-200 bg-slate-50 px-8 py-4">
              <h4 className="text-xs font-semibold text-slate-500 mb-3">变更详情</h4>
              <div className="space-y-2">
                {log.details.map((d, i) => (
                  <div key={i} className="flex items-start gap-4 text-sm">
                    <span className="font-medium text-slate-600 w-20 shrink-0">{d.field}</span>
                    <span className="text-red-500 line-through">{d.oldValue}</span>
                    <span className="text-slate-400">→</span>
                    <span className="text-green-600" dangerouslySetInnerHTML={{ __html: d.newValue }} />
                  </div>
                ))}
              </div>
            </div>
          );
        })()}
      </div>
    </div>
  );
}
