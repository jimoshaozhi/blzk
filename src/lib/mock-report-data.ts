// Mock data for Report Detail Page

// ─── Base types ───────────────────────────────────────────────

export interface TestItem {
  name: string;
  value: string;
  unit: string;
  refRange: string;
  status: 'normal' | 'high' | 'low';
  specimen?: string;
  date?: string;
  institution?: string;
}

export interface DiagnosisItem {
  disease: string;
  type: string;
  indicators: string[];
  modelSource?: string;
}

export interface AffectedSystem {
  category: string;
  count: number;
  diagnoses: DiagnosisItem[];
}

export interface AbnormalItem {
  name: string;
  value: string;
  hint?: string;
}

export interface TestResult {
  specimen: string;
  itemName: string;
  value: string;
  unit: string;
  refRange: string;
  date: string;
  institution?: string;
  status: 'normal' | 'high' | 'low';
}

export interface TrendItem {
  name: string;
  category: string;
  history: { date: string; value: number }[];
}

// ─── New structured types for Step 3/4 ────────────────────────

export interface RocPoint {
  fpr: number;
  tpr: number;
}

export interface ShapFeature {
  name: string;
  value: number; // positive = increases risk, negative = decreases
}

export interface PerformanceMetrics {
  auc: number;
  accuracy: number;
  sensitivity: number;
  specificity: number;
}

export interface DiagnosisModel {
  name: string;
  riskPercent: number;
  diagnosisBasis: string;
  diseaseIntro: string;
  clinicalFeatures: string;
  performanceMetrics: PerformanceMetrics;
  rocPoints: RocPoint[];
  shapFeatures: ShapFeature[];
  riskHistory: { date: string; percent: number }[];
}

export interface HistoricalReport {
  reportId: string;
  testNo: string;
  dateLabel: string;
  testProject?: string;
  specimen?: string;
  institution?: string;
}

export interface HistoryDiagnosis {
  date: string;
  dept: string;
  diagnosis: string;
}

export interface ComprehensiveAnalysis {
  summary: string;
  sections: { title: string; content: string }[];
}

export interface ReportData {
  reportId: string;
  testNo: string;
  reportDate: string;
  patient: {
    name: string;
    age: number;
    gender: string;
    patientId: string;
  };
  historicalReports: HistoricalReport[];
  affectedSystems: AffectedSystem[];
  abnormalItems: AbnormalItem[];
  diagnosisModels: DiagnosisModel[];
  testResults: TestResult[];
  trendItems: TrendItem[];
  historyDiagnoses: HistoryDiagnosis[];
  liangYiSuggestions: string[];
  comprehensiveAnalysis: ComprehensiveAnalysis;
}

// ─── Mock data ────────────────────────────────────────────────

