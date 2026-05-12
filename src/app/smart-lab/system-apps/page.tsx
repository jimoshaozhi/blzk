'use client';

import { useState } from 'react';
import {
  FlaskConical,
  BarChart3,
  ChevronRight,
  Microscope,
  Activity,
  Brain,
  Dna,
  Heart,
  Stethoscope,
  Pill,
  Bone,
  Droplets,
  Shield,
  Bug,
  Baby,
  X,
  Plus,
  Edit,
  Trash2,
  Search,
  FileText,
  Settings,
  BookOpen,
  CheckCircle,
  AlertCircle,
} from 'lucide-react';

const categories = [
  { name: '首页', count: 53 },
  { name: '内分泌代谢性疾病', count: 14 },
  { name: '呼吸系统疾病', count: 0 },
  { name: '心血管疾病', count: 2 },
  { name: '感染性疾病', count: 4 },
  { name: '泌尿系统疾病', count: 6 },
  { name: '消化系统疾病', count: 11 },
  { name: '生殖系统疾病', count: 3 },
  { name: '神经系统疾病', count: 1 },
  { name: '肿瘤性疾病', count: 2 },
  { name: '血液系统疾病', count: 8 },
  { name: '风湿免疫病', count: 3 },
];

const labApps = [
  { name: '结缔组织病综合分析应用', desc: '基于ANA谱、补体、免疫球蛋白等检验结果，辅助结缔组织病的诊断与鉴别诊断', category: '风湿免疫病', icon: Shield },
  { name: '甲状腺功能综合分析', desc: '基于甲功五项及相关抗体检测，智能分析甲状腺功能状态', category: '内分泌代谢性疾病', icon: Activity },
  { name: '肝功能综合评估', desc: '基于肝功能指标组合分析，评估肝脏损伤程度及类型', category: '消化系统疾病', icon: Microscope },
  { name: '肾功能综合评估', desc: '基于肌酐、尿素氮、胱抑素C等评估肾小球滤过功能', category: '泌尿系统疾病', icon: Droplets },
  { name: '贫血分类辅助诊断', desc: '基于血常规及铁代谢指标辅助贫血的分类诊断', category: '血液系统疾病', icon: Heart },
  { name: '感染标志物综合分析', desc: '基于PCT、CRP、WBC等指标辅助感染性疾病的诊断', category: '感染性疾病', icon: Bug },
  { name: '糖尿病综合管理', desc: '基于血糖、糖化血红蛋白、胰岛素等指标综合评估', category: '内分泌代谢性疾病', icon: Pill },
  { name: '心肌损伤标志物分析', desc: '基于肌钙蛋白、CK-MB、BNP等辅助心肌损伤诊断', category: '心血管疾病', icon: Heart },
];

const bigDataApps = [
  { name: '泛癌种辅助诊断模型', desc: '基于多维度检验指标的机器学习模型，辅助恶性肿瘤的早期筛查', category: '肿瘤性疾病', icon: Dna },
  { name: '脓毒症预警模型', desc: '基于炎症指标动态变化趋势的脓毒症早期预警', category: '感染性疾病', icon: Brain },
  { name: '肝纤维化无创评估模型', desc: '基于血清学指标的肝纤维化分级评估', category: '消化系统疾病', icon: BarChart3 },
  { name: '妊娠并发症风险评估', desc: '基于孕期检验数据综合评估妊娠并发症风险', category: '生殖系统疾病', icon: Baby },
  { name: '骨代谢综合评估模型', desc: '基于骨代谢标志物的骨质疏松风险预测', category: '内分泌代谢性疾病', icon: Bone },
  { name: '脑卒中风险预测', desc: '基于凝血、血脂等指标的脑血管事件风险预测', category: '神经系统疾病', icon: Brain },
];

type Rule = { id: number; name: string; condition: string; action: string; status: '已启用' | '已停用' };
type Knowledge = { id: number; title: string; content: string; source: string; updatedAt: string };

interface AppDetail {
  rules: Rule[];
  knowledge: Knowledge[];
}

