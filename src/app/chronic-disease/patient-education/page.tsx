'use client';

import { useState } from 'react';
import Link from 'next/link';
import { BookOpen, Video, CheckCircle, Clock, MessageCircle, Bell, Award, Calendar, Smartphone, Watch, Activity, Wifi, Phone, Gamepad2, Trophy, Medal, Star, Target, Zap, Footprints, Apple, Heart, Users, Building2, FileText, Handshake, QrCode, ArrowRight, Plus, Settings, Home, Sparkles, AlertTriangle, Brain, ThumbsUp, ThumbsDown } from 'lucide-react';

const courses = [
  { id: 1, title: '糖尿病饮食管理', category: '糖尿病', duration: '45分钟', patients: 128, completed: 98, progress: 76 },
  { id: 2, title: '高血压患者运动指南', category: '高血压', duration: '30分钟', patients: 156, completed: 134, progress: 86 },
  { id: 3, title: '胰岛素注射技巧', category: '糖尿病', duration: '40分钟', patients: 89, completed: 72, progress: 81 },
  { id: 4, title: '冠心病心脏康复', category: '冠心病', duration: '50分钟', patients: 67, completed: 51, progress: 76 },
];

const materials = [
  { id: 1, title: '血糖监测日记本', type: '工具', downloads: 234 },
  { id: 2, title: '高血压食谱大全', type: '资料', downloads: 189 },
  { id: 3, title: '糖尿病运动处方', type: '处方', downloads: 156 },
  { id: 4, title: '心梗预防手册', type: '手册', downloads: 123 },
];

const tasks = [
  { id: 1, patient: '王建国', task: '每日血糖监测', status: 'pending', deadline: '今日' },
  { id: 2, patient: '李秀英', task: '血压记录上传', status: 'completed', deadline: '昨日' },
  { id: 3, patient: '张德明', task: '用药提醒确认', status: 'pending', deadline: '今日' },
  { id: 4, patient: '陈丽华', task: '运动打卡', status: 'completed', deadline: '昨日' },
];

const deviceData = [
  { patient: '王建国', device: '智能血糖仪', model: '硅基血糖仪G1', lastSync: '2026-03-29 10:30', dataPoints: 28, status: 'online' },
  { patient: '李秀英', device: '智能血压计', model: '欧姆龙HEM-7124', lastSync: '2026-03-29 09:15', dataPoints: 15, status: 'online' },
  { patient: '张德明', device: '智能手表', model: '华为Watch GT4', lastSync: '2026-03-29 08:45', dataPoints: 156, status: 'online' },
  { patient: '陈丽华', device: '智能体脂秤', model: '有品体脂秤S3', lastSync: '2026-03-28 22:00', dataPoints: 45, status: 'offline' },
];

const healthRecords = [
  { patient: '王建国', type: '血糖', value: '6.8', unit: 'mmol/L', time: '10:30', trend: 'down' },
  { patient: '王建国', type: '血压', value: '128/82', unit: 'mmHg', time: '10:25', trend: 'stable' },
  { patient: '李秀英', type: '血压', value: '145/90', unit: 'mmHg', time: '09:15', trend: 'up' },
  { patient: '张德明', type: '心率', value: '72', unit: 'bpm', time: '08:45', trend: 'stable' },
  { patient: '张德明', type: '步数', value: '8500', unit: '步', time: '今日', trend: 'up' },
];

const gamificationData = [
  { patient: '王建国', level: 12, points: 4850, badges: 15, streak: 28, achievements: ['连续打卡30天', '血糖达标达人', '运动新星'] },
  { patient: '李秀英', level: 8, points: 3200, badges: 10, streak: 15, achievements: ['用药提醒达人', '健康记录员'] },
  { patient: '张德明', level: 15, points: 6200, badges: 22, streak: 45, achievements: ['运动达人', '心康会员', '全勤标兵'] },
  { patient: '陈丽华', level: 6, points: 2100, badges: 7, streak: 7, achievements: ['健康新人'] },
];

const exerciseRecords = [
  { patient: '王建国', type: '快走', duration: 45, calories: 280, distance: 3.5, date: '2026-03-29' },
  { patient: '李秀英', type: '太极拳', duration: 30, calories: 120, distance: 0, date: '2026-03-29' },
  { patient: '张德明', type: '慢跑', duration: 60, calories: 450, distance: 6.2, date: '2026-03-29' },
  { patient: '陈丽华', type: '瑜伽', duration: 40, calories: 100, distance: 0, date: '2026-03-28' },
];