export const mockReportData: ReportData = {
  reportId: '1000003_bcd55cda98de6423aa42ec34bcc87195',
  testNo: '20260109DTS_BeckmLAS_SH364',
  reportDate: '2026年01月09日 12:31:43',
  patient: {
    name: '黎*英',
    age: 40,
    gender: '女',
    patientId: '3AAA940E53C54F96E7182E14E5CCBA25A3D1F9FF4F52D46D8D8A698CE2D11978',
  },

  historicalReports: [
    { reportId: '1000003_bcd55cda98de6423aa42ec34bcc87195', testNo: '20260109DTS_BeckmLAS_SH364', dateLabel: '2026年01月09日 12:31:43', testProject: '无机磷+镁^甲功五项', specimen: '血清', institution: '市中心医院' },
    { reportId: '1000003_aab12ce812fa3421bb11dc24abc12345', testNo: '20260106DTS_BeckmLAS_SH364', dateLabel: '2026年01月06日 09:15:22', testProject: 'CX3生化八项', specimen: '血清', institution: '市中心医院' },
    { reportId: '1000003_cc24de5678ef9012dd33fe46def67890', testNo: '20251229DTS_BeckmLAS_SH364', dateLabel: '2025年12月29日 14:08:37', testProject: '地高辛血清药物浓度测定', specimen: '血清', institution: '市中心医院' },
    { reportId: '1000003_dd35ef6789ab0123ee44ab57efg78901', testNo: '20251228DTS_BeckmLAS_SH364', dateLabel: '2025年12月28日 08:42:11', testProject: 'B型钠尿肽前体', specimen: '血浆', institution: '市中心医院' },
  ],

  affectedSystems: [
    {
      category: '心血管的其它疾患',
      count: 1,
      diagnoses: [
        { disease: '其它类型的心包积液', type: '依据', indicators: ['血清-B型利钠肽前体: 2491.00 pg/mL'] },
      ],
    },
    {
      category: '其它类型的感染',
      count: 3,
      diagnoses: [
        {
          disease: '感染', type: '怀疑为',
          indicators: [
            '血清-C反应蛋白: 0.80↑', '全血-中性粒细胞百分数: 87.3%↑', '全血-淋巴细胞绝对值: 0.60↓',
            '全血-嗜酸性粒细胞绝对值: 0.00↓', '全血-白细胞计数: 6.84', '全血-淋巴细胞百分数: 8.7%↓',
            '血清-白蛋白: 32.5↓', '痰液-一般细菌涂片检查: 阳性',
          ],
        },
        {
          disease: '细菌感染', type: '怀疑为',
          indicators: ['血清-C反应蛋白: 0.80↑', '全血-中性粒细胞百分数: 87.3%↑', '血清-白蛋白: 32.5↓', '痰液-一般细菌涂片检查: 阳性'],
        },
        {
          disease: '尿路感染', type: '怀疑为',
          indicators: ['尿液-尿白细胞: 25↑', '尿液-尿红细胞: 10↑', '尿液-尿蛋白: 阳性(+)', '血清-C反应蛋白: 0.80↑'],
          modelSource: '尿路感染辅助诊断模型',
        },
      ],
    },
    {
      category: '泌尿生殖系统疾病',
      count: 2,
      diagnoses: [
        { disease: '细菌性泌尿道炎症', type: '依据', indicators: ['尿液-尿白细胞: 25 /HPF↑'] },
        { disease: '泌尿系统疾病', type: '依据', indicators: ['尿液-粘液丝: 56 /LP↑', '尿液-尿蛋白: 阳性(+)'] },
      ],
    },
    {
      category: '血液及造血和涉及免疫机制的某些疾患',
      count: 4,
      diagnoses: [
        { disease: '嗜碱性粒细胞减少', type: '依据', indicators: ['全血-嗜碱性粒细胞绝对值: 0.01'] },
        { disease: '红细胞计数减少', type: '依据', indicators: ['全血-红细胞计数: 3.35↓'] },
        { disease: '血红蛋白降低', type: '依据', indicators: ['全血-血红蛋白: 99 g/L↓'] },
        { disease: '贫血', type: '依据', indicators: ['全血-血红蛋白: 99↓', '全血-红细胞比容: 0.30↓', '动脉血-血红蛋白浓度（测定）: 112↓'] },
      ],
    },
    {
      category: '肝及其相关的其它疾病',
      count: 1,
      diagnoses: [
        { disease: '肝相关疾病', type: '依据', indicators: ['血清-白蛋白: 32.5 g/L↓'] },
      ],
    },
    {
      category: '呼吸道的其它感染性疾病',
      count: 1,
      diagnoses: [
        { disease: '呼吸道感染', type: '依据', indicators: ['痰液-一般细菌涂片检查: 阳性', '血清-C反应蛋白: 0.80↑'] },
      ],
    },
    {
      category: '内分泌、营养和代谢疾病',
      count: 2,
      diagnoses: [
        { disease: '甲状腺功能亢进症', type: '依据', indicators: ['血清-游离甲状腺素: 18.72 pmol/L↑'] },
        { disease: '营养不良/低蛋白血症', type: '依据', indicators: ['血清-白蛋白: 32.5 g/L↓'] },
      ],
    },
    {
      category: '症状、体征和临床与实验室异常所见',
      count: 1,
      diagnoses: [
        { disease: '实验室检查异常', type: '依据', indicators: ['全血-红细胞体积分布宽度变异系数: 15.0%↑', '尿液-抗坏血酸: 1+'] },
      ],
    },
  ],

  abnormalItems: [
    { name: '血清-B型利钠肽前体', value: '2491.00 pg/mL', hint: '显著升高，提示心功能异常' },
    { name: '全血-中性粒细胞百分数', value: '87.3%', hint: '参考: 40.0-75.0%，显著升高' },
    { name: '血清-C反应蛋白', value: '0.80 mg/dL', hint: '参考: 0.00-0.60，感染指标' },
    { name: '全血-血红蛋白', value: '99 g/L', hint: '参考: 115-150，轻度贫血' },
    { name: '血清-游离甲状腺素', value: '18.72 pmol/L', hint: '参考: 7.98-16.02，偏高' },
    { name: '尿液-尿白细胞', value: '25 /HPF', hint: '参考: 0-5，提示泌尿系感染' },
  ],

  // ─── 多个 AI 诊断模型（结构化） ─────────────────────────────

  diagnosisModels: [
    {
      name: '感染辅助诊断模型',
      riskPercent: 83,
      diagnosisBasis: '根据患者的检验指标综合分析，包括C反应蛋白升高（0.80 mg/dL）、中性粒细胞比例显著升高（87.3%）、淋巴细胞绝对值明显降低（0.60×10⁹/L）、嗜酸性粒细胞缺如等，高度提示存在感染状态。',
      diseaseIntro: '感染是指细菌、病毒、真菌等病原体侵入人体后，在体内生长繁殖并引起的一系列临床症状和病理生理反应。感染可分为局部感染和全身性感染，严重者可发展为脓毒症。',
      clinicalFeatures: '发热（体温>38℃）、寒战、头痛、肌肉酸痛、乏力等。严重者可出现意识障碍、呼吸急促、血压下降等脓毒症表现。实验室检查可见白细胞计数升高或降低、中性粒细胞比例升高、CRP升高、PCT升高等。',
      performanceMetrics: { auc: 0.92, accuracy: 0.87, sensitivity: 0.85, specificity: 0.88 },
      rocPoints: [
        { fpr: 0, tpr: 0 }, { fpr: 0.02, tpr: 0.35 }, { fpr: 0.05, tpr: 0.55 },
        { fpr: 0.08, tpr: 0.68 }, { fpr: 0.12, tpr: 0.76 }, { fpr: 0.18, tpr: 0.82 },
        { fpr: 0.25, tpr: 0.87 }, { fpr: 0.35, tpr: 0.91 }, { fpr: 0.50, tpr: 0.95 },
        { fpr: 0.70, tpr: 0.97 }, { fpr: 1.0, tpr: 1.0 },
      ],
      shapFeatures: [
        { name: 'C反应蛋白', value: 0.45 },
        { name: '中性粒细胞百分数', value: 0.32 },
        { name: '白细胞计数', value: 0.18 },
        { name: '淋巴细胞绝对值', value: -0.15 },
        { name: '一般细菌涂片检查', value: 0.12 },
        { name: '嗜酸性粒细胞百分数', value: -0.08 },
      ],
      riskHistory: [
        { date: '2025/12/28', percent: 65 },
        { date: '2025/12/29', percent: 72 },
        { date: '2026/01/01', percent: 70 },
        { date: '2026/01/03', percent: 75 },
        { date: '2026/01/06', percent: 78 },
        { date: '2026/01/09', percent: 83 },
      ],
    },
    {
      name: '细菌感染辅助诊断模型',
      riskPercent: 71,
      diagnosisBasis: '结合C反应蛋白升高、中性粒细胞百分数显著升高（87.3%）、痰培养阳性（G+球菌）、白蛋白降低（32.5 g/L）等指标，提示细菌感染可能性较大。',
      diseaseIntro: '细菌感染是由致病菌侵入机体引起的感染性疾病。常见致病菌包括金黄色葡萄球菌、大肠杆菌、肺炎链球菌等。确诊需结合细菌培养及药敏结果。',
      clinicalFeatures: '发热、局部红肿热痛、脓性分泌物、白细胞升高伴核左移。不同部位感染有各自特征：肺部感染表现为咳嗽咳痰、呼吸困难；泌尿系感染表现为尿频尿急尿痛等。',
      performanceMetrics: { auc: 0.89, accuracy: 0.84, sensitivity: 0.82, specificity: 0.86 },
      rocPoints: [
        { fpr: 0, tpr: 0 }, { fpr: 0.03, tpr: 0.30 }, { fpr: 0.07, tpr: 0.50 },
        { fpr: 0.12, tpr: 0.65 }, { fpr: 0.18, tpr: 0.74 }, { fpr: 0.25, tpr: 0.80 },
        { fpr: 0.35, tpr: 0.86 }, { fpr: 0.50, tpr: 0.92 }, { fpr: 0.70, tpr: 0.96 },
        { fpr: 1.0, tpr: 1.0 },
      ],
      shapFeatures: [
        { name: '一般细菌涂片检查', value: 0.52 },
        { name: 'C反应蛋白', value: 0.38 },
        { name: '中性粒细胞百分数', value: 0.28 },
        { name: '白蛋白', value: -0.20 },
        { name: '白细胞计数', value: 0.15 },
        { name: '淋巴细胞绝对值', value: -0.10 },
      ],
      riskHistory: [
        { date: '2025/12/28', percent: 45 },
        { date: '2025/12/29', percent: 58 },
        { date: '2026/01/01', percent: 55 },
        { date: '2026/01/06', percent: 65 },
        { date: '2026/01/09', percent: 71 },
      ],
    },
    {
      name: '尿路感染辅助诊断模型',
      riskPercent: 62,
      diagnosisBasis: '尿白细胞25/HPF显著升高、尿蛋白阳性(+)、尿红细胞10/HPF升高，结合C反应蛋白0.80 mg/dL升高及中性粒细胞百分数87.3%升高，提示存在尿路感染可能。',
      diseaseIntro: '尿路感染（UTI）是指病原微生物侵犯尿路黏膜或组织引起的炎症。分为上尿路感染（肾盂肾炎）和下尿路感染（膀胱炎、尿道炎）。女性发病率显著高于男性。',
      clinicalFeatures: '尿频、尿急、尿痛为典型三联征。上尿路感染可伴发热、腰痛、肾区叩击痛。尿液检查可见白细胞、细菌、亚硝酸盐阳性。重症者可出现脓毒症。',
      performanceMetrics: { auc: 0.88, accuracy: 0.83, sensitivity: 0.80, specificity: 0.85 },
      rocPoints: [
        { fpr: 0, tpr: 0 }, { fpr: 0.04, tpr: 0.28 }, { fpr: 0.08, tpr: 0.48 },
        { fpr: 0.15, tpr: 0.62 }, { fpr: 0.22, tpr: 0.72 }, { fpr: 0.30, tpr: 0.80 },
        { fpr: 0.42, tpr: 0.87 }, { fpr: 0.55, tpr: 0.92 }, { fpr: 0.75, tpr: 0.96 },
        { fpr: 1.0, tpr: 1.0 },
      ],
      shapFeatures: [
        { name: '尿白细胞', value: 0.48 },
        { name: '尿蛋白', value: 0.30 },
        { name: '尿红细胞', value: 0.22 },
        { name: 'C反应蛋白', value: 0.18 },
        { name: '中性粒细胞百分数', value: 0.12 },
        { name: '粘液丝', value: 0.08 },
      ],
      riskHistory: [
        { date: '2025/12/28', percent: 30 },
        { date: '2025/12/29', percent: 42 },
        { date: '2026/01/01', percent: 48 },
        { date: '2026/01/06', percent: 55 },
        { date: '2026/01/09', percent: 62 },
      ],
    },
    {
      name: '贫血辅助诊断模型',
      riskPercent: 38,
      diagnosisBasis: '血红蛋白99 g/L（低于115 g/L下限）、红细胞计数3.35×10¹²/L偏低、红细胞比容0.30 L/L偏低，MCV 88.8 fL正常，提示正细胞性贫血。',
      diseaseIntro: '贫血是指单位体积外周血中血红蛋白浓度、红细胞计数低于正常值下限的临床综合征。按红细胞形态可分为大细胞性、正细胞性和小细胞低色素性贫血。',
      clinicalFeatures: '乏力、头晕、面色苍白、心悸、气短。严重贫血可出现心脏扩大、充血性心力衰竭。慢性贫血患者可有皮肤粗糙、毛发干枯、指甲变平或反甲等表现。',
      performanceMetrics: { auc: 0.95, accuracy: 0.91, sensitivity: 0.93, specificity: 0.90 },
      rocPoints: [
        { fpr: 0, tpr: 0 }, { fpr: 0.01, tpr: 0.45 }, { fpr: 0.03, tpr: 0.65 },
        { fpr: 0.05, tpr: 0.78 }, { fpr: 0.08, tpr: 0.85 }, { fpr: 0.12, tpr: 0.90 },
        { fpr: 0.20, tpr: 0.94 }, { fpr: 0.35, tpr: 0.97 }, { fpr: 0.55, tpr: 0.99 },
        { fpr: 1.0, tpr: 1.0 },
      ],
      shapFeatures: [
        { name: '血红蛋白', value: 0.55 },
        { name: '红细胞计数', value: 0.35 },
        { name: '红细胞比容', value: 0.28 },
        { name: '平均红细胞体积', value: -0.08 },
        { name: '平均红细胞血红蛋白浓度', value: -0.05 },
        { name: '网织红细胞计数', value: 0.10 },
      ],
      riskHistory: [
        { date: '2025/12/28', percent: 25 },
        { date: '2025/12/29', percent: 28 },
        { date: '2026/01/01', percent: 30 },
        { date: '2026/01/06', percent: 35 },
        { date: '2026/01/09', percent: 38 },
      ],
    },
  ],

  testResults: [
    { specimen: '全血', itemName: '嗜碱性粒细胞绝对值', value: '0.01', unit: '10^9/L', refRange: '0.00--0.06', date: '2026/01/06', status: 'normal' },
    { specimen: '全血', itemName: '平均红细胞体积', value: '88.8', unit: 'fL', refRange: '82.0--100.0', date: '2026/01/06', status: 'normal' },
    { specimen: '全血', itemName: '嗜酸性粒细胞绝对值', value: '0.00', unit: '10^9/L', refRange: '0.02--0.52', date: '2026/01/06', status: 'low' },
    { specimen: '全血', itemName: '嗜酸性粒细胞百分数', value: '0.0', unit: '%', refRange: '0.4--8.0', date: '2026/01/06', status: 'low' },
    { specimen: '血清', itemName: 'C反应蛋白', value: '0.80', unit: 'mg/dL', refRange: '0.00--0.60', date: '2026/01/09', status: 'high' },
    { specimen: '全血', itemName: '淋巴细胞绝对值', value: '0.60', unit: '10^9/L', refRange: '1.10--3.20', date: '2026/01/06', status: 'low' },
    { specimen: '血清', itemName: '游离甲状腺素', value: '18.72', unit: 'pmol/L', refRange: '7.98--16.02', date: '2026/01/09', status: 'high' },
    { specimen: '全血', itemName: '红细胞体积分布宽度变异系数', value: '15.0', unit: '%', refRange: '11.9--14.5', date: '2026/01/06', status: 'high' },
    { specimen: '全血', itemName: '血小板压积', value: '0.24', unit: '%', refRange: '0.11--0.28', date: '2026/01/06', status: 'normal' },
    { specimen: '全血', itemName: '平均血小板体积', value: '11.2', unit: 'fL', refRange: '9.0--13.0', date: '2026/01/06', status: 'normal' },
    { specimen: '全血', itemName: '血小板计数', value: '215', unit: '10^9/L', refRange: '125--350', date: '2026/01/06', status: 'normal' },
    { specimen: '全血', itemName: '平均红细胞血红蛋白浓度', value: '332', unit: 'g/L', refRange: '316--354', date: '2026/01/06', status: 'normal' },
    { specimen: '全血', itemName: '大血小板百分比', value: '34.0', unit: '%', refRange: '13.0--43.0', date: '2026/01/06', status: 'normal' },
    { specimen: '全血', itemName: '血红蛋白', value: '99', unit: 'g/L', refRange: '115--150', date: '2026/01/06', status: 'low' },
    { specimen: '动脉血', itemName: '血红蛋白浓度（测定）', value: '112', unit: 'g/L', refRange: '135--175', date: '2025/12/28', status: 'low' },
    { specimen: '全血', itemName: '中性粒细胞绝对值', value: '5.96', unit: '10^9/L', refRange: '1.80--6.30', date: '2026/01/06', status: 'normal' },
    { specimen: '全血', itemName: '白细胞计数', value: '6.84', unit: '10^9/L', refRange: '3.50--9.50', date: '2026/01/06', status: 'normal' },
    { specimen: '全血', itemName: '淋巴细胞百分数', value: '8.7', unit: '%', refRange: '20.0--50.0', date: '2026/01/06', status: 'low' },
    { specimen: '全血', itemName: '中性粒细胞百分数', value: '87.3', unit: '%', refRange: '40.0--75.0', date: '2026/01/06', status: 'high' },
    { specimen: '全血', itemName: '单核细胞绝对值', value: '0.27', unit: '10^9/L', refRange: '0.10--0.60', date: '2026/01/06', status: 'normal' },
    { specimen: '全血', itemName: '红细胞比容', value: '0.30', unit: 'L/L', refRange: '0.35--0.45', date: '2026/01/06', status: 'low' },
    { specimen: '全血', itemName: '红细胞计数', value: '3.35', unit: '10^12/L', refRange: '3.80--5.10', date: '2026/01/06', status: 'low' },
    { specimen: '全血', itemName: '嗜碱细胞百分数', value: '0.1', unit: '%', refRange: '0.0--1.0', date: '2026/01/06', status: 'normal' },
    { specimen: '全血', itemName: '网织红细胞计数', value: '0.8', unit: '%', refRange: '0.5--1.5', date: '2026/01/06', status: 'normal' },
    { specimen: '血清', itemName: '白蛋白', value: '32.5', unit: 'g/L', refRange: '40.0--55.0', date: '2026/01/09', status: 'low' },
    { specimen: '血清', itemName: 'B型利钠肽前体', value: '2491.00', unit: 'pg/mL', refRange: '0--125', date: '2026/01/09', status: 'high' },
    { specimen: '血清', itemName: '肌酸激酶', value: '36.2', unit: 'U/L', refRange: '25--200', date: '2026/01/09', status: 'normal' },
    { specimen: '尿液', itemName: '尿蛋白', value: '阳性(+)', unit: '', refRange: '阴性', date: '2026/01/09', status: 'high' },
    { specimen: '尿液', itemName: '尿白细胞', value: '25', unit: '/HPF', refRange: '0--5', date: '2026/01/09', status: 'high' },
    { specimen: '尿液', itemName: '尿红细胞', value: '10', unit: '/HPF', refRange: '0--3', date: '2026/01/09', status: 'high' },
    { specimen: '尿液', itemName: '抗坏血酸', value: '1+', unit: '', refRange: '阴性', date: '2026/01/09', status: 'high' },
    { specimen: '尿液', itemName: '粘液丝', value: '56', unit: '/LP', refRange: '0--5', date: '2026/01/09', status: 'high' },
    { specimen: '痰液', itemName: '一般细菌涂片检查', value: '阳性(G+球菌)', unit: '', refRange: '阴性', date: '2026/01/09', status: 'high' },
    { specimen: '粪便', itemName: '真菌涂片检查', value: '阴性', unit: '', refRange: '阴性', date: '2025/12/30', status: 'normal' },
  ],

  trendItems: [
    {
      name: 'C反应蛋白', category: 'C反应蛋白',
      history: [
        { date: '2025/12/20', value: 0.1 }, { date: '2025/12/22', value: 0.15 },
        { date: '2025/12/24', value: 0.25 }, { date: '2025/12/26', value: 0.4 },
        { date: '2025/12/28', value: 0.55 }, { date: '2025/12/30', value: 0.65 },
        { date: '2026/01/02', value: 0.72 }, { date: '2026/01/04', value: 0.78 },
        { date: '2026/01/06', value: 0.75 }, { date: '2026/01/09', value: 0.8 },
      ],
    },
    {
      name: '白细胞计数', category: '白细胞计数',
      history: [
        { date: '2025/12/20', value: 5.2 }, { date: '2025/12/22', value: 5.5 },
        { date: '2025/12/24', value: 5.8 }, { date: '2025/12/26', value: 6.1 },
        { date: '2025/12/28', value: 6.5 }, { date: '2025/12/30', value: 6.7 },
        { date: '2026/01/02', value: 6.9 }, { date: '2026/01/04', value: 7.1 },
        { date: '2026/01/06', value: 6.84 }, { date: '2026/01/09', value: 6.9 },
      ],
    },
    {
      name: '中性粒细胞百分数', category: '中性粒细胞百分数',
      history: [
        { date: '2025/12/20', value: 52.5 }, { date: '2025/12/22', value: 55.8 },
        { date: '2025/12/24', value: 60.2 }, { date: '2025/12/26', value: 65.5 },
        { date: '2025/12/28', value: 70.8 }, { date: '2025/12/30', value: 75.2 },
        { date: '2026/01/02', value: 79.5 }, { date: '2026/01/04', value: 82.8 },
        { date: '2026/01/06', value: 85.2 }, { date: '2026/01/09', value: 87.3 },
      ],
    },
    {
      name: '血红蛋白', category: '血红蛋白',
      history: [
        { date: '2025/12/20', value: 128 }, { date: '2025/12/22', value: 125 },
        { date: '2025/12/24', value: 122 }, { date: '2025/12/26', value: 118 },
        { date: '2025/12/28', value: 115 }, { date: '2025/12/30', value: 112 },
        { date: '2026/01/02', value: 108 }, { date: '2026/01/04', value: 105 },
        { date: '2026/01/06', value: 102 }, { date: '2026/01/09', value: 99 },
      ],
    },
    {
      name: '游离甲状腺素', category: '游离甲状腺素',
      history: [
        { date: '2025/12/20', value: 10.2 }, { date: '2025/12/24', value: 11.5 },
        { date: '2025/12/28', value: 12.8 }, { date: '2026/01/01', value: 14.2 },
        { date: '2026/01/04', value: 15.8 }, { date: '2026/01/07', value: 17.2 },
        { date: '2026/01/09', value: 18.72 },
      ],
    },
    {
      name: 'B型利钠肽前体', category: 'B型利钠肽前体',
      history: [
        { date: '2025/12/20', value: 180 }, { date: '2025/12/24', value: 320 },
        { date: '2025/12/28', value: 580 }, { date: '2026/01/01', value: 950 },
        { date: '2026/01/04', value: 1500 }, { date: '2026/01/07', value: 2100 },
        { date: '2026/01/09', value: 2491 },
      ],
    },
    {
      name: '尿白细胞', category: '尿白细胞',
      history: [
        { date: '2025/12/20', value: 2 }, { date: '2025/12/24', value: 5 },
        { date: '2025/12/28', value: 8 }, { date: '2026/01/01', value: 12 },
        { date: '2026/01/04', value: 18 }, { date: '2026/01/07', value: 22 },
        { date: '2026/01/09', value: 25 },
      ],
    },
  ],

  // ─── 弹窗数据（Step 5 使用） ────────────────────────────────

  historyDiagnoses: [
    { date: '2026/01/09', dept: '呼吸与危重症医学科', diagnosis: '肺部感染' },
    { date: '2026/01/06', dept: '呼吸与危重症医学科', diagnosis: '社区获得性肺炎' },
    { date: '2025/12/29', dept: '急诊内科', diagnosis: '发热原因待查' },
    { date: '2025/12/28', dept: '急诊内科', diagnosis: '呼吸道感染' },
    { date: '2025/12/15', dept: '肾内科', diagnosis: '泌尿系感染' },
    { date: '2025/11/20', dept: '血液内科', diagnosis: '贫血原因待查' },
  ],

  liangYiSuggestions: [
    '请帮我解读这份检验报告的关键异常指标',
    '目前的感染指标提示什么？需要进一步做哪些检查？',
    '患者贫血程度如何？可能的原因有哪些？',
    '中性粒细胞比例这么高，说明什么问题？',
  ],

  comprehensiveAnalysis: {
    summary: '该患者多项检验指标异常，综合分析提示：存在感染状态（细菌感染可能性大，痰培养阳性）、泌尿系感染（尿白细胞25/HPF）、贫血（血红蛋白99 g/L）、甲状腺功能异常（FT4 18.72）、心功能异常（NT-proBNP 2491）。建议结合临床进一步明确。',
    sections: [
      {
        title: '感染相关',
        content: 'C反应蛋白升高（0.80 mg/dL），中性粒细胞比例显著升高（87.3%），淋巴细胞绝对值降低（0.60×10⁹/L），嗜酸性粒细胞缺如（0.00）。痰培养阳性（G+球菌），尿白细胞25/HPF。上述指标综合提示细菌感染可能性大，建议完善降钙素原（PCT）、血培养等检查。',
      },
      {
        title: '血液系统',
        content: '血红蛋白99 g/L（女性正常下限115 g/L），红细胞计数3.35×10¹²/L偏低，红细胞比容0.30偏低。MCV 88.8 fL在正常范围内，提示正细胞性贫血。RDW-CV 15.0%轻度升高。白蛋白32.5 g/L降低。建议查铁蛋白、叶酸、维生素B12以明确贫血类型。',
      },
      {
        title: '甲状腺功能',
        content: '游离甲状腺素 18.72 pmol/L 高于参考上限（16.02 pmol/L），需结合TSH、FT3等指标综合评估是否存在甲状腺功能亢进或亚临床甲亢。建议内分泌科会诊。',
      },
      {
        title: '心功能',
        content: 'B型利钠肽前体 2491.00 pg/mL 显著升高（正常<125），提示心功能异常，可能存在心力衰竭或心包积液。建议完善心脏超声检查，评估心脏结构和功能。',
      },
    ],
  },
};

