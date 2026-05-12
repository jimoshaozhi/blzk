// Mock数据用于医生工作站

export interface Patient {
  patient_id: string;
  patient_name: string;
  gender: '男' | '女' | '未知';
  age: number;
  phone: string;
  id_card: string;
  department: string;
  ward?: string;
  bed_no?: string;
  visit_type: '门诊' | '急诊' | '住院';
  visit_date: string;
  visit_status: '待接诊' | '已接诊' | '已归档';
  preconsultation_status: '未完成' | '已完成';
  preconsultation_time?: string;
  chief_complaint?: string;
  preliminary_diagnosis?: string;
  record_id?: string;
  record_status?: '草稿' | '已提交' | '已归档';
  doctor_id: string;
  doctor_name: string;
}

export interface QCIssue {
  issue_id: string;
  record_id: string;
  issue_type: '形式质控' | '内涵质控';
  severity: '阻断' | '警告' | '提示';
  category: string;
  description: string;
  suggestion: string;
  field_name: string;
  field_path: string;
  confidence: number;
  status: '待处理' | '已修复' | '已忽略';
  created_time: string;
}

export interface QCSuggestion {
  suggestion_id: string;
  record_id: string;
  suggestion_type: '诊断建议' | '用药建议' | '疑似漏诊' | '鉴别诊断' | '检查建议';
  content: string;
  basis: string;
  source: string;
  confidence: number;
  action: '待处理' | '已采纳' | '已忽略';
  feedback?: string;
  created_time: string;
  action_time?: string;
}

export interface RecordVersion {
  version_id: string;
  record_id: string;
  version_number: string;
  summary: string;
  modifier_id: string;
  modifier_name: string;
  modify_time: string;
  is_current: boolean;
  source: '手动保存' | '自动保存' | 'AI生成';
  record_status: '草稿' | '已提交' | '已归档';
}

export interface GenerateResult {
  field_name: string;
  field_label: string;
  content: string;
  source: string;
  confidence: '高' | '中' | '低';
  status: '待处理' | '已接受' | '已拒绝';
}

export interface Preconsultation {
  chief_complaint: string;
  present_illness: string;
  past_history: string;
  allergy_history: string;
  family_history?: string;
  personal_history?: string;
  Menstrual_history?: string;
}

export interface PatientRecord {
  record_id: string;
  patient_id: string;
  visit_id: string;
  record_type: '门诊病历' | '入院记录' | '首次病程' | '日常病程' | '手术记录' | '出院小结';
  chief_complaint: string;
  present_illness: string;
  past_history: string;
  allergy_history: string;
  physical_exam: string;
  auxiliary_exam: string;
  diagnosis: string[];
  diagnosis_main: string;
  treatment: string;
  doctor_id: string;
  doctor_name: string;
  department: string;
  visit_date: string;
  create_time: string;
  update_time: string;
  status: '草稿' | '已提交' | '已归档';
  sign_status: '未签名' | '已签名';
}

