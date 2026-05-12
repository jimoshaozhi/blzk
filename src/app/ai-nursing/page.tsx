'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Users, Heart, Building2, Hospital, CalendarClock, TrendingUp,
  ArrowRight, HandHeart, Bot, Star, DollarSign, Clock, CheckCircle,
  AlertCircle, Activity, Sparkles, Phone, MapPin, Calendar,
  ChevronRight, Bell, BarChart3, RefreshCw, Zap,
} from 'lucide-react';

const stats = [
  { label: '注册用户', value: '4,754', icon: <Users className="w-5 h-5" />, color: '#00B96B', bg: 'bg-emerald-50' },
  { label: '今日订单', value: '138', icon: <CalendarClock className="w-5 h-5" />, color: '#1677FF', bg: 'bg-blue-50' },
  { label: '服务对象', value: '207', icon: <Heart className="w-5 h-5" />, color: '#EB2F96', bg: 'bg-pink-50' },
  { label: '今日营收', value: '¥12,680', icon: <DollarSign className="w-5 h-5" />, color: '#FA8C16', bg: 'bg-orange-50' },
  { label: '好评率', value: '98.2%', icon: <Star className="w-5 h-5" />, color: '#FAAD14', bg: 'bg-yellow-50' },
  { label: '在岗护士', value: '56', icon: <HandHeart className="w-5 h-5" />, color: '#722ED1', bg: 'bg-purple-50' },
];

const recentOrders = [
  { id: 'NO2026042201', patient: '李秀英', service: '术后护理', nurse: '王护士', hospital: '测试项目医院', dept: '外科', time: '09:00-11:00', status: '进行中', amount: 280 },
  { id: 'NO2026042202', patient: '张德明', service: '产后护理', nurse: '赵护士', hospital: '测试项目医院', dept: '妇产科', time: '10:30-12:30', status: '待服务', amount: 320 },
  { id: 'NO2026042203', patient: '刘国庆', service: '老年护理', nurse: '陈护士', hospital: '测试项目医院', dept: '老年科', time: '08:00-10:00', status: '已完成', amount: 200 },
  { id: 'NO2026042204', patient: '陈丽华', service: '换药护理', nurse: '孙护士', hospital: '测试项目医院', dept: '外科', time: '14:00-15:00', status: '待服务', amount: 150 },
  { id: 'NO2026042205', patient: '王建国', service: '静脉输液', nurse: '林护士', hospital: '测试项目医院', dept: '内科', time: '15:30-17:00', status: '已取消', amount: 120 },
];

const aiInsights = [
  { type: 'dispatch', text: 'AI已自动为 3 个紧急订单完成智能派单', time: '2分钟前', color: 'text-emerald-600', bg: 'bg-emerald-50' },
  { type: 'alert', text: '护士王丽今日排班冲突，建议重新调度', time: '15分钟前', color: 'text-orange-600', bg: 'bg-orange-50' },
  { type: 'predict', text: '预测明日下午订单量峰值约 85 单，建议提前备岗', time: '1小时前', color: 'text-blue-600', bg: 'bg-blue-50' },
  { type: 'review', text: '收到 5 条新好评，满意度本周环比上升 2.3%', time: '2小时前', color: 'text-yellow-600', bg: 'bg-yellow-50' },
];

const quickLinks = [
  { label: '用户管理', href: '/ai-nursing/users', icon: <Users className="w-5 h-5" />, color: '#00B96B', desc: '4,754 名用户' },
  { label: '服务对象', href: '/ai-nursing/care-targets', icon: <Heart className="w-5 h-5" />, color: '#EB2F96', desc: '207 位被护理人' },
  { label: '科室库', href: '/ai-nursing/departments', icon: <Building2 className="w-5 h-5" />, color: '#722ED1', desc: '73 个科室' },
  { label: '医院管理', href: '/ai-nursing/hospitals', icon: <Hospital className="w-5 h-5" />, color: '#1677FF', desc: '1 家医院' },
  { label: '订单管理', href: '/ai-nursing/orders', icon: <CalendarClock className="w-5 h-5" />, color: '#FA8C16', desc: '138 单今日' },
  { label: '经营分析', href: '/ai-nursing/analytics', icon: <TrendingUp className="w-5 h-5" />, color: '#13C2C2', desc: '数据报表' },
];

const statusColor: Record<string, string> = {
  '进行中': 'bg-blue-50 text-[#1677FF]',
  '待服务': 'bg-orange-50 text-[#FA8C16]',
  '已完成': 'bg-emerald-50 text-[#00B96B]',
  '已取消': 'bg-gray-100 text-gray-400',
};