// ─── 多日期报告数据（展示疾病趋势变化） ─────────────────────────

// 各日期的关键指标变化（体现从入院到最新的病情演变）
const dateVariants: Record<number, {
  crp: string; neut: string; lymph: string; hgb: string; ft4: string; bnp: string; alb: string;
  riskInfection: number; riskBacteria: number; riskUti: number; riskAnemia: number;
}> = {
  0: { crp: '0.80', neut: '87.3', lymph: '0.60', hgb: '99', ft4: '18.72', bnp: '2491.00', alb: '32.5', riskInfection: 83, riskBacteria: 71, riskUti: 62, riskAnemia: 38 },
  1: { crp: '0.65', neut: '82.1', lymph: '0.85', hgb: '102', ft4: '16.80', bnp: '1850.00', alb: '34.2', riskInfection: 78, riskBacteria: 65, riskUti: 55, riskAnemia: 35 },
  2: { crp: '0.50', neut: '75.8', lymph: '1.05', hgb: '105', ft4: '14.50', bnp: '1200.00', alb: '36.8', riskInfection: 70, riskBacteria: 55, riskUti: 48, riskAnemia: 30 },
  3: { crp: '0.30', neut: '68.5', lymph: '1.40', hgb: '112', ft4: '13.20', bnp: '890.00', alb: '38.5', riskInfection: 55, riskBacteria: 40, riskUti: 30, riskAnemia: 25 },
};

