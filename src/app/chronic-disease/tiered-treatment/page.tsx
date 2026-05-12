'use client';

import { useState } from 'react';
import { ArrowUpDown, Building2, Users, Clock, CheckCircle, AlertCircle, Video, FileText, ArrowLeftRight, Package, Truck, MapPin, Pill, Store, Home, Activity, Sparkles, Brain, TrendingUp, Calendar, AlertTriangle, Bed, FileTextIcon, BarChart3 } from 'lucide-react';

const referrals = [
  { id: 'R001', patient: '王建国', from: '社区卫生服务中心', to: '市第一医院', type: '上转', disease: '糖尿病足', status: 'pending', time: '2026-03-28 09:30' },
  { id: 'R002', patient: '李秀英', from: '市第一医院', to: '社区卫生服务中心', type: '下转', disease: '高血压稳定期', status: 'completed', time: '2026-03-27 14:20' },
  { id: 'R003', patient: '张德明', from: '市第一医院', to: '省人民医院', type: '上转', disease: '冠心病搭桥评估', status: 'pending', time: '2026-03-28 10:15' },
  { id: 'R004', patient: '陈丽华', from: '社区卫生服务中心', to: '市第一医院', type: '上转', disease: '糖尿病合并肾病', status: 'completed', time: '2026-03-26 16:45' },
  { id: 'R005', patient: '刘国庆', from: '市第一医院', to: '社区卫生服务中心', type: '下转', disease: '慢阻肺稳定期', status: 'pending', time: '2026-03-28 11:00' },
];

const hospitals = [
  { name: '市第一医院', level: '三甲', capacity: 2000, patients: 1245, specialists: 356 },
  { name: '省人民医院', level: '三甲', capacity: 2500, patients: 1876, specialists: 423 },
  { name: '社区卫生服务中心', level: '社区', capacity: 100, patients: 89, specialists: 15 },
  { name: '区中心医院', level: '二甲', capacity: 500, patients: 345, specialists: 78 },
];

const meetings = [
  { id: 1, title: '糖尿病多学科会诊', patient: '王建国', time: '2026-03-29 14:00', participants: '内分泌科、心内科、血管外科', status: '待开始' },
  { id: 2, title: '高血压病例讨论', patient: '李秀英', time: '2026-03-29 15:30', participants: '心内科、肾内科', status: '待开始' },
];

// 双向转诊数据
const twoWayReferrals = [
  { id: 'TR001', patient: '赵红梅', fromDept: '心内科', fromHospital: '市第一医院', toDept: '内分泌科', toHospital: '市第一医院', type: '科间转诊', reason: '血糖控制不佳，调整治疗方案', status: 'processing', time: '2026-03-28 09:00' },
  { id: 'TR002', patient: '孙伟', fromDept: '骨科', fromHospital: '区中心医院', toDept: '康复科', toHospital: '区中心医院', type: '科间转诊', reason: '术后康复治疗', status: 'completed', time: '2026-03-27 14:30' },
  { id: 'TR003', patient: '周建军', fromDept: '急诊科', fromHospital: '市第一医院', toDept: 'ICU', toHospital: '市第一医院', type: '科间转诊', reason: '病情危重，需重症监护', status: 'pending', time: '2026-03-28 11:20' },
  { id: 'TR004', patient: '吴晓东', fromDept: '老年病科', fromHospital: '社区卫生服务中心', toDept: '呼吸内科', toHospital: '市第一医院', type: '上转', reason: '肺部感染加重', status: 'processing', time: '2026-03-28 08:45' },
  { id: 'TR005', patient: '郑丽娟', fromDept: '眼科', fromHospital: '省人民医院', toDept: '老年病科', toHospital: '社区卫生服务中心', type: '下转', reason: '病情稳定，回归社区管理', status: 'completed', time: '2026-03-26 16:00' },
];

