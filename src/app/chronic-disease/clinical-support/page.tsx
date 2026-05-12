'use client';

import { useState } from 'react';
import { Brain, AlertTriangle, CheckCircle, Clock, Pill, BookOpen, Sparkles, Stethoscope, Activity, Users, FileText, Target, TrendingUp, Zap, Link2, Beaker, ArrowRight, Search, Filter, Plus, Bell, Home, MessageSquare, BarChart3, RefreshCw, FileSearch, Send, GitCompare, Scale } from 'lucide-react';

const alerts = [
  { id: 1, type: 'drug-interaction', level: 'high', patient: '李秀英', drug: '氨氯地平 + 卡托普利', message: '可能导致低血压，建议调整剂量', time: '10分钟前' },
  { id: 2, type: 'lab-abnormal', level: 'medium', patient: '王建国', item: '空腹血糖 14.2mmol/L', message: '血糖控制不佳，建议调整降糖方案', time: '30分钟前' },
  { id: 3, type: 'guideline', level: 'low', patient: '张德明', message: '符合ACC/AHA高血压指南，建议添加他汀类药物', time: '1小时前' },
];

const decisions = [
  { id: 1, title: '糖尿病足风险评估', patient: '王建国', result: '中风险', recommendation: '建议进行足部护理教育，增加随访频率', time: '2026-03-28' },
  { id: 2, title: '高血压药物调整', patient: '李秀英', result: '方案优化', recommendation: '在当前方案基础上添加小剂量利尿剂', time: '2026-03-27' },
  { id: 3, title: '冠心病二级预防', patient: '张德明', result: '完整', recommendation: '继续当前抗血小板+他汀方案', time: '2026-03-26' },
];

const guidelines = [
  { name: '中国2型糖尿病防治指南(2020版)', category: '糖尿病', updates: 3 },
  { name: '中国高血压防治指南(2018版)', category: '高血压', updates: 5 },
  { name: '中国冠心病二级预防指南', category: '冠心病', updates: 2 },
  { name: '慢性阻塞性肺疾病诊治指南', category: '慢阻肺', updates: 1 },
];

const diagnosisRecords = [
  { id: 1, patient: '王建国', condition: '2型糖尿病', symptoms: '多饮多尿、体重下降', duration: '3个月', aiDiagnosis: '2型糖尿病合并早期肾病', confidence: 94.5, guidelineRef: '中国2型糖尿病防治指南(2020版) 第12章', status: 'confirmed' },
  { id: 2, patient: '李秀英', condition: '高血压', symptoms: '头晕、头痛、偶发视物模糊', duration: '2周', aiDiagnosis: '原发性高血压2级(高危)', confidence: 91.2, guidelineRef: '中国高血压防治指南(2018版) 第5章', status: 'pending' },
  { id: 3, patient: '张德明', condition: '冠心病', symptoms: '胸闷、心悸、活动后气促', duration: '1个月', aiDiagnosis: '稳定性冠心病合并心功能不全', confidence: 88.7, guidelineRef: '中国冠心病二级预防指南 第8章', status: 'confirmed' },
];

const abnormalLabs = [
  { id: 1, patient: '王建国', item: '空腹血糖', value: '14.2', unit: 'mmol/L', normal: '3.9-6.1', deviation: '+132%', severity: 'high' },
  { id: 2, patient: '李秀英', item: '血肌酐', value: '128', unit: 'μmol/L', normal: '44-97', deviation: '+32%', severity: 'medium' },
  { id: 3, patient: '张德明', item: 'LDL-C', value: '4.2', unit: 'mmol/L', normal: '<3.4', deviation: '+24%', severity: 'medium' },
  { id: 4, patient: '陈丽华', item: '糖化血红蛋白', value: '8.5', unit: '%', normal: '<6.5', deviation: '+31%', severity: 'medium' },
];

const treatmentPlans = [
  { id: 1, patient: '王建国', disease: '2型糖尿病', plan: '生活方式干预+二甲双胍+GLP-1受体激动剂', evidenceLevel: 'A级', guideline: '2020年ADA糖尿病医学诊疗标准', factors: ['年龄68岁', 'BMI 26.5', 'eGFR 65ml/min'], status: 'active' },
  { id: 2, patient: '李秀英', disease: '高血压', plan: '钙通道阻滞剂+ACE抑制剂联合治疗', evidenceLevel: 'A级', guideline: '2018年中国高血压防治指南', factors: ['年龄72岁', '脉压差增大', '肾功能轻度减退'], status: 'active' },
  { id: 3, patient: '张德明', disease: '冠心病', plan: '抗血小板+他汀+β受体阻滞剂+硝酸酯类', evidenceLevel: 'A级', guideline: '2019年ESC慢性冠脉综合征指南', factors: ['多支病变', '合并糖尿病', '长期吸烟史'], status: 'review' },
];

const mdtRecords = [
  { id: 1, patient: '王建国', topic: '糖尿病足截肢风险评估', departments: ['内分泌科', '血管外科', '骨科'], participants: 5, date: '2026-03-25', conclusion: '保守治疗，继续血糖控制，3个月后复查血管评估', status: 'completed' },
  { id: 2, patient: '张德明', topic: '冠心病血运重建策略', departments: ['心内科', '心外科', '影像科'], participants: 7, date: '2026-03-28', conclusion: '建议PCI治疗，待冠脉造影进一步评估', status: 'pending' },
  { id: 3, patient: '刘国庆', topic: '慢阻肺急性加重诱因分析', departments: ['呼吸科', '感染科', 'ICU'], participants: 4, date: '2026-03-20', conclusion: '考虑感染诱发，已调整抗生素方案', status: 'completed' },
];