export function getReportByDateIndex(index: number): ReportData {
  if (index === 0) return mockReportData;
  const v = dateVariants[index] || dateVariants[0];
  const report = mockReportData.historicalReports[index] || mockReportData.historicalReports[0];

  return {
    ...mockReportData,
    reportDate: report.dateLabel,
    testResults: mockReportData.testResults.map((t) => {
      if (t.itemName === 'C反应蛋白') return { ...t, value: v.crp, status: parseFloat(v.crp) > 0.6 ? 'high' as const : 'normal' as const };
      if (t.itemName === '中性粒细胞百分数') return { ...t, value: v.neut, status: parseFloat(v.neut) > 75 ? 'high' as const : 'normal' as const };
      if (t.itemName === '淋巴细胞绝对值') return { ...t, value: v.lymph, status: parseFloat(v.lymph) < 1.1 ? 'low' as const : 'normal' as const };
      if (t.itemName === '血红蛋白') return { ...t, value: v.hgb, status: parseInt(v.hgb) < 115 ? 'low' as const : 'normal' as const };
      if (t.itemName === '游离甲状腺素') return { ...t, value: v.ft4, status: parseFloat(v.ft4) > 16.02 ? 'high' as const : 'normal' as const };
      if (t.itemName === 'B型利钠肽前体') return { ...t, value: v.bnp, status: parseFloat(v.bnp) > 125 ? 'high' as const : 'normal' as const };
      if (t.itemName === '白蛋白') return { ...t, value: v.alb, status: parseFloat(v.alb) < 40 ? 'low' as const : 'normal' as const };
      return t;
    }),
    abnormalItems: [
      { name: '血清-B型利钠肽前体', value: `${v.bnp} pg/mL`, hint: '显著升高，提示心功能异常' },
      { name: '全血-中性粒细胞百分数', value: `${v.neut}%`, hint: `参考: 40.0-75.0%${parseFloat(v.neut) > 75 ? '，升高' : ''}` },
      { name: '血清-C反应蛋白', value: `${v.crp} mg/dL`, hint: `参考: 0.00-0.60${parseFloat(v.crp) > 0.6 ? '，感染指标' : ''}` },
      { name: '全血-血红蛋白', value: `${v.hgb} g/L`, hint: `参考: 115-150${parseInt(v.hgb) < 115 ? '，贫血' : ''}` },
      { name: '血清-游离甲状腺素', value: `${v.ft4} pmol/L`, hint: `参考: 7.98-16.02${parseFloat(v.ft4) > 16.02 ? '，偏高' : ''}` },
      { name: '血清-白蛋白', value: `${v.alb} g/L`, hint: `参考: 40.0-55.0${parseFloat(v.alb) < 40 ? '，偏低' : ''}` },
    ],
    diagnosisModels: mockReportData.diagnosisModels.map((m) => {
      let riskPercent = m.riskPercent;
      if (m.name.includes('感染辅助') && !m.name.includes('细菌') && !m.name.includes('尿路')) riskPercent = v.riskInfection;
      if (m.name.includes('细菌')) riskPercent = v.riskBacteria;
      if (m.name.includes('尿路')) riskPercent = v.riskUti;
      if (m.name.includes('贫血')) riskPercent = v.riskAnemia;
      return { ...m, riskPercent };
    }),
  };
}


