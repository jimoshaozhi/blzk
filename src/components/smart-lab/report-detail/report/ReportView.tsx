'use client';

import { useState } from 'react';
import { Search, RotateCcw, Calendar, X } from 'lucide-react';
import { mockReportData, getReportByDateIndex } from '@/lib/mock-report-data';
import AffectedSystemsPanel from '../interpret/AffectedSystemsPanel';
import AbnormalItemsPanel from '../interpret/AbnormalItemsPanel';

const STATUS_COLORS = { normal: 'text-green-600', high: 'text-red-600', low: 'text-blue-600' };

export default function ReportView() {
  const { historicalReports } = mockReportData;
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [searchText, setSearchText] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [institution, setInstitution] = useState('');
  const [selectedItem, setSelectedItem] = useState<string | null>(null);

  const reportData = getReportByDateIndex(selectedIdx);
  const selectedReport = historicalReports[selectedIdx];

  // Filter report list by date range & institution
  const filteredReportIndices = historicalReports
    .map((_, idx) => idx)
    .filter((idx) => {
      const r = historicalReports[idx];
      const dateMatch = r.dateLabel.match(/(\d{4})年(\d{2})月(\d{2})日/);
      const isoDate = dateMatch ? `${dateMatch[1]}-${dateMatch[2]}-${dateMatch[3]}` : '';
      if (dateFrom && isoDate < dateFrom) return false;
      if (dateTo && isoDate > dateTo) return false;
      if (institution && r.institution && !r.institution.includes(institution)) return false;
      return true;
    });

  // Filter test items by search text
  const filteredItems = reportData.testResults.filter(
    (item) => !searchText || item.itemName.includes(searchText) || item.specimen.includes(searchText),
  );

  // Filter systems by selected item
  const filteredSystems = selectedItem
    ? reportData.affectedSystems
        .map((system) => ({
          ...system,
          diagnoses: system.diagnoses.filter((diag) =>
            diag.indicators.some((ind) => ind.includes(selectedItem)),
          ),
        }))
        .filter((system) => system.diagnoses.length > 0)
    : reportData.affectedSystems;

  const handleReset = () => {
    setSearchText('');
    setDateFrom('');
    setDateTo('');
    setInstitution('');
    setSelectedItem(null);
  };

  const displaySystems = filteredSystems;
  const totalDiagnoses = displaySystems.reduce((sum, s) => sum + s.diagnoses.length, 0);

  return (
    <div className="flex flex-col lg:flex-row gap-3 min-h-[600px]">
      {/* Left sidebar - search/filter + report list */}
      <div className="w-full lg:w-64 shrink-0 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
        {/* Search & filters */}
        <div className="p-3 border-b border-slate-100 space-y-2.5">
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
            <input
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="请输入项目名称"
              className="w-full pl-8 pr-3 py-1.5 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-[#1677FF]"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center gap-1.5">
              <Calendar className="w-3 h-3 text-slate-400 shrink-0" />
              <input
                type="date"
                value={dateFrom}
                onChange={(e) => setDateFrom(e.target.value)}
                className="flex-1 px-2 py-1 text-[11px] border border-slate-200 rounded focus:outline-none focus:border-[#1677FF]"
              />
              <span className="text-[10px] text-slate-400">至</span>
              <input
                type="date"
                value={dateTo}
                onChange={(e) => setDateTo(e.target.value)}
                className="flex-1 px-2 py-1 text-[11px] border border-slate-200 rounded focus:outline-none focus:border-[#1677FF]"
              />
            </div>

            <select
              value={institution}
              onChange={(e) => setInstitution(e.target.value)}
              className="w-full px-2 py-1.5 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-[#1677FF] bg-white text-slate-500"
            >
              <option value="">请选择机构名称</option>
              <option value="市中心医院">市中心医院</option>
            </select>
          </div>

          <div className="flex gap-2">
            <button
              onClick={handleReset}
              className="flex-1 px-2 py-1.5 text-xs border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 transition-colors inline-flex items-center justify-center gap-1"
            >
              <RotateCcw className="w-3 h-3" /> 重置
            </button>
            <button
              className="flex-1 px-2 py-1.5 text-xs bg-[#1677FF] text-white rounded-lg hover:bg-[#4096ff] transition-colors font-medium"
            >
              确定
            </button>
          </div>
        </div>

        {/* Header */}
        <div className="px-3 py-2 border-b border-slate-100 grid grid-cols-3 gap-1 text-[10px] font-medium text-slate-500">
          <span>报告日期</span>
          <span>项目</span>
          <span>机构</span>
        </div>

        {/* Report list */}
        <div className="flex-1 overflow-y-auto">
          {filteredReportIndices.map((idx) => {
            const report = historicalReports[idx];
            return (
              <button
                key={report.reportId}
                onClick={() => { setSelectedIdx(idx); setSelectedItem(null); }}
                className={`w-full text-left px-3 py-2.5 border-b border-slate-50 transition-colors ${
                  selectedIdx === idx
                    ? 'bg-blue-50 border-l-2 border-l-[#1677FF]'
                    : 'hover:bg-slate-50'
                }`}
              >
                <div className="text-[11px] text-slate-600 mb-0.5">{report.dateLabel}</div>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-slate-700 font-medium truncate">{report.testProject || '检验项目'}</span>
                  <span className="text-[10px] text-slate-400 truncate ml-1">{report.institution || '-'}</span>
                </div>
              </button>
            );
          })}
          {filteredReportIndices.length === 0 && (
            <div className="px-3 py-8 text-center text-[11px] text-slate-400">暂无匹配报告</div>
          )}
        </div>
      </div>

      {/* Center - report detail table */}
      <div className="flex-1 min-w-0 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
        {selectedReport ? (
          <>
            <div className="px-5 py-3 border-b border-slate-100 bg-slate-50">
              <p className="text-sm text-[#1677FF] font-medium">
                检查项目：{selectedReport.testProject || '检验项目'}　样本类型：{selectedReport.specimen || '血清'}
              </p>
              <p className="text-xs text-slate-500 mt-1">
                报告时间：{selectedReport.dateLabel}　机构：{selectedReport.institution || '-'}
              </p>
              <p className="text-xs text-slate-400 mt-0.5">
                报告ID：{selectedReport.reportId}
              </p>
            </div>

            {/* Selected item indicator */}
            {selectedItem && (
              <div className="px-4 py-2 bg-blue-50 border-b border-blue-100 flex items-center justify-between">
                <span className="text-xs text-blue-700">
                  当前项目：<span className="font-medium">{selectedItem}</span>
                  <span className="ml-2 text-blue-500">（仅显示相关受累系统）</span>
                </span>
                <button
                  onClick={() => setSelectedItem(null)}
                  className="text-blue-500 hover:text-blue-700 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}

            <div className="flex-1 overflow-auto">
              <table className="w-full text-xs">
                <thead className="sticky top-0 bg-white">
                  <tr className="border-b border-slate-200 text-[11px]">
                    <th className="px-4 py-2.5 text-left font-medium text-[#1677FF]">检验项目</th>
                    <th className="px-4 py-2.5 text-center font-medium text-[#1677FF]">结果</th>
                    <th className="px-4 py-2.5 text-center font-medium text-[#1677FF]">参考范围</th>
                    <th className="px-4 py-2.5 text-center font-medium text-[#1677FF]">单位</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredItems.map((item, idx) => (
                    <tr
                      key={idx}
                      className={`border-b border-slate-50 cursor-pointer transition-colors ${
                        selectedItem === item.itemName
                          ? 'bg-blue-50'
                          : 'hover:bg-slate-50'
                      }`}
                      onClick={() => setSelectedItem(item.itemName === selectedItem ? null : item.itemName)}
                    >
                      <td className="px-4 py-2.5 text-slate-700">
                        {item.itemName}
                        {selectedItem === item.itemName && (
                          <span className="ml-2 text-[10px] text-blue-500 font-medium">已选中</span>
                        )}
                      </td>
                      <td className={`px-4 py-2.5 text-center font-medium ${STATUS_COLORS[item.status]}`}>
                        {item.value}
                        {item.status !== 'normal' && (
                          <span className="ml-1">{item.status === 'high' ? '↑' : '↓'}</span>
                        )}
                      </td>
                      <td className="px-4 py-2.5 text-center text-slate-400">{item.refRange}</td>
                      <td className="px-4 py-2.5 text-center text-slate-500">{item.unit}</td>
                    </tr>
                  ))}
                  {filteredItems.length === 0 && (
                    <tr>
                      <td colSpan={4} className="px-4 py-8 text-center text-slate-400">
                        暂无匹配的检验项目
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-slate-400 text-sm">
            请从左侧选择一份报告
          </div>
        )}
      </div>

      {/* Right sidebar - affected systems + smart tips */}
      <div className="w-full lg:w-[300px] shrink-0 space-y-3 lg:sticky lg:top-12 lg:self-start">
        {/* Affected systems - filtered by selected item */}
        {selectedItem ? (
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-3 py-2 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
              <h3 className="text-xs font-semibold text-slate-800">
                相关受累系统
                <span className="ml-2 text-xs text-slate-500">({totalDiagnoses}项)</span>
              </h3>
              <button
                onClick={() => setSelectedItem(null)}
                className="text-[10px] px-2 py-0.5 rounded-full border border-slate-200 text-slate-500 hover:border-[#1677FF] hover:text-[#1677FF] transition-all"
              >
                清除筛选
              </button>
            </div>
            <div className="divide-y divide-slate-100 max-h-80 overflow-y-auto">
              {displaySystems.map((system) => (
                <div key={system.category}>
                  <div className="px-3 py-2 bg-slate-50/50">
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-slate-700 font-medium">{system.category}</span>
                      <span className="px-1.5 py-0.5 bg-[#1677FF]/10 text-[#1677FF] text-[10px] rounded-full">
                        {system.diagnoses.length}
                      </span>
                    </div>
                  </div>
                  <div className="px-3 pb-3 space-y-2">
                    {system.diagnoses.map((diag, idx) => (
                      <div
                        key={idx}
                        className={`p-2 rounded-lg border ${
                          diag.type === '依据'
                            ? 'bg-blue-50 border-blue-100'
                            : 'bg-amber-50 border-amber-100'
                        }`}
                      >
                        <div className="flex items-start gap-1.5">
                          <span className={`w-3 h-3 mt-0.5 rounded-full shrink-0 ${
                            diag.type === '依据' ? 'bg-blue-400' : 'bg-amber-400'
                          }`} />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-1.5 mb-1">
                              <span className="text-[10px] font-medium text-slate-500">
                                {diag.type === '依据' ? '诊断' : '怀疑'}
                              </span>
                              <span className="text-xs text-slate-800 truncate">{diag.disease}</span>
                            </div>
                            <div className="text-[10px] text-slate-500">
                              <span className="font-medium">相关指标:</span>{' '}
                              {diag.indicators.filter(ind => ind.includes(selectedItem)).join('、')}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
              {displaySystems.length === 0 && (
                <div className="px-3 py-6 text-center text-[11px] text-slate-400">
                  暂无与该指标相关的受累系统
                </div>
              )}
            </div>
          </div>
        ) : (
          <AffectedSystemsPanel systems={reportData.affectedSystems} />
        )}

        {/* Link to full interpretation */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-3">
          <a
            href="/smart-lab/report-detail?tab=interpret"
            className="text-xs text-[#1677FF] hover:text-[#4096ff] transition-colors"
          >
            想了解患者更多检验解读信息，请点击这里 &gt;&gt;
          </a>
        </div>

        {/* Smart tips */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-3 py-2 bg-slate-50 border-b border-slate-200">
            <h3 className="text-xs font-semibold text-slate-800">智慧提示</h3>
          </div>
          <div className="p-3 space-y-2">
            <div className="text-[11px] font-semibold text-slate-700 mb-1">公共提醒：</div>
            <ol className="list-decimal list-inside space-y-1.5 text-[11px] text-slate-600 leading-relaxed">
              {reportData.liangYiSuggestions.map((tip, i) => (
                <li key={i}>{tip}</li>
              ))}
            </ol>
          </div>
        </div>

        {/* Abnormal items needing attention */}
        <AbnormalItemsPanel items={reportData.abnormalItems} />
      </div>
    </div>
  );
}