export const mockPatients: Patient[] = [
  {
    patient_id: 'P202401010001',
    patient_name: '张三',
    gender: '男',
    age: 45,
    phone: '13800138000',
    id_card: '110101197901011234',
    department: '心内科',
    visit_type: '门诊',
    visit_date: '2024-01-15 09:30',
    visit_status: '待接诊',
    preconsultation_status: '已完成',
    preconsultation_time: '2024-01-15 08:45',
    chief_complaint: '胸闷心悸3天余',
    preliminary_diagnosis: '冠心病？',
    record_id: 'R202401010001',
    doctor_id: 'D001',
    doctor_name: '张医生',
  },
  {
    patient_id: 'P202401010002',
    patient_name: '李四',
    gender: '女',
    age: 32,
    phone: '13800138001',
    id_card: '110101199201011234',
    department: '消化科',
    visit_type: '门诊',
    visit_date: '2024-01-15 10:00',
    visit_status: '已接诊',
    preconsultation_status: '已完成',
    preconsultation_time: '2024-01-15 09:00',
    chief_complaint: '腹痛腹泻2天',
    preliminary_diagnosis: '急性胃肠炎',
    record_id: 'R202401010002',
    doctor_id: 'D001',
    doctor_name: '张医生',
  },
  {
    patient_id: 'P202401010003',
    patient_name: '王五',
    gender: '男',
    age: 56,
    phone: '13800138002',
    id_card: '110101196801011234',
    department: '呼吸科',
    visit_type: '住院',
    ward: '呼吸科一病区',
    bed_no: '001床',
    visit_date: '2024-01-14 14:00',
    visit_status: '已归档',
    preconsultation_status: '已完成',
    preconsultation_time: '2024-01-14 10:00',
    chief_complaint: '咳嗽咳痰1周',
    preliminary_diagnosis: '肺炎',
    record_id: 'R202401010003',
    record_status: '已归档',
    doctor_id: 'D002',
    doctor_name: '李医生',
  },
  {
    patient_id: 'P202401010004',
    patient_name: '赵六',
    gender: '女',
    age: 28,
    phone: '13800138003',
    id_card: '110101199601011234',
    department: '内分泌科',
    visit_type: '门诊',
    visit_date: '2024-01-15 10:30',
    visit_status: '待接诊',
    preconsultation_status: '未完成',
    chief_complaint: '多饮多尿消瘦1月',
    preliminary_diagnosis: '糖尿病？',
    doctor_id: 'D001',
    doctor_name: '张医生',
  },
  {
    patient_id: 'P202401010005',
    patient_name: '孙七',
    gender: '男',
    age: 62,
    phone: '13800138004',
    id_card: '110101196201011234',
    department: '心内科',
    visit_type: '住院',
    ward: '心内科一病区',
    bed_no: '005床',
    visit_date: '2024-01-13 09:00',
    visit_status: '已接诊',
    preconsultation_status: '已完成',
    preconsultation_time: '2024-01-13 08:00',
    chief_complaint: '胸痛胸闷2天',
    preliminary_diagnosis: '急性冠脉综合征',
    record_id: 'R202401010005',
    doctor_id: 'D001',
    doctor_name: '张医生',
  },
  {
    patient_id: 'P202401010006',
    patient_name: '周八',
    gender: '女',
    age: 38,
    phone: '13800138005',
    id_card: '110101198601011234',
    department: '神经内科',
    visit_type: '门诊',
    visit_date: '2024-01-15 11:00',
    visit_status: '待接诊',
    preconsultation_status: '已完成',
    preconsultation_time: '2024-01-15 10:30',
    chief_complaint: '头晕头痛1周',
    preliminary_diagnosis: '紧张性头痛',
    doctor_id: 'D002',
    doctor_name: '李医生',
  },
  {
    patient_id: 'P202401010007',
    patient_name: '吴九',
    gender: '男',
    age: 55,
    phone: '13800138006',
    id_card: '110101196901011234',
    department: '骨科',
    visit_type: '急诊',
    visit_date: '2024-01-15 08:00',
    visit_status: '已归档',
    preconsultation_status: '已完成',
    preconsultation_time: '2024-01-15 07:30',
    chief_complaint: '外伤后左腕疼痛活动受限',
    preliminary_diagnosis: '左桡骨骨折',
    record_id: 'R202401010007',
    record_status: '已归档',
    doctor_id: 'D003',
    doctor_name: '王医生',
  },
  {
    patient_id: 'P202401010008',
    patient_name: '郑十',
    gender: '女',
    age: 42,
    phone: '13800138007',
    id_card: '110101198201011234',
    department: '妇产科',
    visit_type: '门诊',
    visit_date: '2024-01-15 14:00',
    visit_status: '待接诊',
    preconsultation_status: '已完成',
    preconsultation_time: '2024-01-15 13:00',
    chief_complaint: '月经紊乱3月',
    preliminary_diagnosis: '功能失调性子宫出血',
    doctor_id: 'D004',
    doctor_name: '赵医生',
  },
];

export const mockQCIssues: QCIssue[] = [
  {
    issue_id: 'QC001',
    record_id: 'R202401010001',
    issue_type: '形式质控',
    severity: '阻断',
    category: '必填项',
    description: '主诉不能为空',
    suggestion: '请填写患者主要症状和持续时间',
    field_name: '主诉',
    field_path: 'chief_complaint',
    confidence: 0.95,
    status: '待处理',
    created_time: '2024-01-15 10:00:00',
  },
  {
    issue_id: 'QC002',
    record_id: 'R202401010001',
    issue_type: '形式质控',
    severity: '警告',
    category: '必填项',
    description: '过敏史未填写',
    suggestion: '请选择或填写过敏史信息',
    field_name: '过敏史',
    field_path: 'allergy_history',
    confidence: 0.9,
    status: '待处理',
    created_time: '2024-01-15 10:00:00',
  },
  {
    issue_id: 'QC003',
    record_id: 'R202401010001',
    issue_type: '形式质控',
    severity: '提示',
    category: '格式',
    description: '主诉超过100字',
    suggestion: '请精简主诉内容，不超过100字',
    field_name: '主诉',
    field_path: 'chief_complaint',
    confidence: 0.85,
    status: '待处理',
    created_time: '2024-01-15 10:00:00',
  },
];

export const mockQCSuggestions: QCSuggestion[] = [
  {
    suggestion_id: 'QS001',
    record_id: 'R202401010001',
    suggestion_type: '诊断建议',
    content: '考虑冠心病可能',
    basis: '胸闷+心电图ST段改变',
    source: 'AI辅助诊断建议',
    confidence: 0.78,
    action: '待处理',
    created_time: '2024-01-15 10:01:00',
  },
  {
    suggestion_id: 'QS002',
    record_id: 'R202401010001',
    suggestion_type: '用药建议',
    content: '阿司匹林与华法林联用需谨慎',
    basis: '两药联用增加出血风险',
    source: '用药安全检查',
    confidence: 0.92,
    action: '待处理',
    created_time: '2024-01-15 10:01:00',
  },
  {
    suggestion_id: 'QS003',
    record_id: 'R202401010001',
    suggestion_type: '疑似漏诊',
    content: '胸痛+心电图ST段改变',
    basis: '排查急性冠脉综合征可能',
    source: '临床辅助诊断',
    confidence: 0.65,
    action: '待处理',
    created_time: '2024-01-15 10:01:00',
  },
];