export default function AiNursingPage() {
  const [activeTab, setActiveTab] = useState<'overview' | 'dispatch'>('overview');

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <HandHeart className="w-6 h-6 text-emerald-500" />
            <h1 className="text-2xl font-bold text-[var(--text-primary)]">AI护理全栈服务</h1>
            <span className="text-xs px-2 py-0.5 bg-emerald-100 text-emerald-700 rounded-full border border-emerald-200">AI驱动</span>
          </div>
          <p className="text-[var(--text-secondary)]">智能化护理服务调度与管理平台，覆盖用户、订单、科室、经营全流程</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-4 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors text-sm">
            <Zap className="w-4 h-4" /> AI智能派单
          </button>
          <button className="flex items-center gap-2 px-4 py-2 border border-[var(--border)] rounded-lg text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] text-sm transition-colors">
            <RefreshCw className="w-4 h-4" /> 刷新
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-6 gap-4 mb-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white rounded-lg border border-[var(--border)] p-4">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-lg ${stat.bg} flex items-center justify-center`} style={{ color: stat.color }}>
                {stat.icon}
              </div>
              <div>
                <p className="text-xl font-bold text-[var(--text-primary)]">{stat.value}</p>
                <p className="text-xs text-[var(--text-secondary)]">{stat.label}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6">
        {[
          { id: 'overview', label: '平台概览', icon: <BarChart3 className="w-4 h-4" /> },
          { id: 'dispatch', label: 'AI派单中心', icon: <Bot className="w-4 h-4" /> },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as typeof activeTab)}
            className={`flex items-center gap-2 px-4 py-2 text-sm rounded-lg transition-colors ${
              activeTab === tab.id
                ? 'bg-emerald-100 text-emerald-700 border border-emerald-200'
                : 'bg-white text-[var(--text-secondary)] border border-[var(--border)] hover:bg-[var(--surface-hover)]'
            }`}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'overview' && (
        <div className="grid grid-cols-3 gap-6">
          {/* Quick Links */}
          <div className="col-span-1">
            <div className="bg-white rounded-lg border border-[var(--border)] p-4">
              <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-4">功能入口</h3>
              <div className="space-y-2">
                {quickLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="flex items-center justify-between p-3 rounded-lg hover:bg-emerald-50 transition-colors group border border-transparent hover:border-emerald-100"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg flex items-center justify-center bg-gray-50 group-hover:bg-white transition-colors" style={{ color: link.color }}>
                        {link.icon}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-[var(--text-primary)]">{link.label}</p>
                        <p className="text-xs text-[var(--text-secondary)]">{link.desc}</p>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-[var(--text-secondary)] group-hover:text-emerald-500 transition-colors" />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Recent Orders */}
          <div className="col-span-2">
            <div className="bg-white rounded-lg border border-[var(--border)] p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-[var(--text-primary)]">今日订单</h3>
                <Link href="/ai-nursing/orders" className="text-xs text-emerald-600 hover:text-emerald-700 flex items-center gap-1">
                  查看全部 <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[var(--border)]">
                    {['订单号', '患者', '服务项目', '护士', '时段', '金额', '状态'].map((h) => (
                      <th key={h} className="pb-2 text-left text-xs font-medium text-[var(--text-secondary)]">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map((order) => (
                    <tr key={order.id} className="border-b border-[var(--border)] last:border-0 hover:bg-emerald-50/30 transition-colors">
                      <td className="py-3 text-xs text-[var(--text-secondary)]">{order.id.slice(-6)}</td>
                      <td className="py-3 text-sm font-medium text-[var(--text-primary)]">{order.patient}</td>
                      <td className="py-3 text-sm text-[var(--text-secondary)]">{order.service}</td>
                      <td className="py-3 text-sm text-[var(--text-secondary)]">{order.nurse}</td>
                      <td className="py-3 text-xs text-[var(--text-secondary)]">{order.time}</td>
                      <td className="py-3 text-sm font-medium text-[var(--text-primary)]">¥{order.amount}</td>
                      <td className="py-3">
                        <span className={`px-2 py-0.5 text-xs rounded-full ${statusColor[order.status]}`}>{order.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* AI Insights */}
          <div className="col-span-3">
            <div className="bg-white rounded-lg border border-[var(--border)] p-4">
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-4 h-4 text-emerald-500" />
                <h3 className="text-sm font-semibold text-[var(--text-primary)]">AI智能洞察</h3>
                <span className="px-2 py-0.5 text-xs bg-emerald-100 text-emerald-700 rounded-full">实时更新</span>
              </div>
              <div className="grid grid-cols-4 gap-3">
                {aiInsights.map((insight, i) => (
                  <div key={i} className={`p-3 rounded-lg ${insight.bg}`}>
                    <p className={`text-sm font-medium ${insight.color} mb-1`}>{insight.text}</p>
                    <p className="text-xs text-[var(--text-secondary)]">{insight.time}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'dispatch' && (
        <div className="grid grid-cols-3 gap-6">
          {/* Pending dispatch */}
          <div className="col-span-1 bg-white rounded-lg border border-[var(--border)] p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-[var(--text-primary)]">待派单队列</h3>
              <span className="px-2 py-0.5 text-xs bg-orange-50 text-orange-600 rounded-full border border-orange-100">8 条待处理</span>
            </div>
            <div className="space-y-3">
              {[
                { patient: '赵晓梅', service: '术后护理', urgency: '紧急', time: '今日 14:00', dept: '外科' },
                { patient: '孙长江', service: '老年陪护', urgency: '普通', time: '今日 15:30', dept: '老年科' },
                { patient: '钱文博', service: '母婴护理', urgency: '紧急', time: '今日 16:00', dept: '妇产科' },
                { patient: '周慧', service: '静脉输液', urgency: '普通', time: '明日 09:00', dept: '内科' },
              ].map((item, i) => (
                <div key={i} className="p-3 border border-[var(--border)] rounded-lg hover:border-emerald-300 transition-colors">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm font-medium text-[var(--text-primary)]">{item.patient}</span>
                    <span className={`px-1.5 py-0.5 text-xs rounded ${item.urgency === '紧急' ? 'bg-red-50 text-red-600' : 'bg-gray-100 text-gray-500'}`}>{item.urgency}</span>
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] mb-1">{item.service} · {item.dept}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[var(--text-secondary)] flex items-center gap-1"><Clock className="w-3 h-3" />{item.time}</span>
                    <button className="px-2 py-1 text-xs bg-emerald-500 text-white rounded hover:bg-emerald-600 transition-colors">AI派单</button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Nurse availability */}
          <div className="col-span-1 bg-white rounded-lg border border-[var(--border)] p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-[var(--text-primary)]">护士排班状态</h3>
              <span className="px-2 py-0.5 text-xs bg-emerald-50 text-emerald-600 rounded-full border border-emerald-100">56 在岗</span>
            </div>
            <div className="space-y-2">
              {[
                { name: '王丽护士', dept: '外科', status: '空闲', orders: 2, rating: 4.9 },
                { name: '张芳护士', dept: '妇产科', status: '服务中', orders: 4, rating: 4.8 },
                { name: '刘婷护士', dept: '老年科', status: '空闲', orders: 1, rating: 5.0 },
                { name: '陈梅护士', dept: '内科', status: '服务中', orders: 3, rating: 4.7 },
                { name: '林静护士', dept: '外科', status: '空闲', orders: 2, rating: 4.9 },
              ].map((nurse, i) => (
                <div key={i} className="flex items-center justify-between p-2.5 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 text-xs font-medium">
                      {nurse.name[0]}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-[var(--text-primary)]">{nurse.name}</p>
                      <p className="text-xs text-[var(--text-secondary)]">{nurse.dept}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`px-1.5 py-0.5 text-xs rounded ${nurse.status === '空闲' ? 'bg-emerald-50 text-emerald-600' : 'bg-blue-50 text-blue-600'}`}>{nurse.status}</span>
                    <p className="text-xs text-[var(--text-secondary)] mt-0.5">★{nurse.rating}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* AI dispatch result */}
          <div className="col-span-1 bg-white rounded-lg border border-[var(--border)] p-4">
            <div className="flex items-center gap-2 mb-4">
              <Bot className="w-4 h-4 text-emerald-500" />
              <h3 className="text-sm font-semibold text-[var(--text-primary)]">AI派单建议</h3>
            </div>
            <div className="space-y-3">
              {[
                { patient: '赵晓梅', nurse: '王丽护士', match: 96, reason: '专业匹配·距离近·好评率高' },
                { patient: '钱文博', nurse: '张芳护士', match: 94, reason: '妇产专科·经验丰富' },
                { patient: '孙长江', nurse: '刘婷护士', match: 91, reason: '老年护理资质·时间契合' },
              ].map((rec, i) => (
                <div key={i} className="p-3 bg-emerald-50 border border-emerald-100 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-[var(--text-primary)]">{rec.patient} → {rec.nurse}</span>
                    <span className="text-sm font-bold text-emerald-600">{rec.match}%</span>
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] mb-2">{rec.reason}</p>
                  <div className="h-1.5 bg-emerald-100 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${rec.match}%` }} />
                  </div>
                  <div className="flex gap-2 mt-2">
                    <button className="flex-1 py-1 text-xs bg-emerald-500 text-white rounded hover:bg-emerald-600 transition-colors">确认派单</button>
                    <button className="flex-1 py-1 text-xs border border-[var(--border)] text-[var(--text-secondary)] rounded hover:bg-gray-50 transition-colors">重新匹配</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
