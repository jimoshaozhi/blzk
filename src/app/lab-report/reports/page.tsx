'use client';

import React, { useState, useMemo } from 'react';
import {
  Search,
  FileText,
  AlertTriangle,
  Printer,
  User,
  Activity,
  ChevronRight,
  ClipboardList,
  Zap,
  ArrowRightLeft,
  Bell,
  Tag,
  Brain,
  ShieldCheck,
  Sparkles,
  CheckCircle,
  Info,
  TrendingUp,
} from 'lucide-react';
import { initialRules, type AnnotationRule } from '../rules/page';

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

interface TestItem {
  name: string;
  value: string;
  unit: string;
  refRange: string;
  status: 'normal' | 'high' | 'low';
}

interface Annotation {
  ruleId: string;
  ruleName: string;
  riskLevel: '高' | '中' | '低';
  priority: number;
  message: string;
  category: string;
  referral?: { campuses: string[]; depts: string[] };
}

interface AnnotatedReport {
  id: string;
  reportNo: string;
  patientName: string;
  patientId: string;
  gender: string;
  age: number;
  reportType: '门诊' | '住院';
  testProject: string;
  department: string;
  doctor: string;
  items: TestItem[];
  annotations: Annotation[];
  aiReview: AiReview;
  createdAt: string;
}

interface AiReview {
  summary: string;
  riskScore: number;          // 0-100
  riskLabel: '低风险' | '中风险' | '高风险' | '极高风险';
  keyFindings: string[];
  suggestions: string[];
  confidence: number;         // 0-100
  model: string;
  reviewTime: string;
}

/* ------------------------------------------------------------------ */
/*  Category colors                                                    */
/* ------------------------------------------------------------------ */

const categoryColorMap: Record<string, { dot: string; border: string; bg: string; text: string }> = {
  '血糖类': { dot: 'bg-amber-500', border: 'border-amber-400', bg: 'bg-amber-50', text: 'text-amber-700' },
  '血常规类': { dot: 'bg-red-500', border: 'border-red-400', bg: 'bg-red-50', text: 'text-red-700' },
  '肾功能类': { dot: 'bg-blue-500', border: 'border-blue-400', bg: 'bg-blue-50', text: 'text-blue-700' },
  '肝功能类': { dot: 'bg-emerald-500', border: 'border-emerald-400', bg: 'bg-emerald-50', text: 'text-emerald-700' },
  '血脂类': { dot: 'bg-purple-500', border: 'border-purple-400', bg: 'bg-purple-50', text: 'text-purple-700' },
  '甲状腺类': { dot: 'bg-teal-500', border: 'border-teal-400', bg: 'bg-teal-50', text: 'text-teal-700' },
  '凝血功能类': { dot: 'bg-rose-500', border: 'border-rose-400', bg: 'bg-rose-50', text: 'text-rose-700' },
};

function getCategoryColor(cat: string) {
  return categoryColorMap[cat] ?? { dot: 'bg-slate-400', border: 'border-slate-300', bg: 'bg-slate-50', text: 'text-slate-600' };
}

/* ------------------------------------------------------------------ */
/*  Mock Data                                                          */
/* ------------------------------------------------------------------ */