export const mockRecordVersions: RecordVersion[] = [
  {
    version_id: 'V003',
    record_id: 'R202401010001',
    version_number: 'v3.0',
    summary: '修改现病史内容，补充发病诱因',
    modifier_id: 'D001',
    modifier_name: '张医生',
    modify_time: '2024-01-15 14:30:00',
    is_current: true,
    source: '手动保存',
    record_status: '草稿',
  },
  {
    version_id: 'V002',
    record_id: 'R202401010001',
    version_number: 'v2.0',
    summary: 'AI生成后首次编辑',
    modifier_id: 'D001',
    modifier_name: '张医生',
    modify_time: '2024-01-15 11:45:00',
    is_current: false,
    source: '手动保存',
    record_status: '草稿',
  },
  {
    version_id: 'V001',
    record_id: 'R202401010001',
    version_number: 'v1.0',
    summary: 'AI一键生成入院记录',
    modifier_id: 'D001',
    modifier_name: '张医生',
    modify_time: '2024-01-15 10:00:00',
    is_current: false,
    source: 'AI生成',
    record_status: '草稿',
  },
];

export const mockGenerateResults: GenerateResult[] = [
  {
    field_name: 'chief_complaint',
    field_label: '主诉',
    content: '反复胸闷、心悸3天余',
    source: '来自预问诊',
    confidence: '高',
    status: '待处理',
  },
  {
    field_name: 'present_illness',
    field_label: '现病史',
    content: '患者3天前无明显诱因出现胸闷，伴有心悸，呈间歇性发作，每次持续约10-20分钟，休息后可缓解。无胸痛、呼吸困难、恶心呕吐等伴随症状。夜间睡眠可。今为求进一步诊治来诊。',
    source: '来自预问诊+AI',
    confidence: '中',
    status: '待处理',
  },
  {
    field_name: 'past_history',
    field_label: '既往史',
    content: '既往体健。否认高血压、糖尿病、冠心病等慢性病史。否认手术外伤史。否认输血史。预防接种史随当地。',
    source: '来自预问诊',
    confidence: '高',
    status: '待处理',
  },
  {
    field_name: 'allergy_history',
    field_label: '过敏史',
    content: '否认食物及药物过敏史。',
    source: '来自预问诊',
    confidence: '高',
    status: '待处理',
  },
  {
    field_name: 'physical_exam',
    field_label: '体格检查',
    content: 'T36.5C P78次/分 R18次/分 BP130/80mmHg。神志清，精神可。胸廓无畸形，双肺呼吸音清，未闻及干湿性啰音。心率78次/分，律齐，各瓣膜区未闻及病理性杂音。腹部平软，无压痛及反跳痛，肝脾肋下未触及。双下肢无水肿。神经系统检查未见异常。',
    source: 'AI生成',
    confidence: '中',
    status: '待处理',
  },
  {
    field_name: 'auxiliary_exam',
    field_label: '辅助检查',
    content: '心电图：窦性心律，ST-T段改变。心脏彩超：未见明显异常。血常规、凝血功能、肝肾功能、血糖血脂等结果待回报。',
    source: '来自检验检查',
    confidence: '高',
    status: '待处理',
  },
];

export const mockPreconsultation: Preconsultation = {
  chief_complaint: '反复胸闷、心悸3天余',
  present_illness: '患者3天前无明显诱因出现胸闷，伴有心悸，呈间歇性发作，每次持续约10-20分钟，休息后可缓解。无胸痛、呼吸困难、恶心呕吐等伴随症状。',
  past_history: '既往体健，否认高血压、糖尿病、冠心病等慢性病史。',
  allergy_history: '否认食物及药物过敏史。',
  family_history: '父亲有冠心病史，母亲有高血压病史。',
};

export const getStatusCounts = () => {
  return {
    total: mockPatients.length,
    pending: mockPatients.filter(p => p.visit_status === '待接诊').length,
    received: mockPatients.filter(p => p.visit_status === '已接诊').length,
    archived: mockPatients.filter(p => p.visit_status === '已归档').length,
  };
};

export const recordTypes = [
  '门诊病历',
  '入院记录',
  '首次病程',
  '日常病程',
  '手术记录',
  '出院小结',
] as const;

export type RecordType = typeof recordTypes[number];

// ============ QC模块数据 ============

export interface MedicalRecord {
  id: string;
  patientId: string;
  patientName: string;
  department: string;
  doctor: string;
  recordType: string;
  createdAt: string;
  updatedAt: string;
  status: '待质控' | '已质控' | '已归档';
  qcResult?: '合格' | '不合格';
  qcScore?: number;
  problems?: QCProblem[];
  content: string;
}

export interface QCProblem {
  id: string;
  type: '形式质控' | '内涵质控';
  severity: '严重' | '一般' | '提示';
  description: string;
  position?: string;
  suggestion?: string;
  status: '待整改' | '已整改' | '已关闭';
  feedback?: string;
  createdAt: string;
}

export interface QCRule {
  id: string;
  name: string;
  type: '形式质控' | '内涵质控';
  category: string;
  description: string;
  enabled: boolean;
  department?: string;
  "ai-assisted": boolean;
  triggerCount?: number;
}

