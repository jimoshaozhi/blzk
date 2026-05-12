'use client';

import { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  Search,
  Filter,
  Download,
  FileText,
  CheckCircle,
  XCircle,
  Clock,
  MoreHorizontal,
  ArrowLeft,
  MessageSquare,
  Send,
  ClipboardList,
  Activity,
  Stethoscope,
  Brain,
  Pill,
  Shield,
  AlertTriangle,
  Home,
  CheckSquare,
  XSquare,
  FileDown,
  Printer,
} from 'lucide-react';
import { mockRecords, mockDepartments } from '@/lib/mock-data';

export default function QCQueryPage() {
  return (
    <Suspense fallback={<div>加载中...</div>}>
      <QCQuery />
    </Suspense>
  );
}

function QCQuery() {
  const searchParams = useSearchParams();
  const initialStatus = searchParams.get('status') || '全部';

  const [selectedDept, setSelectedDept] = useState('全部');
  const [selectedStatus, setSelectedStatus] = useState(initialStatus);
  const [selectedType, setSelectedType] = useState('全部');
  const [selectedRecords, setSelectedRecords] = useState<string[]>([]);
  const [selectedRecord, setSelectedRecord] = useState<typeof mockRecords[0] | null>(null);
  const [feedbackText, setFeedbackText] = useState('');
  const [showBatchModal, setShowBatchModal] = useState(false);
  const [batchResult, setBatchResult] = useState<'pass' | 'fail' | null>(null);
  const [showExportMenu, setShowExportMenu] = useState(false);

  const filteredRecords = mockRecords.filter((record) => {
    if (selectedDept !== '全部' && record.department !== selectedDept) return false;
    if (selectedStatus === '不合格') {
      if (record.qcResult !== '不合格') return false;
    } else if (selectedStatus === '待整改') {
      if (!record.problems?.some(p => p.status === '待整改')) return false;
    } else if (selectedStatus === '合格') {
      if (record.qcResult !== '合格') return false;
    } else if (selectedStatus !== '全部' && record.status !== selectedStatus) {
      return false;
    }
    if (selectedType !== '全部' && record.recordType !== selectedType) return false;
    return true;
  });

  const getStatusBadge = (status: string, result?: string) => {
    if (status === '已质控') {
      return result === '合格' ? (
        <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[10px] font-medium bg-[var(--success)]/10 text-[var(--success)]">
          <CheckCircle size={10} /> 合格
        </span>
      ) : (
        <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[10px] font-medium bg-[var(--error)]/10 text-[var(--error)]">
          <XCircle size={10} /> 不合格
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[10px] font-medium bg-[var(--warning)]/10 text-[var(--warning)]">
        <Clock size={10} /> 待质控
      </span>
    );
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case '严重':
        return <XCircle size={10} className="text-[var(--error)]" />;
      case '一般':
        return <AlertTriangle size={10} className="text-[var(--warning)]" />;
      default:
        return <Clock size={10} className="text-[var(--text-secondary)]" />;
    }
  };

  const getSeverityStyle = (severity: string) => {
    switch (severity) {
      case '严重':
        return 'bg-[var(--error)]/10 border-[var(--error)]/30';
      case '一般':
        return 'bg-[var(--warning)]/10 border-[var(--warning)]/30';
      default:
        return 'bg-[var(--background)] border-[var(--border)]';
    }
  };

  const toggleSelect = (id: string) => {
    setSelectedRecords((prev) =>
      prev.includes(id) ? prev.filter((r) => r !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (selectedRecords.length === filteredRecords.length) {
      setSelectedRecords([]);
    } else {
      setSelectedRecords(filteredRecords.map((r) => r.id));
    }
  };

  return (
    <div className="h-screen bg-[var(--background)] flex flex-col overflow-hidden">
      {/* Header */}
      <header className="bg-[var(--surface)] border-b border-[var(--border)] px-4 py-2 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-[#1677FF] rounded-lg flex items-center justify-center">
            <FileText className="w-4 h-4 text-white" />
          </div>
          <a href="/" className="p-1.5 hover:bg-gray-50 rounded-lg">
            <Home size={18} className="text-[var(--text-secondary)]" />
          </a>
          <span className="text-base font-semibold text-[var(--text-primary)]">病历查询与质控</span>
        </div>
        <div className="flex items-center gap-2">
          {selectedRecords.length > 0 && (
            <button
              onClick={() => setShowBatchModal(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] bg-[var(--primary)] rounded-lg hover:bg-[var(--primary-dark)]"
            >
              <CheckSquare size={14} /> 批量审核 ({selectedRecords.length})
            </button>
          )}
          <div className="relative">
            <button
              onClick={() => setShowExportMenu(!showExportMenu)}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] bg-[var(--surface-hover)] border border-[var(--border)] rounded-lg hover:bg-[var(--primary-light)]"
            >
              <Download size={14} /> 导出
            </button>
            {showExportMenu && (
              <div className="absolute right-0 top-full mt-1 w-36 bg-[var(--surface)] border border-[var(--border)] rounded-lg shadow-xl z-50">
                <button className="w-full flex items-center gap-2 px-3 py-2 text-xs text-[var(--text-primary)] hover:bg-[var(--background)]">
                  <FileDown size={12} /> 导出Excel
                </button>
                <button className="w-full flex items-center gap-2 px-3 py-2 text-xs text-[var(--text-primary)] hover:bg-[var(--background)]">
                  <FileText size={12} /> 导出PDF
                </button>
                <button className="w-full flex items-center gap-2 px-3 py-2 text-xs text-[var(--text-primary)] hover:bg-[var(--background)]">
                  <Printer size={12} /> 批量打印
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 overflow-hidden p-3">
        <div className="h-full flex gap-3">
          {/* Left: Query List */}
          <div className="flex flex-col gap-2" style={{ width: selectedRecord ? '55%' : '100%' }}>
            {/* Filters */}
            <div className="bg-[var(--surface)] border-b border-[var(--border)] px-3 py-2 shrink-0 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Filter size={14} className="text-[var(--text-secondary)]" />
                <span className="text-xs font-medium text-[var(--text-primary)]">筛选条件</span>
              </div>
              <div className="grid grid-cols-5 gap-2">
                <div>
                  <label className="block text-[10px] text-[var(--text-secondary)] mb-0.5">科室</label>
                  <select
                    value={selectedDept}
                    onChange={(e) => setSelectedDept(e.target.value)}
                    className="w-full px-2 py-1.5 text-xs border border-[var(--border)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 focus:border-[var(--primary)]"
                  >
                    <option value="全部">全部科室</option>
                    {mockDepartments.map((dept) => (
                      <option key={dept.id} value={dept.name}>
                        {dept.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] text-[var(--text-secondary)] mb-0.5">质控状态</label>
                  <select
                    value={selectedStatus}
                    onChange={(e) => setSelectedStatus(e.target.value)}
                    className="w-full px-2 py-1.5 text-xs border border-[var(--border)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 focus:border-[var(--primary)]"
                  >
                    <option value="全部">全部状态</option>
                    <option value="待质控">待质控</option>
                    <option value="已质控">已质控</option>
                    <option value="合格">合格</option>
                    <option value="不合格">不合格</option>
                    <option value="待整改">待整改</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] text-[var(--text-secondary)] mb-0.5">病历类型</label>
                  <select
                    value={selectedType}
                    onChange={(e) => setSelectedType(e.target.value)}
                    className="w-full px-2 py-1.5 text-xs border border-[var(--border)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 focus:border-[var(--primary)]"
                  >
                    <option value="全部">全部类型</option>
                    <option value="门诊病历">门诊病历</option>
                    <option value="入院记录">入院记录</option>
                    <option value="病程记录">病程记录</option>
                    <option value="出院小结">出院小结</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] text-[var(--text-secondary)] mb-0.5">时间范围</label>
                  <select className="w-full px-2 py-1.5 text-xs border border-[var(--border)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 focus:border-[var(--primary)]">
                    <option value="近7天">近7天</option>
                    <option value="近30天">近30天</option>
                    <option value="近90天">近90天</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] text-[var(--text-secondary)] mb-0.5">关键词</label>
                  <div className="relative">
                    <Search size={12} className="absolute left-2 top-1/2 -translate-y-1/2 text-[var(--text-disabled)]" />
                    <input
                      type="text"
                      placeholder="搜索患者"
                      className="w-full pl-8 pr-2 py-1.5 text-xs border border-[var(--border)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 focus:border-[var(--primary)]"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Table */}
            <div className="flex-1 bg-[var(--surface)] rounded-lg border border-[var(--border)] overflow-hidden flex flex-col">
              <div className="flex items-center justify-between px-3 py-2 border-b border-[var(--border)] shrink-0">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={selectedRecords.length === filteredRecords.length && filteredRecords.length > 0}
                    onChange={toggleSelectAll}
                    className="w-3.5 h-3.5 rounded border-[var(--border)] text-[var(--primary)] focus:ring-[var(--primary)]/20"
                  />
                  <span className="text-xs text-[var(--text-secondary)]">
                    已选择 {selectedRecords.length} 项
                  </span>
                </div>
                {selectedRecords.length > 0 && (
                  <button className="text-xs text-[var(--primary)] hover:text-[var(--primary-dark)]">
                    批量审核
                  </button>
                )}
              </div>

              <div className="flex-1 overflow-auto">
                <table className="w-full">
                  <thead className="sticky top-0 bg-[var(--background)]">
                    <tr>
                      <th className="w-8 px-3 py-2"></th>
                      <th className="text-left px-3 py-2 text-[10px] font-medium text-[var(--text-secondary)]">患者</th>
                      <th className="text-left px-3 py-2 text-[10px] font-medium text-[var(--text-secondary)]">科室</th>
                      <th className="text-left px-3 py-2 text-[10px] font-medium text-[var(--text-secondary)]">医生</th>
                      <th className="text-left px-3 py-2 text-[10px] font-medium text-[var(--text-secondary)]">病历类型</th>
                      <th className="text-left px-3 py-2 text-[10px] font-medium text-[var(--text-secondary)]">创建时间</th>
                      <th className="text-left px-3 py-2 text-[10px] font-medium text-[var(--text-secondary)]">状态</th>
                      <th className="text-left px-3 py-2 text-[10px] font-medium text-[var(--text-secondary)]">评分</th>
                      <th className="w-8 px-3 py-2"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredRecords.map((record) => (
                      <tr
                        key={record.id}
                        className={`border-t border-[var(--border)] hover:bg-[var(--background)]/50 cursor-pointer ${selectedRecord?.id === record.id ? 'bg-[var(--primary)]/5' : ''}`}
                        onClick={() => setSelectedRecord(record)}
                      >
                        <td className="px-3 py-2">
                          <input
                            type="checkbox"
                            checked={selectedRecords.includes(record.id)}
                            onChange={(e) => { e.stopPropagation(); toggleSelect(record.id); }}
                            className="w-3.5 h-3.5 rounded border-[var(--border)] text-[var(--primary)] focus:ring-[var(--primary)]/20"
                            onClick={(e) => e.stopPropagation()}
                          />
                        </td>
                        <td className="px-3 py-2">
                          <div className="flex items-center gap-2">
                            <FileText size={14} className="text-[var(--text-disabled)]" />
                            <div>
                              <p className="text-xs font-medium text-[var(--text-primary)]">{record.patientName}</p>
                              <p className="text-[10px] text-[var(--text-disabled)]">{record.id}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-3 py-2 text-xs text-[var(--text-primary)]">{record.department}</td>
                        <td className="px-3 py-2 text-xs text-[var(--text-primary)]">{record.doctor}</td>
                        <td className="px-3 py-2 text-xs text-[var(--text-secondary)]">{record.recordType}</td>
                        <td className="px-3 py-2 text-xs text-[var(--text-secondary)]">{record.createdAt}</td>
                        <td className="px-3 py-2">{getStatusBadge(record.status, record.qcResult)}</td>
                        <td className="px-3 py-2">
                          {record.qcScore !== undefined ? (
                            <span
                              className={`text-xs font-medium ${
                                record.qcScore >= 90
                                  ? 'text-[var(--success)]'
                                  : record.qcScore >= 80
                                  ? 'text-[var(--warning)]'
                                  : 'text-[var(--error)]'
                              }`}
                            >
                              {record.qcScore}
                            </span>
                          ) : (
                            <span className="text-xs text-[var(--text-disabled)]">-</span>
                          )}
                        </td>
                        <td className="px-3 py-2">
                          <button
                            className="p-0.5 hover:bg-[var(--background)] rounded"
                            onClick={(e) => { e.stopPropagation(); }}
                          >
                            <MoreHorizontal size={14} className="text-[var(--text-secondary)]" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="flex items-center justify-between px-3 py-2 border-t border-[var(--border)] shrink-0">
                <p className="text-xs text-[var(--text-secondary)]">
                  显示 {filteredRecords.length} 条结果
                </p>
                <div className="flex items-center gap-1">
                  <button className="px-2 py-1 text-[10px] border border-[var(--border)] rounded hover:bg-[var(--background)]">
                    上一页
                  </button>
                  <button className="px-2 py-1 text-[10px] bg-[var(--primary)] text-white rounded">1</button>
                  <button className="px-2 py-1 text-[10px] border border-[var(--border)] rounded hover:bg-[var(--background)]">2</button>
                  <button className="px-2 py-1 text-[10px] border border-[var(--border)] rounded hover:bg-[var(--background)]">3</button>
                  <button className="px-2 py-1 text-[10px] border border-[var(--border)] rounded hover:bg-[var(--background)]">
                    下一页
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right: QC Detail Panel */}
          {selectedRecord && (
            <div className="flex-1 bg-[var(--surface)] rounded-lg border border-[var(--border)] overflow-hidden flex flex-col">
              {/* Detail Header */}
              <div className="px-2.5 py-1.5 border-b border-[var(--border)] shrink-0 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setSelectedRecord(null)}
                    className="p-1 hover:bg-[var(--background)] rounded"
                  >
                    <ArrowLeft size={14} className="text-[var(--text-secondary)]" />
                  </button>
                  <h3 className="text-[11px] font-medium text-[var(--text-primary)]">质控详情</h3>
                  <span className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[10px] font-medium ${selectedRecord.qcResult === '合格' ? 'bg-[var(--success)]/10 text-[var(--success)]' : 'bg-[var(--error)]/10 text-[var(--error)]'}`}>
                    {selectedRecord.qcResult === '合格' ? <CheckCircle size={10} /> : <XCircle size={10} />}
                    {selectedRecord.qcResult || '待质控'}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <button className="px-2 py-1 text-[10px] font-medium text-[var(--text-secondary)] border border-[var(--border)] rounded-lg hover:bg-[var(--background)]">
                    打印预览
                  </button>
                  <button className="px-2 py-1 text-[10px] font-medium text-[var(--text-primary)] bg-[var(--success)] rounded-lg hover:bg-[var(--success)]/80">
                    审核通过
                  </button>
                </div>
              </div>

              {/* Detail Content */}
              <div className="flex-1 overflow-hidden p-2 flex flex-col gap-1.5">
                {/* Patient Info + QC Summary */}
                <div className="flex gap-2 shrink-0">
                  {/* Patient Info */}
                  <div className="flex-1 bg-[var(--background)] rounded p-1.5 border border-[var(--border)]">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-[#1677FF] flex items-center justify-center text-white text-xs font-medium">
                        {selectedRecord.patientName.charAt(0)}
                      </div>
                      <div className="flex-1 grid grid-cols-4 gap-2">
                        <div>
                          <p className="text-[9px] text-[var(--text-secondary)]">患者姓名</p>
                          <p className="text-[10px] font-medium text-[var(--text-primary)]">{selectedRecord.patientName}</p>
                        </div>
                        <div>
                          <p className="text-[9px] text-[var(--text-secondary)]">科室</p>
                          <p className="text-[10px] font-medium text-[var(--text-primary)]">{selectedRecord.department}</p>
                        </div>
                        <div>
                          <p className="text-[9px] text-[var(--text-secondary)]">主治医生</p>
                          <p className="text-[10px] font-medium text-[var(--text-primary)]">{selectedRecord.doctor}</p>
                        </div>
                        <div>
                          <p className="text-[9px] text-[var(--text-secondary)]">病历类型</p>
                          <p className="text-[10px] font-medium text-[var(--text-primary)]">{selectedRecord.recordType}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* QC Summary */}
                  <div className="w-44 bg-[var(--background)] rounded p-1.5 border border-[var(--border)]">
                    <div className="flex items-center gap-1.5 mb-1">
                      <Shield size={11} className="text-[var(--primary)]" />
                      <span className="text-[10px] font-medium text-[var(--text-primary)]">质控概览</span>
                    </div>
                    <div className="grid grid-cols-3 gap-1">
                      <div className="text-center p-1 bg-[var(--surface)] rounded">
                        <p className="text-sm font-bold text-[var(--error)]">{selectedRecord.qcScore || '-'}</p>
                        <p className="text-[8px] text-[var(--text-secondary)]">评分</p>
                      </div>
                      <div className="text-center p-1 bg-[var(--surface)] rounded">
                        <p className="text-sm font-bold text-[var(--warning)]">{selectedRecord.problems?.length || 0}</p>
                        <p className="text-[8px] text-[var(--text-secondary)]">问题</p>
                      </div>
                      <div className="text-center p-1 bg-[var(--error)]/10 rounded">
                        <p className="text-[9px] font-bold text-[var(--error)]">{selectedRecord.qcResult || '待质控'}</p>
                        <p className="text-[8px] text-[var(--text-secondary)]">结果</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Medical Record + QC Details */}
                <div className="flex-1 flex gap-1.5 overflow-hidden">
                  {/* Left: Medical Record */}
                  <div className="flex-1 bg-[var(--background)] rounded border border-[var(--border)] overflow-hidden flex flex-col">
                    <div className="px-2 py-1 border-b border-[var(--border)] shrink-0">
                      <h4 className="text-[10px] font-medium text-[var(--text-primary)]">病历内容</h4>
                    </div>
                    <div className="flex-1 overflow-y-auto p-1.5 space-y-1" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                      <div className="p-1 bg-[var(--surface)] rounded border border-[var(--border)]">
                        <div className="flex items-center gap-1 mb-0.5">
                          <ClipboardList size={10} className="text-[#1677FF]" />
                          <span className="text-[9px] font-medium text-[var(--text-primary)]">主诉</span>
                          {selectedRecord.problems?.some(p => p.description.includes('主诉')) && (
                            <span className="text-[8px] px-1 py-0.5 bg-[var(--error)]/20 text-[var(--error)] rounded">问题</span>
                          )}
                        </div>
                        <p className="text-[9px] text-[var(--text-primary)]">
                          咳嗽、发热1周，加重伴胸闷3天
                        </p>
                      </div>

                      <div className="p-1 bg-[var(--surface)] rounded border border-[var(--border)]">
                        <div className="flex items-center gap-1 mb-0.5">
                          <Activity size={10} className="text-[#1677FF]" />
                          <span className="text-[9px] font-medium text-[var(--text-primary)]">现病史</span>
                        </div>
                        <p className="text-[9px] text-[var(--text-primary)] line-clamp-2">
                          患者3天前无明显诱因出现胸闷，呈压榨样，伴心悸，持续约10分钟休息后可缓解...
                        </p>
                      </div>

                      <div className="p-1 bg-[var(--surface)] rounded border border-[var(--border)]">
                        <div className="flex items-center gap-1 mb-0.5">
                          <Clock size={10} className="text-[var(--text-secondary)]" />
                          <span className="text-[9px] font-medium text-[var(--text-primary)]">既往史</span>
                        </div>
                        <p className="text-[9px] text-[var(--text-primary)] line-clamp-1">
                          既往高血压病史10年，否认糖尿病、冠心病病史，吸烟30年约20支/日...
                        </p>
                      </div>

                      <div className="p-1 bg-[var(--surface)] rounded border border-[var(--border)]">
                        <div className="flex items-center gap-1 mb-0.5">
                          <Stethoscope size={10} className="text-[#52C41A]" />
                          <span className="text-[9px] font-medium text-[var(--text-primary)]">体格检查</span>
                        </div>
                        <div className="flex gap-2 mb-0.5">
                          <span className="text-[8px] text-[var(--text-secondary)]">T: 36.5°C</span>
                          <span className="text-[8px] text-[var(--text-secondary)]">P: 78次/分</span>
                          <span className="text-[8px] text-[var(--text-secondary)]">R: 18次/分</span>
                          <span className="text-[8px] text-[var(--text-secondary)]">BP: 130/80</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-1">
                        <div className="p-1 bg-[var(--surface)] rounded border border-[var(--border)]">
                          <div className="flex items-center gap-1 mb-0.5">
                            <Brain size={10} className="text-[#FAAD14]" />
                            <span className="text-[9px] font-medium text-[var(--text-primary)]">诊断</span>
                          </div>
                          <p className="text-[8px] text-[var(--text-primary)]">1. 冠心病 急性冠脉综合征</p>
                          <p className="text-[8px] text-[var(--text-primary)]">2. 高血压病2级</p>
                          <p className="text-[8px] text-[var(--text-primary)]">3. 2型糖尿病</p>
                        </div>
                        <div className="p-1 bg-[var(--surface)] rounded border border-[var(--border)]">
                          <div className="flex items-center gap-1 mb-0.5">
                            <Pill size={10} className="text-[#52C41A]" />
                            <span className="text-[9px] font-medium text-[var(--text-primary)]">治疗</span>
                          </div>
                          <p className="text-[8px] text-[var(--text-primary)]">1. 卧床休息，心电监护</p>
                          <p className="text-[8px] text-[var(--text-primary)]">2. 阿司匹林+氯吡格雷</p>
                          <p className="text-[8px] text-[var(--text-primary)]">3. 阿托伐他汀20mg qn</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right: QC Details */}
                  <div className="w-56 flex flex-col gap-1.5 shrink-0">
                    {/* Formal QC */}
                    <div className="bg-[var(--background)] rounded p-1.5 border border-[var(--border)]">
                      <h4 className="text-[9px] font-medium text-[var(--text-primary)] mb-1">形式质控</h4>
                      <div className="grid grid-cols-2 gap-1">
                        <div className="flex items-center justify-between p-1 bg-[var(--error)]/10 border border-[var(--error)]/20 rounded">
                          <div className="flex items-center gap-1">
                            <XCircle size={8} className="text-[var(--error)]" />
                            <span className="text-[8px] text-[var(--text-primary)]">主诉不完整</span>
                          </div>
                          <span className="text-[8px] px-1 bg-[var(--error)]/20 text-[var(--error)] rounded">阻断</span>
                        </div>
                        <div className="flex items-center justify-between p-1 bg-[var(--warning)]/10 border border-[var(--warning)]/20 rounded">
                          <div className="flex items-center gap-1">
                            <AlertTriangle size={8} className="text-[var(--warning)]" />
                            <span className="text-[8px] text-[var(--text-primary)]">过敏史未填</span>
                          </div>
                          <span className="text-[8px] px-1 bg-[var(--warning)]/20 text-[var(--warning)] rounded">警告</span>
                        </div>
                        <div className="flex items-center justify-between p-1 bg-[var(--success)]/10 border border-[var(--success)]/20 rounded">
                          <div className="flex items-center gap-1">
                            <CheckCircle size={8} className="text-[var(--success)]" />
                            <span className="text-[8px] text-[var(--text-primary)]">生命体征</span>
                          </div>
                          <span className="text-[8px] px-1 bg-[var(--success)]/20 text-[var(--success)] rounded">通过</span>
                        </div>
                        <div className="flex items-center justify-between p-1 bg-[var(--success)]/10 border border-[var(--success)]/20 rounded">
                          <div className="flex items-center gap-1">
                            <CheckCircle size={8} className="text-[var(--success)]" />
                            <span className="text-[8px] text-[var(--text-primary)]">诊断信息</span>
                          </div>
                          <span className="text-[8px] px-1 bg-[var(--success)]/20 text-[var(--success)] rounded">通过</span>
                        </div>
                      </div>
                    </div>

                    {/* Content QC */}
                    <div className="bg-[var(--background)] rounded p-1.5 border border-[var(--border)]">
                      <h4 className="text-[9px] font-medium text-[var(--text-primary)] mb-1">内涵质控</h4>
                      <div className="grid grid-cols-2 gap-1">
                        <div className="flex items-center justify-between p-1 bg-[var(--warning)]/10 border border-[var(--warning)]/20 rounded">
                          <div className="flex items-center gap-1">
                            <AlertTriangle size={8} className="text-[var(--warning)]" />
                            <span className="text-[8px] text-[var(--text-primary)]">诊断依据</span>
                          </div>
                          <span className="text-[8px] px-1 bg-[var(--warning)]/20 text-[var(--warning)] rounded">提示</span>
                        </div>
                        <div className="flex items-center justify-between p-1 bg-[var(--success)]/10 border border-[var(--success)]/20 rounded">
                          <div className="flex items-center gap-1">
                            <CheckCircle size={8} className="text-[var(--success)]" />
                            <span className="text-[8px] text-[var(--text-primary)]">用药合理</span>
                          </div>
                          <span className="text-[8px] px-1 bg-[var(--success)]/20 text-[var(--success)] rounded">通过</span>
                        </div>
                      </div>
                    </div>

                    {/* Problems */}
                    <div className="flex-1 bg-[var(--background)] rounded p-1.5 border border-[var(--border)] overflow-hidden">
                      <h4 className="text-[9px] font-medium text-[var(--text-primary)] mb-1">问题列表</h4>
                      <div className="h-full overflow-y-auto space-y-1" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                        {selectedRecord.problems?.map((p) => (
                          <div key={p.id} className={`p-1 rounded border ${getSeverityStyle(p.severity)}`}>
                            <div className="flex items-center gap-1 mb-0.5">
                              {getSeverityIcon(p.severity)}
                              <span className="text-[8px] font-medium text-[var(--text-primary)]">{p.type}</span>
                              <span className="text-[8px] px-1 bg-[var(--surface)]/50 rounded">{p.severity}</span>
                            </div>
                            <p className="text-[8px] text-[var(--text-secondary)]">{p.description}</p>
                          </div>
                        ))}
                        {!selectedRecord.problems?.length && (
                          <p className="text-[9px] text-[var(--text-disabled)] text-center py-2">无问题记录</p>
                        )}
                      </div>
                    </div>

                    {/* Feedback */}
                    <div className="bg-[var(--background)] rounded p-1.5 border border-[var(--border)]">
                      <h4 className="text-[9px] font-medium text-[var(--text-primary)] mb-1">问题反馈</h4>
                      <div className="space-y-1 mb-1">
                        <div className="flex items-start gap-1 p-1 bg-[var(--surface)] rounded">
                          <MessageSquare size={8} className="text-[var(--text-disabled)] mt-0.5 shrink-0" />
                          <div>
                            <p className="text-[8px] text-[var(--text-disabled)]">张质控 · 03-21 16:00</p>
                            <p className="text-[8px] text-[var(--text-primary)]">已发回给医生修改</p>
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-1">
                        <input
                          type="text"
                          value={feedbackText}
                          onChange={(e) => setFeedbackText(e.target.value)}
                          placeholder="输入..."
                          className="flex-1 px-1.5 py-1 text-[9px] border border-[var(--border)] rounded bg-[var(--surface)] focus:outline-none focus:border-[var(--primary)]"
                        />
                        <button className="px-1.5 py-1 text-[9px] font-medium text-[var(--text-primary)] bg-[var(--primary)] rounded hover:bg-[var(--primary-dark)]">
                          <Send size={8} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Batch Review Modal */}
      {showBatchModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-[var(--surface)] rounded-xl w-full max-w-md shadow-xl">
            <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border)]">
              <h3 className="text-sm font-semibold text-[var(--text-primary)]">批量审核</h3>
              <button
                onClick={() => { setShowBatchModal(false); setBatchResult(null); }}
                className="text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                ✕
              </button>
            </div>
            <div className="p-4">
              <p className="text-xs text-[var(--text-secondary)] mb-4">
                已选择 <span className="text-[var(--primary)] font-medium">{selectedRecords.length}</span> 份病历，请选择批量操作：
              </p>
              <div className="grid grid-cols-2 gap-3 mb-4">
                <button
                  onClick={() => setBatchResult('pass')}
                  className={`p-4 rounded-lg border-2 transition-colors ${
                    batchResult === 'pass'
                      ? 'border-[var(--success)] bg-[var(--success)]/10'
                      : 'border-[var(--border)] hover:border-[var(--success)]/50'
                  }`}
                >
                  <CheckCircle size={24} className={`mx-auto mb-2 ${batchResult === 'pass' ? 'text-[var(--success)]' : 'text-[var(--text-disabled)]'}`} />
                  <p className={`text-sm font-medium ${batchResult === 'pass' ? 'text-[var(--success)]' : 'text-[var(--text-primary)]'}`}>全部通过</p>
                  <p className="text-[10px] text-[var(--text-secondary)] mt-1">标记为合格病历</p>
                </button>
                <button
                  onClick={() => setBatchResult('fail')}
                  className={`p-4 rounded-lg border-2 transition-colors ${
                    batchResult === 'fail'
                      ? 'border-[var(--error)] bg-[var(--error)]/10'
                      : 'border-[var(--border)] hover:border-[var(--error)]/50'
                  }`}
                >
                  <XCircle size={24} className={`mx-auto mb-2 ${batchResult === 'fail' ? 'text-[var(--error)]' : 'text-[var(--text-disabled)]'}`} />
                  <p className={`text-sm font-medium ${batchResult === 'fail' ? 'text-[var(--error)]' : 'text-[var(--text-primary)]'}`}>全部不通过</p>
                  <p className="text-[10px] text-[var(--text-secondary)] mt-1">发回修改</p>
                </button>
              </div>
              {batchResult && (
                <div className="p-3 bg-[var(--background)] rounded-lg border border-[var(--border)]">
                  <p className="text-xs text-[var(--text-secondary)] mb-2">填写审核意见（可选）</p>
                  <textarea
                    rows={2}
                    placeholder="请输入审核意见..."
                    className={`flex-1 p-3 text-xs border border-[var(--border)] rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 focus:border-[var(--primary)] bg-[var(--surface)] text-[var(--text-primary)]`}
                  />
                </div>
              )}
            </div>
            <div className="flex items-center justify-end gap-2 px-4 py-3 border-t border-[var(--border)]">
              <button
                onClick={() => { setShowBatchModal(false); setBatchResult(null); }}
                className="px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] border border-[var(--border)] rounded-lg hover:bg-[var(--background)]"
              >
                取消
              </button>
              <button
                onClick={() => {
                  if (batchResult) {
                    setSelectedRecords([]);
                    setShowBatchModal(false);
                    setBatchResult(null);
                  }
                }}
                disabled={!batchResult}
                className={`px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] rounded-lg ${
                  batchResult
                    ? 'bg-[var(--primary)] hover:bg-[var(--primary-dark)]'
                    : 'bg-gray-300 cursor-not-allowed'
                }`}
              >
                确认提交
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