export interface KnowledgeEntry {
  type: '疾病' | '检验';
  name: string;
  specimen?: string;
  code?: string;
  description: string;
}

export const knowledgeEntries: KnowledgeEntry[] = [
  { type: '疾病', name: '感染', code: 'ICD-A49', description: '病原微生物侵入机体后在体内生长繁殖引起的病理过程。常见病原体包括细菌、病毒、真菌等。' },
  { type: '疾病', name: '细菌感染', code: 'ICD-A49.9', description: '由致病菌引起的感染性疾病。诊断需结合临床表现、实验室检查（白细胞、CRP、PCT等）和病原学检查。' },
  { type: '疾病', name: '尿路感染', code: 'ICD-N39.0', description: '病原微生物侵犯尿路黏膜或组织引起的炎症。女性发病率高。典型表现为尿频、尿急、尿痛。' },
  { type: '疾病', name: '贫血', code: 'ICD-D64.9', description: '外周血中血红蛋白浓度低于正常值下限。按形态学分为大细胞性、正细胞性和小细胞低色素性贫血。' },
  { type: '疾病', name: '甲状腺功能亢进症', code: 'ICD-E05', description: '甲状腺激素分泌过多导致的高代谢综合征。表现为心悸、多汗、体重减轻、手颤等。' },
  { type: '检验', name: 'C反应蛋白', specimen: '血清', code: 'CRP', description: '急性时相反应蛋白，感染、炎症、组织损伤时升高。细菌感染时升高明显，病毒感染时轻度升高或不升高。' },
  { type: '检验', name: '白细胞计数', specimen: '全血', code: 'WBC', description: '外周血中白细胞的总数。升高提示感染、炎症等；降低见于病毒感染、骨髓抑制等。' },
  { type: '检验', name: '中性粒细胞百分数', specimen: '全血', code: 'NEUT%', description: '中性粒细胞占白细胞总数的百分比。升高见于细菌感染、急性炎症；降低见于病毒感染、某些药物反应。' },
  { type: '检验', name: '血红蛋白', specimen: '全血', code: 'HGB', description: '红细胞中携带氧的蛋白质。降低提示贫血。成年女性正常范围115-150 g/L。' },
  { type: '检验', name: '游离甲状腺素', specimen: '血清', code: 'FT4', description: '反映甲状腺功能的重要指标。升高见于甲亢、亚临床甲亢；降低见于甲减。' },
  { type: '检验', name: 'B型利钠肽前体', specimen: '血清', code: 'NT-proBNP', description: '心衰标志物。显著升高提示心力衰竭。可用于心衰的诊断、严重程度评估和预后判断。' },
  { type: '检验', name: '嗜酸性粒细胞', specimen: '全血', code: 'EOS', description: '参与过敏反应和寄生虫感染的白细胞。升高见于过敏性疾病、寄生虫感染；降低见于严重感染、应激。' },
];