export interface Department {
  id: string;
  name: string;
  type: '门诊' | '住院' | '医技' | '行政';
  staffCount: number;
  todayRecords: number;
  qcPassRate: number;
}

export interface Template {
  id: string;
  name: string;
  type: '门诊病历' | '入院记录' | '病程记录' | '出院小结';
  department: string;
  version: string;
  updatedAt: string;
  updatedBy: string;
  usageCount: number;
  status: '启用' | '草稿' | '停用';
  description: string;
  content: string;
}

export interface User {
  id: string;
  name: string;
  role: '系统管理员' | '质控科管理员' | '质控科专员' | '门诊医生' | '住院医生' | '病案室人员';
  department: string;
  phone: string;
  email: string;
  status: '在职' | '离职';
  lastLogin?: string;
}

export const mockRecords: MedicalRecord[] = [
  { id: 'R001', patientId: 'P001', patientName: '张三', department: '心内科', doctor: '李医生', recordType: '门诊病历', createdAt: '2026-03-20 09:30', updatedAt: '2026-03-20 10:15', status: '已质控', qcResult: '合格', qcScore: 96, content: '主诉：胸闷、心悸3天...' },
  { id: 'R002', patientId: 'P002', patientName: '李四', department: '呼吸内科', doctor: '王医生', recordType: '门诊病历', createdAt: '2026-03-21 14:20', updatedAt: '2026-03-21 15:00', status: '已质控', qcResult: '不合格', qcScore: 72, problems: [{ id: 'Q001', type: '形式质控', severity: '一般', description: '主诉过于简单', position: '主诉', suggestion: '应详细描述症状', status: '待整改', createdAt: '2026-03-21 16:00' }], content: '主诉：咳嗽、发热1周...' },
  { id: 'R003', patientId: 'P003', patientName: '王五', department: '神经内科', doctor: '赵医生', recordType: '入院记录', createdAt: '2026-03-19 16:00', updatedAt: '2026-03-20 09:00', status: '已质控', qcResult: '合格', qcScore: 98, content: '入院记录：患者因言语不清...' },
  { id: 'R004', patientId: 'P005', patientName: '钱七', department: '内分泌科', doctor: '陈医生', recordType: '病程记录', createdAt: '2026-03-18 08:00', updatedAt: '2026-03-18 18:00', status: '待质控', content: '今日查房：患者血糖控制欠佳...' },
  { id: 'R005', patientId: 'P007', patientName: '周九', department: '心内科', doctor: '李医生', recordType: '出院小结', createdAt: '2026-03-20 11:00', updatedAt: '2026-03-20 14:00', status: '已质控', qcResult: '合格', qcScore: 95, content: '出院小结：患者因反复胸闷...' },
  { id: 'R006', patientId: 'P009', patientName: '郑十一', department: '肿瘤科', doctor: '孙医生', recordType: '入院记录', createdAt: '2026-03-19 10:00', updatedAt: '2026-03-19 16:00', status: '已质控', qcResult: '不合格', qcScore: 68, problems: [{ id: 'Q003', type: '形式质控', severity: '严重', description: '知情同意书缺失', position: '文书附件', suggestion: '请补充手术知情同意书', status: '待整改', createdAt: '2026-03-19 17:00' }], content: '入院记录：患者因体检发现肺结节...' },
  { id: 'R007', patientId: 'P010', patientName: '王十二', department: '肾内科', doctor: '林医生', recordType: '门诊病历', createdAt: '2026-03-21 09:00', updatedAt: '2026-03-21 09:30', status: '待质控', content: '主诉：发现蛋白尿3月...' },
  { id: 'R008', patientId: 'P004', patientName: '赵六', department: '消化内科', doctor: '刘医生', recordType: '门诊病历', createdAt: '2026-03-22 08:30', updatedAt: '2026-03-22 09:00', status: '待质控', content: '主诉：腹痛、腹泻2天...' },
];

export const mockDepartments: Department[] = [
  { id: 'D001', name: '心内科', type: '门诊', staffCount: 12, todayRecords: 45, qcPassRate: 94.5 },
  { id: 'D002', name: '呼吸内科', type: '门诊', staffCount: 8, todayRecords: 32, qcPassRate: 87.2 },
  { id: 'D003', name: '神经内科', type: '住院', staffCount: 10, todayRecords: 28, qcPassRate: 91.8 },
  { id: 'D004', name: '消化内科', type: '门诊', staffCount: 9, todayRecords: 38, qcPassRate: 89.5 },
  { id: 'D005', name: '内分泌科', type: '住院', staffCount: 7, todayRecords: 22, qcPassRate: 96.1 },
  { id: 'D006', name: '骨科', type: '门诊', staffCount: 11, todayRecords: 35, qcPassRate: 92.3 },
  { id: 'D007', name: '妇产科', type: '门诊', staffCount: 15, todayRecords: 52, qcPassRate: 88.7 },
  { id: 'D008', name: '肿瘤科', type: '住院', staffCount: 8, todayRecords: 18, qcPassRate: 85.0 },
  { id: 'D009', name: '肾内科', type: '住院', staffCount: 6, todayRecords: 15, qcPassRate: 93.2 },
  { id: 'D010', name: '普外科', type: '门诊', staffCount: 14, todayRecords: 41, qcPassRate: 90.1 },
];

