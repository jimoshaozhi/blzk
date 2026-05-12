'use client';

import { useState } from 'react';
import { Heart, Droplets, Footprints, Apple, Activity, Wind, Pill, FileText, Camera, CheckCircle, ArrowLeft, Home, User, Bell, Plus, ChevronRight, X, Upload, Calendar, Clock, TrendingUp, TrendingDown, Settings, MessageCircle, BarChart3, Award, Sparkles, Send, ThumbsUp, ThumbsDown } from 'lucide-react';
import Link from 'next/link';

const healthDataTypes = [
  { id: 'bloodGlucose', label: '血糖', icon: <Droplets className="w-6 h-6" />, color: 'red', unit: 'mmol/L', normalRange: '3.9-6.1' },
  { id: 'bloodPressure', label: '血压', icon: <Heart className="w-6 h-6" />, color: 'blue', unit: 'mmHg', normalRange: '<140/90' },
  { id: 'heartRate', label: '心率', icon: <Activity className="w-6 h-6" />, color: 'purple', unit: 'bpm', normalRange: '60-100' },
  { id: 'bloodOxygen', label: '血氧', icon: <Wind className="w-6 h-6" />, color: 'cyan', unit: '%', normalRange: '95-100' },
  { id: 'weight', label: '体重', icon: <Apple className="w-6 h-6" />, color: 'orange', unit: 'kg', normalRange: 'BMI 18.5-24' },
  { id: 'exercise', label: '步数', icon: <Footprints className="w-6 h-6" />, color: 'green', unit: '步', normalRange: '每天8000步' },
];

const allRecords = [
  { type: '血糖', value: '6.8', unit: 'mmol/L', time: '10:30', date: '今天', status: 'normal', patient: '王建国' },
  { type: '血压', value: '128/82', unit: 'mmHg', time: '10:25', date: '今天', status: 'normal', patient: '王建国' },
  { type: '心率', value: '72', unit: 'bpm', time: '10:20', date: '今天', status: 'normal', patient: '张德明' },
  { type: '血氧', value: '98', unit: '%', time: '10:15', date: '今天', status: 'normal', patient: '张德明' },
  { type: '步数', value: '8500', unit: '步', time: '08:00', date: '今天', status: 'normal', patient: '张德明' },
  { type: '体重', value: '68.5', unit: 'kg', time: '09:00', date: '今天', status: 'normal', patient: '陈丽华' },
  { type: '血糖', value: '9.2', unit: 'mmol/L', time: '19:30', date: '昨天', status: 'high', patient: '陈丽华' },
  { type: '血压', value: '145/92', unit: 'mmHg', time: '19:15', date: '昨天', status: 'high', patient: '李秀英' },
  { type: '血糖', value: '7.1', unit: 'mmol/L', time: '08:30', date: '昨天', status: 'normal', patient: '王建国' },
  { type: '步数', value: '6200', unit: '步', time: '21:00', date: '昨天', status: 'normal', patient: '张德明' },
];

const trendData = {
  bloodGlucose: { week: [6.5, 6.8, 7.2, 6.9, 7.1, 6.8, 6.5], avg: 6.7, trend: 'stable' },
  bloodPressure: { week: [125, 128, 130, 126, 128, 125, 122], avg: 126, trend: 'down' },
  heartRate: { week: [68, 72, 70, 65, 68, 70, 68], avg: 69, trend: 'stable' },
  steps: { week: [6500, 7200, 8000, 7800, 8500, 6200, 7000], avg: 7400, trend: 'up' },
};