const dietRecords = [
  { patient: '王建国', meal: '早餐', calories: 450, protein: 25, carbs: 55, fat: 15, time: '07:30', score: 85 },
  { patient: '王建国', meal: '午餐', calories: 680, protein: 35, carbs: 80, fat: 22, time: '12:15', score: 78 },
  { patient: '李秀英', meal: '早餐', calories: 380, protein: 18, carbs: 45, fat: 12, time: '07:45', score: 92 },
  { patient: '张德明', meal: '午餐', calories: 750, protein: 40, carbs: 90, fat: 28, time: '12:00', score: 70 },
];

const onlineConsultations = [
  { id: 1, patient: '王建国', doctor: '内分泌科-张主任', topic: '血糖控制方案调整', status: 'pending', time: '2026-03-29 14:00' },
  { id: 2, patient: '李秀英', doctor: '心内科-李主任', topic: '血压波动咨询', status: 'completed', time: '2026-03-28 10:30' },
  { id: 3, patient: '张德明', doctor: '康复科-王医生', topic: '运动康复计划', status: 'completed', time: '2026-03-27 15:00' },
];

const communityData = [
  { name: '朝阳区社区卫生服务中心', patients: 456, doctors: 12, lastSync: '2026-03-29 10:00', status: 'connected' },
  { name: '海淀区学院路社区卫生站', patients: 234, doctors: 5, lastSync: '2026-03-29 09:30', status: 'connected' },
  { name: '西城区金融街社区卫生站', patients: 189, doctors: 4, lastSync: '2026-03-28 18:00', status: 'disconnected' },
];

const familyDoctorContracts = [
  { patient: '王建国', doctor: '张医生', team: '糖尿病管理团队', startDate: '2025-01-15', services: ['定期随访', '用药指导', '健康咨询'], status: 'active' },
  { patient: '李秀英', doctor: '王医生', team: '高血压管理团队', startDate: '2024-06-20', services: ['血压监测', '生活方式干预'], status: 'active' },
  { patient: '张德明', doctor: '刘医生', team: '冠心病管理团队', startDate: '2024-03-10', services: ['定期随访', '康复指导', '心理支持'], status: 'active' },
  { patient: '陈丽华', doctor: '赵医生', team: '糖尿病管理团队', startDate: '2025-02-01', services: ['血糖监测', '饮食指导'], status: 'pending' },
];