const complicationRisks = [
  { id: 1, patient: '王建国', complication: '糖尿病肾病进展', risk: 'high', probability: 78, factors: ['血糖控制不佳', '病程>10年', '血压偏高'], recommendedTests: ['尿微量白蛋白/肌酐比值', 'eGFR', '肾脏超声'] },
  { id: 2, patient: '李秀英', complication: '心脑血管事件', risk: 'high', probability: 65, factors: ['高龄', '高血压', '高脂血症'], recommendedTests: ['颈动脉超声', '心脏彩超', '颅脑CT'] },
  { id: 3, patient: '张德明', complication: '心功能恶化', risk: 'medium', probability: 42, factors: ['多支冠脉病变', '糖尿病', '肥胖'], recommendedTests: ['BNP/NT-proBNP', '心脏MRI', '6分钟步行试验'] },
  { id: 4, patient: '陈丽华', complication: '糖尿病视网膜病变', risk: 'medium', probability: 38, factors: ['病程8年', '血糖波动大', '高血压'], recommendedTests: ['眼底照相', '荧光血管造影', 'OCT'] },
  { id: 5, patient: '刘国庆', complication: '呼吸衰竭急性加重', risk: 'high', probability: 72, factors: ['长期吸烟', '肺功能重度减退', '反复感染'], recommendedTests: ['动脉血气', '胸部CT', '炎症标志物'] },
];

