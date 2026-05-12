'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Smartphone, Watch, Heart, Activity, Footprints, Apple, Droplets, Wind, Thermometer, Battery, Wifi, QrCode, Bell, MessageCircle, Video, FileText, Settings, Plus, RefreshCw, CheckCircle, AlertTriangle, ArrowLeft, Download, Upload, Phone, Users, Building2, TrendingUp, TrendingDown, Minus, Clock, Home } from 'lucide-react';

const deviceStats = [
  { name: '智能血糖仪', bound: 456, active: 412, todayData: 2845 },
  { name: '智能血压计', bound: 389, active: 356, todayData: 1923 },
  { name: '智能手表', bound: 567, active: 534, todayData: 12580 },
  { name: '智能体脂秤', bound: 234, active: 198, todayData: 876 },
];

const recentHealthData = [
  { type: '血糖', value: '6.8', unit: 'mmol/L', time: '10:30', patient: '王建国', trend: 'down', status: 'normal' },
  { type: '血压', value: '128/82', unit: 'mmHg', time: '10:25', patient: '王建国', trend: 'stable', status: 'normal' },
  { type: '心率', value: '72', unit: 'bpm', time: '10:20', patient: '张德明', trend: 'stable', status: 'normal' },
  { type: '血氧', value: '98', unit: '%', time: '10:15', patient: '张德明', trend: 'stable', status: 'normal' },
  { type: '步数', value: '8500', unit: '步', time: '今日', patient: '张德明', trend: 'up', status: 'normal' },
  { type: '体重', value: '68.5', unit: 'kg', time: '09:00', patient: '陈丽华', trend: 'down', status: 'normal' },
  { type: '血糖', value: '9.2', unit: 'mmol/L', time: '09:15', patient: '陈丽华', trend: 'up', status: 'high' },
  { type: '血压', value: '145/92', unit: 'mmHg', time: '09:15', patient: '李秀英', trend: 'up', status: 'high' },
];

const appVersions = [
  { version: 'v2.3.1', status: 'current', patients: 1856, releaseDate: '2026-03-15' },
  { version: 'v2.3.0', status: 'deprecated', patients: 234, releaseDate: '2026-02-28' },
  { version: 'v2.2.5', status: 'deprecated', patients: 45, releaseDate: '2026-01-20' },
];

const pushNotifications = [
  { id: 1, type: 'medication', title: '用药提醒', content: '王建国 - 二甲双胍 500mg', time: '10:00', status: 'sent', delivered: 1856 },
  { id: 2, type: 'followup', title: '随访提醒', content: '李秀英 - 血压监测记录', time: '09:30', status: 'sent', delivered: 1845 },
  { id: 3, type: 'education', title: '健康科普', content: '糖尿病患者运动指南', time: '09:00', status: 'sent', delivered: 1802 },
  { id: 4, type: 'alert', title: '指标预警', content: '陈丽华 - 血糖偏高', time: '09:15', status: 'sent', delivered: 1856 },
];

const onlinePatients = [
  { name: '王建国', device: '智能血糖仪', lastActive: '2分钟前', signal: 85 },
  { name: '张德明', device: '智能手表', lastActive: '5分钟前', signal: 92 },
  { name: '李秀英', device: '智能血压计', lastActive: '10分钟前', signal: 78 },
  { name: '陈丽华', device: '智能体脂秤', lastActive: '30分钟前', signal: 60 },
  { name: '刘国庆', device: '智能血糖仪', lastActive: '1小时前', signal: 45 },
  { name: '赵小梅', device: '智能手表', lastActive: '离线', signal: 0 },
];

const dataSyncLogs = [
  { patient: '王建国', device: '血糖仪', dataType: '血糖记录', records: 28, syncTime: '10:30', status: 'success' },
  { patient: '张德明', device: '手表', dataType: '运动心率', records: 156, syncTime: '10:25', status: 'success' },
  { patient: '李秀英', device: '血压计', dataType: '血压记录', records: 15, syncTime: '10:15', status: 'success' },
  { patient: '陈丽华', device: '体脂秤', dataType: '体重数据', records: 1, syncTime: '09:00', status: 'failed' },
];