const mockReports: AnnotatedReport[] = [
  {
    id: '1',
    reportNo: 'LR-20260401-0012',
    patientName: '张伟',
    patientId: 'P100234',
    gender: '男',
    age: 58,
    reportType: '住院',
    testProject: '血常规',
    department: '心内科',
    doctor: '李明华',
    items: [
      { name: '白细胞计数(WBC)', value: '12.8', unit: '×10⁹/L', refRange: '3.5-9.5', status: 'high' },
      { name: '血红蛋白(HGB)', value: '135', unit: 'g/L', refRange: '130-175', status: 'normal' },
      { name: '血小板计数(PLT)', value: '95', unit: '×10⁹/L', refRange: '125-350', status: 'low' },
      { name: '中性粒细胞(%)', value: '82.3', unit: '%', refRange: '40-75', status: 'high' },
    ],
    annotations: [
      { ruleId: 'R001', ruleName: '感染风险评估', riskLevel: '高', priority: 1, category: '血常规类', message: '白细胞计数 <b>12.8×10⁹/L</b> 显著升高，中性粒细胞比例偏高，提示可能存在<b>细菌感染</b>，建议进一步行CRP、PCT检测。' },
      { ruleId: 'R002', ruleName: '血小板减少提示', riskLevel: '中', priority: 2, category: '血常规类', message: '血小板计数 <b>95×10⁹/L</b> 低于参考范围，需关注出血风险，建议复查并排除药物因素。' },
    ],
    aiReview: {
      summary: '该患者血常规提示白细胞及中性粒细胞比例显著升高，结合血小板轻度减少，高度怀疑存在急性感染或炎症反应，需警惕脓毒症可能。建议尽快完善感染指标（CRP、PCT、血培养），同时监测血小板变化趋势以排除DIC早期表现。',
      riskScore: 82,
      riskLabel: '高风险',
      keyFindings: ['白细胞12.8×10⁹/L，显著高于正常上限', '中性粒细胞82.3%，提示细菌感染', '血小板95×10⁹/L，轻度减少需动态监测'],
      suggestions: ['紧急完善CRP、降钙素原（PCT）检测', '留取血培养明确病原体', '48小时内复查血常规观察趋势', '必要时请感染科会诊'],
      confidence: 91,
      model: 'DeepSeek-Medical-V2',
      reviewTime: '2026-04-01 08:32',
    },
    createdAt: '2026-04-01 08:30',
  },
  {
    id: '2',
    reportNo: 'LR-20260402-0045',
    patientName: '王芳',
    patientId: 'P100567',
    gender: '女',
    age: 45,
    reportType: '门诊',
    testProject: '肝功能',
    department: '消化内科',
    doctor: '赵丽',
    items: [
      { name: '谷丙转氨酶(ALT)', value: '128', unit: 'U/L', refRange: '7-40', status: 'high' },
      { name: '谷草转氨酶(AST)', value: '96', unit: 'U/L', refRange: '13-35', status: 'high' },
      { name: '总胆红素(TBIL)', value: '22.5', unit: 'μmol/L', refRange: '3.4-20.5', status: 'high' },
    ],
    annotations: [
      { ruleId: 'R010', ruleName: '肝损伤预警', riskLevel: '高', priority: 1, category: '肝功能类', message: 'ALT <b>128 U/L</b>、AST <b>96 U/L</b> 均显著升高（>3倍正常上限），提示<b>肝细胞损伤</b>，需排除病毒性肝炎、药物性肝损伤等。', referral: { campuses: ['总院', '东院区'], depts: ['肝病科', '感染科'] } },
      { ruleId: 'R011', ruleName: '胆红素异常', riskLevel: '低', priority: 3, category: '肝功能类', message: '总胆红素轻度升高，暂无需特殊处理，随访观察。' },
    ],
    aiReview: {
      summary: '肝功能三项均异常，ALT、AST超过正常上限3倍，提示肝细胞显著损伤。结合患者45岁女性，需优先排除药物性肝损伤、病毒性肝炎（甲乙丙丁戊）及自身免疫性肝病。胆红素轻度升高暂不具备临床显著意义，但需动态监测。',
      riskScore: 78,
      riskLabel: '高风险',
      keyFindings: ['ALT 128 U/L，超正常上限3.2倍', 'AST 96 U/L，超正常上限2.7倍', 'AST/ALT比值<1，提示急性肝损伤模式'],
      suggestions: ['完善肝炎病毒学全套（HAV-HEV）', '查询近期用药史（特别是中草药、保健品）', '完善腹部超声评估肝胆形态', '1周后复查肝功能观察趋势'],
      confidence: 88,
      model: 'DeepSeek-Medical-V2',
      reviewTime: '2026-04-02 10:18',
    },
    createdAt: '2026-04-02 10:15',
  },
  {
    id: '3',
    reportNo: 'LR-20260403-0078',
    patientName: '刘建国',
    patientId: 'P100789',
    gender: '男',
    age: 67,
    reportType: '住院',
    testProject: '肾功能',
    department: '肾内科',
    doctor: '孙志强',
    items: [
      { name: '肌酐(Cr)', value: '186', unit: 'μmol/L', refRange: '57-111', status: 'high' },
      { name: '尿素氮(BUN)', value: '12.8', unit: 'mmol/L', refRange: '3.1-8.0', status: 'high' },
      { name: '尿酸(UA)', value: '520', unit: 'μmol/L', refRange: '208-428', status: 'high' },
      { name: '胱抑素C(CysC)', value: '1.85', unit: 'mg/L', refRange: '0.51-1.09', status: 'high' },
    ],
    annotations: [
      { ruleId: 'R020', ruleName: '肾功能不全预警', riskLevel: '高', priority: 1, category: '肾功能类', message: '肌酐 <b>186 μmol/L</b>，eGFR估算值约 <b>32 mL/min</b>，提示<b>CKD 3b期</b>，建议肾内科会诊及营养科协助控制蛋白摄入。', referral: { campuses: ['总院'], depts: ['肾内科', '营养科'] } },
      { ruleId: 'R021', ruleName: '高尿酸血症', riskLevel: '中', priority: 2, category: '肾功能类', message: '尿酸 <b>520 μmol/L</b> 升高，合并肾功能不全需注意痛风发作风险，建议碱化尿液并调整降尿酸方案。' },
      { ruleId: 'R022', ruleName: '氮质血症提示', riskLevel: '中', priority: 3, category: '肾功能类', message: '尿素氮升高与肌酐升高同步，符合肾源性氮质血症表现。' },
    ],
    aiReview: {
      summary: '该患者肾功能指标全面异常，肌酐186μmol/L对应eGFR约32mL/min，已进入CKD 3b期（中重度肾功能不全）。合并高尿酸血症及胱抑素C升高进一步证实肾功能受损。67岁男性需特别关注心肾综合征及电解质紊乱风险。',
      riskScore: 90,
      riskLabel: '极高风险',
      keyFindings: ['eGFR约32mL/min，CKD 3b期', '肌酐、尿素氮、尿酸、胱抑素C四项均升高', '需排除急性肾损伤叠加'],
      suggestions: ['完善电解质、血气分析评估内环境', '泌尿系超声排除梗阻性病因', '营养科会诊制定低蛋白饮食方案', '避免肾毒性药物（NSAIDs、氨基糖苷类）', '每2周复查肾功能评估进展速度'],
      confidence: 94,
      model: 'DeepSeek-Medical-V2',
      reviewTime: '2026-04-03 14:25',
    },
    createdAt: '2026-04-03 14:20',
  },
  {
    id: '4',
    reportNo: 'LR-20260405-0102',
    patientName: '陈秀英',
    patientId: 'P101023',
    gender: '女',
    age: 72,
    reportType: '住院',
    testProject: '血脂全套',
    department: '老年医学科',
    doctor: '周文',
    items: [
      { name: '总胆固醇(TC)', value: '6.82', unit: 'mmol/L', refRange: '2.8-5.17', status: 'high' },
      { name: '甘油三酯(TG)', value: '3.45', unit: 'mmol/L', refRange: '0.56-1.70', status: 'high' },
      { name: '低密度脂蛋白(LDL-C)', value: '4.56', unit: 'mmol/L', refRange: '0-3.37', status: 'high' },
      { name: '高密度脂蛋白(HDL-C)', value: '0.85', unit: 'mmol/L', refRange: '1.29-1.55', status: 'low' },
    ],
    annotations: [
      { ruleId: 'R030', ruleName: '心血管风险评估', riskLevel: '高', priority: 1, category: '血脂类', message: 'LDL-C <b>4.56 mmol/L</b> 显著升高且HDL-C偏低，结合年龄72岁，<b>10年心血管事件风险极高</b>，建议启动强化他汀治疗。', referral: { campuses: ['总院', '南院区'], depts: ['心内科', '老年医学科'] } },
      { ruleId: 'R031', ruleName: '高甘油三酯预警', riskLevel: '中', priority: 2, category: '血脂类', message: 'TG <b>3.45 mmol/L</b> 升高（>2倍上限），存在胰腺炎风险，建议饮食控制及必要时加用贝特类药物。' },
    ],
    aiReview: {
      summary: '血脂四项全面异常，属于混合型高脂血症。LDL-C显著升高、HDL-C偏低构成强动脉粥样硬化表型，结合患者72岁高龄，10年ASCVD风险极高。甘油三酯>2倍上限需同时警惕急性胰腺炎风险。需立即启动强化降脂治疗。',
      riskScore: 85,
      riskLabel: '高风险',
      keyFindings: ['LDL-C 4.56mmol/L，极高危水平', 'HDL-C 0.85mmol/L，低于保护水平', 'TG 3.45mmol/L，胰腺炎风险升高'],
      suggestions: ['启动高强度他汀治疗（阿托伐他汀40-80mg）', '评估是否需联合依折麦布', '3个月后复查血脂评估达标情况', '完善颈动脉超声及冠脉CTA'],
      confidence: 92,
      model: 'DeepSeek-Medical-V2',
      reviewTime: '2026-04-05 09:50',
    },
    createdAt: '2026-04-05 09:45',
  },
  {
    id: '5',
    reportNo: 'LR-20260407-0156',
    patientName: '杨帆',
    patientId: 'P101567',
    gender: '男',
    age: 34,
    reportType: '门诊',
    testProject: '甲状腺功能',
    department: '内分泌科',
    doctor: '吴静',
    items: [
      { name: 'TSH', value: '0.05', unit: 'mIU/L', refRange: '0.27-4.20', status: 'low' },
      { name: 'FT3', value: '12.6', unit: 'pmol/L', refRange: '3.1-6.8', status: 'high' },
      { name: 'FT4', value: '38.5', unit: 'pmol/L', refRange: '12.0-22.0', status: 'high' },
    ],
    annotations: [
      { ruleId: 'R040', ruleName: '甲亢诊断提示', riskLevel: '高', priority: 1, category: '甲状腺类', message: 'TSH <b>显著抑制</b>（0.05 mIU/L），FT3、FT4均明显升高，高度提示<b>甲状腺功能亢进</b>，建议查TRAb、甲状腺超声。', referral: { campuses: ['总院'], depts: ['内分泌科', '核医学科'] } },
    ],
    aiReview: {
      summary: 'TSH极度抑制伴FT3、FT4双升高，符合典型甲状腺功能亢进表现。34岁男性最常见病因为Graves病，需进一步查TRAb确认。FT3升幅大于FT4（T3型甲亢），提示甲状腺合成功能活跃。需评估心率、体重变化等临床表现。',
      riskScore: 75,
      riskLabel: '高风险',
      keyFindings: ['TSH 0.05mIU/L，几乎完全抑制', 'FT3、FT4均显著升高', 'T3/T4比值提示Graves病可能性大'],
      suggestions: ['查TRAb、TPOAb明确病因', '甲状腺超声评估大小及血流', '心电图排除房颤等心律失常', '讨论抗甲状腺药物（MMI）治疗方案'],
      confidence: 93,
      model: 'DeepSeek-Medical-V2',
      reviewTime: '2026-04-07 11:05',
    },
    createdAt: '2026-04-07 11:00',
  },
  {
    id: '6',
    reportNo: 'LR-20260410-0201',
    patientName: '马丽萍',
    patientId: 'P102013',
    gender: '女',
    age: 29,
    reportType: '门诊',
    testProject: '血常规',
    department: '妇科',
    doctor: '钱慧',
    items: [
      { name: '血红蛋白(HGB)', value: '85', unit: 'g/L', refRange: '115-150', status: 'low' },
      { name: '红细胞计数(RBC)', value: '3.2', unit: '×10¹²/L', refRange: '3.8-5.1', status: 'low' },
      { name: 'MCV', value: '68', unit: 'fL', refRange: '82-100', status: 'low' },
    ],
    annotations: [
      { ruleId: 'R050', ruleName: '贫血分级', riskLevel: '中', priority: 1, category: '血常规类', message: 'HGB <b>85 g/L</b>，属于<b>中度贫血</b>。MCV偏低提示小细胞低色素性贫血，需查血清铁、铁蛋白以明确缺铁性贫血。' },
      { ruleId: 'R051', ruleName: '育龄女性贫血关注', riskLevel: '低', priority: 2, category: '血常规类', message: '育龄期女性需关注月经量及饮食铁摄入，建议补铁治疗并1个月后复查。' },
    ],
    aiReview: {
      summary: '血红蛋白85g/L属于中度贫血，MCV 68fL提示小细胞低色素性贫血，最常见原因为缺铁性贫血。29岁育龄女性需重点评估月经过多、消化道慢性失血等因素。需完善铁代谢指标以明确诊断并启动补铁治疗。',
      riskScore: 55,
      riskLabel: '中风险',
      keyFindings: ['HGB 85g/L，中度贫血', 'MCV 68fL，小细胞低色素性', '育龄期女性，缺铁性贫血可能性大'],
      suggestions: ['完善血清铁、铁蛋白、TIBC检测', '详细询问月经史及饮食习惯', '口服补铁治疗（琥珀酸亚铁）', '1个月后复查血常规和网织红细胞'],
      confidence: 90,
      model: 'DeepSeek-Medical-V2',
      reviewTime: '2026-04-10 15:35',
    },
    createdAt: '2026-04-10 15:30',
  },
  {
    id: '7',
    reportNo: 'LR-20260412-0234',
    patientName: '黄志远',
    patientId: 'P102345',
    gender: '男',
    age: 51,
    reportType: '住院',
    testProject: '糖化血红蛋白+空腹血糖',
    department: '内分泌科',
    doctor: '吴静',
    items: [
      { name: '空腹血糖(FPG)', value: '11.2', unit: 'mmol/L', refRange: '3.9-6.1', status: 'high' },
      { name: '糖化血红蛋白(HbA1c)', value: '9.8', unit: '%', refRange: '4.0-6.0', status: 'high' },
    ],
    annotations: [
      { ruleId: 'R060', ruleName: '血糖控制不佳', riskLevel: '高', priority: 1, category: '血糖类', message: 'HbA1c <b>9.8%</b> 远超控制目标（<7%），提示近3个月<b>血糖控制极差</b>，需调整降糖方案，建议胰岛素强化治疗。', referral: { campuses: ['总院', '东院区'], depts: ['内分泌科'] } },
      { ruleId: 'R061', ruleName: '并发症筛查提醒', riskLevel: '中', priority: 2, category: '血糖类', message: '长期血糖控制不佳需定期筛查糖尿病视网膜病变、糖尿病肾病等并发症。' },
      { ruleId: 'R062', ruleName: '低血糖风险', riskLevel: '低', priority: 3, category: '血糖类', message: '调整方案后注意监测低血糖，建议患者自备血糖仪。' },
    ],
    aiReview: {
      summary: 'HbA1c 9.8%提示近3个月血糖严重失控，空腹血糖11.2mmol/L进一步证实。该患者糖尿病管理存在重大缺口，需全面评估当前降糖方案的依从性和有效性。51岁男性长期高糖状态需警惕微血管和大血管并发症。',
      riskScore: 88,
      riskLabel: '高风险',
      keyFindings: ['HbA1c 9.8%，远超7%控制目标', '空腹血糖11.2mmol/L，严重偏高', '长期高糖增加并发症风险'],
      suggestions: ['评估当前治疗方案依从性', '考虑胰岛素强化治疗（基础+餐时）', '系统筛查糖尿病并发症（眼底、肾病、神经病变）', '糖尿病教育和营养师指导', '每周监测空腹及餐后血糖谱'],
      confidence: 95,
      model: 'DeepSeek-Medical-V2',
      reviewTime: '2026-04-12 07:55',
    },
    createdAt: '2026-04-12 07:50',
  },
  {
    id: '8',
    reportNo: 'LR-20260415-0289',
    patientName: '林小燕',
    patientId: 'P102890',
    gender: '女',
    age: 40,
    reportType: '门诊',
    testProject: '凝血功能',
    department: '血液内科',
    doctor: '郑国栋',
    items: [
      { name: '凝血酶原时间(PT)', value: '18.5', unit: 's', refRange: '11.0-14.5', status: 'high' },
      { name: 'INR', value: '1.6', unit: '', refRange: '0.8-1.2', status: 'high' },
      { name: 'APTT', value: '45.2', unit: 's', refRange: '25.0-37.0', status: 'high' },
      { name: '纤维蛋白原(FIB)', value: '1.5', unit: 'g/L', refRange: '2.0-4.0', status: 'low' },
    ],
    annotations: [
      { ruleId: 'R070', ruleName: '凝血功能异常', riskLevel: '高', priority: 1, category: '凝血功能类', message: 'PT、APTT均延长，FIB降低，提示<b>凝血因子消耗或合成不足</b>，需排除DIC、肝功能障碍等，建议紧急会诊。', referral: { campuses: ['总院'], depts: ['血液内科', 'ICU'] } },
      { ruleId: 'R071', ruleName: '出血风险评估', riskLevel: '高', priority: 2, category: '凝血功能类', message: 'INR <b>1.6</b>，存在<b>出血风险</b>，近期避免有创操作，必要时补充新鲜冰冻血浆。' },
    ],
    aiReview: {
      summary: '凝血功能多项指标异常：PT、APTT均延长，纤维蛋白原降低，提示凝血因子广泛消耗或合成不足。需紧急鉴别DIC、严重肝功能障碍、维生素K缺乏等病因。40岁女性需排除妊娠相关并发症。临床存在出血高风险。',
      riskScore: 92,
      riskLabel: '极高风险',
      keyFindings: ['PT 18.5s、APTT 45.2s均显著延长', 'FIB 1.5g/L低于正常', 'INR 1.6提示外源性凝血途径障碍'],
      suggestions: ['紧急排除DIC（查D-二聚体、FDP）', '评估肝功能排除合成障碍', '必要时输注新鲜冰冻血浆', '暂停所有抗凝及抗血小板药物', '请血液科紧急会诊'],
      confidence: 89,
      model: 'DeepSeek-Medical-V2',
      reviewTime: '2026-04-15 16:15',
    },
    createdAt: '2026-04-15 16:10',
  },
];

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