export default function ClinicalSupportPage() {
  const [activeTab, setActiveTab] = useState('diagnosis');

  return (
    <div className="h-screen bg-[var(--background)] flex flex-col overflow-hidden">
      {/* Header */}
      <header className="bg-[var(--surface)] border-b border-[var(--border)] px-4 py-2 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-lg flex items-center justify-center">
            <Brain className="w-4 h-4 text-[var(--text-primary)]" />
          </div>
          <a href="/" className="p-1.5 hover:bg-[var(--surface-hover)] rounded-lg">
            <Home size={18} className="text-[var(--text-secondary)]" />
          </a>
          <span className="text-base font-semibold text-[var(--text-primary)]">临床决策支持</span>
        </div>
      </header>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-3">
      <div className="mb-6 mt-2">

      <div className="grid grid-cols-5 gap-4 mb-6">
        <div className="card p-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-500/20 to-red-600/20 flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-[#FF4D4F]" />
            </div>
            <div>
              <p className="text-2xl font-bold text-[var(--text-primary)]">12</p>
              <p className="text-xs text-[var(--text-secondary)]">待处理预警</p>
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center">
              <Brain className="w-5 h-5 text-[#722ED1]" />
            </div>
            <div>
              <p className="text-2xl font-bold text-[var(--text-primary)]">89</p>
              <p className="text-xs text-[var(--text-secondary)]">CDSS今日调用</p>
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-[#52C41A]" />
            </div>
            <div>
              <p className="text-2xl font-bold text-[var(--text-primary)]">156</p>
              <p className="text-xs text-[var(--text-secondary)]">已采纳建议</p>
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-[#1677FF]" />
            </div>
            <div>
              <p className="text-2xl font-bold text-[var(--text-primary)]">96.8%</p>
              <p className="text-xs text-[var(--text-secondary)]">诊断准确率</p>
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500/20 to-orange-600/20 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-[#FA541C]" />
            </div>
            <div>
              <p className="text-2xl font-bold text-[var(--text-primary)]">23</p>
              <p className="text-xs text-[var(--text-secondary)]">并发症预警</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex gap-2 mb-6 flex-wrap">
        {[
          { id: 'diagnosis', label: '智能辅助诊断', icon: <Stethoscope className="w-4 h-4" /> },
          { id: 'treatment', label: '治疗方案推荐', icon: <Target className="w-4 h-4" /> },
          { id: 'mdt', label: '多学科会诊', icon: <Users className="w-4 h-4" /> },
          { id: 'complication', label: '并发症预警', icon: <AlertTriangle className="w-4 h-4" /> },
          { id: 'alerts', label: '预警中心', icon: <Bell className="w-4 h-4" /> },
          { id: 'guidelines', label: '临床指南', icon: <BookOpen className="w-4 h-4" /> },
          { id: 'ai', label: 'AI增强', icon: <Sparkles className="w-4 h-4" /> },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-2 text-sm rounded-lg transition-colors ${
              activeTab === tab.id
                ? 'bg-purple-500/20 text-[#722ED1] border border-purple-500/30'
                : 'bg-[var(--surface)] text-[var(--text-secondary)] hover:bg-[var(--surface-hover)]'
            }`}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>
      </div>

      {activeTab === 'diagnosis' && (
        <>
          <div className="card p-4 mb-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[var(--text-primary)] font-medium">AI辅助诊断</h3>
              <div className="flex gap-2">
                <button className="flex items-center gap-2 px-3 py-1.5 text-sm bg-purple-500/20 text-[#722ED1] border border-purple-500/30 rounded-lg hover:bg-purple-500/30 transition-colors">
                  <Zap className="w-4 h-4" /> AI分析
                </button>
                <button className="flex items-center gap-2 px-3 py-1.5 text-sm bg-blue-50 text-[#1677FF] border border-blue-200 rounded-lg hover:bg-blue-500/30 transition-colors">
                  <Plus className="w-4 h-4" /> 新建诊断
                </button>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4">
              {diagnosisRecords.map((record) => (
                <div key={record.id} className="p-4 bg-[var(--background)] rounded-lg border border-[var(--border)]">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500/20 to-blue-600/20 flex items-center justify-center">
                        <Brain className="w-5 h-5 text-[#722ED1]" />
                      </div>
                      <div>
                        <p className="text-[var(--text-primary)] font-medium">{record.patient}</p>
                        <p className="text-xs text-[var(--text-secondary)]">{record.condition}</p>
                      </div>
                    </div>
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      record.status === 'confirmed' ? 'bg-green-50 text-[#52C41A]' : 'bg-yellow-500/20 text-yellow-400'
                    }`}>
                      {record.status === 'confirmed' ? '已确认' : '待确认'}
                    </span>
                  </div>
                  <div className="mb-3">
                    <p className="text-xs text-[var(--text-secondary)] mb-1">AI诊断结果</p>
                    <p className="text-white text-sm font-medium mb-1">{record.aiDiagnosis}</p>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-2 bg-[var(--surface)] rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-purple-500 to-blue-500 rounded-full" style={{ width: `${record.confidence}%` }} />
                      </div>
                      <span className="text-sm text-[#722ED1] font-medium">{record.confidence}%</span>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-[var(--text-secondary)]">症状: {record.symptoms}</p>
                    <p className="text-xs text-[var(--text-secondary)]">病程: {record.duration}</p>
                    <div className="flex items-center gap-1 mt-2">
                      <Link2 className="w-3 h-3 text-[#1677FF]" />
                      <span className="text-xs text-[#1677FF]">{record.guidelineRef}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card p-4">
            <h3 className="text-[var(--text-primary)] font-medium mb-4">异常值预警</h3>
            <div className="space-y-3">
              {abnormalLabs.map((lab) => (
                <div key={lab.id} className={`p-4 rounded-lg border ${
                  lab.severity === 'high' ? 'bg-red-50 border-red-200' : 'bg-orange-50 border-orange-500/30'
                }`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        lab.severity === 'high' ? 'bg-red-50' : 'bg-orange-500/20'
                      }`}>
                        <Beaker className={`w-6 h-6 ${lab.severity === 'high' ? 'text-[#FF4D4F]' : 'text-[#FA541C]'}`} />
                      </div>
                      <div>
                        <p className="text-[var(--text-primary)] font-medium">{lab.patient}</p>
                        <p className="text-sm text-[var(--text-secondary)]">{lab.item}</p>
                      </div>
                    </div>
                    <div className="text-center px-4">
                      <p className={`text-2xl font-bold ${lab.severity === 'high' ? 'text-[#FF4D4F]' : 'text-[#FA541C]'}`}>{lab.value}</p>
                      <p className="text-xs text-[var(--text-secondary)]">{lab.unit} (正常: {lab.normal})</p>
                    </div>
                    <div className="text-right">
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        lab.severity === 'high' ? 'bg-red-50 text-[#FF4D4F]' : 'bg-orange-500/20 text-[#FA541C]'
                      }`}>
                        {lab.severity === 'high' ? '高风险' : '中风险'}
                      </span>
                      <p className="text-sm text-[var(--text-secondary)] mt-1">偏离 {lab.deviation}</p>
                    </div>
                    <button className={`px-3 py-1.5 text-sm rounded ${
                      lab.severity === 'high' ? 'bg-red-50 text-[#FF4D4F] hover:bg-red-500/30' : 'bg-orange-500/20 text-[#FA541C] hover:bg-orange-500/30'
                    } transition-colors`}>
                      处理
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {activeTab === 'treatment' && (
        <>
          <div className="card p-4 mb-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[var(--text-primary)] font-medium">个性化治疗方案</h3>
              <button className="flex items-center gap-2 px-3 py-1.5 text-sm bg-purple-500/20 text-[#722ED1] border border-purple-500/30 rounded-lg hover:bg-purple-500/30 transition-colors">
                <Sparkles className="w-4 h-4" /> 生成新方案
              </button>
            </div>
            <div className="space-y-4">
              {treatmentPlans.map((plan) => (
                <div key={plan.id} className="p-4 bg-[var(--background)] rounded-lg border border-[var(--border)]">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500/20 to-emerald-600/20 flex items-center justify-center">
                        <Target className="w-6 h-6 text-[#52C41A]" />
                      </div>
                      <div>
                        <p className="text-[var(--text-primary)] font-medium">{plan.patient}</p>
                        <p className="text-sm text-[#52C41A]">{plan.disease}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-1 text-xs bg-green-50 text-[#52C41A] rounded">{plan.evidenceLevel}证据</span>
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        plan.status === 'active' ? 'bg-blue-50 text-[#1677FF]' : 'bg-yellow-500/20 text-yellow-400'
                      }`}>
                        {plan.status === 'active' ? '执行中' : '待审核'}
                      </span>
                    </div>
                  </div>
                  <div className="p-3 bg-[var(--surface)] rounded-lg mb-4">
                    <p className="text-[var(--text-primary)] font-medium mb-2">推荐方案</p>
                    <p className="text-[var(--text-secondary)] text-sm">{plan.plan}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-[var(--text-secondary)] mb-2">循证依据</p>
                      <div className="flex items-center gap-1">
                        <Link2 className="w-4 h-4 text-[#1677FF]" />
                        <span className="text-sm text-[#1677FF]">{plan.guideline}</span>
                      </div>
                    </div>
                    <div>
                      <p className="text-xs text-[var(--text-secondary)] mb-2">个体化因素</p>
                      <div className="flex flex-wrap gap-1">
                        {plan.factors.map((factor, idx) => (
                          <span key={idx} className="px-2 py-0.5 text-xs bg-purple-500/20 text-[#722ED1] rounded">{factor}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card p-4">
            <h3 className="text-[var(--text-primary)] font-medium mb-4">方案知识库</h3>
            <div className="grid grid-cols-3 gap-4">
              {[
                { name: '2型糖尿病降糖方案', templates: 12, usage: 456 },
                { name: '高血压联合用药方案', templates: 8, usage: 389 },
                { name: '冠心病二级预防方案', templates: 15, usage: 234 },
                { name: '慢阻肺稳定期管理', templates: 10, usage: 178 },
                { name: '抗血小板治疗方案', templates: 6, usage: 312 },
                { name: '他汀类药物使用指引', templates: 5, usage: 567 },
              ].map((item, idx) => (
                <div key={idx} className="p-4 bg-[var(--background)] rounded-lg hover:border-purple-500/50 border border-transparent transition-colors cursor-pointer">
                  <p className="text-[var(--text-primary)] font-medium mb-2">{item.name}</p>
                  <div className="flex justify-between text-sm">
                    <span className="text-[var(--text-secondary)]">{item.templates} 个模板</span>
                    <span className="text-[#722ED1]">使用 {item.usage} 次</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {activeTab === 'mdt' && (
        <>
          <div className="grid grid-cols-4 gap-4 mb-6">
            <div className="card p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
                  <Users className="w-5 h-5 text-[#1677FF]" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[var(--text-primary)]">{mdtRecords.length}</p>
                  <p className="text-xs text-[var(--text-secondary)]">会诊总数</p>
                </div>
              </div>
            </div>
            <div className="card p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-yellow-500/20 to-yellow-600/20 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-yellow-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[var(--text-primary)]">{mdtRecords.filter(m => m.status === 'pending').length}</p>
                  <p className="text-xs text-[var(--text-secondary)]">进行中</p>
                </div>
              </div>
            </div>
            <div className="card p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-[#52C41A]" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[var(--text-primary)]">{mdtRecords.filter(m => m.status === 'completed').length}</p>
                  <p className="text-xs text-[var(--text-secondary)]">已完成</p>
                </div>
              </div>
            </div>
            <div className="card p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center">
                  <Activity className="w-5 h-5 text-[#722ED1]" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[var(--text-primary)]">16</p>
                  <p className="text-xs text-[var(--text-secondary)]">参与科室</p>
                </div>
              </div>
            </div>
          </div>

          <div className="card p-4 mb-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[var(--text-primary)] font-medium">多学科会诊记录</h3>
              <button className="flex items-center gap-2 px-3 py-1.5 text-sm bg-blue-50 text-[#1677FF] border border-blue-200 rounded-lg hover:bg-blue-500/30 transition-colors">
                <Plus className="w-4 h-4" /> 新建会诊
              </button>
            </div>
            <div className="space-y-4">
              {mdtRecords.map((record) => (
                <div key={record.id} className="p-4 bg-[var(--background)] rounded-lg border border-[var(--border)]">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-600/20 flex items-center justify-center">
                        <Users className="w-6 h-6 text-[#1677FF]" />
                      </div>
                      <div>
                        <p className="text-[var(--text-primary)] font-medium">{record.patient}</p>
                        <p className="text-sm text-[#1677FF]">{record.topic}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        record.status === 'completed' ? 'bg-green-50 text-[#52C41A]' : 'bg-yellow-500/20 text-yellow-400'
                      }`}>
                        {record.status === 'completed' ? '已完成' : '进行中'}
                      </span>
                      <p className="text-xs text-[var(--text-secondary)] mt-1">{record.date}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {record.departments.map((dept, idx) => (
                      <span key={idx} className="px-2 py-0.5 text-xs bg-purple-500/20 text-[#722ED1] rounded">{dept}</span>
                    ))}
                    <span className="px-2 py-0.5 text-xs bg-blue-50 text-[#1677FF] rounded">{record.participants} 人参与</span>
                  </div>
                  <div className="p-3 bg-[var(--surface)] rounded-lg">
                    <p className="text-xs text-[var(--text-secondary)] mb-1">会诊结论</p>
                    <p className="text-white text-sm">{record.conclusion}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card p-4">
            <h3 className="text-[var(--text-primary)] font-medium mb-4">会诊模板库</h3>
            <div className="grid grid-cols-4 gap-4">
              {[
                { name: '糖尿病足MDT', depts: 4, usage: 45 },
                { name: '冠心病血运重建', depts: 5, usage: 38 },
                { name: '甲状腺结节讨论', depts: 3, usage: 67 },
                { name: '肺部阴影多学科讨论', depts: 4, usage: 52 },
              ].map((template, idx) => (
                <div key={idx} className="p-4 bg-[var(--background)] rounded-lg hover:border-blue-500/50 border border-transparent transition-colors cursor-pointer">
                  <p className="text-[var(--text-primary)] font-medium mb-2">{template.name}</p>
                  <div className="flex justify-between text-sm">
                    <span className="text-[var(--text-secondary)]">{template.depts} 个科室</span>
                    <span className="text-[#1677FF]">使用 {template.usage} 次</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {activeTab === 'complication' && (
        <>
          <div className="grid grid-cols-4 gap-4 mb-6">
            <div className="card p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-500/20 to-red-600/20 flex items-center justify-center">
                  <AlertTriangle className="w-5 h-5 text-[#FF4D4F]" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[var(--text-primary)]">{complicationRisks.filter(c => c.risk === 'high').length}</p>
                  <p className="text-xs text-[var(--text-secondary)]">高危预警</p>
                </div>
              </div>
            </div>
            <div className="card p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500/20 to-orange-600/20 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-[#FA541C]" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[var(--text-primary)]">{complicationRisks.filter(c => c.risk === 'medium').length}</p>
                  <p className="text-xs text-[var(--text-secondary)]">中危预警</p>
                </div>
              </div>
            </div>
            <div className="card p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center">
                  <Brain className="w-5 h-5 text-[#722ED1]" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[var(--text-primary)]">5</p>
                  <p className="text-xs text-[var(--text-secondary)]">ML模型在用</p>
                </div>
              </div>
            </div>
            <div className="card p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-[#52C41A]" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[var(--text-primary)]">89%</p>
                  <p className="text-xs text-[var(--text-secondary)]">预警响应率</p>
                </div>
              </div>
            </div>
          </div>

          <div className="card p-4 mb-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[var(--text-primary)] font-medium">并发症风险预测</h3>
              <div className="flex gap-2">
                <button className="flex items-center gap-2 px-3 py-1.5 text-sm bg-purple-500/20 text-[#722ED1] border border-purple-500/30 rounded-lg hover:bg-purple-500/30 transition-colors">
                  <Brain className="w-4 h-4" /> 批量预测
                </button>
                <button className="flex items-center gap-2 px-3 py-1.5 text-sm bg-blue-50 text-[#1677FF] border border-blue-200 rounded-lg hover:bg-blue-500/30 transition-colors">
                  <Plus className="w-4 h-4" /> 新建模型
                </button>
              </div>
            </div>
            <div className="space-y-4">
              {complicationRisks.map((risk) => (
                <div key={risk.id} className={`p-4 rounded-lg border ${
                  risk.risk === 'high' ? 'bg-red-50 border-red-200' : 'bg-orange-50 border-orange-500/30'
                }`}>
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        risk.risk === 'high' ? 'bg-red-50' : 'bg-orange-500/20'
                      }`}>
                        <AlertTriangle className={`w-6 h-6 ${risk.risk === 'high' ? 'text-[#FF4D4F]' : 'text-[#FA541C]'}`} />
                      </div>
                      <div>
                        <p className="text-[var(--text-primary)] font-medium">{risk.patient}</p>
                        <p className={`text-sm ${risk.risk === 'high' ? 'text-[#FF4D4F]' : 'text-[#FA541C]'}`}>{risk.complication}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`px-2 py-1 text-xs rounded-full ${
                          risk.risk === 'high' ? 'bg-red-50 text-[#FF4D4F]' : 'bg-orange-500/20 text-[#FA541C]'
                        }`}>
                          {risk.risk === 'high' ? '高风险' : '中风险'}
                        </span>
                        <span className="text-xs text-[var(--text-secondary)]">ML预测</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="text-2xl font-bold text-[var(--text-primary)]">{risk.probability}%</span>
                      </div>
                    </div>
                  </div>
                  <div className="mb-3">
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-[var(--text-secondary)]">风险因素</span>
                    </div>
                    <div className="flex flex-wrap gap-1 mb-3">
                      {risk.factors.map((factor, idx) => (
                        <span key={idx} className="px-2 py-0.5 text-xs bg-purple-500/20 text-[#722ED1] rounded">{factor}</span>
                      ))}
                    </div>
                    <div className="h-2 bg-[var(--surface)] rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          risk.risk === 'high' ? 'bg-gradient-to-r from-red-500 to-red-400' : 'bg-gradient-to-r from-orange-500 to-yellow-500'
                        }`}
                        style={{ width: `${risk.probability}%` }}
                      />
                    </div>
                  </div>
                  <div className="p-3 bg-[var(--background)] rounded-lg">
                    <p className="text-xs text-[var(--text-secondary)] mb-2">推荐检查项目</p>
                    <div className="flex flex-wrap gap-2">
                      {risk.recommendedTests.map((test, idx) => (
                        <span key={idx} className="px-2 py-1 text-xs bg-blue-50 text-[#1677FF] rounded flex items-center gap-1">
                          <Beaker className="w-3 h-3" /> {test}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card p-4">
            <h3 className="text-[var(--text-primary)] font-medium mb-4">ML预测模型</h3>
            <div className="grid grid-cols-4 gap-4">
              {[
                { name: '糖尿病肾病进展预测', accuracy: 94.5, patients: 1245 },
                { name: '心脑血管事件风险', accuracy: 91.2, patients: 892 },
                { name: '慢阻肺急性加重预测', accuracy: 88.7, patients: 567 },
                { name: '糖尿病视网膜病变', accuracy: 89.3, patients: 456 },
              ].map((model, idx) => (
                <div key={idx} className="p-4 bg-[var(--background)] rounded-lg">
                  <div className="flex items-center gap-2 mb-3">
                    <Brain className="w-5 h-5 text-[#722ED1]" />
                    <p className="text-[var(--text-primary)] font-medium text-sm">{model.name}</p>
                  </div>
                  <div className="flex justify-between mb-2">
                    <span className="text-xs text-[var(--text-secondary)]">准确率</span>
                    <span className="text-sm text-[#52C41A]">{model.accuracy}%</span>
                  </div>
                  <div className="h-2 bg-[var(--surface)] rounded-full overflow-hidden mb-2">
                    <div className="h-full bg-gradient-to-r from-green-500 to-emerald-500 rounded-full" style={{ width: `${model.accuracy}%` }} />
                  </div>
                  <p className="text-xs text-[var(--text-secondary)]">覆盖患者: {model.patients}</p>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {activeTab === 'alerts' && (
        <div className="space-y-4">
          {alerts.map((alert) => (
            <div key={alert.id} className="card p-4">
              <div className="flex items-start gap-4">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  alert.level === 'high' ? 'bg-red-50' : alert.level === 'medium' ? 'bg-orange-500/20' : 'bg-yellow-500/20'
                }`}>
                  <AlertTriangle className={`w-5 h-5 ${
                    alert.level === 'high' ? 'text-[#FF4D4F]' : alert.level === 'medium' ? 'text-[#FA541C]' : 'text-yellow-400'
                  }`} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`px-2 py-0.5 text-xs rounded-full ${
                      alert.level === 'high' ? 'bg-red-50 text-[#FF4D4F]' :
                      alert.level === 'medium' ? 'bg-orange-500/20 text-[#FA541C]' :
                      'bg-yellow-500/20 text-yellow-400'
                    }`}>
                      {alert.level === 'high' ? '高风险' : alert.level === 'medium' ? '中风险' : '低风险'}
                    </span>
                    <span className="text-sm text-[var(--text-secondary)]">{alert.patient}</span>
                    <span className="text-xs text-[var(--text-secondary)] flex items-center gap-1 ml-auto">
                      <Clock className="w-3 h-3" /> {alert.time}
                    </span>
                  </div>
                  <p className="text-[var(--text-primary)] font-medium mb-1">{alert.drug || alert.item}</p>
                  <p className="text-sm text-[var(--text-secondary)]">{alert.message}</p>
                </div>
                <div className="flex gap-2">
                  <button className="px-3 py-1 text-sm bg-[var(--primary)] text-[var(--text-primary)] rounded hover:bg-red-700 transition-colors">采纳</button>
                  <button className="px-3 py-1 text-sm border border-[var(--border)] text-[var(--text-secondary)] rounded hover:bg-[var(--surface-hover)] transition-colors">忽略</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'guidelines' && (
        <div className="grid grid-cols-2 gap-4">
          {guidelines.map((g, idx) => (
            <div key={idx} className="card p-4 hover:border-purple-500/50 transition-colors cursor-pointer">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500/20 to-indigo-600/20 flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-[#722ED1]" />
                </div>
                <div className="flex-1">
                  <h3 className="text-[var(--text-primary)] font-medium mb-1">{g.name}</h3>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 text-xs bg-purple-50 text-[#722ED1] rounded border border-purple-100">{g.category}</span>
                    {g.updates > 0 && (
                      <span className="px-2 py-0.5 text-xs bg-blue-50 text-[#1677FF] rounded border border-blue-100">{g.updates} 处更新</span>
                    )}
                  </div>
                </div>
                <ArrowRight className="w-5 h-5 text-[var(--text-secondary)]" />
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
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500/20 to-cyan-600/20 flex items-center justify-center">
                  <FileSearch className="w-5 h-5 text-[#13C2C2]" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[var(--text-primary)]">2,847</p>
                  <p className="text-xs text-[var(--text-secondary)]">NLP解析次数</p>
                </div>
              </div>
            </div>
            <div className="card p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center">
                  <GitCompare className="w-5 h-5 text-[#722ED1]" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[var(--text-primary)]">456</p>
                  <p className="text-xs text-[var(--text-secondary)]">方案对比</p>
                </div>
              </div>
            </div>
            <div className="card p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center">
                  <RefreshCw className="w-5 h-5 text-[#52C41A]" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[var(--text-primary)]">18</p>
                  <p className="text-xs text-[var(--text-secondary)]">指南更新追踪</p>
                </div>
              </div>
            </div>
            <div className="card p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500/20 to-orange-600/20 flex items-center justify-center">
                  <MessageSquare className="w-5 h-5 text-[#FA541C]" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[var(--text-primary)]">1,293</p>
                  <p className="text-xs text-[var(--text-secondary)]">对话咨询</p>
                </div>
              </div>
            </div>
            <div className="card p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
                  <Scale className="w-5 h-5 text-[#1677FF]" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[var(--text-primary)]">94%</p>
                  <p className="text-xs text-[var(--text-secondary)]">建议采纳率</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 mb-6">
            {/* Clinical Text NLP */}
            <div className="card p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-[var(--text-primary)] font-medium flex items-center gap-2">
                  <FileSearch className="w-4 h-4 text-[#13C2C2]" /> 临床文本NLP解析
                </h3>
                <span className="px-2 py-1 text-xs bg-cyan-500/20 text-[#13C2C2] rounded">AI驱动</span>
              </div>
              <div className="relative mb-4">
                <textarea
                  placeholder="输入临床文本进行智能解析，如：患者主诉：多饮多尿三月余，伴体重下降..."
                  className="w-full h-32 p-3 bg-[var(--background)] border border-[var(--border)] rounded-lg text-[var(--text-primary)] placeholder-[var(--text-secondary)] focus:outline-none focus:border-cyan-500 resize-none"
                />
              </div>
              <div className="flex gap-2 mb-4">
                <button className="flex items-center gap-2 px-4 py-2 bg-cyan-500/20 text-[#13C2C2] border border-cyan-500/30 rounded-lg hover:bg-cyan-500/30 transition-colors">
                  <Sparkles className="w-4 h-4" /> 开始解析
                </button>
                <button className="flex items-center gap-2 px-4 py-2 bg-[var(--surface)] text-[var(--text-secondary)] border border-[var(--border)] rounded-lg hover:bg-[var(--surface-hover)] transition-colors">
                  <FileText className="w-4 h-4" /> 上传病历
                </button>
              </div>
              <div className="space-y-3">
                <div className="p-3 bg-[var(--background)] rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="w-4 h-4 text-[#52C41A]" />
                    <span className="text-sm text-[#52C41A]">识别成功</span>
                  </div>
                  <p className="text-xs text-[var(--text-secondary)]">提取症状：多饮、多尿、体重下降</p>
                  <p className="text-xs text-[var(--text-secondary)]">推断疾病：2型糖尿病</p>
                  <p className="text-xs text-[var(--text-secondary)]">推荐检查：空腹血糖、糖化血红蛋白、OGTT</p>
                </div>
              </div>
            </div>

            {/* Multi-plan Comparison */}
            <div className="card p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-[var(--text-primary)] font-medium flex items-center gap-2">
                  <GitCompare className="w-4 h-4 text-[#722ED1]" /> 多方案对比排序
                </h3>
                <button className="flex items-center gap-2 px-3 py-1.5 text-sm bg-purple-500/20 text-[#722ED1] border border-purple-500/30 rounded-lg hover:bg-purple-500/30 transition-colors">
                  <Plus className="w-4 h-4" /> 新建对比
                </button>
              </div>
              <div className="space-y-4">
                {[
                  { patient: '王建国', plans: ['二甲双胍+GLP-1', '二甲双胍+磺脲类', '胰岛素强化'], recommended: 0, scores: [92, 78, 85] },
                  { patient: '李秀英', plans: ['CCB单药', 'CCB+ACEI', '三联降压'], recommended: 1, scores: [72, 94, 88] },
                ].map((item, idx) => (
                  <div key={idx} className="p-4 bg-[var(--background)] rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[var(--text-primary)] font-medium">{item.patient}</span>
                      <span className="px-2 py-1 text-xs bg-green-50 text-[#52C41A] rounded">方案{item.recommended + 1}最优</span>
                    </div>
                    <div className="space-y-2">
                      {item.plans.map((plan, i) => (
                        <div key={i} className={`p-3 rounded-lg border ${
                          i === item.recommended ? 'border-green-500/50 bg-green-50' : 'border-[var(--border)] bg-[var(--surface)]'
                        }`}>
                          <div className="flex items-center justify-between mb-2">
                            <span className={`text-sm ${i === item.recommended ? 'text-[#52C41A]' : 'text-white'}`}>{plan}</span>
                            <div className="flex items-center gap-2">
                              <BarChart3 className="w-4 h-4 text-[#722ED1]" />
                              <span className={`text-sm font-bold ${i === item.recommended ? 'text-[#52C41A]' : 'text-white'}`}>{item.scores[i]}分</span>
                            </div>
                          </div>
                          <div className="h-2 bg-[var(--background)] rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full ${i === item.recommended ? 'bg-green-500' : 'bg-purple-500/50'}`}
                              style={{ width: `${item.scores[i]}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 mb-6">
            {/* Guideline Auto-tracking */}
            <div className="card p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-[var(--text-primary)] font-medium flex items-center gap-2">
                  <RefreshCw className="w-4 h-4 text-[#52C41A]" /> 自动追踪指南更新
                </h3>
                <button className="flex items-center gap-2 px-3 py-1.5 text-sm bg-green-50 text-[#52C41A] border border-green-200 rounded-lg hover:bg-green-500/30 transition-colors">
                  <RefreshCw className="w-4 h-4" /> 手动检查
                </button>
              </div>
              <div className="space-y-3">
                {[
                  { name: '中国2型糖尿病防治指南', category: '糖尿病', lastUpdate: '2026-03-15', changes: '增加GLP-1RA推荐等级', impact: 'high', section: '第八章 药物治疗' },
                  { name: '中国高血压防治指南', category: '高血压', lastUpdate: '2026-02-28', changes: '更新血压目标值至<130/80mmHg', impact: 'high', section: '第三章 诊断标准' },
                  { name: 'ESC心衰指南', category: '冠心病', lastUpdate: '2026-01-20', changes: 'SGLT2i推荐范围扩大', impact: 'medium', section: '第四章 药物治疗' },
                ].map((item, idx) => (
                  <div key={idx} className={`p-4 rounded-lg border ${
                    item.impact === 'high' ? 'bg-red-50 border-red-200' : 'bg-orange-50 border-orange-500/30'
                  }`}>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-[var(--text-primary)] font-medium">{item.name}</span>
                        <span className="px-2 py-0.5 text-xs bg-purple-500/20 text-[#722ED1] rounded">{item.category}</span>
                      </div>
                      <span className={`px-2 py-0.5 text-xs rounded ${
                        item.impact === 'high' ? 'bg-red-50 text-[#FF4D4F]' : 'bg-orange-500/20 text-[#FA541C]'
                      }`}>
                        {item.impact === 'high' ? '高影响' : '中影响'}
                      </span>
                    </div>
                    <p className="text-xs text-[var(--text-secondary)] mb-1">更新日期: {item.lastUpdate}</p>
                    <p className="text-sm text-[var(--text-primary)] mb-1">{item.changes}</p>
                    <p className="text-xs text-[#1677FF]">影响章节: {item.section}</p>
                    <button className={`mt-3 w-full px-3 py-2 text-sm rounded transition-colors ${
                      item.impact === 'high' ? 'bg-red-50 text-[#FF4D4F] hover:bg-red-500/30' : 'bg-orange-500/20 text-[#FA541C] hover:bg-orange-500/30'
                    }`}>
                      查看详情并评估影响
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Conversational CDSS */}
            <div className="card p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-[var(--text-primary)] font-medium flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-[#FA541C]" /> 对话式CDSS
                </h3>
                <span className="px-2 py-1 text-xs bg-orange-500/20 text-[#FA541C] rounded">GPT-4驱动</span>
              </div>
              <div className="h-80 bg-[var(--background)] rounded-lg border border-[var(--border)] overflow-hidden flex flex-col">
                <div className="flex-1 p-4 space-y-3 overflow-y-auto">
                  <div className="flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center shrink-0">
                      <Brain className="w-4 h-4 text-[var(--text-primary)]" />
                    </div>
                    <div className="p-3 bg-[var(--surface)] rounded-lg rounded-tl-none max-w-[85%]">
                      <p className="text-white text-sm">您好！我是临床决策支持助手。请描述您的临床问题或上传患者信息。</p>
                    </div>
                  </div>
                  <div className="flex gap-3 justify-end">
                    <div className="p-3 bg-purple-500/20 rounded-lg rounded-tr-none max-w-[85%]">
                      <p className="text-white text-sm">患者王建国，68岁，糖尿病史10年，最近血糖控制不佳，空腹血糖14mmol/L，应该如何调整方案？</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center shrink-0">
                      <Brain className="w-4 h-4 text-[var(--text-primary)]" />
                    </div>
                    <div className="p-3 bg-[var(--surface)] rounded-lg rounded-tl-none max-w-[85%]">
                      <p className="text-white text-sm mb-2">根据患者情况（68岁、病程10年、血糖14mmol/L），建议：</p>
                      <p className="text-white text-sm mb-2">1. <span className="text-[#13C2C2]">方案A</span>：在当前二甲双胍基础上加用GLP-1受体激动剂（推荐指数92%）</p>
                      <p className="text-white text-sm mb-2">2. <span className="text-[#FA541C]">方案B</span>：考虑胰岛素强化治疗（适合血糖显著升高）</p>
                      <p className="text-white text-sm">3. 同时建议进行并发症筛查（眼底、肾病评估）</p>
                      <p className="text-xs text-[var(--text-secondary)] mt-2">参考：2020中国糖尿病指南、ADA Standards of Care</p>
                    </div>
                  </div>
                </div>
                <div className="p-3 border-t border-[var(--border)]">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="输入临床问题..."
                      className="flex-1 px-4 py-2 bg-[var(--surface)] border border-[var(--border)] rounded-lg text-[var(--text-primary)] placeholder-[var(--text-secondary)] focus:outline-none focus:border-purple-500"
                    />
                    <button className="px-4 py-2 bg-purple-500 text-[var(--text-primary)] rounded-lg hover:bg-purple-600 transition-colors">
                      <Send className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Batch Analysis */}
          <div className="card p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[var(--text-primary)] font-medium flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-[#1677FF]" /> 批量AI分析
              </h3>
              <div className="flex gap-2">
                <button className="flex items-center gap-2 px-3 py-1.5 text-sm bg-blue-50 text-[#1677FF] border border-blue-200 rounded-lg hover:bg-blue-500/30 transition-colors">
                  <FileSearch className="w-4 h-4" /> 批量病历解析
                </button>
                <button className="flex items-center gap-2 px-3 py-1.5 text-sm bg-purple-500/20 text-[#722ED1] border border-purple-500/30 rounded-lg hover:bg-purple-500/30 transition-colors">
                  <Target className="w-4 h-4" /> 批量方案推荐
                </button>
              </div>
            </div>
            <div className="grid grid-cols-4 gap-4">
              {[
                { name: '病历质控', desc: '自动检查病历完整性与逻辑错误', count: 1245, accuracy: 96 },
                { name: '处方审核', desc: '智能审核处方合理性及相互作用', count: 892, accuracy: 98 },
                { name: '检查申请', desc: '推荐必要检查项目避免漏项', count: 567, accuracy: 92 },
                { name: '住院风险', desc: '预测患者住院时长及再入院风险', count: 234, accuracy: 89 },
              ].map((item, idx) => (
                <div key={idx} className="p-4 bg-[var(--background)] rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="px-2 py-1 text-xs bg-blue-50 text-[#1677FF] rounded">{item.name}</span>
                    <span className="text-lg font-bold text-[var(--text-primary)]">{item.count}</span>
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] mb-2">{item.desc}</p>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-2 bg-[var(--surface)] rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full" style={{ width: `${item.accuracy}%` }} />
                    </div>
                    <span className="text-xs text-[#52C41A]">{item.accuracy}%</span>
                  </div>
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
