'use client';

import { useState } from 'react';
import { Search, Download, RefreshCw, Eye, CalendarClock, DollarSign, Clock, ChevronLeft, ChevronRight, Filter, Bot, Loader2, CheckCircle, X, Zap, MapPin, Star, Briefcase } from 'lucide-react';

interface DispatchResult {
  recommendNurse: string;
  matchScore: number;
  reasons: string[];
  alternatives: { nurse: string; score: number; reason: string }[];
}

interface Order {
  id: string;
  patient: string;
  user: string;
  service: string;
  nurse: string;
  hospital: string;
  dept: string;
  date: string;
  time: string;
  amount: number;
  status: string;
  payStatus: string;
}

const initialOrders: Order[] = [
  { id: 'NO2026042201', patient: '李秀英', user: '随风微笑', service: '术后护理', nurse: '王丽护士', hospital: '测试项目医院', dept: '外科', date: '2026-04-22', time: '09:00-11:00', amount: 280, status: '进行中', payStatus: '已支付' },
  { id: 'NO2026042202', patient: '张德明', user: '边芊', service: '产后护理', nurse: '张芳护士', hospital: '测试项目医院', dept: '妇产科', date: '2026-04-22', time: '10:30-12:30', amount: 320, status: '待服务', payStatus: '已支付' },
  { id: 'NO2026042203', patient: '刘国庆', user: '臻妙木雕', service: '老年护理', nurse: '刘婷护士', hospital: '测试项目医院', dept: '老年科', date: '2026-04-22', time: '08:00-10:00', amount: 200, status: '已完成', payStatus: '已支付' },
  { id: 'NO2026042204', patient: '陈丽华', user: '陈学提', service: '换药护理', nurse: '陈梅护士', hospital: '测试项目医院', dept: '外科', date: '2026-04-22', time: '14:00-15:00', amount: 150, status: '待服务', payStatus: '已支付' },
  { id: 'NO2026042205', patient: '王建国', user: '浩明9', service: '静脉输液', nurse: '林静护士', hospital: '测试项目医院', dept: '内科', date: '2026-04-22', time: '15:30-17:00', amount: 120, status: '已取消', payStatus: '已退款' },
  { id: 'NO2026042206', patient: '赵晓梅', user: '随风微笑', service: '母婴护理', nurse: '待分配', hospital: '测试项目医院', dept: '妇产科', date: '2026-04-22', time: '16:00-18:00', amount: 380, status: '待派单', payStatus: '已支付' },
  { id: 'NO2026042207', patient: '周文静', user: '周文静', service: '术后护理', nurse: '待分配', hospital: '测试项目医院', dept: '外科', date: '2026-04-23', time: '09:00-11:00', amount: 280, status: '待派单', payStatus: '已支付' },
  { id: 'NO2026042208', patient: '吴大伟', user: '吴大伟', service: '老年陪护', nurse: '待分配', hospital: '测试项目医院', dept: '老年科', date: '2026-04-23', time: '14:00-18:00', amount: 400, status: '待派单', payStatus: '已支付' },
  { id: 'NO2026042101', patient: '孙长江', user: '浩明9', service: '老年陪护', nurse: '刘婷护士', hospital: '测试项目医院', dept: '老年科', date: '2026-04-21', time: '09:00-13:00', amount: 400, status: '已完成', payStatus: '已支付' },
  { id: 'NO2026042102', patient: '钱文博', user: '边芊', service: '换药护理', nurse: '王丽护士', hospital: '测试项目医院', dept: '外科', date: '2026-04-21', time: '11:00-12:00', amount: 150, status: '已完成', payStatus: '已支付' },
];

const statusColor: Record<string, string> = {
  '进行中': 'bg-blue-50 text-[#1677FF] border-blue-100',
  '待服务': 'bg-orange-50 text-orange-600 border-orange-100',
  '已完成': 'bg-emerald-50 text-emerald-600 border-emerald-100',
  '已取消': 'bg-gray-100 text-gray-400 border-gray-200',
  '待派单': 'bg-yellow-50 text-yellow-600 border-yellow-100',
};

const payColor: Record<string, string> = {
  '已支付': 'text-emerald-600',
  '已退款': 'text-red-500',
  '待支付': 'text-orange-500',
};

