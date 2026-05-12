'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Activity, Shield, FileText, ClipboardList, Search, AlertTriangle, CheckCircle, Clock, Users, BarChart3, Home } from 'lucide-react';

export default function MedicalRecordQCPage() {
  const [activeModule, setActiveModule] = useState(0);
  const [sidebarPage, setSidebarPage] = useState(0);
  const [currentTime, setCurrentTime] = useState('');
  const [kpiValues, setKpiValues] = useState({ v1: 0, v2: 0, v3: 0, v4: 0 });
  const [qcTriggered, setQcTriggered] = useState(false);
  const [finalQCInited, setFinalQCInited] = useState(false);
  const [rulesInited, setRulesInited] = useState(false);
  const [deptChartInited, setDeptChartInited] = useState(false);
  const [pieInited, setPieInited] = useState(false);
  const [doctorRankInited, setDoctorRankInited] = useState(false);

  useEffect(() => {
    const updateClock = () => {
      const d = new Date();
      const h = String(d.getHours()).padStart(2, '0');
      const m = String(d.getMinutes()).padStart(2, '0');
      const s = String(d.getSeconds()).padStart(2, '0');
      setCurrentTime(`${h}:${m}:${s}`);
    };
    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const targets = { v1: 87.3, v2: 0.8, v3: 80, v4: 50 };
    const duration = 1400;
    const start = Date.now();
    const step = () => {
      const p = Math.min((Date.now() - start) / duration, 1);
      const e = 1 - Math.pow(1 - p, 3);
      setKpiValues({
        v1: Number((e * targets.v1).toFixed(1)),
        v2: Number((e * targets.v2).toFixed(1)),
        v3: Math.floor(e * targets.v3),
        v4: Math.floor(e * targets.v4),
      });
      if (p < 1) requestAnimationFrame(step);
    };
    setTimeout(() => requestAnimationFrame(step), 400);
  }, []);

  const switchModule = (idx: number) => {
    setActiveModule(idx);
    setSidebarPage(0);
  };

  const switchSidebarPage = (page: number) => {
    setSidebarPage(page);
    if (activeModule === 1 && page === 1 && !finalQCInited) setFinalQCInited(true);
    if (activeModule === 1 && page === 2 && !rulesInited) setRulesInited(true);
    if (activeModule === 1 && page === 3 && !deptChartInited) setDeptChartInited(true);
    if (activeModule === 2 && page === 1 && !pieInited) setPieInited(true);
    if (activeModule === 2 && page === 2 && !doctorRankInited) setDoctorRankInited(true);
  };

  const finalQCData = [
    { id: '2025002341', name: '陈某某', dept: '心内科', doc: '张医生', date: '2025-01-13', score: 92, defects: ['上级医师查房记录不规范：缺少查房日期'] },
    { id: '2025002338', name: '赵某某', dept: '骨科', doc: '周医生', date: '2025-01-12', score: 74, defects: ['主诉与现病史描述不一致', '体格检查阳性体征记录缺失', '知情同意书签字不完整'] },
    { id: '2025002335', name: '孙某某', dept: '呼吸科', doc: '吴医生', date: '2025-01-12', score: 88, defects: ['出院小结诊疗过程描述过于简单'] },
    { id: '2025002329', name: '刘某某', dept: '神经内科', doc: '郑医生', date: '2025-01-11', score: 65, defects: ['首次病程记录书写超时（超过24小时）', '入院72小时内缺少上级医师查房记录', '抢救记录时间记录有误'] },
    { id: '2025002325', name: '吴某某', dept: '外科', doc: '王医生', date: '2025-01-11', score: 95, defects: [] },
    { id: '2025002318', name: '郑某某', dept: '妇产科', doc: '李医生', date: '2025-01-10', score: 81, defects: ['产程记录时间节点记录不完整', '新生儿评分缺失'] },
    { id: '2025002311', name: '黄某某', dept: '消化科', doc: '陈医生', date: '2025-01-10', score: 78, defects: ['内镜检查知情同意书未存档', '病理申请单与结果记录不对应'] },
    { id: '2025002305', name: '周某某', dept: '心内科', doc: '张医生', date: '2025-01-09', score: 96, defects: [] },
  ];

  const rulesData = [
    { id: 'R001', name: '现病史→诊断映射检测', type: 'inner', cond: '现病史含疾病名词未出现在诊断中', level: 'high', on: true },
    { id: 'R002', name: '诊断-体征逻辑矛盾', type: 'logic', cond: '诊断含"偏瘫/截瘫"且体查含"活动自如"', level: 'high', on: true },
    { id: 'R003', name: '病程记录雷同率检测', type: 'similar', cond: '首次病程与入院记录相似度>60%', level: 'mid', on: true },
    { id: 'R004', name: '首次病程书写时限', type: 'time', cond: '入院超过8小时未完成首次病程', level: 'high', on: true },
    { id: 'R005', name: '输血记录要素完整性', type: 'inner', cond: '含"输血"相关词时检查输血量/血型记录', level: 'mid', on: true },
    { id: 'R006', name: '知情同意书签署时效', type: 'time', cond: '手术前48小时内未找到知情同意书', level: 'mid', on: false },
    { id: 'R007', name: '危急值处理时效', type: 'time', cond: '危急值报告后30分钟内未找到处理记录', level: 'high', on: true },
    { id: 'R008', name: '诊断书写规范性', type: 'inner', cond: '诊断使用缩写、俗称、非标准用语', level: 'low', on: false },
  ];

  const deptData = [
    { name: '心内科', val: 42 }, { name: '骨科', val: 38 }, { name: '神经内科', val: 51 },
    { name: '呼吸科', val: 29 }, { name: '外科', val: 33 }, { name: '妇产科', val: 44 },
    { name: '消化科', val: 27 }, { name: '儿科', val: 19 },
  ];

  const pieData = [
    { label: '诊断编码', pct: 41, color: '#00C4CC' },
    { label: '手术编码', pct: 28, color: '#2563EB' },
    { label: '基本信息', pct: 18, color: '#FFA502' },
    { label: '转归信息', pct: 13, color: '#2ED573' },
  ];

  const doctorData = [
    { name: '张医生', score: 96 }, { name: '李医生', score: 93 }, { name: '赵医生', score: 89 },
    { name: '王医生', score: 85 }, { name: '陈医生', score: 81 }, { name: '刘医生', score: 77 },
    { name: '吴医生', score: 72 }, { name: '周医生', score: 65 },
  ];

  const getScoreClass = (s: number) => s >= 90 ? 'bg-green-500/15 text-[#52C41A]' : s >= 75 ? 'bg-yellow-500/15 text-yellow-400' : 'bg-red-500/15 text-[#FF4D4F]';
  const getTypeLabel = (t: string) => ({ inner: '内涵', logic: '逻辑', similar: '雷同', time: '时效' }[t] || t);
  const getLevelLabel = (l: string) => l === 'high' ? { bg: 'bg-red-500/15 text-[#FF4D4F]', border: 'border-red-200', label: '高风险' } : l === 'mid' ? { bg: 'bg-yellow-500/15 text-yellow-400', border: 'border-yellow-500/30', label: '中风险' } : { bg: 'bg-cyan-500/15 text-[#13C2C2]', border: 'border-cyan-500/30', label: '提示' };

  return (
    <div className="min-h-screen bg-[#0A1628]">
      {/* Top Navigation Bar */}
      <header className="h-[60px] bg-gradient-to-r from-[#0A1628] to-[#0D2347] border-b border-[#1E3A5F] flex items-center px-6">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 bg-gradient-to-br from-[#1B4F8A] to-[#00C4CC] rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(0,196,204,0.3)]">
            <span className="text-white text-lg">⚕</span>
          </div>
          <a href="/" className="p-1.5 hover:bg-[#1B4F8A]/30 rounded-lg transition-colors">
            <Home size={18} className="text-[#8BA4C0] hover:text-[#13C2C2]" />
          </a>
          <div className="flex flex-col leading-tight">
            <span className="text-[#13C2C2] text-base font-bold" style={{ fontFamily: 'Noto Sans SC, sans-serif' }}>全病历内涵质控系统</span>
            <span className="text-white/50 text-[10px] tracking-widest" style={{ letterSpacing: '2px' }}>MedQC Intelligence Platform v3.2</span>
          </div>
        </div>

        <div className="flex gap-1 ml-10">
          {[
            { icon: '📊', label: '医疗质量指标', active: activeModule === 0 },
            { icon: '📋', label: '住院病历质控', active: activeModule === 1 },
            { icon: '🏥', label: '病案首页质控', active: activeModule === 2 },
          ].map((tab, i) => (
            <button
              key={i}
              onClick={() => switchModule(i)}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all border ${
                tab.active
                  ? 'text-[#13C2C2] bg-cyan-400/10 border-cyan-400/30 shadow-[0_0_10px_rgba(0,196,204,0.15)]'
                  : 'text-[#8BA4C0] border-transparent hover:text-white hover:bg-[#1B4F8A]/30'
              }`}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>

        <div className="ml-auto flex items-center gap-4">
          <span className="px-2.5 py-1 bg-gradient-to-r from-[#1B4F8A] to-[#2563EB] text-[var(--text-primary)] text-[11px] rounded-full font-semibold tracking-wide">AI 智能质控</span>
          <span className="text-[#13C2C2] text-sm font-mono">{currentTime}</span>
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#1B4F8A] to-[#00C4CC] flex items-center justify-center text-[var(--text-primary)] text-sm font-medium border-2 border-cyan-400/30">管</div>
        </div>
      </header>

      {/* Content Area */}
      <div className="flex">
        {/* Sidebar */}
        <aside className="w-[220px] flex-shrink-0 bg-[#0C1A30] border-r border-[#1E3A5F] overflow-y-auto py-4">
          {/* Module 0 */}
          {activeModule === 0 && (
            <>
              <div className="px-4 py-2 text-[10px] tracking-widest text-[#4A6280] uppercase font-semibold">质量指标</div>
              {[
                { icon: '🏠', label: '指标概览', page: 0 },
                { icon: '📋', label: '27项病案指标', page: 1 },
                { icon: '⭐', label: '十八项核心制度', page: 2 },
              ].map((item, i) => (
                <button
                  key={i}
                  onClick={() => switchSidebarPage(item.page)}
                  className={`w-full flex items-center gap-2.5 px-4 py-2.5 text-sm transition-all border-l-[3px] ${
                    sidebarPage === item.page
                      ? 'text-[#13C2C2] bg-cyan-400/8 border-cyan-400'
                      : 'text-[#8BA4C0] border-transparent hover:text-white hover:bg-[#1B4F8A]/20'
                  }`}
                >
                  <span className="text-base w-5 text-center">{item.icon}</span>
                  {item.label}
                </button>
              ))}
              <div className="px-4 py-2 text-[10px] tracking-widest text-[#4A6280] uppercase font-semibold mt-4">数据管理</div>
              <button
                onClick={() => switchSidebarPage(3)}
                className={`w-full flex items-center gap-2.5 px-4 py-2.5 text-sm transition-all border-l-[3px] ${
                  sidebarPage === 3 ? 'text-[#13C2C2] bg-cyan-400/8 border-cyan-400' : 'text-[#8BA4C0] border-transparent hover:text-white hover:bg-[#1B4F8A]/20'
                }`}
              >
                <span className="text-base w-5 text-center">📤</span>
                报表导出
              </button>
            </>
          )}

          {/* Module 1 */}
          {activeModule === 1 && (
            <>
              <div className="px-4 py-2 text-[10px] tracking-widest text-[#4A6280] uppercase font-semibold">质控流程</div>
              {[
                { icon: '⚡', label: '环节质控', page: 0, badge: '3' },
                { icon: '📝', label: '终末质控', page: 1, badge: null },
                { icon: '⚙️', label: '质控规则', page: 2, badge: null },
                { icon: '📈', label: '多维度分析', page: 3, badge: null },
              ].map((item, i) => (
                <button
                  key={i}
                  onClick={() => switchSidebarPage(item.page)}
                  className={`w-full flex items-center gap-2.5 px-4 py-2.5 text-sm transition-all border-l-[3px] ${
                    sidebarPage === item.page
                      ? 'text-[#13C2C2] bg-cyan-400/8 border-cyan-400'
                      : 'text-[#8BA4C0] border-transparent hover:text-white hover:bg-[#1B4F8A]/20'
                  }`}
                >
                  <span className="text-base w-5 text-center">{item.icon}</span>
                  {item.label}
                  {item.badge && <span className="ml-auto bg-red-500 text-[var(--text-primary)] text-[10px] px-1.5 rounded-full font-bold">{item.badge}</span>}
                </button>
              ))}
              <div className="px-4 py-2 text-[10px] tracking-widest text-[#4A6280] uppercase font-semibold mt-4">高级功能</div>
              {[
                { icon: '🤖', label: '大模型质控', page: 4 },
                { icon: '🔔', label: '钉钉预警', page: 5 },
              ].map((item, i) => (
                <button
                  key={i}
                  onClick={() => switchSidebarPage(item.page)}
                  className={`w-full flex items-center gap-2.5 px-4 py-2.5 text-sm transition-all border-l-[3px] ${
                    sidebarPage === item.page ? 'text-[#13C2C2] bg-cyan-400/8 border-cyan-400' : 'text-[#8BA4C0] border-transparent hover:text-white hover:bg-[#1B4F8A]/20'
                  }`}
                >
                  <span className="text-base w-5 text-center">{item.icon}</span>
                  {item.label}
                </button>
              ))}
            </>
          )}

          {/* Module 2 */}
          {activeModule === 2 && (
            <>
              <div className="px-4 py-2 text-[10px] tracking-widest text-[#4A6280] uppercase font-semibold">首页质控</div>
              {[
                { icon: '📄', label: '首页质控', page: 0, badge: '2' },
                { icon: '🔍', label: '缺陷分析', page: 1, badge: null },
                { icon: '🏆', label: '医师排行', page: 2, badge: null },
              ].map((item, i) => (
                <button
                  key={i}
                  onClick={() => switchSidebarPage(item.page)}
                  className={`w-full flex items-center gap-2.5 px-4 py-2.5 text-sm transition-all border-l-[3px] ${
                    sidebarPage === item.page ? 'text-[#13C2C2] bg-cyan-400/8 border-cyan-400' : 'text-[#8BA4C0] border-transparent hover:text-white hover:bg-[#1B4F8A]/20'
                  }`}
                >
                  <span className="text-base w-5 text-center">{item.icon}</span>
                  {item.label}
                  {item.badge && <span className="ml-auto bg-red-500 text-[var(--text-primary)] text-[10px] px-1.5 rounded-full font-bold">{item.badge}</span>}
                </button>
              ))}
              <div className="px-4 py-2 text-[10px] tracking-widest text-[#4A6280] uppercase font-semibold mt-4">编码工具</div>
              <button
                onClick={() => switchSidebarPage(3)}
                className={`w-full flex items-center gap-2.5 px-4 py-2.5 text-sm transition-all border-l-[3px] ${
                  sidebarPage === 3 ? 'text-[#13C2C2] bg-cyan-400/8 border-cyan-400' : 'text-[#8BA4C0] border-transparent hover:text-white hover:bg-[#1B4F8A]/20'
                }`}
              >
                <span className="text-base w-5 text-center">🔎</span>
                编码检索
              </button>
            </>
          )}
        </aside>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-6 bg-[#0A1628]">

          {/* MODULE 0: 医疗质量指标 */}
          {activeModule === 0 && (
            <>
              {/* 指标概览 */}
              {sidebarPage === 0 && (
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div>
                      <h2 className="text-lg font-bold text-[var(--text-primary)] flex items-center gap-2">
                        <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#1B4F8A] to-[#00C4CC] flex items-center justify-center text-base">📊</span>
                        指标概览仪表盘
                      </h2>
                      <p className="text-xs text-[#4A6280] mt-1">数据自动采集 · 实时更新 · 最后更新: 2025-01-15 08:30</p>
                    </div>
                    <div className="flex gap-2">
                      <button className="px-3 py-1.5 rounded-md text-xs font-medium bg-[#1B4F8A]/30 text-[#8BA4C0] border border-[#1E3A5F] hover:text-white hover:border-cyan-400 transition-all flex items-center gap-1.5">
                        🔔 钉钉预警测试
                      </button>
                      <button className="px-3 py-1.5 rounded-md text-xs font-semibold bg-gradient-to-r from-[#00A3AA] to-[#00C4CC] text-[#0A1628] flex items-center gap-1.5 hover:opacity-85 transition-opacity">
                        ↓ 导出报告
                      </button>
                    </div>
                  </div>

                  {/* KPI Cards */}
                  <div className="grid grid-cols-4 gap-4 mb-6">
                    {[
                      { label: '病历书写合格率', value: kpiValues.v1, unit: '%', sub: '↑ 较上月 +2.1%', color: 'text-[#13C2C2]', icon: '📋' },
                      { label: '手术感染率', value: kpiValues.v2, unit: '%', sub: '↓ 较上月 -0.2%（改善）', color: 'text-[#FAAD14]', icon: '🏥' },
                      { label: '问题检出率', value: kpiValues.v3, unit: '%+', sub: '↑ AI辅助提升检出准确度', color: 'text-[#13C2C2]', icon: '🎯' },
                      { label: '人力节省', value: kpiValues.v4, unit: '%+', sub: '★ 全自动生成质控报告', color: 'text-[#13C2C2]', icon: '⏱' },
                    ].map((kpi, i) => (
                      <div key={i} className="bg-[#112240] border border-[#1E3A5F] rounded-xl p-5 relative overflow-hidden hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/30 transition-all">
                        <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-cyan-400 to-blue-500 rounded-t-xl" />
                        <div className="text-xs text-[#8BA4C0] mb-2 font-medium">{kpi.label}</div>
                        <div className={`text-4xl font-bold ${kpi.color}`} style={{ fontFamily: 'Rajdhani, sans-serif', textShadow: '0 0 15px rgba(0,196,204,0.3)' }}>
                          {kpi.value}<span className="text-base text-[#8BA4C0] ml-1">{kpi.unit}</span>
                        </div>
                        <div className="text-xs text-[#52C41A] mt-2 flex items-center gap-1">{kpi.sub}</div>
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 text-3xl opacity-10">{kpi.icon}</div>
                      </div>
                    ))}
                  </div>

                  {/* Trend Chart */}
                  <div className="bg-[#112240] border border-[#1E3A5F] rounded-xl p-5 mb-5">
                    <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-4 flex items-center gap-2">
                      <span className="w-1 h-4 bg-cyan-400 rounded-sm"></span>
                      近6个月质控合格率趋势
                    </h3>
                    <div className="flex items-center gap-3 text-xs text-[#4A6280]">
                      {['2024-08', '2024-09', '2024-10', '2024-11', '2024-12', '2025-01'].map((m, i) => (
                        <div key={i} className="flex-1 text-center border-t border-[#1E3A5F] pt-2 mt-2">
                          <div className={`font-bold ${i === 5 ? 'text-[#13C2C2]' : ''}`}>{[81, 84, 82, 86, 84, 87.3][i]}%</div>
                          <div className="text-[10px] mt-1">{m}</div>
                        </div>
                      ))}
                    </div>
                    <div className="h-2 bg-[#1E3A5F] rounded mt-3 mx-2 overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-[#1B4F8A] to-cyan-400 rounded" style={{ width: '87.3%' }}></div>
                    </div>
                  </div>

                  {/* 十八项核心制度 */}
                  <div className="bg-[#112240] border border-[#1E3A5F] rounded-xl p-5">
                    <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-4 flex items-center gap-2">
                      <span className="w-1 h-4 bg-cyan-400 rounded-sm"></span>
                      十八项核心制度指标（前6条）
                    </h3>
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="text-[#8BA4C0] text-xs font-semibold border-b border-[#1E3A5F]">
                            <th className="text-left py-2.5 px-3.5">#</th>
                            <th className="text-left py-2.5 px-3.5">制度名称</th>
                            <th className="text-left py-2.5 px-3.5">应执行次数</th>
                            <th className="text-left py-2.5 px-3.5">已完成次数</th>
                            <th className="text-left py-2.5 px-3.5">完成率</th>
                            <th className="text-left py-2.5 px-3.5">进度</th>
                            <th className="text-left py-2.5 px-3.5">操作</th>
                          </tr>
                        </thead>
                        <tbody>
                          {[
                            { n: '01', name: '首次病程记录书写时限制度', total: '1,284', done: '1,241', rate: 96.6, color: 'green' },
                            { n: '02', name: '三级医师查房制度落实', total: '3,102', done: '2,897', rate: 93.4, color: 'yellow' },
                            { n: '03', name: '术前讨论记录完整性', total: '456', done: '438', rate: 96.1, color: 'green' },
                            { n: '04', name: '危急值处理记录及时性', total: '312', done: '274', rate: 87.8, color: 'red' },
                            { n: '05', name: '死亡病例讨论记录', total: '28', done: '28', rate: 100, color: 'green' },
                            { n: '06', name: '知情同意书签署规范性', total: '2,046', done: '1,862', rate: 91.0, color: 'red' },
                          ].map((row, i) => (
                            <tr key={i} className="border-b border-[#1E3A5F]/50 hover:bg-[#1B4F8A]/15 transition-colors">
                              <td className="py-2.5 px-3.5 text-[#13C2C2] font-bold" style={{ fontFamily: 'Rajdhani, sans-serif' }}>{row.n}</td>
                              <td className="py-2.5 px-3.5 text-[var(--text-primary)]">{row.name}</td>
                              <td className="py-2.5 px-3.5 text-[#8BA4C0]">{row.total}</td>
                              <td className="py-2.5 px-3.5 text-[#8BA4C0]">{row.done}</td>
                              <td className="py-2.5 px-3.5">
                                <span className={`px-2 py-0.5 rounded-lg text-xs font-bold ${
                                  row.color === 'green' ? 'bg-green-500/15 text-[#52C41A] border border-green-200' :
                                  row.color === 'yellow' ? 'bg-yellow-500/15 text-yellow-400 border border-yellow-500/30' :
                                  'bg-red-500/15 text-[#FF4D4F] border border-red-200'
                                }`}>{row.rate}%</span>
                              </td>
                              <td className="py-2.5 px-3.5">
                                <div className="w-24 h-1.5 bg-[#1E3A5F]/50 rounded overflow-hidden inline-block">
                                  <div className={`h-full rounded ${
                                    row.color === 'green' ? 'bg-gradient-to-r from-green-400 to-green-500' :
                                    row.color === 'yellow' ? 'bg-gradient-to-r from-yellow-400 to-yellow-500' :
                                    'bg-gradient-to-r from-red-400 to-red-500'
                                  }`} style={{ width: `${row.rate}%` }}></div>
                                </div>
                              </td>
                              <td className="py-2.5 px-3.5">
                                <button className="px-3 py-1 rounded-md text-xs font-semibold bg-gradient-to-r from-[#1B4F8A] to-[#2563EB] text-[var(--text-primary)] hover:opacity-85 transition-opacity">
                                  ↓ 下钻
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {sidebarPage === 1 && (
                <div>
                  <h2 className="text-lg font-bold text-[var(--text-primary)] mb-4 flex items-center gap-2">
                    <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#1B4F8A] to-[#00C4CC] flex items-center justify-center text-base">📋</span>
                    27项病案管理指标
                  </h2>
                  <div className="bg-[#112240] border border-[#1E3A5F] rounded-xl p-5">
                    <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-4 flex items-center gap-2">
                      <span className="w-1 h-4 bg-cyan-400 rounded-sm"></span>
                      病案质量综合看板
                    </h3>
                    <div className="grid grid-cols-3 gap-3">
                      {[
                        { v: '27', l: '监测指标总数', c: 'text-[#13C2C2]' },
                        { v: '19', l: '达标指标数', c: 'text-[#52C41A]' },
                        { v: '8', l: '待改善指标数', c: 'text-[#FF4D4F]' },
                      ].map((s, i) => (
                        <div key={i} className="bg-[#1B4F8A]/15 border border-[#1E3A5F]/50 rounded-lg p-3.5 text-center">
                          <div className={`text-3xl font-bold ${s.c}`} style={{ fontFamily: 'Rajdhani, sans-serif' }}>{s.v}</div>
                          <div className="text-xs text-[#8BA4C0] mt-1">{s.l}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {sidebarPage === 2 && (
                <div>
                  <h2 className="text-lg font-bold text-[var(--text-primary)] mb-4 flex items-center gap-2">
                    <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#1B4F8A] to-[#00C4CC] flex items-center justify-center text-base">⭐</span>
                    十八项核心制度指标
                  </h2>
                  <div className="bg-[#112240] border border-[#1E3A5F] rounded-xl p-5">
                    <p className="text-sm text-[#8BA4C0]">请切换至&quot;指标概览&quot;页查看详细数据及下钻功能。</p>
                  </div>
                </div>
              )}

              {sidebarPage === 3 && (
                <div>
                  <h2 className="text-lg font-bold text-[var(--text-primary)] mb-4 flex items-center gap-2">
                    <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#1B4F8A] to-[#00C4CC] flex items-center justify-center text-base">📤</span>
                    报表导出
                  </h2>
                  <div className="bg-[#112240] border border-[#1E3A5F] rounded-xl p-5">
                    <p className="text-sm text-[#8BA4C0] mb-4">支持导出 Excel/PDF/Word 格式，可选择时间范围与指标范围。</p>
                    <button className="px-6 py-2.5 rounded-lg text-sm font-semibold bg-gradient-to-r from-[#00A3AA] to-[#00C4CC] text-[#0A1628] hover:opacity-85 transition-opacity">
                      📥 生成并下载报告
                    </button>
                  </div>
                </div>
              )}
            </>
          )}

          {/* MODULE 1: 住院病历质控 */}
          {activeModule === 1 && (
            <>
              {/* 环节质控 */}
              {sidebarPage === 0 && (
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div>
                      <h2 className="text-lg font-bold text-[var(--text-primary)] flex items-center gap-2">
                        <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#1B4F8A] to-[#00C4CC] flex items-center justify-center text-base">⚡</span>
                        环节质控 · 实时智能分析
                      </h2>
                      <p className="text-xs text-[#4A6280] mt-1">在书写过程中实时检测质控问题，即时弹窗提醒</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-green-400 shadow-[0_0_6px_rgba(46,213,115,0.5)]"></div>
                      <span className="text-xs text-[#52C41A]">引擎运行中</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-5">
                    {/* 左侧 */}
                    <div className="bg-[#112240] border border-[#1E3A5F] rounded-xl p-5">
                      <div className="text-xs text-[#8BA4C0] font-semibold tracking-wide mb-3">📄 病历文书编辑区（模拟）</div>
                      <textarea
                        className="w-full h-[340px] bg-[#0A1628]/80 border border-[#1E3A5F] rounded-lg text-[var(--text-primary)] text-sm leading-relaxed p-3.5 resize-none focus:outline-none focus:border-cyan-400 transition-colors"
                        defaultValue={`【入院记录】
患者：王某某  性别：男  年龄：62岁
入院日期：2025-01-10  科室：心内科

【主诉】
反复胸闷、胸痛5年，加重2天。

【现病史】
患者于5年前无明显诱因出现胸闷、胸痛，诊断为冠状动脉粥样硬化性心脏病，长期口服阿司匹林及他汀类药物。2天前因劳累后胸痛加重，持续约30分钟，含服硝酸甘油后缓解，急诊入院。

【既往史】
高血压病史10年，血压控制尚可。2年前曾因外伤行输血治疗。

【体格检查】
神志清楚，精神可，四肢活动自如，心率78次/分，律齐，双肺呼吸音清晰，腹软，无压痛。

【初步诊断】
1. 不稳定型心绞痛
2. 偏瘫（左侧）
3. 高血压病3级

【医师签名】张医生  住院号：2025001234`}
                      />
                      <div className="flex items-center gap-3 mt-3">
                        <button
                          onClick={() => setQcTriggered(true)}
                          disabled={qcTriggered}
                          className={`px-6 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                            qcTriggered
                              ? 'bg-green-500 text-white'
                              : 'bg-gradient-to-r from-[#00A3AA] to-[#00C4CC] text-[#0A1628] hover:opacity-85'
                          }`}
                        >
                          {qcTriggered ? '✓ 质控完成' : '⚡ 触发质控分析'}
                        </button>
                        <span className={`text-xs ${qcTriggered ? 'text-[#13C2C2]' : 'text-[#4A6280]'}`}>
                          {qcTriggered ? '共发现 4 项质控问题' : '点击按钮启动AI内涵质控引擎'}
                        </span>
                      </div>
                    </div>

                    {/* 右侧 */}
                    <div className="space-y-2.5">
                      <div className="text-xs text-[#8BA4C0] font-semibold tracking-wide mb-2">🔍 质控分析结果</div>
                      {[
                        { level: 'high', color: 'border-l-red-500 bg-red-500/5', icon: '🔴', title: '现病史未映射至初步诊断', desc: '现病史含"冠状动脉粥样硬化性心脏病"，初步诊断中未提及，存在诊断遗漏风险。', tags: ['内涵质控', '逻辑检测'] },
                        { level: 'mid', color: 'border-l-amber-400 bg-amber-400/5', icon: '🟡', title: '输血记录要素缺失', desc: '既往史记录患者曾行输血治疗，但未记录输血量、血型及输血反应情况，不符合病历书写规范。', tags: ['时效质控'] },
                        { level: 'mid', color: 'border-l-amber-400 bg-amber-400/5', icon: '🟡', title: '诊断与体格检查存在逻辑矛盾', desc: '初步诊断【偏瘫（左侧）】与体格检查"四肢活动自如"存在明显逻辑矛盾，请核查。', tags: ['逻辑矛盾', '高优先级'] },
                        { level: 'low', color: 'border-l-green-400 bg-green-400/4', icon: '🟢', title: '首次病程记录雷同率过高', desc: '首次病程记录与入院记录现病史雷同率 72%，超过预警阈值（60%），建议修改增加独立性内容。', tags: ['雷同检测'] },
                      ].map((item, i) => (
                        <div
                          key={i}
                          className={`rounded-lg p-3.5 border-l-[3px] flex items-start gap-3 ${item.color} ${qcTriggered ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-3'} transition-all duration-300`}
                          style={{ transitionDelay: `${i * 220}ms` }}
                        >
                          <div className="text-base flex-shrink-0 mt-0.5">{item.icon}</div>
                          <div>
                            <div className="text-sm font-semibold text-[var(--text-primary)] leading-snug">{item.title}</div>
                            <div className="text-xs text-[#8BA4C0] mt-1 leading-relaxed">{item.desc}</div>
                            <div className="flex gap-1.5 mt-2">
                              {item.tags.map((tag, j) => (
                                <span key={j} className={`px-2 py-0.5 rounded-lg text-[10px] font-semibold ${
                                  tag === '内涵质控' ? 'bg-cyan-50 text-[#13C2C2] border border-cyan-500/30' :
                                  tag === '逻辑检测' || tag === '逻辑矛盾' ? 'bg-amber-50 text-[#FAAD14] border border-amber-200' :
                                  tag === '时效质控' ? 'bg-blue-400/10 text-[#1677FF] border border-blue-400/30' :
                                  tag === '雷同检测' ? 'bg-green-50 text-[#52C41A] border border-green-200' :
                                  'bg-red-50 text-[#FF4D4F] border border-red-200'
                                }`}>{tag}</span>
                              ))}
                            </div>
                          </div>
                        </div>
                      ))}

                      {!qcTriggered && (
                        <div className="bg-[#112240] border border-dashed border-[#1E3A5F] rounded-xl p-8 text-center">
                          <div className="text-3xl mb-2 opacity-40">🤖</div>
                          <div className="text-sm text-[#4A6280]">尚未触发质控分析<br/><span className="text-xs">点击左侧「触发质控分析」按钮启动AI引擎</span></div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* 终末质控 */}
              {sidebarPage === 1 && (
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div>
                      <h2 className="text-lg font-bold text-[var(--text-primary)] flex items-center gap-2">
                        <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#1B4F8A] to-[#00C4CC] flex items-center justify-center text-base">📝</span>
                        终末质控 · 归档前审核
                      </h2>
                      <p className="text-xs text-[#4A6080] mt-1">病历归档前最终质控，全面评分，问题明细可展开查看</p>
                    </div>
                    <button className="px-3 py-1.5 rounded-md text-xs font-semibold bg-gradient-to-r from-[#00A3AA] to-[#00C4CC] text-[#0A1628] flex items-center gap-1.5 hover:opacity-85 transition-opacity">
                      ↻ 刷新列表
                    </button>
                  </div>
                  <div className="bg-[#112240] border border-[#1E3A5F] rounded-xl p-5">
                    <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-4 flex items-center gap-2">
                      <span className="w-1 h-4 bg-cyan-400 rounded-sm"></span>
                      待终末质控病历列表
                    </h3>
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="text-[#8BA4C0] text-xs font-semibold border-b border-[#1E3A5F]">
                            <th className="text-left py-2.5 px-3.5">住院号</th>
                            <th className="text-left py-2.5 px-3.5">姓名</th>
                            <th className="text-left py-2.5 px-3.5">科室</th>
                            <th className="text-left py-2.5 px-3.5">主治医师</th>
                            <th className="text-left py-2.5 px-3.5">出院日期</th>
                            <th className="text-left py-2.5 px-3.5">质量评分</th>
                            <th className="text-left py-2.5 px-3.5">缺陷数</th>
                            <th className="text-left py-2.5 px-3.5">状态</th>
                          </tr>
                        </thead>
                        <tbody>
                          {finalQCData.map((row, i) => (
                            <>
                              <tr key={i} className="border-b border-[#1E3A5F]/50 hover:bg-[#1B4F8A]/15 transition-colors cursor-pointer">
                                <td className="py-2.5 px-3.5 text-[#13C2C2] font-mono">{row.id}</td>
                                <td className="py-2.5 px-3.5 text-[var(--text-primary)]">{row.name}</td>
                                <td className="py-2.5 px-3.5 text-[#8BA4C0]">{row.dept}</td>
                                <td className="py-2.5 px-3.5 text-[#8BA4C0]">{row.doc}</td>
                                <td className="py-2.5 px-3.5 text-[#8BA4C0]">{row.date}</td>
                                <td className="py-2.5 px-3.5">
                                  <span className={`px-2.5 py-0.5 rounded text-xs font-bold ${getScoreClass(row.score)}`}>{row.score}</span>
                                </td>
                                <td className="py-2.5 px-3.5">
                                  <span className={`px-2 py-0.5 rounded-lg text-xs font-bold ${row.defects.length === 0 ? 'bg-green-500/15 text-[#52C41A] border border-green-200' : 'bg-red-500/15 text-[#FF4D4F] border border-red-200'}`}>
                                    {row.defects.length}项
                                  </span>
                                </td>
                                <td className="py-2.5 px-3.5">
                                  <span className={`px-2 py-0.5 rounded-lg text-xs font-bold ${
                                    row.score >= 90 ? 'bg-green-500/15 text-[#52C41A] border border-green-200' :
                                    row.score >= 75 ? 'bg-yellow-500/15 text-yellow-400 border border-yellow-500/30' :
                                    'bg-red-500/15 text-[#FF4D4F] border border-red-200'
                                  }`}>{row.score >= 90 ? '优秀' : row.score >= 75 ? '良好' : '待整改'}</span>
                                </td>
                              </tr>
                              {row.defects.length > 0 && (
                                <tr>
                                  <td colSpan={8} className="p-0 border-b border-[#1E3A5F]/50">
                                    <div className="p-3 ml-6 border-t border-[#1E3A5F] bg-[#1B4F8A]/8">
                                      {row.defects.map((d, j) => (
                                        <div key={j} className="flex items-start gap-2 text-xs text-[#8BA4C0] bg-[#1B4F8A]/12 rounded px-2.5 py-1.5 mb-1 last:mb-0">
                                          <span className="w-1.5 h-1.5 rounded-full bg-red-400 flex-shrink-0 mt-1.5"></span>
                                          {d}
                                        </div>
                                      ))}
                                    </div>
                                  </td>
                                </tr>
                              )}
                            </>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {/* 质控规则 */}
              {sidebarPage === 2 && (
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div>
                      <h2 className="text-lg font-bold text-[var(--text-primary)] flex items-center gap-2">
                        <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#1B4F8A] to-[#00C4CC] flex items-center justify-center text-base">⚙️</span>
                        质控规则配置
                      </h2>
                      <p className="text-xs text-[#4A6080] mt-1">配置内涵/逻辑/雷同/时效质控规则，灵活开关</p>
                    </div>
                    <button className="px-3 py-1.5 rounded-md text-xs font-semibold bg-gradient-to-r from-[#00A3AA] to-[#00C4CC] text-[#0A1628] flex items-center gap-1.5 hover:opacity-85 transition-opacity">
                      + 新增规则
                    </button>
                  </div>
                  <div className="bg-[#112240] border border-[#1E3A5F] rounded-xl p-5">
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="text-[#8BA4C0] text-xs font-semibold border-b border-[#1E3A5F]">
                            <th className="text-left py-2.5 px-3.5">#</th>
                            <th className="text-left py-2.5 px-3.5">规则名称</th>
                            <th className="text-left py-2.5 px-3.5">类型</th>
                            <th className="text-left py-2.5 px-3.5">触发条件</th>
                            <th className="text-left py-2.5 px-3.5">风险等级</th>
                            <th className="text-left py-2.5 px-3.5">启用状态</th>
                            <th className="text-left py-2.5 px-3.5">操作</th>
                          </tr>
                        </thead>
                        <tbody>
                          {rulesData.map((rule, i) => {
                            const lv = getLevelLabel(rule.level);
                            return (
                              <tr key={i} className="border-b border-[#1E3A5F]/50 hover:bg-[#1B4F8A]/15 transition-colors">
                                <td className="py-2.5 px-3.5 text-[#4A6080] font-mono text-xs">{rule.id}</td>
                                <td className="py-2.5 px-3.5 text-[var(--text-primary)] font-medium">{rule.name}</td>
                                <td className="py-2.5 px-3.5">
                                  <span className={`px-2 py-0.5 rounded-lg text-[10px] font-semibold ${
                                    rule.type === 'inner' ? 'bg-cyan-50 text-[#13C2C2] border border-cyan-500/30' :
                                    rule.type === 'logic' ? 'bg-amber-50 text-[#FAAD14] border border-amber-200' :
                                    rule.type === 'similar' ? 'bg-green-50 text-[#52C41A] border border-green-200' :
                                    'bg-blue-400/10 text-[#1677FF] border border-blue-400/30'
                                  }`}>{getTypeLabel(rule.type)}</span>
                                </td>
                                <td className="py-2.5 px-3.5 text-xs text-[#8BA4C0] max-w-[180px]">{rule.cond}</td>
                                <td className="py-2.5 px-3.5">
                                  <span className={`px-2 py-0.5 rounded-lg text-[10px] font-bold ${lv.bg} border ${lv.border}`}>{lv.label}</span>
                                </td>
                                <td className="py-2.5 px-3.5">
                                  <button className={`w-9 h-5 rounded-full transition-all ${rule.on ? 'bg-cyan-400' : 'bg-[#1E3A5F]'}`}>
                                    <div className={`w-3.5 h-3.5 rounded-full bg-white shadow transition-transform ${rule.on ? 'translate-x-4' : 'translate-x-0.5'}`}></div>
                                  </button>
                                </td>
                                <td className="py-2.5 px-3.5">
                                  <div className="flex gap-1.5">
                                    <button className="px-2 py-1 rounded text-[10px] font-medium bg-[#1B4F8A]/30 text-[#8BA4C0] border border-[#1E3A5F] hover:text-white hover:border-cyan-400 transition-all">编辑</button>
                                    <button className="px-2 py-1 rounded text-[10px] font-medium bg-red-500/15 text-[#FF4D4F] border border-red-200 hover:bg-red-500/25 transition-all">删除</button>
                                  </div>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {/* 多维度分析 */}
              {sidebarPage === 3 && (
                <div>
                  <div className="mb-5">
                    <h2 className="text-lg font-bold text-[var(--text-primary)] flex items-center gap-2">
                      <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#1B4F8A] to-[#00C4CC] flex items-center justify-center text-base">📈</span>
                      多维度缺陷分析
                    </h2>
                    <p className="text-xs text-[#4A6080] mt-1">按科室、医师、缺陷类型多维度统计分析</p>
                  </div>
                  <div className="bg-[#112240] border border-[#1E3A5F] rounded-xl p-5">
                    <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-4 flex items-center gap-2">
                      <span className="w-1 h-4 bg-cyan-400 rounded-sm"></span>
                      各科室病历缺陷分布（本月）
                    </h3>
                    <div className="space-y-3">
                      {deptData.map((d, i) => (
                        <div key={i} className="flex items-center gap-3">
                          <div className="w-14 text-sm text-[var(--text-primary)] font-medium text-right">{d.name}</div>
                          <div className="flex-1 h-5 bg-[#1B4F8A]/30 rounded overflow-hidden">
                            <div
                              className="h-full rounded transition-all duration-500"
                              style={{
                                width: `${(d.val / 60) * 100}%`,
                                background: i % 2 === 0 ? 'linear-gradient(90deg, rgba(0,196,204,0.8), rgba(0,196,204,0.4))' : 'linear-gradient(90deg, rgba(37,99,235,0.8), rgba(37,99,235,0.4))',
                              }}
                            ></div>
                          </div>
                          <div className="w-8 text-sm font-bold text-[#13C2C2] text-right">{d.val}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* 大模型质控 */}
              {sidebarPage === 4 && (
                <div>
                  <div className="mb-5">
                    <h2 className="text-lg font-bold text-[var(--text-primary)] flex items-center gap-2">
                      <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#1B4F8A] to-[#00C4CC] flex items-center justify-center text-base">🤖</span>
                      大模型质控
                    </h2>
                  </div>
                  <div className="bg-[#112240] border border-[#1E3A5F] rounded-xl p-5">
                    <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-4 flex items-center gap-2">
                      <span className="w-1 h-4 bg-cyan-400 rounded-sm"></span>
                      AI大模型辅助质控引擎
                    </h3>
                    <div className="bg-cyan-500/5 border border-cyan-400/20 rounded-lg p-4 mb-4">
                      <div className="text-sm text-[#13C2C2] font-bold mb-2">🤖 模型：MedLLM-QC v2.1 <span className="px-2 py-0.5 rounded text-[10px] bg-green-500/15 text-[#52C41A] border border-green-200 font-semibold">在线</span></div>
                      <div className="text-xs text-[#8BA4C0] leading-relaxed">
                        基于千亿参数医疗大语言模型，支持对病历全文进行深度语义理解，识别隐蔽的内涵质量问题。
                        相较传统规则引擎，大模型质控可检出更复杂的逻辑矛盾与语义缺陷，综合检出率提升约35%。
                      </div>
                    </div>
                    <button className="px-6 py-2.5 rounded-lg text-sm font-semibold bg-gradient-to-r from-[#00A3AA] to-[#00C4CC] text-[#0A1628] hover:opacity-85 transition-opacity">
                      🚀 启动大模型质控任务
                    </button>
                  </div>
                </div>
              )}

              {/* 钉钉预警 */}
              {sidebarPage === 5 && (
                <div>
                  <div className="mb-5">
                    <h2 className="text-lg font-bold text-[var(--text-primary)] flex items-center gap-2">
                      <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#1B4F8A] to-[#00C4CC] flex items-center justify-center text-base">🔔</span>
                      钉钉实时预警
                    </h2>
                  </div>
                  <div className="bg-[#112240] border border-[#1E3A5F] rounded-xl p-5">
                    <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-4 flex items-center gap-2">
                      <span className="w-1 h-4 bg-cyan-400 rounded-sm"></span>
                      预警推送配置
                    </h3>
                    <p className="text-sm text-[#8BA4C0] mb-4 leading-relaxed">当质控问题数量达到阈值时，系统自动推送钉钉消息至责任医师和科室主任。</p>
                    <button className="px-6 py-2.5 rounded-lg text-sm font-semibold bg-gradient-to-r from-[#00A3AA] to-[#00C4CC] text-[#0A1628] hover:opacity-85 transition-opacity">
                      📱 发送测试预警消息
                    </button>
                  </div>
                </div>
              )}
            </>
          )}

          {/* MODULE 2: 病案首页质控 */}
          {activeModule === 2 && (
            <>
              {/* 首页质控 */}
              {sidebarPage === 0 && (
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div>
                      <h2 className="text-lg font-bold text-[var(--text-primary)] flex items-center gap-2">
                        <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#1B4F8A] to-[#00C4CC] flex items-center justify-center text-base">📄</span>
                        病案首页质控
                      </h2>
                      <p className="text-xs text-[#4A6080] mt-1">诊断编码、手术编码实时质控，漏诊断/漏手术智能检测</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-[1fr_360px] gap-5">
                    {/* 左侧表单 */}
                    <div className="bg-[#112240] border border-[#1E3A5F] rounded-xl p-5">
                      <div className="text-[10px] tracking-widest text-[#13C2C2] font-bold uppercase mb-3 pb-2 border-b border-cyan-400/15">基本信息</div>
                      <div className="grid grid-cols-3 gap-2.5 mb-3">
                        {[
                          { label: '患者姓名', value: '李某某', readonly: true },
                          { label: '性别', value: '女', readonly: true },
                          { label: '住院号', value: '2025008876', readonly: true },
                        ].map((f, i) => (
                          <div key={i}>
                            <div className="text-[10px] text-[#8BA4C0] font-semibold mb-1">{f.label}</div>
                            <input className="w-full bg-[#0A1628]/70 border border-[#1E3A5F] rounded-md text-[var(--text-primary)] text-xs p-1.5 focus:outline-none focus:border-cyan-400 transition-colors" defaultValue={f.value} readOnly={f.readonly} />
                          </div>
                        ))}
                      </div>
                      <div className="grid grid-cols-3 gap-2.5 mb-4">
                        {[
                          { label: '入院日期', value: '2025-01-05' },
                          { label: '出院日期', value: '2025-01-13' },
                          { label: '住院天数', value: '8 天' },
                        ].map((f, i) => (
                          <div key={i}>
                            <div className="text-[10px] text-[#8BA4C0] font-semibold mb-1">{f.label}</div>
                            <input className="w-full bg-[#0A1628]/70 border border-[#1E3A5F] rounded-md text-[var(--text-primary)] text-xs p-1.5" defaultValue={f.value} readOnly />
                          </div>
                        ))}
                      </div>

                      <div className="text-[10px] tracking-widest text-[#13C2C2] font-bold uppercase mb-3 pb-2 border-b border-cyan-400/15">诊断编码区</div>
                      {[
                        { tag: '主诊断', input: '2型糖尿病伴有并发症', code: 'E14.9', error: true },
                        { tag: '副诊断1', input: '2型糖尿病', code: 'E11.9', error: true },
                        { tag: '副诊断2', input: '单胎顺产', code: 'Z37.0', error: false },
                        { tag: '副诊断3', input: '腹腔粘连', code: 'K66.0', error: false },
                      ].map((d, i) => (
                        <div key={i} className="flex gap-2 mb-2 items-center">
                          <span className="text-[10px] text-[#4A6080] bg-[#1B4F8A]/20 px-2 py-0.5 rounded border border-[#1E3A5F] whitespace-nowrap">{d.tag}</span>
                          <input className={`flex-1 bg-[#0A1628]/70 border rounded-md text-[var(--text-primary)] text-xs p-1.5 ${d.error ? 'border-red-500/50' : 'border-[#1E3A5F]'}`} defaultValue={d.input} readOnly />
                          <input className={`w-[90px] bg-[#0A1628]/70 border rounded-md text-[var(--text-primary)] text-xs p-1.5 ${d.error ? 'border-red-500/50' : 'border-[#1E3A5F]'}`} defaultValue={d.code} readOnly />
                        </div>
                      ))}

                      <div className="text-[10px] tracking-widest text-[#13C2C2] font-bold uppercase mb-3 pb-2 border-b border-cyan-400/15">手术编码区</div>
                      {[
                        { tag: '手术1', input: '腹腔镜粘连松解术', code: '54.5102' },
                        { tag: '手术2', input: '剖宫产术', code: '—', error: true },
                      ].map((d, i) => (
                        <div key={i} className="flex gap-2 mb-2 items-center">
                          <span className="text-[10px] text-[#4A6080] bg-[#1B4F8A]/20 px-2 py-0.5 rounded border border-[#1E3A5F] whitespace-nowrap">{d.tag}</span>
                          <input className="flex-1 bg-[#0A1628]/70 border border-[#1E3A5F] rounded-md text-[var(--text-primary)] text-xs p-1.5" defaultValue={d.input} readOnly />
                          <input className={`w-[90px] bg-[#0A1628]/70 border rounded-md text-xs p-1.5 ${d.error ? 'border-red-500/50 text-[#FF4D4F]' : 'border-[#1E3A5F] text-white'}`} defaultValue={d.code} readOnly />
                        </div>
                      ))}

                      <div className="h-px bg-[#1E3A5F] my-4"></div>
                      <div className="flex gap-2.5">
                        <button className="px-6 py-2.5 rounded-lg text-sm font-semibold bg-gradient-to-r from-[#00A3AA] to-[#00C4CC] text-[#0A1628] hover:opacity-85 transition-opacity">
                          📁 提交归档
                        </button>
                        <button className="px-6 py-2.5 rounded-lg text-sm font-medium bg-[#1B4F8A]/30 text-[#8BA4C0] border border-[#1E3A5F] hover:text-white hover:border-cyan-400 transition-all">
                          💾 暂存草稿
                        </button>
                      </div>
                    </div>

                    {/* 右侧质控面板 */}
                    <div className="bg-[#112240] border border-[#1E3A5F] rounded-xl p-4 sticky top-0">
                      <div className="flex items-center gap-2 mb-4 pb-3 border-b border-[#1E3A5F]">
                        <span className="text-sm font-bold text-[var(--text-primary)]">🛡 实时质控结果</span>
                        <span className="ml-auto px-2 py-0.5 rounded text-[10px] font-bold bg-red-500/15 text-[#FF4D4F] border border-red-200">2项强制错误</span>
                      </div>
                      {[
                        { level: 'force', icon: '🔴', title: '强制错误：Z37应与O80–O84同时存在', desc: '分娩结局编码 Z37.0（单活产）必须与分娩编码（O80-O84）同时填写，当前缺失对应分娩编码。' },
                        { level: 'force', icon: '🔴', title: '强制错误：E14 与 E11 不能同时存在', desc: '诊断【E14 糖尿病，未特指】与【E11 2型糖尿病】存在编码冲突，不可同时作为独立诊断。' },
                        { level: 'warn', icon: '🟡', title: '建议：手术含"粘连松解术"缺少完整对应诊断', desc: '当前已有K66.0（腹腔粘连），建议确认是否需补充部位特异性诊断编码。' },
                        { level: 'info', icon: '🟢', title: '提示：护理天数之和不等于住院天数', desc: '一级护理2天 + 二级护理5天 = 7天，与住院天数8天不符，请核查护理记录。' },
                      ].map((item, i) => (
                        <div key={i} className={`p-2.5 rounded-lg mb-2 border-l-[3px] ${
                          item.level === 'force' ? 'border-l-red-500 bg-red-500/6' :
                          item.level === 'warn' ? 'border-l-amber-400 bg-amber-400/5' :
                          'border-l-green-400 bg-green-400/4'
                        }`}>
                          <div className="text-xs font-bold text-[var(--text-primary)]">{item.icon} {item.title}</div>
                          <div className="text-[10px] text-[#8BA4C0] mt-0.5 leading-relaxed">{item.desc}</div>
                        </div>
                      ))}
                      <div className="h-px bg-[#1E3A5F] my-3"></div>
                      <div className="text-[10px] text-[#4A6080] leading-loose">
                        <div>✅ 诊断编码格式检查：通过</div>
                        <div>✅ 手术编码格式检查：通过</div>
                        <div>✅ 主诊断选择逻辑：通过</div>
                        <div>❌ 编码组合规则：2项不通过</div>
                        <div>⚠️ 信息完整性检查：1项待确认</div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* 缺陷分析 */}
              {sidebarPage === 1 && (
                <div>
                  <div className="mb-5">
                    <h2 className="text-lg font-bold text-[var(--text-primary)] flex items-center gap-2">
                      <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#1B4F8A] to-[#00C4CC] flex items-center justify-center text-base">🔍</span>
                      缺陷分类分析
                    </h2>
                    <p className="text-xs text-[#4A6080] mt-1">首页缺陷类型占比分布（2025年1月）</p>
                  </div>
                  <div className="bg-[#112240] border border-[#1E3A5F] rounded-xl p-5">
                    <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-4 flex items-center gap-2">
                      <span className="w-1 h-4 bg-cyan-400 rounded-sm"></span>
                      缺陷分类占比
                    </h3>
                    <div className="flex gap-8 items-center">
                      <div className="relative w-[220px] h-[220px] flex-shrink-0">
                        <svg viewBox="0 0 220 220" className="w-full h-full overflow-visible">
                          {(() => {
                            const total = pieData.reduce((s, d) => s + d.pct, 0);
                            let startAngle = -Math.PI / 2;
                            return pieData.map((d, i) => {
                              const angle = (d.pct / total) * 2 * Math.PI;
                              const endAngle = startAngle + angle;
                              const x1 = 110 + 92 * Math.cos(startAngle);
                              const y1 = 110 + 92 * Math.sin(startAngle);
                              const x2 = 110 + 92 * Math.cos(endAngle);
                              const y2 = 110 + 92 * Math.sin(endAngle);
                              const large = angle > Math.PI ? 1 : 0;
                              const path = `M 110 110 L ${x1} ${y1} A 92 92 0 ${large} 1 ${x2} ${y2} Z`;
                              startAngle = endAngle;
                              return <path key={i} d={path} fill={d.color} opacity={0.82} />;
                            });
                          })()}
                          <circle cx="110" cy="110" r="52" fill="#112240" />
                          <text x="110" y="104" textAnchor="middle" fill="white" fontSize="13" fontWeight="700">缺陷</text>
                          <text x="110" y="122" textAnchor="middle" fill="#00C4CC" fontSize="11" fontWeight="600">占比</text>
                        </svg>
                      </div>
                      <div className="space-y-3">
                        {pieData.map((d, i) => (
                          <div key={i} className="flex items-center gap-2 text-sm">
                            <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: d.color }}></div>
                            <span className="text-[#8BA4C0]">{d.label}</span>
                            <span className="ml-auto font-bold" style={{ color: d.color, fontFamily: 'Rajdhani, sans-serif' }}>{d.pct}%</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* 医师排行 */}
              {sidebarPage === 2 && (
                <div>
                  <div className="mb-5">
                    <h2 className="text-lg font-bold text-[var(--text-primary)] flex items-center gap-2">
                      <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#1B4F8A] to-[#00C4CC] flex items-center justify-center text-base">🏆</span>
                      医师病历质量排行
                    </h2>
                    <p className="text-xs text-[#4A6080] mt-1">心内科医师综合质量评分</p>
                  </div>
                  <div className="bg-[#112240] border border-[#1E3A5F] rounded-xl p-5">
                    <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-4 flex items-center gap-2">
                      <span className="w-1 h-4 bg-cyan-400 rounded-sm"></span>
                      心内科 · 医师病历质量评分排行（本月）
                    </h3>
                    <div className="space-y-2">
                      {doctorData.map((d, i) => {
                        const c = d.score >= 90 ? 'text-[#52C41A]' : d.score >= 75 ? 'text-[#13C2C2]' : 'text-[#FAAD14]';
                        return (
                          <div key={i} className="flex items-center gap-3 py-1 hover:bg-[#1B4F8A]/20 rounded px-2 transition-colors cursor-pointer">
                            <div className="w-14 text-sm text-[var(--text-primary)] font-medium text-right">{d.name}</div>
                            <div className="flex-1 h-5 bg-[#1B4F8A]/30 rounded overflow-hidden">
                              <div className="h-full rounded transition-all duration-500" style={{ width: `${d.score}%`, background: d.score >= 90 ? 'rgba(46,213,115,0.7)' : d.score >= 75 ? 'rgba(0,196,204,0.7)' : 'rgba(255,165,2,0.7)' }}></div>
                            </div>
                            <div className={`w-8 text-sm font-bold text-right ${c}`}>{d.score}</div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* 编码检索 */}
              {sidebarPage === 3 && (
                <div>
                  <div className="mb-5">
                    <h2 className="text-lg font-bold text-[var(--text-primary)] flex items-center gap-2">
                      <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#1B4F8A] to-[#00C4CC] flex items-center justify-center text-base">🔎</span>
                      编码检索
                    </h2>
                  </div>
                  <div className="bg-[#112240] border border-[#1E3A5F] rounded-xl p-5">
                    <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-4 flex items-center gap-2">
                      <span className="w-1 h-4 bg-cyan-400 rounded-sm"></span>
                      ICD编码智能检索
                    </h3>
                    <p className="text-sm text-[#8BA4C0] mb-4">支持中文疾病名称模糊检索对应ICD-10编码，辅助编码人员快速定位编码。</p>
                    <div className="flex gap-2 max-w-md">
                      <input className="flex-1 bg-[#0A1628]/70 border border-[#1E3A5F] rounded-md text-[var(--text-primary)] text-sm p-2 focus:outline-none focus:border-cyan-400 transition-colors" placeholder="输入疾病名称，如：糖尿病" />
                      <button className="px-4 py-2 rounded-md text-sm font-semibold bg-gradient-to-r from-[#00A3AA] to-[#00C4CC] text-[#0A1628] hover:opacity-85 transition-opacity">搜索</button>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}

          {/* Back link */}
          <div className="fixed bottom-6 left-6 z-50">
            <Link href="/" className="flex items-center gap-2 px-4 py-2 bg-[#112240]/90 border border-[#1E3A5F] rounded-lg text-sm text-[#8BA4C0] hover:text-[#13C2C2] hover:border-cyan-400/50 transition-all backdrop-blur shadow-lg">
              ← 返回首页
            </Link>
          </div>
        </main>
      </div>
    </div>
  );
}