export const mockRules: QCRule[] = [
  // 病历完整性 (5)
  { id: 'QR001', name: '主诉完整性', type: '形式质控', category: '病历完整性', description: '主诉应包含症状、部位、性质、持续时间', enabled: true, "ai-assisted": true, triggerCount: 342 },
  { id: 'QR002', name: '既往史完整性', type: '形式质控', category: '病历完整性', description: '既往史应包含高血压、糖尿病、心脏病等重要病史', enabled: true, "ai-assisted": true, triggerCount: 256 },
  { id: 'QR003', name: '过敏史必填', type: '形式质控', category: '病历完整性', description: '过敏史为必填项，不得为空', enabled: true, "ai-assisted": false, triggerCount: 234 },
  { id: 'QR004', name: '生命体征记录', type: '形式质控', category: '病历完整性', description: '入院记录应包含体温、脉搏、呼吸、血压', enabled: true, "ai-assisted": false, triggerCount: 189 },
  { id: 'QR005', name: '个人史记录', type: '形式质控', category: '病历完整性', description: '应记录烟酒嗜好、婚育史等个人史', enabled: true, "ai-assisted": true, triggerCount: 145 },

  // 知情同意 (5)
  { id: 'QR006', name: '手术知情同意', type: '形式质控', category: '知情同意', description: '手术前必须有患者签名的知情同意书', enabled: true, department: '外科', "ai-assisted": false, triggerCount: 286 },
  { id: 'QR007', name: '麻醉知情同意', type: '形式质控', category: '知情同意', description: '麻醉操作前必须有知情同意书', enabled: true, department: '手术室', "ai-assisted": false, triggerCount: 198 },
  { id: 'QR008', name: '特殊检查知情', type: '形式质控', category: '知情同意', description: 'CT/MRI/内镜等特殊检查前需知情同意', enabled: true, "ai-assisted": false, triggerCount: 167 },
  { id: 'QR009', name: '输血知情同意', type: '形式质控', category: '知情同意', description: '输血前必须签署知情同意书', enabled: true, department: '内科', "ai-assisted": false, triggerCount: 89 },
  { id: 'QR010', name: '病危通知书', type: '形式质控', category: '知情同意', description: '病危患者需及时签署病危通知书', enabled: true, "ai-assisted": false, triggerCount: 56 },

  // 时效性 (5)
  { id: 'QR011', name: '入院记录时限', type: '形式质控', category: '时效性', description: '入院记录应在24小时内完成', enabled: true, "ai-assisted": false, triggerCount: 198 },
  { id: 'QR012', name: '首次病程时限', type: '形式质控', category: '时效性', description: '首次病程记录应在8小时内完成', enabled: true, "ai-assisted": false, triggerCount: 176 },
  { id: 'QR013', name: '上级医师查房', type: '形式质控', category: '时效性', description: '主治医师应在48小时内查房，主任每周至少1次', enabled: true, "ai-assisted": true, triggerCount: 134 },
  { id: 'QR014', name: '手术记录时限', type: '形式质控', category: '时效性', description: '手术记录应在术后24小时内完成', enabled: true, department: '外科', "ai-assisted": false, triggerCount: 98 },
  { id: 'QR015', name: '出院小结时限', type: '形式质控', category: '时效性', description: '出院小结应在患者出院前完成', enabled: true, "ai-assisted": false, triggerCount: 87 },

  // 格式规范 (4)
  { id: 'QR016', name: '病历书写规范', type: '形式质控', category: '格式规范', description: '病历应使用医学术语，文字工整', enabled: true, "ai-assisted": true, triggerCount: 312 },
  { id: 'QR017', name: '签名规范性', type: '形式质控', category: '格式规范', description: '所有记录必须有执业医师签名', enabled: true, "ai-assisted": false, triggerCount: 156 },
  { id: 'QR018', name: '日期时间规范', type: '形式质控', category: '格式规范', description: '记录日期时间应连续，不得有空缺', enabled: true, "ai-assisted": false, triggerCount: 112 },
  { id: 'QR019', name: '修改痕迹保留', type: '形式质控', category: '格式规范', description: '病历修改应保留痕迹，采用双横线签名', enabled: true, "ai-assisted": false, triggerCount: 78 },

  // 诊断相关 (5)
  { id: 'QR020', name: '诊断依据', type: '内涵质控', category: '诊断相关', description: '诊断应有明确的病史、体征、辅助检查依据', enabled: true, "ai-assisted": true, triggerCount: 287 },
  { id: 'QR021', name: '鉴别诊断', type: '内涵质控', category: '诊断相关', description: '疑难病例应包含鉴别诊断分析', enabled: false, "ai-assisted": true, triggerCount: 198 },
  { id: 'QR022', name: '诊断一致性', type: '内涵质控', category: '诊断相关', description: '入院诊断、出院诊断、病理诊断应一致', enabled: true, "ai-assisted": true, triggerCount: 167 },
  { id: 'QR023', name: '主要诊断选择', type: '内涵质控', category: '诊断相关', description: '主要诊断应为消耗医疗资源最多的疾病', enabled: true, "ai-assisted": true, triggerCount: 143 },
  { id: 'QR024', name: '诊断编码准确', type: '内涵质控', category: '诊断相关', description: '疾病编码应准确对应诊断名称', enabled: true, "ai-assisted": true, triggerCount: 112 },

  // 治疗相关 (6)
  { id: 'QR025', name: '用药合理性', type: '内涵质控', category: '治疗相关', description: '用药应符合诊疗规范，无禁忌症', enabled: true, "ai-assisted": true, triggerCount: 276 },
  { id: 'QR026', name: '用药剂量审核', type: '内涵质控', category: '治疗相关', description: '用药剂量应在安全范围内', enabled: true, "ai-assisted": true, triggerCount: 198 },
  { id: 'QR027', name: '药物相互作用', type: '内涵质控', category: '治疗相关', description: '应审核合并用药间的相互作用', enabled: true, "ai-assisted": true, triggerCount: 167 },
  { id: 'QR028', name: '抗菌药物使用', type: '内涵质控', category: '治疗相关', description: '抗菌药物使用应符合分级管理要求', enabled: true, "ai-assisted": true, triggerCount: 156 },
  { id: 'QR029', name: '输液管理规范', type: '内涵质控', category: '治疗相关', description: '静脉输液应有明确指征', enabled: true, "ai-assisted": true, triggerCount: 134 },
  { id: 'QR030', name: '治疗方案更新', type: '内涵质控', category: '治疗相关', description: '治疗方案调整应在病程记录中体现', enabled: true, "ai-assisted": false, triggerCount: 98 },

  // 检查检验 (3)
  { id: 'QR031', name: '必要检查完整', type: '内涵质控', category: '检查检验', description: '应根据诊断需要完成必要的辅助检查', enabled: true, "ai-assisted": true, triggerCount: 234 },
  { id: 'QR032', name: '检查报告归档', type: '内涵质控', category: '检查检验', description: '影像、检验报告应及时归档到病历', enabled: true, "ai-assisted": false, triggerCount: 187 },
  { id: 'QR033', name: '异常结果分析', type: '内涵质控', category: '检查检验', description: '异常检查结果应有分析记录', enabled: true, "ai-assisted": true, triggerCount: 145 },

  // 手术相关 (3)
  { id: 'QR034', name: '手术指征', type: '内涵质控', category: '手术相关', description: '手术应有明确的手术指征依据', enabled: true, department: '外科', "ai-assisted": true, triggerCount: 178 },
  { id: 'QR035', name: '手术记录完整', type: '形式质控', category: '手术相关', description: '手术记录应包含手术名称、经过、结果', enabled: true, department: '外科', "ai-assisted": false, triggerCount: 123 },
  { id: 'QR036', name: '术后处理记录', type: '内涵质控', category: '手术相关', description: '应记录术后处理措施及恢复情况', enabled: true, department: '外科', "ai-assisted": false, triggerCount: 98 },

  // 病程记录 (4)
  { id: 'QR037', name: '病程记录连续', type: '形式质控', category: '病程记录', description: '病程记录应连续，不得中断', enabled: true, "ai-assisted": false, triggerCount: 198 },
  { id: 'QR038', name: '病情变化记录', type: '内涵质控', category: '病程记录', description: '病情变化时应及时记录分析及处理', enabled: true, "ai-assisted": true, triggerCount: 167 },
  { id: 'QR039', name: '会诊记录', type: '形式质控', category: '病程记录', description: '会诊意见及执行情况应记录', enabled: true, "ai-assisted": false, triggerCount: 112 },
  { id: 'QR040', name: '死亡病例讨论', type: '形式质控', category: '病程记录', description: '死亡病例应及时进行死亡讨论并记录', enabled: true, "ai-assisted": false, triggerCount: 45 },

  // 出院相关 (3)
  { id: 'QR041', name: '出院医嘱完整', type: '形式质控', category: '出院相关', description: '出院医嘱应包含用药、复查、随访指导', enabled: true, "ai-assisted": true, triggerCount: 234 },
  { id: 'QR042', name: '出院小结完整', type: '形式质控', category: '出院相关', description: '出院小结应包含入院情况、诊疗经过、出院诊断', enabled: true, "ai-assisted": false, triggerCount: 178 },
  { id: 'QR043', name: '随访安排', type: '内涵质控', category: '出院相关', description: '出院患者应安排定期随访', enabled: true, "ai-assisted": true, triggerCount: 134 },
];