// 处方流转数据
const prescriptions = [
  { id: 'P001', patient: '王建国', hospital: '市第一医院', drug: '胰岛素注射液（优泌林）', specs: '3ml:300iu', pharmacy: '老百姓大药房', status: '配送中', orderTime: '2026-03-28 10:30', deliveryTime: '2026-03-28 14:20', tracker: '京东快递 JD1234567890' },
  { id: 'P002', patient: '李秀英', hospital: '市第一医院', drug: '硝苯地平缓释片', specs: '20mg*30片', pharmacy: '益丰大药房', status: '已送达', orderTime: '2026-03-27 09:15', deliveryTime: '2026-03-27 16:45', tracker: '顺丰速运 SF9876543210' },
  { id: 'P003', patient: '张德明', hospital: '省人民医院', drug: '阿托伐他汀钙片', specs: '20mg*7片', pharmacy: '老百姓大药房', status: '待发货', orderTime: '2026-03-28 11:00', deliveryTime: '-', tracker: '-' },
  { id: 'P004', patient: '陈丽华', hospital: '市第一医院', drug: '二甲双胍肠溶片', specs: '0.5g*48片', pharmacy: '一心堂大药房', status: '已送达', orderTime: '2026-03-26 15:30', deliveryTime: '2026-03-26 19:00', tracker: '圆通速递 YT5555555555' },
  { id: 'P005', patient: '刘国庆', hospital: '区中心医院', drug: '硫酸沙丁胺醇吸入气雾剂', specs: '100μg*200掀', pharmacy: '益丰大药房', status: '配送中', orderTime: '2026-03-28 08:20', deliveryTime: '2026-03-28 13:10', tracker: '京东快递 JD1111222233' },
];

// 药店数据
const pharmacies = [
  { name: '老百姓大药房', distance: '1.2km', rating: 4.8, address: '市中路123号', available: true, drugs: 2560 },
  { name: '益丰大药房', distance: '1.5km', rating: 4.7, address: '解放路456号', available: true, drugs: 2340 },
  { name: '一心堂大药房', distance: '2.0km', rating: 4.6, address: '和平路789号', available: true, drugs: 2180 },
  { name: '大参林药房', distance: '2.3km', rating: 4.5, address: '建设路321号', available: false, drugs: 2050 },
];