// ─── 专科 tab 数据 ────────────────────────────────────────────

export interface SpecialtyTabData {
  id: string;
  name: string;
  description: string;
  triggered: boolean;
  triggerReason?: string;
  relevantIndicators: { name: string; value: string; status: 'normal' | 'high' | 'low' }[];
  introduction: string;
}

export const specialtyTabsData: Record<string, SpecialtyTabData> = {
  grace: {
    id: 'grace', name: 'Grace评分', description: '急性冠脉综合征风险评估工具',
    triggered: false, introduction: 'GRACE评分系统用于评估急性冠脉综合征（ACS）患者的院内死亡率和远期预后。评分依据年龄、心率、收缩压、肌酐、心功能Killip分级、入院时心脏骤停、ST段改变和心肌标志物升高等8项指标。',
    relevantIndicators: [],
  },
  adrenal: {
    id: 'adrenal', name: '肾上腺皮质', description: '老年肾上腺皮质功能评估',
    triggered: false, introduction: '肾上腺皮质功能评估用于检测肾上腺分泌皮质醇和醛固酮的能力。适用于可疑肾上腺功能不全（乏力、低血压、低钠高钾）或皮质醇增多症（向心性肥胖、高血压、高血糖）的患者。',
    relevantIndicators: [],
  },
  bloodgas: {
    id: 'bloodgas', name: '血气分析', description: '酸碱平衡与气体交换分析',
    triggered: true, triggerReason: '动脉血气检查异常',
    introduction: '血气分析用于评估机体的酸碱平衡状态和肺部气体交换功能。通过测定动脉血中pH、PaO₂、PaCO₂、HCO₃⁻、BE等指标，判断呼吸功能和代谢状态。',
    relevantIndicators: [
      { name: '血红蛋白浓度(动脉)', value: '112 g/L', status: 'low' },
    ],
  },
  ckd: {
    id: 'ckd', name: 'CKD分期', description: '慢性肾脏病分期评估',
    triggered: false, introduction: '慢性肾脏病（CKD）分期基于肾小球滤过率（GFR）和肾脏损伤标志。CKD分为G1-G5共5期，G1期GFR≥90但有肾损伤证据，G5期GFR<15需透析或移植。白蛋白尿分级(A1-A3)是重要的预后指标。',
    relevantIndicators: [],
  },
  gastric: {
    id: 'gastric', name: '胃功能综合分析', description: '胃泌素+幽门螺杆菌联合检测分析',
    triggered: false, introduction: '胃功能综合分析通过血清胃蛋白酶原I(PGI)、胃蛋白酶原II(PGII)、PGI/PGII比值和胃泌素-17(G-17)等指标，结合幽门螺杆菌抗体检测，对胃黏膜功能状态进行无创评估。',
    relevantIndicators: [],
  },
  light: {
    id: 'light', name: 'Light鉴别', description: '胸腔积液渗出液/漏出液鉴别',
    triggered: false, introduction: 'Light标准用于鉴别胸腔积液的性质。满足以下任一条件即为渗出液：胸水蛋白/血清蛋白>0.5、胸水LDH/血清LDH>0.6、胸水LDH>血清LDH正常上限的2/3。',
    relevantIndicators: [],
  },
  'thyroid-med': {
    id: 'thyroid-med', name: '甲状腺用药随访', description: '甲状腺疾病用药后随访评估',
    triggered: true, triggerReason: 'FT4升高',
    introduction: '甲状腺用药随访用于监测甲状腺疾病治疗效果。抗甲亢药物治疗中需定期监测FT3、FT4、TSH及肝功能、血常规。甲减替代治疗需监测TSH维持在目标范围。',
    relevantIndicators: [
      { name: '游离甲状腺素', value: '18.72 pmol/L', status: 'high' },
    ],
  },
  aldosterone: {
    id: 'aldosterone', name: '原发性醛固酮', description: '内分泌性高血压筛查',
    triggered: false, introduction: '原发性醛固酮增多症（PA）是继发性高血压的常见原因。筛查指标为醛固酮/肾素比值（ARR）。确诊需行盐水负荷试验或卡托普利试验。',
    relevantIndicators: [],
  },
  covid: {
    id: 'covid', name: '新冠分型诊治辅助', description: 'COVID-19病情分型与治疗建议',
    triggered: false, introduction: '新冠病毒感染分为轻型、普通型、重型和危重型。分型依据包括临床症状、影像学表现、血氧饱和度和炎症指标等。重型预警指标包括淋巴细胞进行性下降、CRP/IL-6升高等。',
    relevantIndicators: [],
  },
  'thyroid-func': {
    id: 'thyroid-func', name: '甲状腺功能辅助', description: '甲状腺功能综合评估',
    triggered: true, triggerReason: 'FT4超出参考范围',
    introduction: '甲状腺功能辅助诊断整合TSH、FT3、FT4、TPOAb、TGAb等指标，辅助诊断甲亢、甲减、亚临床甲状腺疾病和自身免疫性甲状腺炎。',
    relevantIndicators: [
      { name: '游离甲状腺素', value: '18.72 pmol/L', status: 'high' },
    ],
  },
};

// ─── Tab / module 定义 ────────────────────────────────────────

export const auxiliaryModules = [
  { id: 'gastric', name: '胃功能综合分析', desc: '胃泌素+幽门螺杆菌检验' },
  { id: 'light', name: 'Light鉴别', desc: '胸水渗出液/漏出液鉴别' },
  { id: 'thyroid-med', name: '甲状腺用药随访', desc: '甲乳外科联合用药随访' },
  { id: 'aldosterone', name: '原发性醛固酮', desc: '内分泌性高血压筛查' },
  { id: 'covid', name: '新冠分型诊治辅助', desc: 'COVID-19病情评估' },
  { id: 'thyroid-func', name: '甲状腺功能辅助', desc: '甲亢/甲减诊断支持' },
];

export const quickAssessments = [
  { id: 'grace', name: 'Grace评分', desc: '冠心病风险评估' },
  { id: 'adrenal', name: '肾上腺皮质', desc: '老年肾上腺皮质功能' },
  { id: 'blood-gas', name: '血气分析', desc: '酸碱平衡分析' },
  { id: 'ckd', name: 'CKD分期', desc: '慢性肾脏病分期' },
];