const appDetails: Record<string, AppDetail> = {
  '结缔组织病综合分析应用': {
    rules: [
      { id: 1, name: 'ANA阳性预警规则', condition: 'ANA滴度 > 1:100', action: '提示可能存在自身免疫病，建议复查免疫指标', status: '已启用' },
      { id: 2, name: '补体C3/C4联合判断', condition: 'C3 < 0.8g/L 且 C4 < 0.1g/L', action: '提示狼疮性肾炎或血管炎可能', status: '已启用' },
      { id: 3, name: '抗dsDNA高亲和力预警', condition: '抗dsDNA > 200 IU/mL', action: '建议进行肾脏评估', status: '已停用' },
    ],
    knowledge: [
      { id: 1, title: 'ANA谱检测专家共识', content: 'ANA阳性可见于多种自身免疫病，SPE法检测推荐以1:100为临界值', source: '中华检验医学杂志', updatedAt: '2026-04-20' },
      { id: 2, title: '结缔组织病分类标准', content: '基于2019 ENA/ACR标准，系统性红斑狼疮需满足4项以上条件', source: 'ACR指南', updatedAt: '2026-04-15' },
    ],
  },
  '甲状腺功能综合分析': {
    rules: [
      { id: 1, name: '甲亢诊断规则', condition: 'TSH < 0.27 且 FT4 > 22.0', action: '提示甲状腺功能亢进症', status: '已启用' },
      { id: 2, name: '甲减诊断规则', condition: 'TSH > 4.2 且 FT4 < 12.0', action: '提示甲状腺功能减退症', status: '已启用' },
      { id: 3, name: '亚临床甲减规则', condition: 'TSH > 4.2 且 FT4正常', action: '提示亚临床甲减，动态观察', status: '已启用' },
    ],
    knowledge: [
      { id: 1, title: 'ATA甲亢诊疗指南', content: '根据TRAb和甲状腺摄碘率区分毒性多结节性甲状腺肿', source: 'ATA指南', updatedAt: '2026-04-18' },
      { id: 2, title: '妊娠期甲功参考范围', content: '孕早期TSH上限建议调整为2.5 mIU/L', source: '中华内分泌学会', updatedAt: '2026-04-10' },
    ],
  },
  '肝功能综合评估': {
    rules: [
      { id: 1, name: 'ALT急性升高预警', condition: 'ALT > 500 U/L', action: '提示急性肝损伤，排查病毒性肝炎及药物性肝损', status: '已启用' },
      { id: 2, name: '胆酶分离预警', condition: 'ALT下降伴TBIL进行性升高', action: '提示重症肝炎或肝衰竭可能', status: '已启用' },
    ],
    knowledge: [
      { id: 1, title: '药物性肝损伤诊断标准', content: 'RUCAM评分用于药物性肝损伤的因果关系评估', source: 'FDA指南', updatedAt: '2026-04-12' },
    ],
  },
  '肾功能综合评估': {
    rules: [
      { id: 1, name: 'CKD分期规则', condition: 'eGFR < 60 持续3个月', action: '提示慢性肾脏病CKD3期', status: '已启用' },
      { id: 2, name: 'AKI预警规则', condition: '48h内肌酐上升≥26.5μmol/L', action: '提示急性肾损伤', status: '已启用' },
    ],
    knowledge: [
      { id: 1, title: 'KDIGO CKD分期指南', content: '基于eGFR将CKD分为1-5期，对应不同管理策略', source: 'KDIGO', updatedAt: '2026-04-08' },
    ],
  },
  '贫血分类辅助诊断': {
    rules: [
      { id: 1, name: '小细胞低色素性贫血', condition: 'MCV < 80fL 且 MCHC < 310g/L', action: '提示缺铁性贫血或珠蛋白生成障碍', status: '已启用' },
    ],
    knowledge: [
      { id: 1, title: '贫血分类鉴别流程', content: '根据MCV、MCHC、铁蛋白等指标进行形态学分类', source: '血液学指南', updatedAt: '2026-04-05' },
    ],
  },
  '感染标志物综合分析': {
    rules: [
      { id: 1, name: 'PCT细菌感染阈值', condition: 'PCT > 0.5ng/mL', action: '提示细菌感染可能，参考抗生素使用', status: '已启用' },
      { id: 2, name: 'CRP急性期反应', condition: 'CRP > 50mg/L', action: '提示急性炎症或感染', status: '已启用' },
    ],
    knowledge: [
      { id: 1, title: '脓毒症诊断标准', content: 'qSOFA评分用于快速筛查可疑脓毒症患者', source: 'SCCM指南', updatedAt: '2026-04-01' },
    ],
  },
  '糖尿病综合管理': {
    rules: [
      { id: 1, name: '糖尿病诊断规则', condition: 'FPG ≥ 7.0mmol/L 或 HbA1c ≥ 6.5%', action: '提示糖尿病诊断', status: '已启用' },
      { id: 2, name: '血糖控制目标', condition: 'HbA1c > 7.0%', action: '提示血糖控制不佳，建议调整方案', status: '已启用' },
    ],
    knowledge: [
      { id: 1, title: '中国糖尿病防治指南2024', content: 'HbA1c控制目标应根据患者年龄、病程、并发症调整', source: '中华糖尿病学会', updatedAt: '2026-03-28' },
    ],
  },
  '心肌损伤标志物分析': {
    rules: [
      { id: 1, name: 'AMI诊断规则', condition: 'cTnI > 0.04μg/L 且 CK-MB > 5ng/mL', action: '提示急性心肌梗死可能', status: '已启用' },
      { id: 2, name: 'BNP心衰预警', condition: 'BNP > 400pg/mL', action: '提示心功能不全，建议心脏超声评估', status: '已启用' },
    ],
    knowledge: [
      { id: 1, title: '第四版全球心梗定义', content: '高敏肌钙蛋白0h/1h快速评估流程', source: 'ESC', updatedAt: '2026-03-20' },
    ],
  },
  '泛癌种辅助诊断模型': {
    rules: [
      { id: 1, name: 'AFP肝癌联合筛查', condition: 'AFP > 400ng/mL 且 PIVKA-II > 40mAU/mL', action: '提示肝细胞癌高风险', status: '已启用' },
    ],
    knowledge: [
      { id: 1, title: '肿瘤标志物联合检测专家共识', content: '多标志物联合检测可提高早期诊断灵敏度', source: '中国抗癌协会', updatedAt: '2026-03-15' },
    ],
  },
  '脓毒症预警模型': {
    rules: [
      { id: 1, name: 'qSOFA快速筛查', condition: '呼吸频率≥22次/分 或 意识改变 或 收缩压≤100mmHg', action: '提示脓毒症高风险', status: '已启用' },
    ],
    knowledge: [
      { id: 1, title: '脓毒症Bundles指南', content: '3小时和6小时Bundle用于脓毒症早期复苏', source: 'SCCM', updatedAt: '2026-03-10' },
    ],
  },
  '肝纤维化无创评估模型': {
    rules: [
      { id: 1, name: 'APRI中重度纤维化', condition: 'APRI > 1.5', action: '提示可能存在显著肝纤维化', status: '已启用' },
    ],
    knowledge: [
      { id: 1, title: 'APRI计算公式', content: 'APRI = (AST/ULN)/血小板计数(10⁹/L)', source: 'WHO指南', updatedAt: '2026-03-05' },
    ],
  },
  '妊娠并发症风险评估': {
    rules: [
      { id: 1, name: '妊娠糖尿病筛查', condition: 'OGTT 1h ≥ 10.0mmol/L', action: '提示GDM高风险', status: '已启用' },
    ],
    knowledge: [
      { id: 1, title: 'IADPSG妊娠糖尿病诊断标准', content: '75g OGTT任一点超标即诊断GDM', source: 'IADPSG', updatedAt: '2026-02-28' },
    ],
  },
  '骨代谢综合评估模型': {
    rules: [
      { id: 1, name: '骨质疏松风险评估', condition: '骨钙素 < 7.5μg/L 且 25-OH-VitD < 20ng/mL', action: '提示骨质疏松高风险', status: '已启用' },
    ],
    knowledge: [
      { id: 1, title: '原发性骨质疏松症诊疗指南', content: 'DXA检测骨密度是诊断金标准，T值≤-2.5为骨质疏松', source: '中华骨质疏松学会', updatedAt: '2026-02-20' },
    ],
  },
  '脑卒中风险预测': {
    rules: [
      { id: 1, name: 'CHADS2高风险', condition: 'CHADS2评分≥2分', action: '建议抗凝治疗评估', status: '已启用' },
    ],
    knowledge: [
      { id: 1, title: '心房颤动卒中预防指南', content: 'CHA2DS2-VASc评分用于房颤患者卒中风险分层', source: 'ESC', updatedAt: '2026-02-15' },
    ],
  },
};