export const mockUsers: User[] = [
  { id: 'U001', name: '系统管理员', role: '系统管理员', department: '信息科', phone: '138****1001', email: 'admin@hospital.com', status: '在职', lastLogin: '2026-03-24 08:00' },
  { id: 'U002', name: '张质控', role: '质控科管理员', department: '质控科', phone: '138****1002', email: 'qcadmin@hospital.com', status: '在职', lastLogin: '2026-03-24 08:30' },
  { id: 'U003', name: '李质控', role: '质控科专员', department: '质控科', phone: '138****1003', email: 'qcspecialist@hospital.com', status: '在职', lastLogin: '2026-03-23 17:00' },
  { id: 'U004', name: '王门诊', role: '门诊医生', department: '心内科', phone: '138****1004', email: 'wang@hospital.com', status: '在职', lastLogin: '2026-03-24 09:00' },
  { id: 'U005', name: '刘门诊', role: '门诊医生', department: '呼吸内科', phone: '138****1005', email: 'liu@hospital.com', status: '在职', lastLogin: '2026-03-24 08:45' },
  { id: 'U006', name: '赵住院', role: '住院医生', department: '神经内科', phone: '138****1006', email: 'zhao@hospital.com', status: '在职', lastLogin: '2026-03-24 07:30' },
  { id: 'U007', name: '陈住院', role: '住院医生', department: '内分泌科', phone: '138****1007', email: 'chen@hospital.com', status: '在职', lastLogin: '2026-03-23 18:00' },
  { id: 'U008', name: '孙病案', role: '病案室人员', department: '病案室', phone: '138****1008', email: 'sun@hospital.com', status: '在职', lastLogin: '2026-03-24 08:00' },
];