export default function H5UploadPage() {
  const [activeTab, setActiveTab] = useState('home');
  const [activeType, setActiveType] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [selectedRecordType, setSelectedRecordType] = useState('all');
  const [formData, setFormData] = useState({
    value: '',
    time: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }),
    date: new Date().toISOString().split('T')[0],
    note: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleTypeSelect = (typeId: string) => {
    setActiveType(typeId);
    setShowForm(true);
    setSubmitted(false);
  };

  const handleSubmit = () => {
    if (formData.value) {
      setSubmitted(true);
      setTimeout(() => {
        setShowForm(false);
        setActiveType(null);
        setFormData({ value: '', time: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }), date: new Date().toISOString().split('T')[0], note: '' });
        setSubmitted(false);
      }, 1500);
    }
  };

  const activeTypeData = healthDataTypes.find(t => t.id === activeType);

  const filteredRecords = selectedRecordType === 'all'
    ? allRecords
    : allRecords.filter(r => r.type === selectedRecordType);

  const userProfile = {
    name: '王建国',
    avatar: '王',
    memberSince: '2024-01-15',
    totalRecords: 156,
    totalDays: 89,
    achievements: 12,
    level: 8,
    points: 3200,
  };

  const myDevices = [
    { name: '智能血糖仪', model: '硅基G1', status: 'online', lastSync: '刚刚' },
    { name: '智能血压计', model: '欧姆龙HEM-7124', status: 'online', lastSync: '5分钟前' },
    { name: '智能手表', model: '华为Watch GT4', status: 'online', lastSync: '刚刚' },
    { name: '智能体脂秤', model: '有品P3', status: 'offline', lastSync: '2小时前' },
  ];
  const renderHome = () => (
    <div className="flex-1 overflow-y-auto">
      {/* Quick Stats */}
      <div className="bg-[#1677FF] px-4 py-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-white/80 text-sm">今日数据同步</p>
            <p className="text-3xl font-bold text-[var(--text-primary)]">18,245</p>
          </div>
          <div className="flex gap-2">
            <div className="bg-white/20 rounded-lg px-3 py-2 text-center">
              <p className="text-xl font-bold text-[var(--text-primary)]">8</p>
              <p className="text-xs text-[var(--text-primary)]/70">条记录</p>
            </div>
            <div className="bg-white/20 rounded-lg px-3 py-2 text-center">
              <p className="text-xl font-bold text-[var(--text-primary)]">3</p>
              <p className="text-xs text-[var(--text-primary)]/70">台设备</p>
            </div>
          </div>
        </div>
        <div className="mt-3 flex items-center gap-2">
          <div className="flex-1 h-2 bg-white/20 rounded-full overflow-hidden">
            <div className="h-full bg-white rounded-full" style={{ width: '92%' }} />
          </div>
          <span className="text-xs text-[var(--text-primary)]/70">同步率 92%</span>
        </div>
      </div>

      {/* Data Type Grid */}
      <div className="p-4">
        <h2 className="text-sm font-medium text-[#6B7280] mb-3">选择数据类型</h2>
        <div className="grid grid-cols-3 gap-3">
          {healthDataTypes.map((type) => (
            <button
              key={type.id}
              onClick={() => handleTypeSelect(type.id)}
              className={`p-4 bg-white rounded-xl border-2 transition-all ${
                activeType === type.id ? 'border-[#1677FF] shadow-md' : 'border-transparent hover:border-[#E5E7EB]'
              }`}
            >
              <div className={`w-12 h-12 rounded-full mx-auto mb-2 flex items-center justify-center bg-${type.color}-50`}>
                <span className={`text-${type.color}-500`}>{type.icon}</span>
              </div>
              <p className="text-sm font-medium text-[#1F2937]">{type.label}</p>
              <p className="text-xs text-[#9CA3AF] mt-0.5">{type.unit}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Recent Records */}
      <div className="px-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-medium text-[#6B7280]">最近记录</h2>
          <button onClick={() => setActiveTab('records')} className="text-sm text-[#1677FF] font-medium">查看全部</button>
        </div>
        <div className="bg-white rounded-xl divide-y divide-[#F3F4F6]">
          {allRecords.slice(0, 4).map((record, idx) => (
            <div key={idx} className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  record.type === '血糖' ? 'bg-red-50' :
                  record.type === '血压' ? 'bg-blue-50' :
                  record.type === '心率' || record.type === '血氧' ? 'bg-purple-50' :
                  record.type === '步数' ? 'bg-green-50' :
                  'bg-orange-50'
                }`}>
                  {record.type === '血糖' && <Droplets className="w-5 h-5 text-[#FF4D4F]" />}
                  {record.type === '血压' && <Heart className="w-5 h-5 text-[#1677FF]" />}
                  {record.type === '心率' && <Activity className="w-5 h-5 text-[#722ED1]" />}
                  {record.type === '血氧' && <Wind className="w-5 h-5 text-[#13C2C2]" />}
                  {record.type === '步数' && <Footprints className="w-5 h-5 text-[#52C41A]" />}
                  {record.type === '体重' && <Apple className="w-5 h-5 text-[#FA541C]" />}
                </div>
                <div>
                  <p className="text-sm font-medium text-[#1F2937]">{record.type} · {record.patient}</p>
                  <p className="text-xs text-[#9CA3AF] flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {record.date} {record.time}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className={`text-lg font-bold ${record.status === 'high' ? 'text-[#FF4D4F]' : 'text-[#1F2937]'}`}>
                  {record.value}
                  <span className="text-xs font-normal text-[#9CA3AF] ml-1">{record.unit}</span>
                </p>
                {record.status === 'high' && (
                  <span className="inline-flex items-center gap-1 text-xs text-[#FF4D4F]">
                    <TrendingUp className="w-3 h-3" />偏高
                  </span>
                )}
                {record.status === 'normal' && (
                  <span className="inline-flex items-center gap-1 text-xs text-[#52C41A]">
                    <CheckCircle className="w-3 h-3" />正常
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
/* PLACEHOLDER_DEVICES */
    </div>
  );
}