export default function OrdersPage() {
  const [filterStatus, setFilterStatus] = useState('全部');
  const [search, setSearch] = useState('');
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [dispatchingId, setDispatchingId] = useState<string | null>(null);
  const [dispatchResult, setDispatchResult] = useState<DispatchResult | null>(null);
  const [dispatchOrder, setDispatchOrder] = useState<Order | null>(null);
  const [showModal, setShowModal] = useState(false);

  const statuses = ['全部', '待派单', '待服务', '进行中', '已完成', '已取消'];

  const filtered = orders.filter((o) => {
    const matchStatus = filterStatus === '全部' || o.status === filterStatus;
    const matchSearch = !search || o.patient.includes(search) || o.id.includes(search) || o.nurse.includes(search);
    return matchStatus && matchSearch;
  });

  const totalAmount = filtered.filter(o => o.payStatus === '已支付').reduce((s, o) => s + o.amount, 0);

  const handleAIDispatch = async (order: Order) => {
    setDispatchingId(order.id);
    setDispatchOrder(order);
    setDispatchResult(null);
    setShowModal(true);
    try {
      const res = await fetch('/api/ai-dispatch', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ order }),
      });
      if (res.ok) {
        const data = await res.json();
        setDispatchResult(data);
      }
    } catch {
      // error handled by UI
    } finally {
      setDispatchingId(null);
    }
  };

  const confirmDispatch = (nurseName: string) => {
    if (!dispatchOrder) return;
    setOrders(prev => prev.map(o =>
      o.id === dispatchOrder.id ? { ...o, nurse: nurseName, status: '待服务' } : o
    ));
    setShowModal(false);
    setDispatchResult(null);
    setDispatchOrder(null);
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-[var(--text-primary)] mb-1">订单管理</h1>
        <p className="text-[var(--text-secondary)]">查看护理服务订单全流程状态，支持多维度筛选与导出</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-5 gap-4 mb-6">
        {[
          { label: '总订单', value: orders.length, color: 'text-[#1677FF]', bg: 'bg-blue-50' },
          { label: '待派单', value: orders.filter(o => o.status === '待派单').length, color: 'text-yellow-600', bg: 'bg-yellow-50' },
          { label: '进行中', value: orders.filter(o => o.status === '进行中').length, color: 'text-[#1677FF]', bg: 'bg-blue-50' },
          { label: '已完成', value: orders.filter(o => o.status === '已完成').length, color: 'text-emerald-600', bg: 'bg-emerald-50' },
          { label: '已收款', value: `¥${orders.filter(o => o.payStatus === '已支付').reduce((s, o) => s + o.amount, 0)}`, color: 'text-orange-600', bg: 'bg-orange-50' },
        ].map((s, i) => (
          <div key={i} className="bg-white rounded-lg border border-[var(--border)] p-4 flex items-center gap-3">
            <div className={`w-10 h-10 rounded-lg ${s.bg} flex items-center justify-center ${s.color}`}>
              <CalendarClock className="w-5 h-5" />
            </div>
            <div>
              <p className={`text-xl font-bold ${s.color}`}>{s.value}</p>
              <p className="text-xs text-[var(--text-secondary)]">{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Filter Bar */}
      <div className="bg-white rounded-lg border border-[var(--border)] p-4 mb-4">
        <div className="flex flex-wrap items-center gap-3 mb-3">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-secondary)]" />
            <input
              type="text"
              placeholder="订单号、患者姓名、护士姓名"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 border border-[var(--border)] rounded-lg text-sm focus:outline-none focus:border-emerald-400"
            />
          </div>
          <button className="px-4 py-2 bg-emerald-500 text-white rounded-lg text-sm hover:bg-emerald-600 transition-colors">查询</button>
          <button onClick={() => { setSearch(''); setFilterStatus('全部'); }}
            className="px-4 py-2 border border-[var(--border)] rounded-lg text-sm text-[var(--text-secondary)] hover:bg-gray-50 transition-colors">重置</button>
          <div className="ml-auto flex gap-2">
            <button className="flex items-center gap-1.5 px-3 py-2 border border-[var(--border)] rounded-lg text-sm text-[var(--text-secondary)] hover:bg-gray-50 transition-colors">
              <Download className="w-4 h-4" /> 导出
            </button>
            <button className="p-2 border border-[var(--border)] rounded-lg text-[var(--text-secondary)] hover:bg-gray-50 transition-colors">
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </div>
        <div className="flex gap-2">
          {statuses.map((s) => (
            <button
              key={s}
              onClick={() => setFilterStatus(s)}
              className={`px-3 py-1.5 text-sm rounded-lg transition-colors ${
                filterStatus === s
                  ? 'bg-emerald-100 text-emerald-700 border border-emerald-200'
                  : 'border border-[var(--border)] text-[var(--text-secondary)] hover:bg-gray-50'
              }`}
            >
              {s}
              {s !== '全部' && (
                <span className="ml-1 text-xs opacity-70">
                  {orders.filter(o => o.status === s).length}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg border border-[var(--border)] overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 border-b border-[var(--border)]">
              {['订单号', '患者', '服务项目', '护士', '医院/科室', '服务日期', '服务时段', '金额', '状态', '支付', '操作'].map(h => (
                <th key={h} className="px-3 py-3 text-left text-xs font-medium text-[var(--text-secondary)]">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((order) => (
              <tr key={order.id} className="border-b border-[var(--border)] last:border-0 hover:bg-emerald-50/30 transition-colors">
                <td className="px-3 py-3 text-xs text-[var(--text-secondary)]">{order.id}</td>
                <td className="px-3 py-3">
                  <div>
                    <p className="text-sm font-medium text-[var(--text-primary)]">{order.patient}</p>
                    <p className="text-xs text-[var(--text-secondary)]">{order.user}</p>
                  </div>
                </td>
                <td className="px-3 py-3 text-sm text-[var(--text-primary)]">{order.service}</td>
                <td className="px-3 py-3 text-sm text-[var(--text-secondary)]">{order.nurse}</td>
                <td className="px-3 py-3">
                  <p className="text-xs text-[var(--text-primary)]">{order.hospital}</p>
                  <p className="text-xs text-[var(--text-secondary)]">{order.dept}</p>
                </td>
                <td className="px-3 py-3 text-sm text-[var(--text-secondary)]">{order.date}</td>
                <td className="px-3 py-3 text-xs text-[var(--text-secondary)]">{order.time}</td>
                <td className="px-3 py-3 text-sm font-medium text-[var(--text-primary)]">¥{order.amount}</td>
                <td className="px-3 py-3">
                  <span className={`px-2 py-0.5 text-xs rounded-full border ${statusColor[order.status]}`}>{order.status}</span>
                </td>
                <td className="px-3 py-3">
                  <span className={`text-xs font-medium ${payColor[order.payStatus]}`}>{order.payStatus}</span>
                </td>
                <td className="px-3 py-3">
                  <div className="flex items-center gap-2">
                    <button className="flex items-center gap-1 text-xs text-emerald-600 hover:text-emerald-700">
                      <Eye className="w-3.5 h-3.5" /> 详情
                    </button>
                    {order.status === '待派单' && (
                      <button
                        onClick={() => handleAIDispatch(order)}
                        disabled={dispatchingId === order.id}
                        className="flex items-center gap-1 text-xs text-white bg-emerald-500 hover:bg-emerald-600 px-2 py-1 rounded transition-colors disabled:opacity-50"
                      >
                        {dispatchingId === order.id ? <Loader2 className="w-3 h-3 animate-spin" /> : <Bot className="w-3 h-3" />}
                        AI派单
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="flex items-center justify-between px-4 py-3 border-t border-[var(--border)] bg-gray-50">
          <span className="text-sm text-[var(--text-secondary)]">共 {filtered.length} 条</span>
          <div className="flex items-center gap-1">
            <select className="px-2 py-1 border border-[var(--border)] rounded text-xs text-[var(--text-secondary)]"><option>10条/页</option></select>
            <button className="p-1 rounded border border-[var(--border)] text-[var(--text-secondary)] disabled:opacity-40" disabled><ChevronLeft className="w-4 h-4" /></button>
            <button className="w-7 h-7 rounded text-xs bg-emerald-500 text-white">1</button>
            <button className="p-1 rounded border border-[var(--border)] text-[var(--text-secondary)] hover:bg-white"><ChevronRight className="w-4 h-4" /></button>
          </div>
        </div>
      </div>

      {/* AI Dispatch Modal */}
      {showModal && dispatchOrder && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={() => { setShowModal(false); setDispatchResult(null); }}>
          <div className="bg-white rounded-xl shadow-2xl w-[560px] max-h-[80vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            {/* Header */}
            <div className="flex items-center justify-between p-5 border-b border-[var(--border)]">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center">
                  <Bot className="w-4 h-4 text-emerald-600" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[var(--text-primary)]">AI智能派单</h3>
                  <span className="text-[10px] text-[var(--text-secondary)]">DeepSeek 智能匹配引擎</span>
                </div>
              </div>
              <button onClick={() => { setShowModal(false); setDispatchResult(null); }} className="p-1 rounded hover:bg-gray-100 text-[var(--text-secondary)]">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Order Info */}
            <div className="px-5 py-3 bg-gray-50 border-b border-[var(--border)]">
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div><span className="text-[var(--text-secondary)]">订单号：</span><span className="font-medium text-[var(--text-primary)]">{dispatchOrder.id}</span></div>
                <div><span className="text-[var(--text-secondary)]">患者：</span><span className="font-medium text-[var(--text-primary)]">{dispatchOrder.patient}</span></div>
                <div><span className="text-[var(--text-secondary)]">服务项目：</span><span className="font-medium text-emerald-600">{dispatchOrder.service}</span></div>
                <div><span className="text-[var(--text-secondary)]">科室：</span><span className="font-medium text-[var(--text-primary)]">{dispatchOrder.dept}</span></div>
                <div><span className="text-[var(--text-secondary)]">日期：</span><span className="font-medium text-[var(--text-primary)]">{dispatchOrder.date} {dispatchOrder.time}</span></div>
                <div><span className="text-[var(--text-secondary)]">金额：</span><span className="font-medium text-orange-600">¥{dispatchOrder.amount}</span></div>
              </div>
            </div>

            {/* Result */}
            <div className="p-5">
              {!dispatchResult ? (
                <div className="flex flex-col items-center justify-center py-10">
                  <Loader2 className="w-8 h-8 animate-spin text-emerald-500 mb-3" />
                  <p className="text-sm font-medium text-[var(--text-primary)]">DeepSeek 正在分析最佳匹配...</p>
                  <p className="text-xs text-[var(--text-secondary)] mt-1">综合评估专业能力、距离、负载和评分</p>
                </div>
              ) : (
                <>
                  {/* Recommended Nurse */}
                  <div className="mb-4">
                    <div className="flex items-center gap-1.5 mb-3">
                      <Zap className="w-3.5 h-3.5 text-emerald-500" />
                      <span className="text-xs font-semibold text-[var(--text-primary)]">AI推荐护士</span>
                    </div>
                    <div className="border-2 border-emerald-200 bg-emerald-50/50 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center text-white font-bold text-sm">
                            {dispatchResult.recommendNurse[0]}
                          </div>
                          <div>
                            <p className="text-sm font-bold text-[var(--text-primary)]">{dispatchResult.recommendNurse}</p>
                            <p className="text-xs text-[var(--text-secondary)]">AI推荐 · 最佳匹配</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <div className="text-right">
                            <p className="text-lg font-bold text-emerald-600">{dispatchResult.matchScore}</p>
                            <p className="text-[10px] text-[var(--text-secondary)]">匹配度</p>
                          </div>
                        </div>
                      </div>
                      <div className="space-y-1.5">
                        {dispatchResult.reasons.map((r, i) => (
                          <div key={i} className="flex items-start gap-2">
                            <CheckCircle className="w-3.5 h-3.5 text-emerald-500 mt-0.5 shrink-0" />
                            <span className="text-xs text-[var(--text-secondary)]">{r}</span>
                          </div>
                        ))}
                      </div>
                      <button
                        onClick={() => confirmDispatch(dispatchResult.recommendNurse)}
                        className="mt-4 w-full py-2 bg-emerald-500 text-white rounded-lg text-sm font-medium hover:bg-emerald-600 transition-colors flex items-center justify-center gap-1.5"
                      >
                        <CheckCircle className="w-4 h-4" /> 确认派单给 {dispatchResult.recommendNurse}
                      </button>
                    </div>
                  </div>

                  {/* Alternatives */}
                  {dispatchResult.alternatives && dispatchResult.alternatives.length > 0 && (
                    <div>
                      <p className="text-xs font-semibold text-[var(--text-primary)] mb-2">备选方案</p>
                      <div className="space-y-2">
                        {dispatchResult.alternatives.map((alt, i) => (
                          <div key={i} className="flex items-center justify-between p-3 border border-[var(--border)] rounded-lg hover:bg-gray-50 transition-colors">
                            <div className="flex items-center gap-2.5">
                              <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 font-medium text-xs">
                                {alt.nurse[0]}
                              </div>
                              <div>
                                <p className="text-sm font-medium text-[var(--text-primary)]">{alt.nurse}</p>
                                <p className="text-xs text-[var(--text-secondary)]">{alt.reason}</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-3">
                              <span className="text-sm font-bold text-[var(--text-secondary)]">{alt.score}</span>
                              <button
                                onClick={() => confirmDispatch(alt.nurse)}
                                className="px-3 py-1.5 border border-emerald-200 text-emerald-600 rounded-lg text-xs hover:bg-emerald-50 transition-colors"
                              >
                                选择
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