export default function MobileAppPage() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="h-screen bg-[var(--background)] flex flex-col overflow-hidden">
      {/* Header */}
      <header className="bg-[var(--surface)] border-b border-[var(--border)] px-4 py-2 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-[#13C2C2] rounded-lg flex items-center justify-center">
            <Smartphone className="w-4 h-4 text-[var(--text-primary)]" />
          </div>
          <a href="/" className="p-1.5 hover:bg-[var(--surface-hover)] rounded-lg">
            <Home size={18} className="text-[var(--text-secondary)]" />
          </a>
          <span className="text-base font-semibold text-[var(--text-primary)]">移动端管理</span>
        </div>
        <Link href="/chronic-disease/patient-education" className="p-2 hover:bg-[var(--surface-hover)] rounded-lg transition-colors">
          <ArrowLeft className="w-5 h-5 text-[var(--text-secondary)]" />
        </Link>
      </header>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-3">
      <div className="flex items-center gap-4 mb-6 mt-2">

      <div className="grid grid-cols-5 gap-4 mb-6">
        <div className="card p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
              <Smartphone className="w-5 h-5 text-[#1677FF]" />
            </div>
            <div>
              <p className="text-2xl font-bold text-[var(--text-primary)]">1,856</p>
              <p className="text-xs text-[var(--text-secondary)]">App安装用户</p>
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center">
              <Wifi className="w-5 h-5 text-[#52C41A]" />
            </div>
            <div>
              <p className="text-2xl font-bold text-[var(--text-primary)]">1,502</p>
              <p className="text-xs text-[var(--text-secondary)]">在线设备</p>
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center">
              <Activity className="w-5 h-5 text-[#722ED1]" />
            </div>
            <div>
              <p className="text-2xl font-bold text-[var(--text-primary)]">18.2K</p>
              <p className="text-xs text-[var(--text-secondary)]">今日数据点</p>
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500/20 to-orange-600/20 flex items-center justify-center">
              <Bell className="w-5 h-5 text-[#FA541C]" />
            </div>
            <div>
              <p className="text-2xl font-bold text-[var(--text-primary)]">1,856</p>
              <p className="text-xs text-[var(--text-secondary)]">推送送达</p>
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500/20 to-teal-600/20 flex items-center justify-center">
              <Battery className="w-5 h-5 text-[#13C2C2]" />
            </div>
            <div>
              <p className="text-2xl font-bold text-[var(--text-primary)]">92%</p>
              <p className="text-xs text-[var(--text-secondary)]">App版本率</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex gap-2 mb-6">
        {[
          { id: 'dashboard', label: '数据看板', icon: <Activity className="w-4 h-4" /> },
          { id: 'devices', label: '设备管理', icon: <Watch className="w-4 h-4" /> },
          { id: 'notifications', label: '推送管理', icon: <Bell className="w-4 h-4" /> },
          { id: 'online', label: '在线用户', icon: <Users className="w-4 h-4" /> },
          { id: 'sync', label: '数据同步', icon: <RefreshCw className="w-4 h-4" /> },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-2 text-sm rounded-lg transition-colors ${
              activeTab === tab.id
                ? 'bg-teal-500/20 text-[#13C2C2] border border-teal-500/30'
                : 'bg-[var(--surface)] text-[var(--text-secondary)] hover:bg-[var(--surface-hover)]'
            }`}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>
      </div>

      {activeTab === 'dashboard' && (
        <>
          <div className="grid grid-cols-4 gap-4 mb-6">
            {deviceStats.map((device, idx) => (
              <div key={idx} className="card p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[var(--text-primary)] font-medium">{device.name}</span>
                  <span className="px-2 py-0.5 text-xs bg-green-50 text-[#52C41A] rounded">活跃 {Math.round(device.active / device.bound * 100)}%</span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="text-center p-2 bg-[var(--background)] rounded">
                    <p className="text-xl font-bold text-[var(--text-primary)]">{device.bound}</p>
                    <p className="text-xs text-[var(--text-secondary)]">绑定数</p>
                  </div>
                  <div className="text-center p-2 bg-[var(--background)] rounded">
                    <p className="text-xl font-bold text-[#52C41A]">{device.todayData.toLocaleString()}</p>
                    <p className="text-xs text-[var(--text-secondary)]">今日数据</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="card p-4 mb-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[var(--text-primary)] font-medium">实时健康数据</h3>
              <div className="flex gap-2">
                <button className="flex items-center gap-2 px-3 py-1.5 text-sm bg-blue-50 text-[#1677FF] border border-blue-200 rounded-lg hover:bg-blue-500/30 transition-colors">
                  <Download className="w-4 h-4" /> 导出
                </button>
                <button className="flex items-center gap-2 px-3 py-1.5 text-sm bg-teal-500/20 text-[#13C2C2] border border-teal-500/30 rounded-lg hover:bg-teal-500/30 transition-colors">
                  <RefreshCw className="w-4 h-4" /> 刷新
                </button>
              </div>
            </div>
            <div className="grid grid-cols-4 gap-4">
              {recentHealthData.map((data, idx) => (
                <div key={idx} className={`p-4 rounded-lg border ${
                  data.status === 'high' ? 'bg-red-50 border-red-200' : 'bg-[var(--background)] border-[var(--border)]'
                }`}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      {data.type === '血糖' && <Droplets className="w-4 h-4 text-[#FF4D4F]" />}
                      {data.type === '血压' && <Heart className="w-4 h-4 text-[#1677FF]" />}
                      {data.type === '心率' && <Heart className="w-4 h-4 text-[#722ED1]" />}
                      {data.type === '血氧' && <Wind className="w-4 h-4 text-[#13C2C2]" />}
                      {data.type === '步数' && <Footprints className="w-4 h-4 text-[#52C41A]" />}
                      {data.type === '体重' && <Apple className="w-4 h-4 text-[#FA541C]" />}
                      <span className="text-white text-sm">{data.type}</span>
                    </div>
                    {data.trend === 'up' && <TrendingUp className="w-4 h-4 text-[#FF4D4F]" />}
                    {data.trend === 'down' && <TrendingDown className="w-4 h-4 text-[#52C41A]" />}
                    {data.trend === 'stable' && <Minus className="w-4 h-4 text-gray-400" />}
                  </div>
                  <div className="text-center mb-2">
                    <p className={`text-2xl font-bold ${data.status === 'high' ? 'text-[#FF4D4F]' : 'text-white'}`}>{data.value}</p>
                    <p className="text-xs text-[var(--text-secondary)]">{data.unit}</p>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-[var(--text-secondary)]">{data.patient}</span>
                    <span className="text-[var(--text-secondary)]">{data.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="card p-4">
              <h3 className="text-[var(--text-primary)] font-medium mb-4">App版本分布</h3>
              <div className="space-y-3">
                {appVersions.map((version, idx) => (
                  <div key={idx} className="p-3 bg-[var(--background)] rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Smartphone className="w-5 h-5 text-[#1677FF]" />
                        <span className="text-[var(--text-primary)] font-medium">{version.version}</span>
                        {version.status === 'current' && (
                          <span className="px-2 py-0.5 text-xs bg-green-50 text-[#52C41A] rounded">当前版本</span>
                        )}
                      </div>
                      <span className="text-[var(--text-secondary)] text-sm">{version.releaseDate}</span>
                    </div>
                    <p className="text-xs text-[var(--text-secondary)]">{version.patients} 用户使用此版本</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="card p-4">
              <h3 className="text-[var(--text-primary)] font-medium mb-4">快捷功能配置</h3>
              <div className="grid grid-cols-4 gap-3">
                {[
                  { name: '血糖记录', icon: <Droplets className="w-5 h-5" />, color: 'red' },
                  { name: '血压记录', icon: <Heart className="w-5 h-5" />, color: 'blue' },
                  { name: '运动打卡', icon: <Footprints className="w-5 h-5" />, color: 'green' },
                  { name: '用药提醒', icon: <Bell className="w-5 h-5" />, color: 'orange' },
                  { name: '饮食记录', icon: <Apple className="w-5 h-5" />, color: 'purple' },
                  { name: '在线问诊', icon: <Phone className="w-5 h-5" />, color: 'teal' },
                  { name: '学习课程', icon: <Video className="w-5 h-5" />, color: 'indigo' },
                  { name: '健康报告', icon: <FileText className="w-5 h-5" />, color: 'gray' },
                ].map((item, idx) => (
                  <div key={idx} className="p-3 bg-[var(--background)] rounded-lg text-center hover:border-blue-500/50 border border-transparent transition-colors cursor-pointer">
                    <div className={`w-10 h-10 rounded-xl mx-auto mb-2 flex items-center justify-center bg-${item.color}-500/20`}>
                      <span className={`text-${item.color}-400`}>{item.icon}</span>
                    </div>
                    <p className="text-white text-xs">{item.name}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      )}

      {activeTab === 'devices' && (
        <>
          <div className="card p-4 mb-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[var(--text-primary)] font-medium">设备绑定管理</h3>
              <div className="flex gap-2">
                <button className="flex items-center gap-2 px-3 py-1.5 text-sm bg-blue-50 text-[#1677FF] border border-blue-200 rounded-lg hover:bg-blue-500/30 transition-colors">
                  <QrCode className="w-4 h-4" /> 扫码绑定
                </button>
                <button className="flex items-center gap-2 px-3 py-1.5 text-sm bg-teal-500/20 text-[#13C2C2] border border-teal-500/30 rounded-lg hover:bg-teal-500/30 transition-colors">
                  <Plus className="w-4 h-4" /> 手动添加
                </button>
              </div>
            </div>
            <div className="grid grid-cols-4 gap-4">
              {[
                { type: '智能血糖仪', icon: <Droplets className="w-6 h-6" />, color: 'red', protocol: '蓝牙BLE 4.0+' },
                { type: '智能血压计', icon: <Heart className="w-6 h-6" />, color: 'blue', protocol: '蓝牙BLE 4.0+' },
                { type: '智能手表', icon: <Watch className="w-6 h-6" />, color: 'purple', protocol: '蓝牙BLE 5.0+' },
                { type: '智能体脂秤', icon: <Apple className="w-6 h-6" />, color: 'orange', protocol: '蓝牙BLE 4.2+' },
              ].map((device, idx) => (
                <div key={idx} className="p-4 bg-[var(--background)] rounded-lg border border-[var(--border)]">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br from-${device.color}-500/20 to-${device.color}-600/20 flex items-center justify-center mx-auto mb-3`}>
                    <span className={`text-${device.color}-400`}>{device.icon}</span>
                  </div>
                  <h4 className="text-[var(--text-primary)] font-medium text-center mb-2">{device.type}</h4>
                  <p className="text-xs text-[var(--text-secondary)] text-center mb-2">{device.protocol}</p>
                  <div className="flex justify-center gap-1">
                    <span className="px-2 py-0.5 text-xs bg-green-50 text-[#52C41A] rounded">支持</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card p-4">
            <h3 className="text-[var(--text-primary)] font-medium mb-4">设备兼容性列表</h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[var(--border)] bg-[var(--surface)]">
                    <th className="px-4 py-3 text-left text-sm font-medium text-[var(--text-secondary)]">设备类型</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-[var(--text-secondary)]">品牌型号</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-[var(--text-secondary)]">通信协议</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-[var(--text-secondary)]">兼容版本</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-[var(--text-secondary)]">绑定数</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-[var(--text-secondary)]">状态</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { type: '血糖仪', brand: '硅基 G1', protocol: '蓝牙BLE 4.0', version: 'v2.0+', binds: 234, status: 'supported' },
                    { type: '血糖仪', brand: '雅培瞬感', protocol: 'NFC', version: 'v2.1+', binds: 156, status: 'supported' },
                    { type: '血压计', brand: '欧姆龙HEM-7124', protocol: '蓝牙BLE 4.0', version: 'v2.0+', binds: 189, status: 'supported' },
                    { type: '手表', brand: '华为Watch GT4', protocol: '蓝牙BLE 5.0', version: 'v2.2+', binds: 312, status: 'supported' },
                    { type: '手表', brand: 'Apple Watch S9', protocol: '蓝牙BLE 5.0', version: 'v2.3+', binds: 198, status: 'supported' },
                    { type: '体脂秤', brand: '有品P3', protocol: '蓝牙BLE 4.2', version: 'v2.0+', binds: 145, status: 'supported' },
                  ].map((device, idx) => (
                    <tr key={idx} className="border-b border-[var(--border)] hover:bg-[var(--surface-hover)]">
                      <td className="px-4 py-3 text-[var(--text-primary)]">{device.type}</td>
                      <td className="px-4 py-3 text-[var(--text-secondary)]">{device.brand}</td>
                      <td className="px-4 py-3 text-[var(--text-secondary)]">{device.protocol}</td>
                      <td className="px-4 py-3 text-[var(--text-secondary)]">{device.version}</td>
                      <td className="px-4 py-3 text-[var(--text-primary)]">{device.binds}</td>
                      <td className="px-4 py-3">
                        <span className="px-2 py-1 text-xs bg-green-50 text-[#52C41A] rounded">{device.status === 'supported' ? '支持' : '不支持'}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {activeTab === 'notifications' && (
        <>
          <div className="card p-4 mb-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[var(--text-primary)] font-medium">推送通知管理</h3>
              <button className="flex items-center gap-2 px-3 py-1.5 text-sm bg-teal-500/20 text-[#13C2C2] border border-teal-500/30 rounded-lg hover:bg-teal-500/30 transition-colors">
                <Plus className="w-4 h-4" /> 创建推送
              </button>
            </div>
            <div className="space-y-3">
              {pushNotifications.map((notification) => (
                <div key={notification.id} className="p-4 bg-[var(--background)] rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                        notification.type === 'medication' ? 'bg-red-50' :
                        notification.type === 'followup' ? 'bg-blue-50' :
                        notification.type === 'education' ? 'bg-purple-500/20' :
                        'bg-orange-500/20'
                      }`}>
                        {notification.type === 'medication' && <Bell className="w-5 h-5 text-[#FF4D4F]" />}
                        {notification.type === 'followup' && <CheckCircle className="w-5 h-5 text-[#1677FF]" />}
                        {notification.type === 'education' && <Video className="w-5 h-5 text-[#722ED1]" />}
                        {notification.type === 'alert' && <AlertTriangle className="w-5 h-5 text-[#FA541C]" />}
                      </div>
                      <div>
                        <p className="text-[var(--text-primary)] font-medium">{notification.title}</p>
                        <p className="text-xs text-[var(--text-secondary)]">{notification.content}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="px-2 py-1 text-xs bg-green-50 text-[#52C41A] rounded">{notification.status === 'sent' ? '已发送' : '待发送'}</span>
                      <p className="text-xs text-[var(--text-secondary)] mt-1">{notification.time} · {notification.delivered}人收到</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="card p-4">
              <h3 className="text-[var(--text-primary)] font-medium mb-4">推送模板库</h3>
              <div className="space-y-3">
                {[
                  { name: '用药提醒模板', type: 'medication', usage: 456 },
                  { name: '随访提醒模板', type: 'followup', usage: 389 },
                  { name: '健康科普模板', type: 'education', usage: 234 },
                  { name: '预警通知模板', type: 'alert', usage: 178 },
                ].map((template, idx) => (
                  <div key={idx} className="p-3 bg-[var(--background)] rounded-lg hover:border-blue-500/50 border border-transparent transition-colors cursor-pointer">
                    <div className="flex items-center justify-between">
                      <span className="text-[var(--text-primary)] font-medium">{template.name}</span>
                      <span className="text-xs text-[var(--text-secondary)]">使用 {template.usage} 次</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card p-4">
              <h3 className="text-[var(--text-primary)] font-medium mb-4">推送统计</h3>
              <div className="space-y-3">
                <div className="p-3 bg-[var(--background)] rounded-lg">
                  <div className="flex justify-between mb-2">
                    <span className="text-[var(--text-secondary)]">送达率</span>
                    <span className="text-[#52C41A]">98.5%</span>
                  </div>
                  <div className="h-2 bg-[var(--surface)] rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-green-500 to-emerald-500 rounded-full" style={{ width: '98.5%' }} />
                  </div>
                </div>
                <div className="p-3 bg-[var(--background)] rounded-lg">
                  <div className="flex justify-between mb-2">
                    <span className="text-[var(--text-secondary)]">阅读率</span>
                    <span className="text-[#1677FF]">76.2%</span>
                  </div>
                  <div className="h-2 bg-[var(--surface)] rounded-full overflow-hidden">
                    <div className="h-full bg-[#1677FF] rounded-full" style={{ width: '76.2%' }} />
                  </div>
                </div>
                <div className="p-3 bg-[var(--background)] rounded-lg">
                  <div className="flex justify-between mb-2">
                    <span className="text-[var(--text-secondary)]">响应率</span>
                    <span className="text-[#722ED1]">45.8%</span>
                  </div>
                  <div className="h-2 bg-[var(--surface)] rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-purple-500 to-purple-400 rounded-full" style={{ width: '45.8%' }} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {activeTab === 'online' && (
        <>
          <div className="card p-4 mb-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[var(--text-primary)] font-medium">在线患者监控</h3>
              <span className="px-3 py-1 text-sm bg-green-50 text-[#52C41A] rounded-full">当前在线: {onlinePatients.filter(p => p.signal > 0).length}</span>
            </div>
            <div className="grid grid-cols-3 gap-4">
              {onlinePatients.map((patient, idx) => (
                <div key={idx} className={`p-4 rounded-lg ${
                  patient.signal > 0 ? 'bg-[var(--background)] border border-[var(--border)]' : 'bg-gray-500/10 border border-gray-500/20'
                }`}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                        patient.signal > 70 ? 'bg-green-50' : patient.signal > 30 ? 'bg-yellow-500/20' : 'bg-gray-500/20'
                      }`}>
                        {patient.signal > 0 ? (
                          <Smartphone className={`w-5 h-5 ${
                            patient.signal > 70 ? 'text-[#52C41A]' : patient.signal > 30 ? 'text-yellow-400' : 'text-gray-400'
                          }`} />
                        ) : (
                          <Smartphone className="w-5 h-5 text-gray-400" />
                        )}
                      </div>
                      <div>
                        <p className="text-[var(--text-primary)] font-medium">{patient.name}</p>
                        <p className="text-xs text-[var(--text-secondary)]">{patient.device}</p>
                      </div>
                    </div>
                    {patient.signal > 0 ? (
                      <div className="flex items-center gap-1">
                        <Battery className={`w-4 h-4 ${
                          patient.signal > 70 ? 'text-[#52C41A]' : patient.signal > 30 ? 'text-yellow-400' : 'text-[#FF4D4F]'
                        }`} />
                        <span className={`text-xs ${
                          patient.signal > 70 ? 'text-[#52C41A]' : patient.signal > 30 ? 'text-yellow-400' : 'text-[#FF4D4F]'
                        }`}>{patient.signal}%</span>
                      </div>
                    ) : (
                      <span className="text-xs text-gray-400">离线</span>
                    )}
                  </div>
                  <p className="text-xs text-[var(--text-secondary)]">最后活跃: {patient.lastActive}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="card p-4">
            <h3 className="text-[var(--text-primary)] font-medium mb-4">设备信号质量分布</h3>
            <div className="grid grid-cols-4 gap-4">
              <div className="p-4 bg-green-50 rounded-lg text-center">
                <p className="text-3xl font-bold text-[#52C41A]">1,102</p>
                <p className="text-xs text-[var(--text-secondary)]">信号优秀(&gt;70%)</p>
              </div>
              <div className="p-4 bg-yellow-500/10 rounded-lg text-center">
                <p className="text-3xl font-bold text-yellow-400">312</p>
                <p className="text-xs text-[var(--text-secondary)]">信号良好(30-70%)</p>
              </div>
              <div className="p-4 bg-red-50 rounded-lg text-center">
                <p className="text-3xl font-bold text-[#FF4D4F]">88</p>
                <p className="text-xs text-[var(--text-secondary)]">信号较弱(&lt;30%)</p>
              </div>
              <div className="p-4 bg-gray-500/10 rounded-lg text-center">
                <p className="text-3xl font-bold text-gray-400">354</p>
                <p className="text-xs text-[var(--text-secondary)]">离线设备</p>
              </div>
            </div>
          </div>
        </>
      )}

      {activeTab === 'sync' && (
        <>
          <div className="grid grid-cols-4 gap-4 mb-6">
            <div className="card p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center">
                  <RefreshCw className="w-5 h-5 text-[#52C41A]" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[var(--text-primary)]">18.2K</p>
                  <p className="text-xs text-[var(--text-secondary)]">今日同步</p>
                </div>
              </div>
            </div>
            <div className="card p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-[#1677FF]" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[var(--text-primary)]">98.5%</p>
                  <p className="text-xs text-[var(--text-secondary)]">同步成功率</p>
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
                  <p className="text-xs text-[var(--text-secondary)]">同步失败</p>
                </div>
              </div>
            </div>
            <div className="card p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-[#722ED1]" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[var(--text-primary)]">3.2s</p>
                  <p className="text-xs text-[var(--text-secondary)]">平均延迟</p>
                </div>
              </div>
            </div>
          </div>

          <div className="card p-4 mb-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[var(--text-primary)] font-medium">数据同步日志</h3>
              <button className="flex items-center gap-2 px-3 py-1.5 text-sm bg-blue-50 text-[#1677FF] border border-blue-200 rounded-lg hover:bg-blue-500/30 transition-colors">
                <Download className="w-4 h-4" /> 导出日志
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[var(--border)] bg-[var(--surface)]">
                    <th className="px-4 py-3 text-left text-sm font-medium text-[var(--text-secondary)]">患者</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-[var(--text-secondary)]">设备</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-[var(--text-secondary)]">数据类型</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-[var(--text-secondary)]">记录数</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-[var(--text-secondary)]">同步时间</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-[var(--text-secondary)]">状态</th>
                    <th className="px-4 py-3 text-right text-sm font-medium text-[var(--text-secondary)]">操作</th>
                  </tr>
                </thead>
                <tbody>
                  {dataSyncLogs.map((log, idx) => (
                    <tr key={idx} className="border-b border-[var(--border)] hover:bg-[var(--surface-hover)]">
                      <td className="px-4 py-3 text-[var(--text-primary)]">{log.patient}</td>
                      <td className="px-4 py-3 text-[var(--text-secondary)]">{log.device}</td>
                      <td className="px-4 py-3 text-[var(--text-secondary)]">{log.dataType}</td>
                      <td className="px-4 py-3 text-[var(--text-primary)]">{log.records}</td>
                      <td className="px-4 py-3 text-[var(--text-secondary)]">{log.syncTime}</td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-1 text-xs rounded-full ${
                          log.status === 'success' ? 'bg-green-50 text-[#52C41A]' : 'bg-red-50 text-[#FF4D4F]'
                        }`}>
                          {log.status === 'success' ? '成功' : '失败'}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button className="px-2 py-1 text-xs text-[#1677FF] hover:text-blue-300">重试</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="card p-4">
            <h3 className="text-[var(--text-primary)] font-medium mb-4">同步配置</h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="p-4 bg-[var(--background)] rounded-lg">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[var(--text-primary)] font-medium">自动同步间隔</span>
                  <span className="px-2 py-1 text-xs bg-blue-50 text-[#1677FF] rounded">5分钟</span>
                </div>
                <input type="range" min="1" max="30" defaultValue="5" className="w-full" />
              </div>
              <div className="p-4 bg-[var(--background)] rounded-lg">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[var(--text-primary)] font-medium">WiFi下同步</span>
                  <span className="px-2 py-1 text-xs bg-green-50 text-[#52C41A] rounded">开启</span>
                </div>
                <p className="text-xs text-[var(--text-secondary)]">仅在WiFi连接时自动同步数据</p>
              </div>
              <div className="p-4 bg-[var(--background)] rounded-lg">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[var(--text-primary)] font-medium">省电模式</span>
                  <span className="px-2 py-1 text-xs bg-yellow-500/20 text-yellow-400 rounded">智能</span>
                </div>
                <p className="text-xs text-[var(--text-secondary)]">低电量时减少同步频率</p>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
    </div>
  );
}