export const mockTemplates: Template[] = [
  {
    id: 'T001',
    name: '门诊病历模板',
    type: '门诊病历',
    department: '全院',
    version: '2.1',
    updatedAt: '2026-01-15',
    updatedBy: '李管理员',
    usageCount: 12580,
    status: '启用',
    description: '标准门诊病历模板，包含主诉、现病史、既往史、体格检查、诊断、处置等必填项',
    content: `门诊病历
一、主诉：
二、现病史：
三、既往史：
四、体格检查：
   体温：    脉搏：    呼吸：    血压：
五、辅助检查：
六、诊断：
七、处置：` },
  {
    id: 'T002',
    name: '内科入院记录',
    type: '入院记录',
    department: '内科',
    version: '3.0',
    updatedAt: '2026-02-20',
    updatedBy: '王主任',
    usageCount: 8920,
    status: '启用',
    description: '内科通用入院记录模板，详细记录患者基本信息、入院情况、诊断依据等',
    content: `入院记录
【基本信息】
姓名：    性别：    年龄：    科室：    床号：
【入院时间】
【入院情况】
【既往史】
【个人史】
【家族史】
【体格检查】
【专科检查】
【辅助检查】
【初步诊断】` },
  {
    id: 'T003',
    name: '外科入院记录',
    type: '入院记录',
    department: '外科',
    version: '2.5',
    updatedAt: '2026-02-18',
    updatedBy: '张医生',
    usageCount: 6340,
    status: '启用',
    description: '外科手术患者入院记录模板，包含术前评估、手术指征等内容',
    content: `外科入院记录
【基本信息】
姓名：    性别：    年龄：    科室：    床号：
【入院时间】
【主诉】
【现病史】
【既往史】
【体格检查】
【专科检查】
【辅助检查】
【诊断】
【手术指征】` },
  {
    id: 'T004',
    name: '日常病程记录',
    type: '病程记录',
    department: '全院',
    version: '1.8',
    updatedAt: '2025-12-10',
    updatedBy: '系统管理员',
    usageCount: 45200,
    status: '启用',
    description: '日常病程记录模板，用于记录每日查房情况、病情变化及处理措施',
    content: `病程记录
日期：
【查房记录】
【病情变化】
【检查结果】
【处理措施】
【下一步计划】` },
  {
    id: 'T005',
    name: '出院小结模板',
    type: '出院小结',
    department: '全院',
    version: '2.2',
    updatedAt: '2026-01-08',
    updatedBy: '李管理员',
    usageCount: 18760,
    status: '启用',
    description: '患者出院小结模板，包含住院经过、出院诊断、医嘱等内容',
    content: `出院小结
【基本信息】
姓名：    性别：    年龄：    住院号：
【入院日期】    【出院日期】    【住院天数】
【出院诊断】
【住院经过】
【出院情况】
【医嘱】` },
  {
    id: 'T006',
    name: '手术记录模板',
    type: '病程记录',
    department: '外科',
    version: '1.5',
    updatedAt: '2026-03-01',
    updatedBy: '赵主任',
    usageCount: 3280,
    status: '启用',
    description: '手术记录专用模板，详细记录手术过程、术中发现及术后处理',
    content: `手术记录
【基本信息】
患者：    性别：    年龄：    科室：
【手术日期】
【手术名称】
【手术医师】
【麻醉方式】
【术前诊断】
【术后诊断】
【手术过程】
【术中情况】
【术后处理】` },
  {
    id: 'T007',
    name: '产科入院记录',
    type: '入院记录',
    department: '妇产科',
    version: '2.0',
    updatedAt: '2026-02-28',
    updatedBy: '孙医生',
    usageCount: 2150,
    status: '启用',
    description: '产科患者入院记录模板，包含孕产史、月经史等专科内容',
    content: `产科入院记录
【基本信息】
姓名：    性别：    年龄：    科室：    床号：
【入院时间】
【孕产史】
【月经史】
【末次月经】
【预产期】
【体格检查】
【专科检查】
【辅助检查】
【诊断】` },
  {
    id: 'T008',
    name: '儿科门诊病历',
    type: '门诊病历',
    department: '儿科',
    version: '1.9',
    updatedAt: '2026-02-15',
    updatedBy: '周医生',
    usageCount: 7890,
    status: '启用',
    description: '儿童门诊病历模板，根据儿科特点设计，包含体重、身高、疫苗接种史等',
    content: `儿科门诊病历
一、主诉：
二、现病史：
三、既往史：
   疫苗接种史：
四、出生史：
五、体格检查：
   体温：    脉搏：    呼吸：    体重：    身高：
六、辅助检查：
七、诊断：
八、处置：` },
  {
    id: 'T009',
    name: '急诊抢救记录',
    type: '病程记录',
    department: '急诊科',
    version: '1.3',
    updatedAt: '2026-03-10',
    updatedBy: '急诊科',
    usageCount: 4560,
    status: '启用',
    description: '急诊抢救情景记录模板，快速记录抢救过程、时间节点及用药情况',
    content: `急诊抢救记录
【抢救时间】
开始：    结束：    总计：
【患者信息】
姓名：    性别：    年龄：    ID：
【抢救过程】
【生命体征变化】
【用药记录】
【抢救结果】` },
  {
    id: 'T010',
    name: '死亡病例讨论',
    type: '病程记录',
    department: '全院',
    version: '1.0',
    updatedAt: '2026-03-15',
    updatedBy: '医务科',
    usageCount: 320,
    status: '草稿',
    description: '死亡病例讨论记录模板，用于科室死亡病例讨论会议记录',
    content: `死亡病例讨论记录
【讨论时间】
【讨论地点】
【主持人】
【参加人员】
【病例汇报】
【讨论意见】
【总结】` },
  {
    id: 'T011',
    name: '中医门诊病历',
    type: '门诊病历',
    department: '中医科',
    version: '1.2',
    updatedAt: '2026-02-25',
    updatedBy: '中医科',
    usageCount: 2340,
    status: '启用',
    description: '中医门诊病历模板，包含望闻问切四诊信息及中药方剂',
    content: `中医门诊病历
一、主诉：
二、问诊：
三、望诊：
四、闻诊：
五、切诊：
六、辨证分析：
七、诊断：
八、治法：
九、方药：` },
  {
    id: 'T012',
    name: '康复评估表',
    type: '病程记录',
    department: '康复科',
    version: '1.1',
    updatedAt: '2026-01-20',
    updatedBy: '康复科',
    usageCount: 1890,
    status: '停用',
    description: '康复科患者功能评估模板，评估日常生活活动能力、肢体功能等',
    content: `康复评估表
【基本信息】
姓名：    性别：    年龄：    科室：    床号：
【评估时间】
【日常生活活动能力(ADL)】
【肢体功能评估】
【言语功能评估】
【认知功能评估】
【综合评定】` },
];