export default function PatientEducationPage() {
  const [activeTab, setActiveTab] = useState('courses');

  return (
    <div className="h-screen bg-[var(--background)] flex flex-col overflow-hidden">
      {/* Header */}
      <header className="bg-[var(--surface)] border-b border-[var(--border)] px-4 py-2 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-[#13C2C2] rounded-lg flex items-center justify-center">
            <Users className="w-4 h-4 text-[var(--text-primary)]" />
          </div>
          <a href="/" className="p-1.5 hover:bg-[var(--surface-hover)] rounded-lg">
            <Home size={18} className="text-[var(--text-secondary)]" />
          </a>
          <span className="text-base font-semibold text-[var(--text-primary)]">患者自我管理与教育</span>
        </div>
        <Link
          href="/chronic-disease/patient-education/mobile-app"
          className="flex items-center gap-2 px-4 py-2 bg-teal-500/20 text-[#13C2C2] border border-teal-500/30 rounded-lg hover:bg-teal-500/30 transition-colors"
        >
          <Smartphone className="w-4 h-4" /> 移动端管理
        </Link>
      </header>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-3">
        <div className="grid grid-cols-5 gap-4 mb-6 mt-2">
        <div className="card p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500/20 to-emerald-600/20 flex items-center justify-center">
              <Award className="w-5 h-5 text-[#13C2C2]" />
            </div>
            <div>
              <p className="text-2xl font-bold text-[var(--text-primary)]">654</p>
              <p className="text-xs text-[var(--text-secondary)]">参与患者</p>
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-[#52C41A]" />
            </div>
            <div>
              <p className="text-2xl font-bold text-[var(--text-primary)]">2,891</p>
              <p className="text-xs text-[var(--text-secondary)]">完成任务</p>
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-[#1677FF]" />
            </div>
            <div>
              <p className="text-2xl font-bold text-[var(--text-primary)]">86%</p>
              <p className="text-xs text-[var(--text-secondary)]">课程完成率</p>
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center">
              <MessageCircle className="w-5 h-5 text-[#722ED1]" />
            </div>
            <div>
              <p className="text-2xl font-bold text-[var(--text-primary)]">94.2%</p>
              <p className="text-xs text-[var(--text-secondary)]">满意度</p>
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500/20 to-orange-600/20 flex items-center justify-center">
              <Smartphone className="w-5 h-5 text-[#FA541C]" />
            </div>
            <div>
              <p className="text-2xl font-bold text-[var(--text-primary)]">1,892</p>
              <p className="text-xs text-[var(--text-secondary)]">设备绑定</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex gap-2 mb-6 flex-wrap">
        {[
          { id: 'courses', label: '健康课程', icon: <Video className="w-4 h-4" /> },
          { id: 'tasks', label: '随访任务', icon: <Bell className="w-4 h-4" /> },
          { id: 'materials', label: '教育资料', icon: <BookOpen className="w-4 h-4" /> },
          { id: 'devices', label: '设备管理', icon: <Watch className="w-4 h-4" /> },
          { id: 'behavior', label: '行为干预', icon: <Gamepad2 className="w-4 h-4" /> },
          { id: 'community', label: '社区联动', icon: <Users className="w-4 h-4" /> },
          { id: 'ai', label: 'AI智能', icon: <Sparkles className="w-4 h-4" /> },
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

      {activeTab === 'courses' && (
        <div className="grid grid-cols-2 gap-4">
          {courses.map((course) => (
            <div key={course.id} className="card p-4">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-teal-500/20 to-emerald-600/20 flex items-center justify-center flex-shrink-0">
                  <Video className="w-7 h-7 text-[#13C2C2]" />
                </div>
                <div className="flex-1">
                  <h3 className="text-[var(--text-primary)] font-medium mb-1">{course.title}</h3>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-2 py-0.5 text-xs bg-teal-50 text-[#13C2C2] rounded border border-teal-100">{course.category}</span>
                    <span className="text-xs text-[var(--text-secondary)] flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {course.duration}
                    </span>
                  </div>
                </div>
              </div>
              <div className="mb-3">
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-[var(--text-secondary)]">学习进度</span>
                  <span className="text-[#13C2C2]">{course.progress}%</span>
                </div>
                <div className="h-2 bg-[var(--background)] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-teal-500 to-emerald-500 rounded-full transition-all"
                    style={{ width: `${course.progress}%` }}
                  />
                </div>
              </div>
              <div className="flex justify-between text-sm text-[var(--text-secondary)]">
                <span>{course.patients} 名患者学习</span>
                <span>{course.completed} 人已完成</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'tasks' && (
        <div className="space-y-4">
          {tasks.map((task) => (
            <div key={task.id} className="card p-4">
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  task.status === 'completed' ? 'bg-green-50' : 'bg-orange-500/20'
                }`}>
                  {task.status === 'completed' ? (
                    <CheckCircle className="w-5 h-5 text-[#52C41A]" />
                  ) : (
                    <Bell className="w-5 h-5 text-[#FA541C]" />
                  )}
                </div>
                <div className="flex-1">
                  <p className="text-[var(--text-primary)] font-medium">{task.patient}</p>
                  <p className="text-sm text-[var(--text-secondary)]">{task.task}</p>
                </div>
                <div className="text-right">
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    task.status === 'completed' ? 'bg-green-50 text-[#52C41A]' : 'bg-orange-500/20 text-[#FA541C]'
                  }`}>
                    {task.status === 'completed' ? '已完成' : '待完成'}
                  </span>
                  <p className="text-xs text-[var(--text-secondary)] mt-1">
                    <Calendar className="w-3 h-3 inline mr-1" />
                    {task.deadline}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'materials' && (
        <div className="grid grid-cols-2 gap-4">
          {materials.map((m) => (
            <div key={m.id} className="card p-4 hover:border-teal-500/50 transition-colors cursor-pointer">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-[#1677FF]" />
                </div>
                <div className="flex-1">
                  <h3 className="text-[var(--text-primary)] font-medium mb-1">{m.title}</h3>
                  <span className="px-2 py-0.5 text-xs bg-blue-50 text-[#1677FF] rounded border border-blue-100">{m.type}</span>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-[var(--text-primary)]">{m.downloads}</p>
                  <p className="text-xs text-[var(--text-secondary)]">下载</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'devices' && (
        <>
          <div className="grid grid-cols-4 gap-4 mb-6">
            <div className="card p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
                  <Smartphone className="w-5 h-5 text-[#1677FF]" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[var(--text-primary)]">1,892</p>
                  <p className="text-xs text-[var(--text-secondary)]">绑定设备</p>
                </div>
              </div>
            </div>
            <div className="card p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center">
                  <Wifi className="w-5 h-5 text-[#52C41A]" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[var(--text-primary)]">1,756</p>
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
                  <p className="text-2xl font-bold text-[var(--text-primary)]">45.6K</p>
                  <p className="text-xs text-[var(--text-secondary)]">今日数据点</p>
                </div>
              </div>
            </div>
            <div className="card p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500/20 to-orange-600/20 flex items-center justify-center">
                  <Watch className="w-5 h-5 text-[#FA541C]" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[var(--text-primary)]">89%</p>
                  <p className="text-xs text-[var(--text-secondary)]">数据上传率</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 mb-6">
            <div className="card p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-[var(--text-primary)] font-medium">设备绑定管理</h3>
                <button className="flex items-center gap-2 px-3 py-1.5 text-sm bg-blue-50 text-[#1677FF] border border-blue-200 rounded-lg hover:bg-blue-500/30 transition-colors">
                  <QrCode className="w-4 h-4" /> 扫码绑定
                </button>
              </div>
              <div className="space-y-3">
                {deviceData.map((device, idx) => (
                  <div key={idx} className="p-3 bg-[var(--background)] rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                          device.device.includes('血糖仪') ? 'bg-red-50' :
                          device.device.includes('血压计') ? 'bg-blue-50' :
                          device.device.includes('手表') ? 'bg-purple-500/20' :
                          'bg-green-50'
                        }`}>
                          {device.device.includes('手表') ? (
                            <Watch className="w-5 h-5 text-[#722ED1]" />
                          ) : (
                            <Smartphone className="w-5 h-5 text-[#1677FF]" />
                          )}
                        </div>
                        <div>
                          <p className="text-[var(--text-primary)] font-medium">{device.patient}</p>
                          <p className="text-xs text-[var(--text-secondary)]">{device.device} - {device.model}</p>
                        </div>
                      </div>
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        device.status === 'online' ? 'bg-green-50 text-[#52C41A]' : 'bg-gray-500/20 text-gray-400'
                      }`}>
                        {device.status === 'online' ? '在线' : '离线'}
                      </span>
                    </div>
                    <div className="flex justify-between text-xs text-[var(--text-secondary)]">
                      <span>最后同步: {device.lastSync}</span>
                      <span>{device.dataPoints} 数据点</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card p-4">
              <h3 className="text-[var(--text-primary)] font-medium mb-4">实时健康数据</h3>
              <div className="space-y-3">
                {healthRecords.map((record, idx) => (
                  <div key={idx} className="p-3 bg-[var(--background)] rounded-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                          record.type === '血糖' ? 'bg-red-50' :
                          record.type === '血压' ? 'bg-blue-50' :
                          record.type === '心率' ? 'bg-purple-500/20' :
                          'bg-green-50'
                        }`}>
                          {record.type === '血糖' ? (
                            <Activity className="w-5 h-5 text-[#FF4D4F]" />
                          ) : record.type === '血压' ? (
                            <Heart className="w-5 h-5 text-[#1677FF]" />
                          ) : record.type === '心率' ? (
                            <Heart className="w-5 h-5 text-[#722ED1]" />
                          ) : (
                            <Footprints className="w-5 h-5 text-[#52C41A]" />
                          )}
                        </div>
                        <div>
                          <p className="text-[var(--text-primary)] font-medium">{record.patient}</p>
                          <p className="text-xs text-[var(--text-secondary)]">{record.type} · {record.time}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-bold text-[var(--text-primary)]">{record.value}</p>
                        <p className="text-xs text-[var(--text-secondary)]">{record.unit}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="card p-4">
            <h3 className="text-[var(--text-primary)] font-medium mb-4">个性化健康教育推送</h3>
            <div className="grid grid-cols-4 gap-4">
              {[
                { type: '用药提醒', patients: 456, success: 92 },
                { type: '饮食建议', patients: 389, success: 85 },
                { type: '运动指导', patients: 312, success: 78 },
                { type: '指标解读', patients: 278, success: 95 },
              ].map((item, idx) => (
                <div key={idx} className="p-4 bg-[var(--background)] rounded-lg">
                  <p className="text-[var(--text-primary)] font-medium mb-2">{item.type}</p>
                  <div className="flex justify-between mb-2">
                    <span className="text-xs text-[var(--text-secondary)]">{item.patients} 人</span>
                    <span className="text-xs text-[#52C41A]">{item.success}% 送达</span>
                  </div>
                  <div className="h-2 bg-[var(--surface)] rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-teal-500 to-emerald-500 rounded-full" style={{ width: `${item.success}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {activeTab === 'behavior' && (
        <>
          <div className="grid grid-cols-5 gap-4 mb-6">
            <div className="card p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500/20 to-orange-600/20 flex items-center justify-center">
                  <Gamepad2 className="w-5 h-5 text-[#FA541C]" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[var(--text-primary)]">654</p>
                  <p className="text-xs text-[var(--text-secondary)]">参与用户</p>
                </div>
              </div>
            </div>
            <div className="card p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-yellow-500/20 to-yellow-600/20 flex items-center justify-center">
                  <Trophy className="w-5 h-5 text-yellow-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[var(--text-primary)]">12.8K</p>
                  <p className="text-xs text-[var(--text-secondary)]">总积分</p>
                </div>
              </div>
            </div>
            <div className="card p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center">
                  <Medal className="w-5 h-5 text-[#722ED1]" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[var(--text-primary)]">1,456</p>
                  <p className="text-xs text-[var(--text-secondary)]">获得徽章</p>
                </div>
              </div>
            </div>
            <div className="card p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-500/20 to-red-600/20 flex items-center justify-center">
                  <Zap className="w-5 h-5 text-[#FF4D4F]" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[var(--text-primary)]">28</p>
                  <p className="text-xs text-[var(--text-secondary)]">最长连续天数</p>
                </div>
              </div>
            </div>
            <div className="card p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center">
                  <Apple className="w-5 h-5 text-[#52C41A]" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[var(--text-primary)]">89%</p>
                  <p className="text-xs text-[var(--text-secondary)]">目标达成</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 mb-6">
            <div className="card p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-[var(--text-primary)] font-medium">运动记录与分析</h3>
                <button className="flex items-center gap-2 px-3 py-1.5 text-sm bg-blue-50 text-[#1677FF] border border-blue-200 rounded-lg hover:bg-blue-500/30 transition-colors">
                  <Plus className="w-4 h-4" /> 记录运动
                </button>
              </div>
              <div className="space-y-3">
                {exerciseRecords.map((record, idx) => (
                  <div key={idx} className="p-3 bg-[var(--background)] rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500/20 to-emerald-600/20 flex items-center justify-center">
                          <Footprints className="w-5 h-5 text-[#52C41A]" />
                        </div>
                        <div>
                          <p className="text-[var(--text-primary)] font-medium">{record.patient}</p>
                          <p className="text-xs text-[var(--text-secondary)]">{record.type} · {record.date}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-[#52C41A]">{record.calories}</p>
                        <p className="text-xs text-[var(--text-secondary)]">千卡</p>
                      </div>
                    </div>
                    <div className="flex justify-between text-xs text-[var(--text-secondary)]">
                      <span>时长: {record.duration}分钟</span>
                      {record.distance > 0 && <span>距离: {record.distance}km</span>}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-[var(--text-primary)] font-medium">饮食记录与分析</h3>
                <button className="flex items-center gap-2 px-3 py-1.5 text-sm bg-blue-50 text-[#1677FF] border border-blue-200 rounded-lg hover:bg-blue-500/30 transition-colors">
                  <Plus className="w-4 h-4" /> 记录饮食
                </button>
              </div>
              <div className="space-y-3">
                {dietRecords.map((record, idx) => (
                  <div key={idx} className="p-3 bg-[var(--background)] rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500/20 to-orange-600/20 flex items-center justify-center">
                          <Apple className="w-5 h-5 text-[#FA541C]" />
                        </div>
                        <div>
                          <p className="text-[var(--text-primary)] font-medium">{record.patient}</p>
                          <p className="text-xs text-[var(--text-secondary)]">{record.meal} · {record.time}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-[#FA541C]">{record.calories}</p>
                        <p className="text-xs text-[var(--text-secondary)]">千卡</p>
                      </div>
                    </div>
                    <div className="flex gap-4 text-xs">
                      <span className="text-[var(--text-secondary)]">蛋白质: {record.protein}g</span>
                      <span className="text-[var(--text-secondary)]">碳水: {record.carbs}g</span>
                      <span className="text-[var(--text-secondary)]">脂肪: {record.fat}g</span>
                      <span className={`ml-auto ${record.score >= 80 ? 'text-[#52C41A]' : record.score >= 60 ? 'text-yellow-400' : 'text-[#FF4D4F]'}`}>评分: {record.score}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="card p-4 mb-6">
            <h3 className="text-[var(--text-primary)] font-medium mb-4">游戏化激励</h3>
            <div className="grid grid-cols-4 gap-4">
              {gamificationData.map((user, idx) => (
                <div key={idx} className="p-4 bg-[var(--background)] rounded-lg">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-yellow-500/20 to-orange-600/20 flex items-center justify-center">
                      <Trophy className="w-6 h-6 text-yellow-400" />
                    </div>
                    <div>
                      <p className="text-[var(--text-primary)] font-medium">{user.patient}</p>
                      <p className="text-xs text-[var(--text-secondary)]">等级 Lv.{user.level}</p>
                    </div>
                  </div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-[var(--text-secondary)]">积分</span>
                    <span className="text-yellow-400">{user.points.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-[var(--text-secondary)]">徽章</span>
                    <span className="text-[#722ED1]">{user.badges}</span>
                  </div>
                  <div className="flex justify-between text-sm mb-3">
                    <span className="text-[var(--text-secondary)]">连续打卡</span>
                    <span className="text-[#FA541C]">{user.streak}天</span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {user.achievements.map((ach, i) => (
                      <span key={i} className="px-2 py-0.5 text-xs bg-yellow-500/20 text-yellow-400 rounded">
                        <Star className="w-3 h-3 inline mr-1" />{ach}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[var(--text-primary)] font-medium">在线问诊</h3>
              <button className="flex items-center gap-2 px-3 py-1.5 text-sm bg-purple-500/20 text-[#722ED1] border border-purple-500/30 rounded-lg hover:bg-purple-500/30 transition-colors">
                <Phone className="w-4 h-4" /> 发起问诊
              </button>
            </div>
            <div className="space-y-3">
              {onlineConsultations.map((consult) => (
                <div key={consult.id} className="p-4 bg-[var(--background)] rounded-lg">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center">
                        <MessageCircle className="w-5 h-5 text-[#722ED1]" />
                      </div>
                      <div>
                        <p className="text-[var(--text-primary)] font-medium">{consult.patient}</p>
                        <p className="text-xs text-[var(--text-secondary)]">{consult.doctor} · {consult.topic}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        consult.status === 'completed' ? 'bg-green-50 text-[#52C41A]' : 'bg-yellow-500/20 text-yellow-400'
                      }`}>
                        {consult.status === 'completed' ? '已完成' : '待接诊'}
                      </span>
                      <p className="text-xs text-[var(--text-secondary)] mt-1">{consult.time}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {activeTab === 'community' && (
        <>
          <div className="grid grid-cols-4 gap-4 mb-6">
            <div className="card p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
                  <Building2 className="w-5 h-5 text-[#1677FF]" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[var(--text-primary)]">12</p>
                  <p className="text-xs text-[var(--text-secondary)]">基层机构</p>
                </div>
              </div>
            </div>
            <div className="card p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center">
                  <Users className="w-5 h-5 text-[#52C41A]" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[var(--text-primary)]">1,245</p>
                  <p className="text-xs text-[var(--text-secondary)]">管理患者</p>
                </div>
              </div>
            </div>
            <div className="card p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center">
                  <Handshake className="w-5 h-5 text-[#722ED1]" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[var(--text-primary)]">456</p>
                  <p className="text-xs text-[var(--text-secondary)]">签约家庭医生</p>
                </div>
              </div>
            </div>
            <div className="card p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500/20 to-teal-600/20 flex items-center justify-center">
                  <FileText className="w-5 h-5 text-[#13C2C2]" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[var(--text-primary)]">8,920</p>
                  <p className="text-xs text-[var(--text-secondary)]">数据共享记录</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 mb-6">
            <div className="card p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-[var(--text-primary)] font-medium">基层医疗机构数据共享</h3>
                <button className="flex items-center gap-2 px-3 py-1.5 text-sm bg-blue-50 text-[#1677FF] border border-blue-200 rounded-lg hover:bg-blue-500/30 transition-colors">
                  <Settings className="w-4 h-4" /> 配置
                </button>
              </div>
              <div className="space-y-3">
                {communityData.map((org, idx) => (
                  <div key={idx} className="p-4 bg-[var(--background)] rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                          org.status === 'connected' ? 'bg-green-50' : 'bg-red-50'
                        }`}>
                          <Building2 className={`w-5 h-5 ${org.status === 'connected' ? 'text-[#52C41A]' : 'text-[#FF4D4F]'}`} />
                        </div>
                        <div>
                          <p className="text-[var(--text-primary)] font-medium">{org.name}</p>
                          <p className={`text-xs ${org.status === 'connected' ? 'text-[#52C41A]' : 'text-[#FF4D4F]'}`}>
                            {org.status === 'connected' ? '已连接' : '未连接'}
                          </p>
                        </div>
                      </div>
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        org.status === 'connected' ? 'bg-green-50 text-[#52C41A]' : 'bg-red-50 text-[#FF4D4F]'
                      }`}>
                        {org.status === 'connected' ? '在线' : '离线'}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-[var(--text-secondary)]">{org.patients} 患者 · {org.doctors} 医生</span>
                      <span className="text-[var(--text-secondary)]">最后同步: {org.lastSync}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-[var(--text-primary)] font-medium">家庭医生签约管理</h3>
                <button className="flex items-center gap-2 px-3 py-1.5 text-sm bg-purple-500/20 text-[#722ED1] border border-purple-500/30 rounded-lg hover:bg-purple-500/30 transition-colors">
                  <Plus className="w-4 h-4" /> 新签
                </button>
              </div>
              <div className="space-y-3">
                {familyDoctorContracts.map((contract, idx) => (
                  <div key={idx} className="p-4 bg-[var(--background)] rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center">
                          <Users className="w-5 h-5 text-[#722ED1]" />
                        </div>
                        <div>
                          <p className="text-[var(--text-primary)] font-medium">{contract.patient}</p>
                          <p className="text-xs text-[var(--text-secondary)]">{contract.doctor} · {contract.team}</p>
                        </div>
                      </div>
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        contract.status === 'active' ? 'bg-green-50 text-[#52C41A]' : 'bg-yellow-500/20 text-yellow-400'
                      }`}>
                        {contract.status === 'active' ? '生效中' : '待生效'}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1 mb-2">
                      {contract.services.map((service, i) => (
                        <span key={i} className="px-2 py-0.5 text-xs bg-blue-50 text-[#1677FF] rounded">{service}</span>
                      ))}
                    </div>
                    <p className="text-xs text-[var(--text-secondary)]">签约日期: {contract.startDate}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="card p-4">
            <h3 className="text-[var(--text-primary)] font-medium mb-4">数据共享记录</h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[var(--border)] bg-[var(--surface)]">
                    <th className="px-4 py-3 text-left text-sm font-medium text-[var(--text-secondary)]">患者</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-[var(--text-secondary)]">机构</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-[var(--text-secondary)]">数据类型</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-[var(--text-secondary)]">时间</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-[var(--text-secondary)]">状态</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { patient: '王建国', org: '朝阳区社区卫生服务中心', type: '血糖数据', time: '2026-03-29 10:30', status: 'success' },
                    { patient: '李秀英', org: '海淀区学院路社区卫生站', type: '血压数据', time: '2026-03-29 09:15', status: 'success' },
                    { patient: '张德明', org: '朝阳区社区卫生服务中心', type: '运动数据', time: '2026-03-29 08:00', status: 'success' },
                    { patient: '陈丽华', org: '西城区金融街社区卫生站', type: '随访记录', time: '2026-03-28 16:00', status: 'pending' },
                  ].map((record, idx) => (
                    <tr key={idx} className="border-b border-[var(--border)] hover:bg-[var(--surface-hover)]">
                      <td className="px-4 py-3 text-[var(--text-primary)]">{record.patient}</td>
                      <td className="px-4 py-3 text-[var(--text-secondary)]">{record.org}</td>
                      <td className="px-4 py-3 text-[var(--text-secondary)]">{record.type}</td>
                      <td className="px-4 py-3 text-[var(--text-secondary)]">{record.time}</td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-1 text-xs rounded-full ${
                          record.status === 'success' ? 'bg-green-50 text-[#52C41A]' : 'bg-yellow-500/20 text-yellow-400'
                        }`}>
                          {record.status === 'success' ? '成功' : '待处理'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {activeTab === 'ai' && (
        <>
          {/* AI Stats */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="card p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center">
                  <Brain className="w-5 h-5 text-[#722ED1]" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[var(--text-primary)]">1,892</p>
                  <p className="text-xs text-[var(--text-secondary)]">个性化推荐</p>
                </div>
              </div>
            </div>
            <div className="card p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-[#52C41A]" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[var(--text-primary)]">92%</p>
                  <p className="text-xs text-[var(--text-secondary)]">推送打开率</p>
                </div>
              </div>
            </div>
            <div className="card p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-500/20 to-red-600/20 flex items-center justify-center">
                  <AlertTriangle className="w-5 h-5 text-[#FF4D4F]" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[var(--text-primary)]">23</p>
                  <p className="text-xs text-[var(--text-secondary)]">异常检测</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 mb-6">
            {/* Personalized Course Recommendation */}
            <div className="card p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-[var(--text-primary)] font-medium flex items-center gap-2">
                  <Brain className="w-4 h-4 text-[#722ED1]" /> 个性化课程推荐
                </h3>
                <span className="px-2 py-1 text-xs bg-purple-500/20 text-[#722ED1] rounded">AI推荐</span>
              </div>
              <div className="space-y-3">
                {[
                  { patient: '王建国', disease: '糖尿病', recommended: '糖尿病足护理指南', reason: '基于近期血糖波动大的情况', match: 95 },
                  { patient: '李秀英', disease: '高血压', recommended: '低盐饮食实操课', reason: '血压控制需配合饮食干预', match: 88 },
                  { patient: '张德明', disease: '冠心病', recommended: '心脏康复运动处方', reason: '心功能评估后推荐', match: 92 },
                  { patient: '陈丽华', disease: '糖尿病', recommended: '血糖监测技巧', reason: '新确诊患者基础知识', match: 97 },
                ].map((item, idx) => (
                  <div key={idx} className="p-4 bg-[var(--background)] rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-[var(--text-primary)] font-medium">{item.patient}</span>
                          <span className="px-2 py-0.5 text-xs bg-blue-50 text-[#1677FF] rounded">{item.disease}</span>
                        </div>
                        <p className="text-sm text-[#722ED1]">{item.recommended}</p>
                      </div>
                      <span className="px-2 py-1 text-xs bg-green-50 text-[#52C41A] rounded">{item.match}%匹配</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-3 h-3 text-[#13C2C2]" />
                      <span className="text-xs text-[var(--text-secondary)]">{item.reason}</span>
                    </div>
                    <div className="flex gap-2 mt-3">
                      <button className="flex items-center gap-1 px-3 py-1.5 text-xs bg-green-50 text-[#52C41A] rounded hover:bg-green-500/30 transition-colors">
                        <ThumbsUp className="w-3 h-3" /> 推送课程
                      </button>
                      <button className="px-3 py-1.5 text-xs bg-[var(--surface)] text-[var(--text-secondary)] rounded hover:bg-[var(--surface-hover)] transition-colors">
                        <ThumbsDown className="w-3 h-3" /> 不感兴趣
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Smart Push Timing */}
            <div className="card p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-[var(--text-primary)] font-medium flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#52C41A]" /> 智能推送时机
                </h3>
                <button className="flex items-center gap-2 px-3 py-1.5 text-sm bg-green-50 text-[#52C41A] border border-green-200 rounded-lg hover:bg-green-500/30 transition-colors">
                  <Settings className="w-4 h-4" /> 配置
                </button>
              </div>
              <div className="space-y-3">
                {[
                  { patient: '王建国', type: '用药提醒', content: '二甲双胍 饭后30分钟服用', optimalTime: '19:30', reason: '基于历史反馈数据', success: 94 },
                  { patient: '李秀英', type: '血压监测', content: '该测血压了', optimalTime: '08:00', reason: '早起后最佳测量时间', success: 98 },
                  { patient: '张德明', type: '运动提醒', content: '今日步行目标：8000步', optimalTime: '18:00', reason: '下班后运动黄金时间', success: 85 },
                  { patient: '陈丽华', type: '血糖监测', content: '餐前血糖监测', optimalTime: '11:30', reason: '午餐前30分钟', success: 91 },
                ].map((item, idx) => (
                  <div key={idx} className="p-3 bg-[var(--background)] rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-[var(--text-primary)] font-medium">{item.patient}</span>
                        <span className="px-2 py-0.5 text-xs bg-blue-50 text-[#1677FF] rounded">{item.type}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-[#52C41A]" />
                        <span className="text-lg font-bold text-[#52C41A]">{item.optimalTime}</span>
                      </div>
                    </div>
                    <p className="text-sm text-[var(--text-secondary)] mb-2">{item.content}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        <Sparkles className="w-3 h-3 text-[#13C2C2]" />
                        <span className="text-xs text-[var(--text-secondary)]">{item.reason}</span>
                      </div>
                      <span className="text-xs text-[#52C41A]">送达率 {item.success}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Anomaly Pattern Detection */}
          <div className="card p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[var(--text-primary)] font-medium flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-[#FF4D4F]" /> 异常模式检测
              </h3>
              <button className="flex items-center gap-2 px-3 py-1.5 text-sm bg-red-50 text-[#FF4D4F] border border-red-200 rounded-lg hover:bg-red-500/30 transition-colors">
                <Brain className="w-4 h-4" /> 全量扫描
              </button>
            </div>
            <div className="grid grid-cols-4 gap-4">
              {[
                { type: '血糖异常', patients: 8, pattern: '餐后血糖持续升高', severity: 'high', action: '立即干预' },
                { type: '用药依从性下降', patients: 12, pattern: '连续漏服超过3天', severity: 'medium', action: '发送提醒' },
                { type: '运动数据异常', patients: 5, pattern: '日均步数骤降>50%', severity: 'medium', action: '随访关怀' },
                { type: '指标上传中断', patients: 15, pattern: '超过7天未上传数据', severity: 'low', action: '主动联系' },
              ].map((item, idx) => (
                <div key={idx} className={`p-4 rounded-lg border ${
                  item.severity === 'high' ? 'bg-red-50 border-red-200' :
                  item.severity === 'medium' ? 'bg-orange-50 border-orange-500/30' :
                  'bg-yellow-500/10 border-yellow-500/30'
                }`}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="px-2 py-1 text-xs bg-blue-50 text-[#1677FF] rounded">{item.type}</span>
                    <span className="text-lg font-bold text-[var(--text-primary)]">{item.patients}</span>
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] mb-2">{item.pattern}</p>
                  <button className={`w-full px-3 py-2 text-xs rounded transition-colors ${
                    item.severity === 'high' ? 'bg-red-50 text-[#FF4D4F] hover:bg-red-500/30' :
                    item.severity === 'medium' ? 'bg-orange-500/20 text-[#FA541C] hover:bg-orange-500/30' :
                    'bg-yellow-500/20 text-yellow-400 hover:bg-yellow-500/30'
                  }`}>
                    {item.action}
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