type TabType = 'rule' | 'knowledge';

export default function SystemAppsPage() {
  const [selectedCategory, setSelectedCategory] = useState('首页');
  const [selectedApp, setSelectedApp] = useState<(typeof labApps)[0] | (typeof bigDataApps)[0] | null>(null);
  const [detailTab, setDetailTab] = useState<TabType>('rule');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingType, setEditingType] = useState<'rule' | 'knowledge' | null>(null);
  const [editingItem, setEditingItem] = useState<Partial<Rule | Knowledge>>({});
  const [appRules, setAppRules] = useState<Rule[]>([]);
  const [appKnowledge, setAppKnowledge] = useState<Knowledge[]>([]);

  const filteredLab = selectedCategory === '首页'
    ? labApps
    : labApps.filter((a) => a.category === selectedCategory);

  const filteredBigData = selectedCategory === '首页'
    ? bigDataApps
    : bigDataApps.filter((a) => a.category === selectedCategory);

  function openAppDetail(app: (typeof labApps)[0] | (typeof bigDataApps)[0]) {
    const detail = appDetails[app.name];
    setSelectedApp(app);
    setAppRules(detail?.rules || []);
    setAppKnowledge(detail?.knowledge || []);
    setDetailTab('rule');
  }

  function closeDetail() {
    setSelectedApp(null);
    setModalOpen(false);
    setEditingType(null);
    setEditingItem({});
  }

  function openAddRule() {
    setEditingType('rule');
    setEditingItem({ name: '', condition: '', action: '', status: '已启用' });
    setModalOpen(true);
  }

  function openAddKnowledge() {
    setEditingType('knowledge');
    setEditingItem({ title: '', content: '', source: '', updatedAt: new Date().toISOString().split('T')[0] });
    setModalOpen(true);
  }

  function openEditRule(rule: Rule) {
    setEditingType('rule');
    setEditingItem(rule);
    setModalOpen(true);
  }

  function openEditKnowledge(knowledge: Knowledge) {
    setEditingType('knowledge');
    setEditingItem(knowledge);
    setModalOpen(true);
  }

  function handleSave() {
    if (editingType === 'rule') {
      const rule = editingItem as Partial<Rule>;
      if (!rule.name || !rule.condition || !rule.action) return;
      if ('id' in rule && rule.id) {
        setAppRules((prev) => prev.map((r) => (r.id === rule.id ? { ...r, ...rule } as Rule : r)));
      } else {
        setAppRules((prev) => [...prev, { ...rule, id: Date.now() } as Rule]);
      }
    } else if (editingType === 'knowledge') {
      const knowledge = editingItem as Partial<Knowledge>;
      if (!knowledge.title || !knowledge.content) return;
      if ('id' in knowledge && knowledge.id) {
        setAppKnowledge((prev) => prev.map((k) => (k.id === knowledge.id ? { ...k, ...knowledge } as Knowledge : k)));
      } else {
        setAppKnowledge((prev) => [...prev, { ...knowledge, id: Date.now() } as Knowledge]);
      }
    }
    setModalOpen(false);
    setEditingItem({});
  }

  function handleDeleteRule(id: number) {
    setAppRules((prev) => prev.filter((r) => r.id !== id));
  }

  function handleDeleteKnowledge(id: number) {
    setAppKnowledge((prev) => prev.filter((k) => k.id !== id));
  }

  function toggleRuleStatus(id: number) {
    setAppRules((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: r.status === '已启用' ? '已停用' : '已启用' } : r))
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-white border-b border-slate-200 px-6 py-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-xl font-semibold text-slate-800">系统应用</h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-6 flex gap-6">
        {/* Sidebar */}
        <div className="w-56 shrink-0">
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            {categories.map((cat) => (
              <button
                key={cat.name}
                onClick={() => setSelectedCategory(cat.name)}
                className={`w-full flex items-center justify-between px-4 py-3 text-sm transition border-l-2 ${
                  selectedCategory === cat.name
                    ? 'border-l-[#1677FF] bg-blue-50 text-[#1677FF] font-medium'
                    : 'border-l-transparent text-slate-600 hover:bg-slate-50'
                }`}
              >
                <span className="truncate">{cat.name}</span>
                <span
                  className={`text-xs px-1.5 py-0.5 rounded ${
                    selectedCategory === cat.name
                      ? 'bg-[#1677FF] text-white'
                      : 'bg-slate-100 text-slate-400'
                  }`}
                >
                  {cat.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0 space-y-8">
          {/* Lab apps section */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <FlaskConical className="w-5 h-5 text-[#1677FF]" />
                <h2 className="text-base font-semibold text-slate-800">实验室解读应用</h2>
              </div>
            </div>
            {filteredLab.length > 0 ? (
              <div className="grid grid-cols-2 gap-4">
                {filteredLab.map((app) => {
                  const Icon = app.icon;
                  return (
                    <div
                      key={app.name}
                      onClick={() => openAppDetail(app)}
                      className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 hover:shadow-md transition cursor-pointer group"
                    >
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center shrink-0">
                          <Icon className="w-5 h-5 text-[#1677FF]" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <h3 className="text-sm font-semibold text-slate-800 group-hover:text-[#1677FF] transition mb-1">
                            {app.name}
                          </h3>
                          <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">{app.desc}</p>
                          {appDetails[app.name] && (
                            <div className="flex items-center gap-3 mt-2 text-xs text-slate-400">
                              <span className="flex items-center gap-1">
                                <Settings className="w-3 h-3" />
                                {appDetails[app.name].rules.length} 规则
                              </span>
                              <span className="flex items-center gap-1">
                                <BookOpen className="w-3 h-3" />
                                {appDetails[app.name].knowledge.length} 知识
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-12 text-sm text-slate-400">该分类暂无实验室解读应用</div>
            )}
          </div>

          {/* Big data apps section */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-[#52C41A]" />
                <h2 className="text-base font-semibold text-slate-800">大数据分析应用</h2>
              </div>
            </div>
            {filteredBigData.length > 0 ? (
              <div className="grid grid-cols-2 gap-4">
                {filteredBigData.map((app) => {
                  const Icon = app.icon;
                  return (
                    <div
                      key={app.name}
                      onClick={() => openAppDetail(app)}
                      className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 hover:shadow-md transition cursor-pointer group"
                    >
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-lg bg-green-50 flex items-center justify-center shrink-0">
                          <Icon className="w-5 h-5 text-[#52C41A]" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <h3 className="text-sm font-semibold text-slate-800 group-hover:text-[#1677FF] transition mb-1">
                            {app.name}
                          </h3>
                          <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">{app.desc}</p>
                          {appDetails[app.name] && (
                            <div className="flex items-center gap-3 mt-2 text-xs text-slate-400">
                              <span className="flex items-center gap-1">
                                <Settings className="w-3 h-3" />
                                {appDetails[app.name].rules.length} 规则
                              </span>
                              <span className="flex items-center gap-1">
                                <BookOpen className="w-3 h-3" />
                                {appDetails[app.name].knowledge.length} 知识
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-12 text-sm text-slate-400">该分类暂无大数据分析应用</div>
            )}
          </div>
        </div>
      </div>

      {/* App Detail Modal */}
      {selectedApp && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 shrink-0">
              <div>
                <h2 className="text-base font-semibold text-slate-800">{selectedApp.name}</h2>
                <p className="text-xs text-slate-500 mt-1">{selectedApp.desc}</p>
              </div>
              <button onClick={closeDetail} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Tabs */}
            <div className="flex items-center gap-4 px-6 py-3 border-b border-slate-200 shrink-0">
              <div className="flex items-center gap-1 bg-slate-100 rounded-lg p-1">
                <button
                  onClick={() => setDetailTab('rule')}
                  className={`px-4 py-1.5 rounded-md text-sm font-medium transition ${
                    detailTab === 'rule' ? 'bg-white text-[#1677FF] shadow-sm' : 'text-slate-500'
                  }`}
                >
                  规则配置 ({appRules.length})
                </button>
                <button
                  onClick={() => setDetailTab('knowledge')}
                  className={`px-4 py-1.5 rounded-md text-sm font-medium transition ${
                    detailTab === 'knowledge' ? 'bg-white text-[#1677FF] shadow-sm' : 'text-slate-500'
                  }`}
                >
                  知识库 ({appKnowledge.length})
                </button>
              </div>
              {detailTab === 'rule' ? (
                <button onClick={openAddRule} className="ml-auto flex items-center gap-1.5 text-sm text-[#1677FF] hover:text-blue-700">
                  <Plus className="w-4 h-4" /> 添加规则
                </button>
              ) : (
                <button onClick={openAddKnowledge} className="ml-auto flex items-center gap-1.5 text-sm text-[#1677FF] hover:text-blue-700">
                  <Plus className="w-4 h-4" /> 添加知识
                </button>
              )}
            </div>

            {/* Content */}
            <div className="flex-1 overflow-auto p-6">
              {detailTab === 'rule' ? (
                <div className="space-y-3">
                  {appRules.length === 0 ? (
                    <div className="text-center py-12 text-sm text-slate-400">暂无规则配置</div>
                  ) : (
                    appRules.map((rule) => (
                      <div key={rule.id} className="bg-slate-50 rounded-lg border border-slate-200 p-4">
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-2">
                              <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                                rule.status === '已启用' ? 'bg-green-50 text-green-600' : 'bg-slate-100 text-slate-500'
                              }`}>
                                {rule.status === '已启用' ? <CheckCircle className="w-3 h-3 mr-1" /> : <AlertCircle className="w-3 h-3 mr-1" />}
                                {rule.status}
                              </span>
                              <span className="text-sm font-medium text-slate-800">{rule.name}</span>
                            </div>
                            <div className="grid grid-cols-2 gap-3 text-xs">
                              <div>
                                <span className="text-slate-500">触发条件：</span>
                                <span className="text-slate-700 font-mono">{rule.condition}</span>
                              </div>
                              <div>
                                <span className="text-slate-500">执行动作：</span>
                                <span className="text-slate-700">{rule.action}</span>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <button onClick={() => openEditRule(rule)} className="text-slate-400 hover:text-[#1677FF]">
                              <Edit className="w-4 h-4" />
                            </button>
                            <button onClick={() => toggleRuleStatus(rule.id)} className={`${rule.status === '已启用' ? 'text-[#FAAD14]' : 'text-[#52C41A]'} hover:opacity-70`}>
                              {rule.status === '已启用' ? <AlertCircle className="w-4 h-4" /> : <CheckCircle className="w-4 h-4" />}
                            </button>
                            <button onClick={() => handleDeleteRule(rule.id)} className="text-slate-400 hover:text-red-500">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              ) : (
                <div className="space-y-3">
                  {appKnowledge.length === 0 ? (
                    <div className="text-center py-12 text-sm text-slate-400">暂无知识库内容</div>
                  ) : (
                    appKnowledge.map((k) => (
                      <div key={k.id} className="bg-slate-50 rounded-lg border border-slate-200 p-4">
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-2">
                              <FileText className="w-4 h-4 text-[#1677FF]" />
                              <span className="text-sm font-medium text-slate-800">{k.title}</span>
                            </div>
                            <p className="text-xs text-slate-600 leading-relaxed mb-2 line-clamp-2">{k.content}</p>
                            <div className="flex items-center gap-3 text-xs text-slate-400">
                              <span>来源：{k.source}</span>
                              <span>更新：{k.updatedAt}</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <button onClick={() => openEditKnowledge(k)} className="text-slate-400 hover:text-[#1677FF]">
                              <Edit className="w-4 h-4" />
                            </button>
                            <button onClick={() => handleDeleteKnowledge(k.id)} className="text-slate-400 hover:text-red-500">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Add/Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black/50 z-[60] flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-lg">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
              <h2 className="text-base font-semibold text-slate-800">
                {editingType === 'rule' ? (editingItem && 'id' in editingItem && editingItem.id ? '编辑规则' : '添加规则') : (editingItem && 'id' in editingItem && editingItem.id ? '编辑知识' : '添加知识')}
              </h2>
              <button onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="px-6 py-5 space-y-4">
              {editingType === 'rule' ? (
                <>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">规则名称 <span className="text-red-500">*</span></label>
                    <input
                      value={(editingItem as Partial<Rule>).name || ''}
                      onChange={(e) => setEditingItem((prev) => ({ ...prev, name: e.target.value }))}
                      className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#1677FF] focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20"
                      placeholder="例如：ALT急性升高预警"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">触发条件 <span className="text-red-500">*</span></label>
                    <input
                      value={(editingItem as Partial<Rule>).condition || ''}
                      onChange={(e) => setEditingItem((prev) => ({ ...prev, condition: e.target.value }))}
                      className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#1677FF] focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20"
                      placeholder="例如：ALT > 500 U/L"
                    />
                  </div>
 <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">执行动作 <span className="text-red-500">*</span></label>
                    <textarea
                      value={(editingItem as Partial<Rule>).action || ''}
                      onChange={(e) => setEditingItem((prev) => ({ ...prev, action: e.target.value }))}
                      rows={3}
                      className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#1677FF] focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20"
                      placeholder="输入规则触发后的动作描述"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="ruleStatus"
                      checked={(editingItem as Partial<Rule>).status === '已启用'}
                      onChange={(e) => setEditingItem((prev) => ({ ...prev, status: e.target.checked ? '已启用' : '已停用' }))}
                      className="w-4 h-4 rounded border-slate-300 text-[#1677FF] focus:ring-[#1677FF]"
                    />
                    <label htmlFor="ruleStatus" className="text-sm text-slate-600">启用此规则</label>
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">知识标题 <span className="text-red-500">*</span></label>
                    <input
                      value={(editingItem as Partial<Knowledge>).title || ''}
                      onChange={(e) => setEditingItem((prev) => ({ ...prev, title: e.target.value }))}
                      className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#1677FF] focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20"
                      placeholder="例如：ANA谱检测专家共识"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">内容摘要 <span className="text-red-500">*</span></label>
                    <textarea
                      value={(editingItem as Partial<Knowledge>).content || ''}
                      onChange={(e) => setEditingItem((prev) => ({ ...prev, content: e.target.value }))}
                      rows={4}
                      className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#1677FF] focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20"
                      placeholder="输入知识内容摘要"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">来源</label>
                    <input
                      value={(editingItem as Partial<Knowledge>).source || ''}
                      onChange={(e) => setEditingItem((prev) => ({ ...prev, source: e.target.value }))}
                      className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#1677FF] focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20"
                      placeholder="例如：中华检验医学杂志"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">更新日期</label>
                    <input
                      type="date"
                      value={(editingItem as Partial<Knowledge>).updatedAt || ''}
                      onChange={(e) => setEditingItem((prev) => ({ ...prev, updatedAt: e.target.value }))}
                      className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#1677FF] focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20"
                    />
                  </div>
                </>
              )}
            </div>

            <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-slate-200">
              <button
                onClick={() => setModalOpen(false)}
                className="rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-600 transition hover:bg-slate-50"
              >
                取消
              </button>
              <button
                onClick={handleSave}
                className="rounded-lg bg-[#1677FF] px-4 py-2 text-sm text-white transition hover:bg-blue-600"
              >
                保存
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}