const riskColor: Record<string, string> = {
  高: 'bg-red-50 text-red-600 border-red-200',
  中: 'bg-orange-50 text-orange-600 border-orange-200',
  低: 'bg-green-50 text-green-600 border-green-200',
};

const riskDot: Record<string, string> = {
  高: 'bg-red-500',
  中: 'bg-orange-400',
  低: 'bg-green-500',
};

function highestRisk(annotations: Annotation[]): '高' | '中' | '低' {
  if (annotations.some((a) => a.riskLevel === '高')) return '高';
  if (annotations.some((a) => a.riskLevel === '中')) return '中';
  return '低';
}

/** Find a matching rule from initialRules by ruleId or ruleName */
function findMatchedRule(ann: Annotation): AnnotationRule | undefined {
  return initialRules.find(
    (r) => r.id === ann.ruleId || r.name === ann.ruleName,
  );
}

/** Group annotations by category, preserving priority sort within each group */
function groupByCategory(annotations: Annotation[]): { category: string; items: Annotation[] }[] {
  const sorted = [...annotations].sort((a, b) => a.priority - b.priority);
  const map = new Map<string, Annotation[]>();
  for (const ann of sorted) {
    const existing = map.get(ann.category);
    if (existing) {
      existing.push(ann);
    } else {
      map.set(ann.category, [ann]);
    }
  }
  return Array.from(map.entries()).map(([category, items]) => ({ category, items }));
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function AnnotatedReportsPage() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [reportTypeFilter, setReportTypeFilter] = useState<'全部' | '门诊' | '住院'>('全部');
  const [riskFilter, setRiskFilter] = useState<'全部' | '高' | '中' | '低'>('全部');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [reviewTab, setReviewTab] = useState<'ai' | 'rule'>('ai');

  const filtered = useMemo(() => {
    return mockReports.filter((r) => {
      if (reportTypeFilter !== '全部' && r.reportType !== reportTypeFilter) return false;
      if (riskFilter !== '全部' && highestRisk(r.annotations) !== riskFilter) return false;
      if (search) {
        const q = search.toLowerCase();
        if (
          !r.patientName.toLowerCase().includes(q) &&
          !r.patientId.toLowerCase().includes(q) &&
          !r.reportNo.toLowerCase().includes(q)
        )
          return false;
      }
      if (dateFrom) {
        const d = r.createdAt.slice(0, 10);
        if (d < dateFrom) return false;
      }
      if (dateTo) {
        const d = r.createdAt.slice(0, 10);
        if (d > dateTo) return false;
      }
      return true;
    });
  }, [search, reportTypeFilter, riskFilter, dateFrom, dateTo]);

  const selected = mockReports.find((r) => r.id === selectedId) ?? null;

  return (
    <div className="flex h-full gap-4 p-4">
      {/* ---- Left Panel ---- */}
      <div className="flex flex-[55] flex-col gap-4 min-w-0">
        {/* Filter bar */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4">
          <div className="flex flex-wrap items-end gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-xs text-slate-500">开始日期</label>
              <input
                type="date"
                value={dateFrom}
                onChange={(e) => setDateFrom(e.target.value)}
                className="h-8 rounded-lg border border-slate-300 px-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1677FF]/30 focus:border-[#1677FF]"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs text-slate-500">结束日期</label>
              <input
                type="date"
                value={dateTo}
                onChange={(e) => setDateTo(e.target.value)}
                className="h-8 rounded-lg border border-slate-300 px-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1677FF]/30 focus:border-[#1677FF]"
              />
            </div>
            <div className="flex flex-col gap-1 flex-1 min-w-[180px]">
              <label className="text-xs text-slate-500">患者搜索</label>
              <div className="relative">
                <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="姓名 / 患者ID / 报告编号"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="h-8 w-full rounded-lg border border-slate-300 pl-8 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#1677FF]/30 focus:border-[#1677FF]"
                />
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs text-slate-500">报告类型</label>
              <select
                value={reportTypeFilter}
                onChange={(e) => setReportTypeFilter(e.target.value as any)}
                className="h-8 rounded-lg border border-slate-300 px-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#1677FF]/30 focus:border-[#1677FF]"
              >
                <option>全部</option>
                <option>门诊</option>
                <option>住院</option>
              </select>
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs text-slate-500">风险等级</label>
              <select
                value={riskFilter}
                onChange={(e) => setRiskFilter(e.target.value as any)}
                className="h-8 rounded-lg border border-slate-300 px-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#1677FF]/30 focus:border-[#1677FF]"
              >
                <option>全部</option>
                <option>高</option>
                <option>中</option>
                <option>低</option>
              </select>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm flex-1 overflow-auto">
          <table className="w-full text-sm">
            <thead className="sticky top-0 z-10 bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="text-left px-4 py-2.5 font-medium text-slate-600">报告编号</th>
                <th className="text-left px-4 py-2.5 font-medium text-slate-600">患者</th>
                <th className="text-left px-4 py-2.5 font-medium text-slate-600">检验项目</th>
                <th className="text-center px-4 py-2.5 font-medium text-slate-600">注解数</th>
                <th className="text-center px-4 py-2.5 font-medium text-slate-600">最高风险</th>
                <th className="text-left px-4 py-2.5 font-medium text-slate-600">时间</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="text-center py-16 text-slate-400">
                    暂无匹配报告
                  </td>
                </tr>
              )}
              {filtered.map((r) => {
                const risk = highestRisk(r.annotations);
                const isSelected = r.id === selectedId;
                return (
                  <tr
                    key={r.id}
                    onClick={() => setSelectedId(r.id)}
                    className={`cursor-pointer border-b border-slate-100 transition-colors ${
                      isSelected ? 'bg-blue-50' : 'hover:bg-slate-50'
                    }`}
                  >
                    <td className="px-4 py-3 font-mono text-xs text-slate-700">{r.reportNo}</td>
                    <td className="px-4 py-3">
                      <div className="font-medium text-slate-800">{r.patientName}</div>
                      <div className="text-xs text-slate-400">{r.patientId}</div>
                    </td>
                    <td className="px-4 py-3 text-slate-700">{r.testProject}</td>
                    <td className="px-4 py-3 text-center">
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#1677FF]/10 text-[#1677FF] text-xs font-semibold">
                        {r.annotations.length}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium border ${riskColor[risk]}`}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full ${riskDot[risk]}`} />
                        {risk}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-500 whitespace-nowrap">{r.createdAt}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* ---- Right Panel ---- */}
      <div className="flex flex-[45] flex-col min-w-0 border-l border-slate-200 pl-4">
        {!selected ? (
          <div className="flex-1 flex flex-col items-center justify-center text-slate-400 gap-3">
            <ClipboardList className="w-12 h-12 stroke-[1.2]" />
            <span className="text-sm">请选择报告查看详情</span>
          </div>
        ) : (
          <div className="flex-1 overflow-auto space-y-4">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-[#1677FF]" />
                <span className="font-semibold text-slate-800">{selected.reportNo}</span>
                <span
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium border ${
                    riskColor[highestRisk(selected.annotations)]
                  }`}
                >
                  {highestRisk(selected.annotations)}风险
                </span>
              </div>
              <button className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 text-sm text-slate-600 hover:bg-slate-50 transition-colors">
                <Printer className="w-4 h-4" />
                打印预览
              </button>
            </div>

            {/* Patient info */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4">
              <div className="flex items-center gap-2 mb-3">
                <User className="w-4 h-4 text-slate-500" />
                <span className="text-sm font-medium text-slate-700">患者信息</span>
              </div>
              <div className="grid grid-cols-3 gap-x-6 gap-y-2 text-sm">
                <div>
                  <span className="text-slate-400">姓名：</span>
                  <span className="text-slate-800 font-medium">{selected.patientName}</span>
                </div>
                <div>
                  <span className="text-slate-400">患者ID：</span>
                  <span className="text-slate-800">{selected.patientId}</span>
                </div>
                <div>
                  <span className="text-slate-400">性别：</span>
                  <span className="text-slate-800">{selected.gender}</span>
                </div>
                <div>
                  <span className="text-slate-400">年龄：</span>
                  <span className="text-slate-800">{selected.age}岁</span>
                </div>
                <div>
                  <span className="text-slate-400">科室：</span>
                  <span className="text-slate-800">{selected.department}</span>
                </div>
                <div>
                  <span className="text-slate-400">医生：</span>
                  <span className="text-slate-800">{selected.doctor}</span>
                </div>
              </div>
            </div>

            {/* Test results */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4">
              <div className="flex items-center gap-2 mb-3">
                <Activity className="w-4 h-4 text-slate-500" />
                <span className="text-sm font-medium text-slate-700">检验结果</span>
                <span className="text-xs text-slate-400 ml-auto">{selected.reportType}</span>
              </div>
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-100">
                    <th className="text-left py-1.5 text-xs font-medium text-slate-500">项目</th>
                    <th className="text-right py-1.5 text-xs font-medium text-slate-500">结果</th>
                    <th className="text-left py-1.5 pl-2 text-xs font-medium text-slate-500">单位</th>
                    <th className="text-left py-1.5 text-xs font-medium text-slate-500">参考范围</th>
                  </tr>
                </thead>
                <tbody>
                  {selected.items.map((item, i) => (
                    <tr key={i} className="border-b border-slate-50">
                      <td className="py-2 text-slate-700">{item.name}</td>
                      <td
                        className={`py-2 text-right font-medium ${
                          item.status === 'high'
                            ? 'text-[#FF4D4F]'
                            : item.status === 'low'
                            ? 'text-[#1677FF]'
                            : 'text-slate-800'
                        }`}
                      >
                        {item.value}
                        {item.status !== 'normal' && (
                          <span className="ml-1 text-xs">{item.status === 'high' ? '↑' : '↓'}</span>
                        )}
                      </td>
                      <td className="py-2 pl-2 text-slate-500">{item.unit}</td>
                      <td className="py-2 text-slate-400">{item.refRange}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Review Tabs */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              {/* Tab Header */}
              <div className="flex border-b border-slate-200">
                <button
                  onClick={() => setReviewTab('ai')}
                  className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium transition-colors ${
                    reviewTab === 'ai'
                      ? 'text-[#1677FF] border-b-2 border-[#1677FF] bg-blue-50/50'
                      : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <Brain className="w-4 h-4" />
                  AI大模型审核
                  <Sparkles className="w-3 h-3" />
                </button>
                <button
                  onClick={() => setReviewTab('rule')}
                  className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium transition-colors ${
                    reviewTab === 'rule'
                      ? 'text-[#1677FF] border-b-2 border-[#1677FF] bg-blue-50/50'
                      : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <ShieldCheck className="w-4 h-4" />
                  规则审核
                  <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1677FF]/10 text-[#1677FF] text-xs font-semibold">
                    {selected.annotations.length}
                  </span>
                </button>
              </div>

              {/* Tab Content */}
              <div className="p-4">
                {reviewTab === 'ai' ? (
                  /* ---- AI大模型审核 ---- */
                  <div className="space-y-4">
                    {/* Risk Score */}
                    <div className="flex items-center gap-4">
                      <div className={`flex items-center justify-center w-16 h-16 rounded-xl text-white text-xl font-bold ${
                        selected.aiReview.riskScore >= 80 ? 'bg-gradient-to-br from-red-500 to-red-600' :
                        selected.aiReview.riskScore >= 60 ? 'bg-gradient-to-br from-orange-400 to-orange-500' :
                        selected.aiReview.riskScore >= 40 ? 'bg-gradient-to-br from-amber-400 to-amber-500' :
                        'bg-gradient-to-br from-green-400 to-green-500'
                      }`}>
                        {selected.aiReview.riskScore}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className={`text-sm font-semibold ${
                            selected.aiReview.riskScore >= 80 ? 'text-red-600' :
                            selected.aiReview.riskScore >= 60 ? 'text-orange-600' :
                            selected.aiReview.riskScore >= 40 ? 'text-amber-600' : 'text-green-600'
                          }`}>{selected.aiReview.riskLabel}</span>
                          <span className="text-xs text-slate-400">置信度 {selected.aiReview.confidence}%</span>
                        </div>
                        <div className="w-full bg-slate-100 rounded-full h-2">
                          <div className={`h-2 rounded-full transition-all ${
                            selected.aiReview.riskScore >= 80 ? 'bg-red-500' :
                            selected.aiReview.riskScore >= 60 ? 'bg-orange-400' :
                            selected.aiReview.riskScore >= 40 ? 'bg-amber-400' : 'bg-green-400'
                          }`} style={{ width: `${selected.aiReview.riskScore}%` }} />
                        </div>
                        <div className="flex items-center gap-2 mt-1 text-xs text-slate-400">
                          <span>{selected.aiReview.model}</span>
                          <span>·</span>
                          <span>{selected.aiReview.reviewTime}</span>
                        </div>
                      </div>
                    </div>

                    {/* Summary */}
                    <div className="rounded-lg bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 p-3.5">
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-[#1677FF] mb-2">
                        <Brain className="w-3.5 h-3.5" />
                        AI综合分析
                      </div>
                      <p className="text-sm text-slate-700 leading-relaxed">{selected.aiReview.summary}</p>
                    </div>

                    {/* Key Findings */}
                    <div>
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 mb-2">
                        <AlertTriangle className="w-3.5 h-3.5 text-orange-500" />
                        关键发现
                      </div>
                      <div className="space-y-1.5">
                        {selected.aiReview.keyFindings.map((f, i) => (
                          <div key={i} className="flex items-start gap-2 text-sm">
                            <span className={`mt-1 w-1.5 h-1.5 rounded-full shrink-0 ${
                              i === 0 ? 'bg-red-500' : i === 1 ? 'bg-orange-400' : 'bg-amber-400'
                            }`} />
                            <span className="text-slate-600">{f}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Suggestions */}
                    <div>
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 mb-2">
                        <TrendingUp className="w-3.5 h-3.5 text-[#1677FF]" />
                        处置建议
                      </div>
                      <div className="space-y-1.5">
                        {selected.aiReview.suggestions.map((s, i) => (
                          <div key={i} className="flex items-start gap-2 text-sm">
                            <CheckCircle className="w-3.5 h-3.5 mt-0.5 text-[#52C41A] shrink-0" />
                            <span className="text-slate-600">{s}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Disclaimer */}
                    <div className="flex items-start gap-2 rounded-lg bg-amber-50 border border-amber-100 p-3 text-xs text-amber-700">
                      <Info className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                      <span>以上分析由AI大模型自动生成，仅供临床参考，最终诊断请以医师判断为准。</span>
                    </div>
                  </div>
                ) : (
                  /* ---- 规则审核 ---- */
                  <div className="space-y-4">
                    {groupByCategory(selected.annotations).map((group) => {
                      const catColor = getCategoryColor(group.category);
                      return (
                        <div key={group.category} className={`border-l-2 ${catColor.border} pl-3`}>
                          <div className="flex items-center gap-2 mb-2">
                            <span className={`w-2 h-2 rounded-full ${catColor.dot}`} />
                            <span className={`text-sm font-semibold ${catColor.text}`}>{group.category}</span>
                            <span className="text-xs text-slate-400">({group.items.length}条)</span>
                          </div>
                          <div className="space-y-2.5">
                            {group.items.map((ann) => {
                              const matchedRule = findMatchedRule(ann);
                              return (
                                <div key={ann.ruleId} className="rounded-lg border border-slate-100 p-3 bg-slate-50/50">
                                  <div className="flex items-center gap-2 mb-1.5">
                                    <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1677FF] text-white text-xs font-bold">{ann.priority}</span>
                                    <span className={`inline-flex items-center px-1.5 py-0.5 rounded text-xs font-medium border ${riskColor[ann.riskLevel]}`}>{ann.riskLevel}</span>
                                    <span className="text-sm font-medium text-slate-700">{ann.ruleName}</span>
                                    <span className="text-xs text-slate-400 ml-auto">{ann.ruleId}</span>
                                  </div>
                                  <div className="text-sm text-slate-600 leading-relaxed" dangerouslySetInnerHTML={{ __html: ann.message }} />
                                  {matchedRule && (
                                    <div className="mt-1.5 flex items-center gap-1.5 text-xs text-slate-400">
                                      <Zap className="w-3 h-3 flex-shrink-0" />
                                      <span>触发条件: {matchedRule.indicator} {matchedRule.operator} {matchedRule.threshold} {matchedRule.unit}</span>
                                    </div>
                                  )}
                                  {matchedRule && (
                                    <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                                      {matchedRule.referralEnabled && (
                                        <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-xs font-medium bg-green-50 text-[#52C41A] border border-green-200">
                                          <ArrowRightLeft className="w-3 h-3" />转诊
                                        </span>
                                      )}
                                      {matchedRule.wechatPushEnabled && (
                                        <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-xs font-medium bg-blue-50 text-[#1677FF] border border-blue-200">
                                          <Bell className="w-3 h-3" />推送
                                        </span>
                                      )}
                                      <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-xs font-medium bg-slate-100 text-slate-500 border border-slate-200">
                                        <Tag className="w-3 h-3" />{matchedRule.reportType}
                                      </span>
                                    </div>
                                  )}
                                  {ann.referral && (
                                    <div className="mt-2 flex flex-wrap items-center gap-1.5">
                                      <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                                      <span className="text-xs text-slate-400">推荐转诊：</span>
                                      {ann.referral.campuses.map((c) => (
                                        <span key={c} className="px-1.5 py-0.5 rounded bg-blue-50 text-[#1677FF] text-xs border border-blue-100">{c}</span>
                                      ))}
                                      {ann.referral.depts.map((d) => (
                                        <span key={d} className="px-1.5 py-0.5 rounded bg-purple-50 text-purple-600 text-xs border border-purple-100">{d}</span>
                                      ))}
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