export default function TieredTreatmentPage() {
  const [activeTab, setActiveTab] = useState('referrals');
  const [statusFilter, setStatusFilter] = useState('全部');

  const filteredReferrals = referrals.filter(r => statusFilter === '全部' || r.status === statusFilter);

  return (
    <div className="h-screen bg-[var(--background)] flex flex-col overflow-hidden">
      {/* Header */}
      <header className="bg-[var(--surface)] border-b border-[var(--border)] px-4 py-2 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-lg flex items-center justify-center">
            <Activity className="w-4 h-4 text-[var(--text-primary)]" />
          </div>
          <a href="/" className="p-1.5 hover:bg-[var(--surface-hover)] rounded-lg">
            <Home size={18} className="text-[var(--text-secondary)]" />
          </a>
          <span className="text-base font-semibold text-[var(--text-primary)]">分级诊疗</span>
        </div>
      </header>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-3">
      <div className="mb-6 mt-2">

      <div className="grid grid-cols-6 gap-4 mb-6">
        <div className="card p-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">
              <ArrowUpDown className="w-6 h-6 text-[#1677FF]" />
            </div>
            <div>
              <p className="text-2xl font-bold text-[var(--text-primary)]">234</p>
              <p className="text-xs text-[var(--text-secondary)]">本月转诊</p>
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/20 to-cyan-600/20 flex items-center justify-center">
              <ArrowLeftRight className="w-6 h-6 text-[#13C2C2]" />
            </div>
            <div>
              <p className="text-2xl font-bold text-[var(--text-primary)]">89</p>
              <p className="text-xs text-[var(--text-secondary)]">双向转诊</p>
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500/20 to-orange-600/20 flex items-center justify-center">
              <Clock className="w-6 h-6 text-[#FA541C]" />
            </div>
            <div>
              <p className="text-2xl font-bold text-[var(--text-primary)]">18</p>
              <p className="text-xs text-[var(--text-secondary)]">待处理</p>
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-[#52C41A]" />
            </div>
            <div>
              <p className="text-2xl font-bold text-[var(--text-primary)]">216</p>
              <p className="text-xs text-[var(--text-secondary)]">已完成</p>
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-purple-50 flex items-center justify-center">
              <Truck className="w-6 h-6 text-[#722ED1]" />
            </div>
            <div>
              <p className="text-2xl font-bold text-[var(--text-primary)]">156</p>
              <p className="text-xs text-[var(--text-secondary)]">处方流转</p>
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-pink-500/20 to-pink-600/20 flex items-center justify-center">
              <Video className="w-6 h-6 text-pink-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-[var(--text-primary)]">12</p>
              <p className="text-xs text-[var(--text-secondary)]">远程会诊</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex gap-2 mb-6">
        {['referrals', 'two-way', 'prescription', 'hospitals', 'meetings', 'ai'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 text-sm rounded-lg transition-colors ${
              activeTab === tab
                ? 'bg-blue-50 text-[#1677FF] border border-blue-200'
                : 'bg-[var(--surface)] text-[var(--text-secondary)] hover:bg-[var(--surface-hover)]'
            }`}
          >
            {tab === 'referrals' ? '转诊管理' : tab === 'two-way' ? '双向转诊' : tab === 'prescription' ? '处方流转' : tab === 'hospitals' ? '医联体' : tab === 'meetings' ? '多学科会诊' : 'AI智能'}
          </button>
        ))}
      </div>
      </div>

      {activeTab === 'referrals' && (
        <>
          <div className="flex gap-2 mb-4">
            {['全部', 'pending', 'completed'].map((status) => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`px-3 py-1 text-sm rounded-full transition-colors ${
                  statusFilter === status
                    ? 'bg-blue-50 text-[#1677FF] border border-blue-200'
                    : 'bg-[var(--surface)] text-[var(--text-secondary)] border border-[var(--border)] hover:bg-[var(--surface-hover)]'
                }`}
              >
                {status === '全部' ? '全部' : status === 'pending' ? '待处理' : '已完成'}
              </button>
            ))}
          </div>
          <div className="card overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[var(--border)] bg-[var(--surface)]">
                  <th className="px-4 py-3 text-left text-sm font-medium text-[var(--text-secondary)]">患者</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-[var(--text-secondary)]">转诊类型</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-[var(--text-secondary)]">转出机构</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-[var(--text-secondary)]">转入机构</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-[var(--text-secondary)]">病种</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-[var(--text-secondary)]">状态</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-[var(--text-secondary)]">时间</th>
                </tr>
              </thead>
              <tbody>
                {filteredReferrals.map((r) => (
                  <tr key={r.id} className="border-b border-[var(--border)] hover:bg-[var(--surface-hover)]">
                    <td className="px-4 py-4 text-[var(--text-primary)] font-medium">{r.patient}</td>
                    <td className="px-4 py-4">
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        r.type === '上转' ? 'bg-orange-500/20 text-[#FA541C]' : 'bg-blue-50 text-[#1677FF]'
                      }`}>
                        {r.type}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-[var(--text-secondary)] text-sm">{r.from}</td>
                    <td className="px-4 py-4 text-[var(--text-secondary)] text-sm">{r.to}</td>
                    <td className="px-4 py-4 text-[var(--text-primary)] text-sm">{r.disease}</td>
                    <td className="px-4 py-4">
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        r.status === 'completed' ? 'bg-green-50 text-[#52C41A]' : 'bg-orange-500/20 text-[#FA541C]'
                      }`}>
                        {r.status === 'completed' ? '已完成' : '待处理'}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-[var(--text-secondary)] text-sm">{r.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {activeTab === 'hospitals' && (
        <div className="grid grid-cols-2 gap-4">
          {hospitals.map((h, idx) => (
            <div key={idx} className="card p-4">
              <div className="flex items-start gap-4 mb-4">
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${
                  h.level === '三甲' ? 'bg-gradient-to-br from-red-500/20 to-red-600/20' :
                  h.level === '二甲' ? 'bg-gradient-to-br from-orange-500/20 to-orange-600/20' :
                  'bg-blue-50'
                }`}>
                  <Building2 className={`w-7 h-7 ${
                    h.level === '三甲' ? 'text-[#FF4D4F]' :
                    h.level === '二甲' ? 'text-[#FA541C]' :
                    'text-[#1677FF]'
                  }`} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-[var(--text-primary)] font-medium">{h.name}</h3>
                    <span className={`px-2 py-0.5 text-xs rounded ${
                      h.level === '三甲' ? 'bg-red-50 text-[#FF4D4F]' :
                      h.level === '二甲' ? 'bg-orange-500/20 text-[#FA541C]' :
                      'bg-blue-50 text-[#1677FF]'
                    }`}>
                      {h.level}
                    </span>
                  </div>
                  <p className="text-sm text-[var(--text-secondary)]">Capacity: {h.capacity} beds</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-3 bg-[var(--background)] rounded-lg">
                  <p className="text-xl font-bold text-[var(--text-primary)]">{h.patients}</p>
                  <p className="text-xs text-[var(--text-secondary)]">在院患者</p>
                </div>
                <div className="text-center p-3 bg-[var(--background)] rounded-lg">
                  <p className="text-xl font-bold text-[var(--text-primary)]">{h.specialists}</p>
                  <p className="text-xs text-[var(--text-secondary)]">专家数</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'two-way' && (
        <>
          <div className="card overflow-hidden">
            <div className="p-4 border-b border-[var(--border)] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <ArrowLeftRight className="w-5 h-5 text-[#13C2C2]" />
                <span className="text-[var(--text-primary)] font-medium">双向转诊记录</span>
              </div>
              <button className="px-4 py-2 bg-cyan-500/20 text-[#13C2C2] border border-cyan-500/30 rounded-lg hover:bg-cyan-500/30 transition-colors text-sm">
                + 新建转诊
              </button>
            </div>
            <table className="w-full">
              <thead>
                <tr className="border-b border-[var(--border)] bg-[var(--surface)]">
                  <th className="px-4 py-3 text-left text-sm font-medium text-[var(--text-secondary)]">患者</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-[var(--text-secondary)]">转诊类型</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-[var(--text-secondary)]">转出科室/医院</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-[var(--text-secondary)]">转入科室/医院</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-[var(--text-secondary)]">转诊原因</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-[var(--text-secondary)]">状态</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-[var(--text-secondary)]">时间</th>
                </tr>
              </thead>
              <tbody>
                {twoWayReferrals.map((r) => (
                  <tr key={r.id} className="border-b border-[var(--border)] hover:bg-[var(--surface-hover)]">
                    <td className="px-4 py-4 text-[var(--text-primary)] font-medium">{r.patient}</td>
                    <td className="px-4 py-4">
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        r.type === '上转' ? 'bg-orange-500/20 text-[#FA541C]' :
                        r.type === '下转' ? 'bg-blue-50 text-[#1677FF]' :
                        'bg-cyan-500/20 text-[#13C2C2]'
                      }`}>
                        {r.type}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <div className="text-[var(--text-secondary)] text-sm">{r.fromDept}</div>
                      <div className="text-xs text-[var(--text-secondary)]">{r.fromHospital}</div>
                    </td>
                    <td className="px-4 py-4">
                      <div className="text-white text-sm">{r.toDept}</div>
                      <div className="text-xs text-[var(--text-secondary)]">{r.toHospital}</div>
                    </td>
                    <td className="px-4 py-4 text-[var(--text-secondary)] text-sm max-w-xs truncate">{r.reason}</td>
                    <td className="px-4 py-4">
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        r.status === 'completed' ? 'bg-green-50 text-[#52C41A]' :
                        r.status === 'processing' ? 'bg-blue-50 text-[#1677FF]' :
                        'bg-orange-500/20 text-[#FA541C]'
                      }`}>
                        {r.status === 'completed' ? '已完成' : r.status === 'processing' ? '进行中' : '待处理'}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-[var(--text-secondary)] text-sm">{r.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {activeTab === 'prescription' && (
        <>
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="card p-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center">
                  <Package className="w-6 h-6 text-[#52C41A]" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[var(--text-primary)]">156</p>
                  <p className="text-xs text-[var(--text-secondary)]">处方流转总数</p>
                </div>
              </div>
            </div>
            <div className="card p-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">
                  <Truck className="w-6 h-6 text-[#1677FF]" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[var(--text-primary)]">89</p>
                  <p className="text-xs text-[var(--text-secondary)]">配送中</p>
                </div>
              </div>
            </div>
            <div className="card p-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-purple-50 flex items-center justify-center">
                  <Store className="w-6 h-6 text-[#722ED1]" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[var(--text-primary)]">67</p>
                  <p className="text-xs text-[var(--text-secondary)]">已送达</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-6">
            <div className="col-span-2">
              <div className="card overflow-hidden">
                <div className="p-4 border-b border-[var(--border)]">
                  <div className="flex items-center gap-3">
                    <Pill className="w-5 h-5 text-[#722ED1]" />
                    <span className="text-[var(--text-primary)] font-medium">处方列表</span>
                  </div>
                </div>
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-[var(--border)] bg-[var(--surface)]">
                      <th className="px-4 py-3 text-left text-sm font-medium text-[var(--text-secondary)]">患者</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-[var(--text-secondary)]">药品信息</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-[var(--text-secondary)]">药店</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-[var(--text-secondary)]">状态</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-[var(--text-secondary)]">下单时间</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-[var(--text-secondary)]">物流</th>
                    </tr>
                  </thead>
                  <tbody>
                    {prescriptions.map((p) => (
                      <tr key={p.id} className="border-b border-[var(--border)] hover:bg-[var(--surface-hover)]">
                        <td className="px-4 py-4 text-[var(--text-primary)] font-medium">{p.patient}</td>
                        <td className="px-4 py-4">
                          <div className="text-white text-sm">{p.drug}</div>
                          <div className="text-xs text-[var(--text-secondary)]">{p.specs}</div>
                        </td>
                        <td className="px-4 py-4 text-[var(--text-secondary)] text-sm">{p.pharmacy}</td>
                        <td className="px-4 py-4">
                          <span className={`px-2 py-1 text-xs rounded-full ${
                            p.status === '已送达' ? 'bg-green-50 text-[#52C41A]' :
                            p.status === '配送中' ? 'bg-blue-50 text-[#1677FF]' :
                            'bg-orange-500/20 text-[#FA541C]'
                          }`}>
                            {p.status}
                          </span>
                        </td>
                        <td className="px-4 py-4 text-[var(--text-secondary)] text-sm">{p.orderTime}</td>
                        <td className="px-4 py-4">
                          {p.tracker !== '-' ? (
                            <span className="text-[#1677FF] text-sm cursor-pointer hover:underline">{p.tracker}</span>
                          ) : (
                            <span className="text-[var(--text-secondary)] text-sm">-</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <div className="card p-4">
                <div className="flex items-center gap-3 mb-4">
                  <Store className="w-5 h-5 text-[#FA541C]" />
                  <span className="text-[var(--text-primary)] font-medium">附近药店</span>
                </div>
                <div className="space-y-3">
                  {pharmacies.map((ph, idx) => (
                    <div key={idx} className="p-3 bg-[var(--background)] rounded-lg">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h4 className="text-white text-sm font-medium">{ph.name}</h4>
                          <p className="text-xs text-[var(--text-secondary)] flex items-center gap-1 mt-1">
                            <MapPin size={12} /> {ph.address}
                          </p>
                        </div>
                        <span className={`px-2 py-0.5 text-xs rounded-full ${
                          ph.available ? 'bg-green-50 text-[#52C41A]' : 'bg-gray-500/20 text-gray-400'
                        }`}>
                          {ph.available ? '营业中' : '休息中'}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-[var(--text-secondary)]">{ph.distance} · ★{ph.rating}</span>
                        <span className="text-xs text-[var(--text-secondary)]">药品 {ph.drugs}+</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {activeTab === 'meetings' && (
        <div className="space-y-4">
          {meetings.map((m) => (
            <div key={m.id} className="card p-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500/20 to-indigo-600/20 flex items-center justify-center">
                  <Users className="w-6 h-6 text-[#722ED1]" />
                </div>
                <div className="flex-1">
                  <h3 className="text-[var(--text-primary)] font-medium mb-1">{m.title}</h3>
                  <p className="text-sm text-[var(--text-secondary)]">{m.patient} · {m.participants}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-[var(--text-primary)] mb-1">{m.time}</p>
                  <span className="px-2 py-1 text-xs bg-orange-500/20 text-[#FA541C] rounded-full">{m.status}</span>
                </div>
                <button className="px-4 py-2 bg-purple-500/20 text-[#722ED1] border border-purple-500/30 rounded-lg hover:bg-purple-500/30 transition-colors">
                  加入
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'ai' && (
        <>
          {/* AI Stats */}
          <div className="grid grid-cols-5 gap-4 mb-6">
            <div className="card p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center">
                  <Brain className="w-5 h-5 text-[#722ED1]" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[var(--text-primary)]">456</p>
                  <p className="text-xs text-[var(--text-secondary)]">智能分级</p>
                </div>
              </div>
            </div>
            <div className="card p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
                  <FileTextIcon className="w-5 h-5 text-[#1677FF]" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[var(--text-primary)]">128</p>
                  <p className="text-xs text-[var(--text-secondary)]">MDT摘要</p>
                </div>
              </div>
            </div>
            <div className="card p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center">
                  <Bed className="w-5 h-5 text-[#52C41A]" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[var(--text-primary)]">89%</p>
                  <p className="text-xs text-[var(--text-secondary)]">床位预测准确</p>
                </div>
              </div>
            </div>
            <div className="card p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500/20 to-orange-600/20 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-[#FA541C]" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[var(--text-primary)]">23</p>
                  <p className="text-xs text-[var(--text-secondary)]">转诊优化建议</p>
                </div>
              </div>
            </div>
            <div className="card p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-500/20 to-red-600/20 flex items-center justify-center">
                  <AlertTriangle className="w-5 h-5 text-[#FF4D4F]" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[var(--text-primary)]">12</p>
                  <p className="text-xs text-[var(--text-secondary)]">资源预警</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 mb-6">
            {/* Smart Referral Triage */}
            <div className="card p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-[var(--text-primary)] font-medium flex items-center gap-2">
                  <Brain className="w-4 h-4 text-[#722ED1]" /> 智能转诊分级
                </h3>
                <span className="px-2 py-1 text-xs bg-purple-500/20 text-[#722ED1] rounded">AI推荐</span>
              </div>
              <div className="space-y-3">
                {[
                  { patient: '王建国', condition: '糖尿病足溃烂', currentLevel: '社区', recommendedLevel: '三甲专科', confidence: 94, reason: ' Wagner分级3级，需专科处理' },
                  { patient: '李秀英', condition: '高血压合并糖尿病', currentLevel: '三甲', recommendedLevel: '社区管理', confidence: 88, reason: '指标稳定，适合下转社区' },
                  { patient: '张德明', condition: '冠心病待评估', currentLevel: '三甲', recommendedLevel: '三甲心内科', confidence: 92, reason: '需冠脉造影评估，建议留院' },
                  { patient: '陈丽华', condition: '糖尿病肾病早期', currentLevel: '社区', recommendedLevel: '二甲肾内科', confidence: 85, reason: '需进一步检查肾功能' },
                ].map((item, idx) => (
                  <div key={idx} className="p-4 bg-[var(--background)] rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-[var(--text-primary)] font-medium">{item.patient}</span>
                          <span className="px-2 py-0.5 text-xs bg-blue-50 text-[#1677FF] rounded">{item.condition}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <span className="text-[var(--text-secondary)]">{item.currentLevel}</span>
                          <ArrowLeftRight className="w-3 h-3 text-[#722ED1]" />
                          <span className="text-[#722ED1] font-medium">{item.recommendedLevel}</span>
                        </div>
                      </div>
                      <span className="px-2 py-1 text-xs bg-green-50 text-[#52C41A] rounded">{item.confidence}%置信</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-3 h-3 text-[#13C2C2]" />
                      <span className="text-xs text-[var(--text-secondary)]">{item.reason}</span>
                    </div>
                    <div className="flex gap-2 mt-3">
                      <button className="px-3 py-1.5 text-xs bg-green-50 text-[#52C41A] rounded hover:bg-green-500/30 transition-colors">
                        采纳建议
                      </button>
                      <button className="px-3 py-1.5 text-xs bg-[var(--surface)] text-[var(--text-secondary)] rounded hover:bg-[var(--surface-hover)] transition-colors">
                        人工审核
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* MDT Summary Generation */}
            <div className="card p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-[var(--text-primary)] font-medium flex items-center gap-2">
                  <FileTextIcon className="w-4 h-4 text-[#1677FF]" /> MDT摘要生成
                </h3>
                <button className="flex items-center gap-2 px-3 py-1.5 text-sm bg-blue-50 text-[#1677FF] border border-blue-200 rounded-lg hover:bg-blue-500/30 transition-colors">
                  <Sparkles className="w-4 h-4" /> 生成摘要
                </button>
              </div>
              <div className="space-y-3">
                {[
                  { patient: '王建国', topic: '糖尿病足MDT', summary: '患者糖尿病史10年，足部溃疡3月余...建议：1. 强化血糖控制 2. 血管评估 3. 考虑介入治疗', participants: '内分泌科、血管外科、骨科', generated: '2026-03-28 15:30' },
                  { patient: '张德明', topic: '冠心病血运重建', summary: '冠脉造影示三支病变，前降支近端95%狭窄...建议：1. PCI或CABG评估 2. 优化药物治疗', participants: '心内科、心外科、影像科', generated: '2026-03-27 14:20' },
                ].map((item, idx) => (
                  <div key={idx} className="p-4 bg-[var(--background)] rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <span className="text-[var(--text-primary)] font-medium">{item.patient}</span>
                        <span className="ml-2 px-2 py-0.5 text-xs bg-purple-500/20 text-[#722ED1] rounded">{item.topic}</span>
                      </div>
                      <span className="text-xs text-[var(--text-secondary)]">{item.generated}</span>
                    </div>
                    <div className="p-3 bg-[var(--surface)] rounded-lg mb-3">
                      <p className="text-sm text-[var(--text-primary)] mb-2">AI生成摘要：</p>
                      <p className="text-xs text-[var(--text-secondary)]">{item.summary}</p>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-[var(--text-secondary)]">参与科室：{item.participants}</span>
                      <div className="flex gap-2">
                        <button className="px-2 py-1 text-xs bg-blue-50 text-[#1677FF] rounded hover:bg-blue-500/30 transition-colors">
                          查看全文
                        </button>
                        <button className="px-2 py-1 text-xs bg-green-50 text-[#52C41A] rounded hover:bg-green-500/30 transition-colors">
                          确认
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 mb-6">
            {/* Bed Availability Prediction */}
            <div className="card p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-[var(--text-primary)] font-medium flex items-center gap-2">
                  <Bed className="w-4 h-4 text-[#52C41A]" /> 床位预测
                </h3>
                <div className="flex gap-2">
                  <button className="px-3 py-1.5 text-xs bg-blue-50 text-[#1677FF] border border-blue-200 rounded hover:bg-blue-500/30 transition-colors">
                    <BarChart3 className="w-3 h-3 inline mr-1" /> 趋势
                  </button>
                  <button className="px-3 py-1.5 text-xs bg-green-50 text-[#52C41A] border border-green-200 rounded hover:bg-green-500/30 transition-colors">
                    <Calendar className="w-3 h-3 inline mr-1" /> 预约
                  </button>
                </div>
              </div>
              <div className="space-y-3">
                {[
                  { hospital: '市第一医院', department: '心内科', current: 45, total: 60, prediction: '明日出院5人，床位紧张', availability: 25, waitTime: '3-5天' },
                  { hospital: '市第一医院', department: '内分泌科', current: 38, total: 50, prediction: '床位充足，可立即入院', availability: 76, waitTime: '1天' },
                  { hospital: '省人民医院', department: '心外科', current: 28, total: 40, prediction: '床位紧张，建议提前预约', availability: 30, waitTime: '5-7天' },
                  { hospital: '区中心医院', department: '呼吸内科', current: 22, total: 30, prediction: '床位一般，等待时间较短', availability: 27, waitTime: '2-3天' },
                ].map((item, idx) => (
                  <div key={idx} className="p-3 bg-[var(--background)] rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <span className="text-[var(--text-primary)] font-medium">{item.hospital}</span>
                        <span className="ml-2 px-2 py-0.5 text-xs bg-blue-50 text-[#1677FF] rounded">{item.department}</span>
                      </div>
                      <span className={`px-2 py-0.5 text-xs rounded ${
                        item.availability >= 50 ? 'bg-green-50 text-[#52C41A]' :
                        item.availability >= 25 ? 'bg-orange-500/20 text-[#FA541C]' :
                        'bg-red-50 text-[#FF4D4F]'
                      }`}>
                        可用 {item.availability}%
                      </span>
                    </div>
                    <div className="mb-2">
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-[var(--text-secondary)]">占用床位: {item.current}/{item.total}</span>
                        <span className="text-[var(--text-secondary)]">等待: {item.waitTime}</span>
                      </div>
                      <div className="h-2 bg-[var(--surface)] rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            item.availability >= 50 ? 'bg-green-500' :
                            item.availability >= 25 ? 'bg-orange-500' :
                            'bg-red-500'
                          }`}
                          style={{ width: `${(item.current / item.total) * 100}%` }}
                        />
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-3 h-3 text-[#13C2C2]" />
                      <span className="text-xs text-[var(--text-secondary)]">{item.prediction}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Resource Allocation Optimization */}
            <div className="card p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-[var(--text-primary)] font-medium flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-[#FA541C]" /> 资源调配优化
                </h3>
                <button className="flex items-center gap-2 px-3 py-1.5 text-sm bg-orange-500/20 text-[#FA541C] border border-orange-500/30 rounded-lg hover:bg-orange-500/30 transition-colors">
                  <Sparkles className="w-4 h-4" /> 智能调度
                </button>
              </div>
              <div className="space-y-3">
                {[
                  { type: '专家下沉', count: 8, action: '安排内分泌科专家到社区坐诊', impact: '可分流30%患者', urgency: 'high' },
                  { type: '床位协调', count: 5, action: '市一院心内科向区中心医院转出稳定患者', impact: '释放三甲床位给重症', urgency: 'medium' },
                  { type: '药品调配', count: 12, action: '社区紧缺药品从医联体中心统一配送', impact: '解决社区缺药问题', urgency: 'medium' },
                  { type: '检查互认', count: 23, action: '推动检验结果区域内互认', impact: '减少重复检查，节省费用', urgency: 'low' },
                ].map((item, idx) => (
                  <div key={idx} className={`p-4 rounded-lg border ${
                    item.urgency === 'high' ? 'bg-red-50 border-red-200' :
                    item.urgency === 'medium' ? 'bg-orange-50 border-orange-500/30' :
                    'bg-green-50 border-green-200'
                  }`}>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 text-xs bg-blue-50 text-[#1677FF] rounded">{item.type}</span>
                        <span className="text-[var(--text-primary)] font-medium">{item.count}项</span>
                      </div>
                      <span className={`px-2 py-0.5 text-xs rounded ${
                        item.urgency === 'high' ? 'bg-red-50 text-[#FF4D4F]' :
                        item.urgency === 'medium' ? 'bg-orange-500/20 text-[#FA541C]' :
                        'bg-green-50 text-[#52C41A]'
                      }`}>
                        {item.urgency === 'high' ? '紧急' : item.urgency === 'medium' ? '一般' : '建议'}
                      </span>
                    </div>
                    <p className="text-sm text-[var(--text-primary)] mb-2">{item.action}</p>
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-3 h-3 text-[#13C2C2]" />
                      <span className="text-xs text-[var(--text-secondary)]">{item.impact}</span>
                    </div>
                    <button className={`mt-3 w-full px-3 py-2 text-xs rounded transition-colors ${
                      item.urgency === 'high' ? 'bg-red-50 text-[#FF4D4F] hover:bg-red-500/30' :
                      item.urgency === 'medium' ? 'bg-orange-500/20 text-[#FA541C] hover:bg-orange-500/30' :
                      'bg-green-50 text-[#52C41A] hover:bg-green-500/30'
                    }`}>
                      执行优化
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* System Alerts */}
          <div className="card p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[var(--text-primary)] font-medium flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-[#FF4D4F]" /> 系统预警
              </h3>
              <button className="flex items-center gap-2 px-3 py-1.5 text-sm bg-red-50 text-[#FF4D4F] border border-red-200 rounded-lg hover:bg-red-500/30 transition-colors">
                <Brain className="w-4 h-4" /> 全量扫描
              </button>
            </div>
            <div className="grid grid-cols-4 gap-4">
              {[
                { type: '转诊超时', count: 5, desc: '超过48小时未处理的转诊申请', severity: 'high' },
                { type: '床位预警', count: 8, desc: '三甲医院特定科室床位使用率>95%', severity: 'high' },
                { type: '处方异常', count: 12, desc: '同一药品多处取药的可疑处方', severity: 'medium' },
                { type: '数据延迟', count: 3, desc: '部分医联体单位数据同步延迟>24h', severity: 'low' },
              ].map((item, idx) => (
                <div key={idx} className={`p-4 rounded-lg border ${
                  item.severity === 'high' ? 'bg-red-50 border-red-200' :
                  item.severity === 'medium' ? 'bg-orange-50 border-orange-500/30' :
                  'bg-yellow-500/10 border-yellow-500/30'
                }`}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="px-2 py-1 text-xs bg-blue-50 text-[#1677FF] rounded">{item.type}</span>
                    <span className="text-2xl font-bold text-[var(--text-primary)]">{item.count}</span>
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] mb-3">{item.desc}</p>
                  <button className={`w-full px-3 py-2 text-xs rounded transition-colors ${
                    item.severity === 'high' ? 'bg-red-50 text-[#FF4D4F] hover:bg-red-500/30' :
                    item.severity === 'medium' ? 'bg-orange-500/20 text-[#FA541C] hover:bg-orange-500/30' :
                    'bg-yellow-500/20 text-yellow-400 hover:bg-yellow-500/30'
                  }`}>
                    处理
                  </button>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
    </div>
  );
}