export const mockDashboardStats = {
  todayOverview: {
    totalRecords: 156,
    qcPassed: 142,
    qcFailed: 8,
    pending: 6,
    passRate: 91.0,
  },
  weekTrend: [
    { date: '03-18', passed: 128, failed: 12, total: 145 },
    { date: '03-19', passed: 135, failed: 10, total: 150 },
    { date: '03-20', passed: 140, failed: 8, total: 152 },
    { date: '03-21', passed: 138, failed: 11, total: 155 },
    { date: '03-22', passed: 142, failed: 9, total: 156 },
    { date: '03-23', passed: 145, failed: 7, total: 158 },
    { date: '03-24', passed: 142, failed: 8, total: 156 },
  ],
  alerts: [
    { id: 'A001', level: 'warning', department: '呼吸内科', message: '今日病历合格率低于90%', time: '10:30' },
    { id: 'A002', level: 'info', department: '肿瘤科', message: '待整改问题超时未处理', time: '09:15' },
    { id: 'A003', level: 'success', department: '内分泌科', message: '连续一周100%通过', time: '08:00' },
  ],
  deptRanking: [
    { department: '内分泌科', passRate: 96.1, total: 22 },
    { department: '心内科', passRate: 94.5, total: 45 },
    { department: '肾内科', passRate: 93.2, total: 15 },
    { department: '骨科', passRate: 92.3, total: 35 },
    { department: '神经内科', passRate: 91.8, total: 28 },
  ],
};

export const mockStatistics = {
  monthlyTrend: [
    { month: '2025-10', passRate: 88.5, total: 4200 },
    { month: '2025-11', passRate: 89.2, total: 4350 },
    { month: '2025-12', passRate: 90.1, total: 4500 },
    { month: '2026-01', passRate: 90.8, total: 4620 },
    { month: '2026-02', passRate: 91.3, total: 4400 },
    { month: '2026-03', passRate: 91.0, total: 3200 },
  ],
  problemDistribution: [
    { type: '形式质控', count: 320, percentage: 58 },
    { type: '内涵质控', count: 230, percentage: 42 },
  ],
  problemCategories: [
    { category: '主诉不规范', count: 120 },
    { category: '诊断依据不充分', count: 95 },
    { category: '知情同意缺失', count: 68 },
    { category: '病程记录不及时', count: 85 },
    { category: '用药不规范', count: 52 },
    { category: '其他', count: 130 },
  ],
};
