export interface AiInterpretPatient {
  id: string;
  name: string;
  gender: string;
  age: number;
  department: string;
  doctor: string;
  reportCount: number;
  reportDate: string;
}

export const aiInterpretPatients: AiInterpretPatient[] = [
  { id: 'P20260401001', name: '张伟', gender: '男', age: 54, department: '泌尿外科', doctor: '李明华', reportCount: 3, reportDate: '2026-04-20' },
  { id: 'P20260401002', name: '李娜', gender: '女', age: 38, department: '呼吸内科', doctor: '赵丽', reportCount: 5, reportDate: '2026-04-19' },
  { id: 'P20260401003', name: '王磊', gender: '男', age: 67, department: '重症医学科', doctor: '孙志强', reportCount: 8, reportDate: '2026-04-18' },
  { id: 'P20260401004', name: '赵敏', gender: '女', age: 45, department: '心内科', doctor: '周文', reportCount: 2, reportDate: '2026-04-18' },
  { id: 'P20260401005', name: '陈刚', gender: '男', age: 72, department: '肾内科', doctor: '吴静', reportCount: 6, reportDate: '2026-04-17' },
  { id: 'P20260401006', name: '刘芳', gender: '女', age: 29, department: '内分泌科', doctor: '钱慧', reportCount: 1, reportDate: '2026-04-16' },
  { id: 'P20260401007', name: '孙浩', gender: '男', age: 61, department: '消化内科', doctor: '郑国栋', reportCount: 4, reportDate: '2026-04-15' },
  { id: 'P20260401008', name: '周洁', gender: '女', age: 50, department: '风湿免疫科', doctor: '王秀兰', reportCount: 3, reportDate: '2026-04-14' },
  { id: 'P20260401009', name: '吴强', gender: '男', age: 58, department: '心内科', doctor: '高鹏', reportCount: 7, reportDate: '2026-04-20' },
  { id: 'P20260401010', name: '郑丽华', gender: '女', age: 43, department: '呼吸内科', doctor: '蒋倩', reportCount: 4, reportDate: '2026-04-19' },
  { id: 'P20260401011', name: '黄志明', gender: '男', age: 65, department: '肾内科', doctor: '郭伟', reportCount: 5, reportDate: '2026-04-18' },
  { id: 'P20260401012', name: '林小燕', gender: '女', age: 35, department: '内分泌科', doctor: '杜芳', reportCount: 2, reportDate: '2026-04-17' },
  { id: 'P20260401013', name: '何建国', gender: '男', age: 70, department: '重症医学科', doctor: '彭涛', reportCount: 9, reportDate: '2026-04-16' },
  { id: 'P20260401014', name: '罗秀英', gender: '女', age: 56, department: '消化内科', doctor: '邓丽', reportCount: 3, reportDate: '2026-04-15' },
  { id: 'P20260401015', name: '马文龙', gender: '男', age: 48, department: '泌尿外科', doctor: '胡凯', reportCount: 2, reportDate: '2026-04-14' },
  { id: 'P20260401016', name: '谢雨晴', gender: '女', age: 31, department: '风湿免疫科', doctor: '宋媛', reportCount: 1, reportDate: '2026-04-20' },
  { id: 'P20260401017', name: '韩志远', gender: '男', age: 63, department: '心内科', doctor: '何松', reportCount: 6, reportDate: '2026-04-19' },
  { id: 'P20260401018', name: '杨美玲', gender: '女', age: 47, department: '呼吸内科', doctor: '唐颖', reportCount: 3, reportDate: '2026-04-18' },
  { id: 'P20260401019', name: '徐国强', gender: '男', age: 75, department: '肾内科', doctor: '石峰', reportCount: 8, reportDate: '2026-04-17' },
  { id: 'P20260401020', name: '朱晓丹', gender: '女', age: 33, department: '内分泌科', doctor: '孟洁', reportCount: 2, reportDate: '2026-04-16' },
];

export const aiInterpretPatientsById = Object.fromEntries(
  aiInterpretPatients.map((patient) => [patient.id, patient]),
) as Record<string, AiInterpretPatient>;

export const aiInterpretDepartments = ['全部', ...new Set(aiInterpretPatients.map((patient) => patient.department))];
