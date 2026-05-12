import { NextRequest, NextResponse } from 'next/server';

// Mock annotation rules (in production, these would come from a database)
const annotationRules = [
  { id: 'R001', name: '空腹血糖偏高', indicator: '空腹血糖', operator: '>', threshold: 7.0, unit: 'mmol/L', riskLevel: '高', priority: 1, message: '空腹血糖<b>明显偏高</b>，建议尽快至内分泌科就诊复查。', reportType: '全部', referralEnabled: true, referralCampuses: ['总院'], referralDepts: ['内分泌科'], wechatPushEnabled: true, wechatPushReportType: '全部', enabled: true },
  { id: 'R002', name: '糖化血红蛋白异常', indicator: '糖化血红蛋白', operator: '>', threshold: 6.5, unit: '%', riskLevel: '中', priority: 2, message: '糖化血红蛋白偏高，提示近3个月<b>血糖控制欠佳</b>，建议调整治疗方案。', reportType: '全部', referralEnabled: true, referralCampuses: ['总院', '东院区'], referralDepts: ['内分泌科'], wechatPushEnabled: false, wechatPushReportType: '全部', enabled: true },
  { id: 'R003', name: '白细胞计数偏高', indicator: '白细胞计数', operator: '>', threshold: 10.0, unit: '×10⁹/L', riskLevel: '中', priority: 3, message: '白细胞计数偏高，提示可能存在<b>感染</b>，建议结合临床症状进一步检查。', reportType: '全部', referralEnabled: false, referralCampuses: [], referralDepts: [], wechatPushEnabled: false, wechatPushReportType: '全部', enabled: true },
  { id: 'R004', name: '血小板计数偏低', indicator: '血小板计数', operator: '<', threshold: 100, unit: '×10⁹/L', riskLevel: '高', priority: 1, message: '血小板计数<b>偏低</b>，存在出血风险，建议至血液科就诊。', reportType: '全部', referralEnabled: true, referralCampuses: ['总院'], referralDepts: ['血液科'], wechatPushEnabled: true, wechatPushReportType: '全部', enabled: true },
  { id: 'R005', name: '肌酐升高', indicator: '肌酐', operator: '>', threshold: 133, unit: 'μmol/L', riskLevel: '高', priority: 2, message: '肌酐<b>升高</b>，提示肾功能可能受损，建议至肾内科就诊评估。', reportType: '全部', referralEnabled: true, referralCampuses: ['总院', '东院区'], referralDepts: ['肾内科'], wechatPushEnabled: true, wechatPushReportType: '住院', enabled: true },
  { id: 'R006', name: '总胆固醇偏高', indicator: '总胆固醇', operator: '>', threshold: 5.72, unit: 'mmol/L', riskLevel: '低', priority: 5, message: '总胆固醇偏高，建议<b>低脂饮食</b>并定期复查血脂。', reportType: '门诊', referralEnabled: false, referralCampuses: [], referralDepts: [], wechatPushEnabled: false, wechatPushReportType: '全部', enabled: true },
  { id: 'R007', name: '甲胎蛋白异常', indicator: '甲胎蛋白', operator: '>', threshold: 20, unit: 'ng/mL', riskLevel: '高', priority: 1, message: '甲胎蛋白<b>异常升高</b>，需排除肝脏占位性病变，建议尽快至肿瘤科就诊。', reportType: '全部', referralEnabled: true, referralCampuses: ['总院'], referralDepts: ['肿瘤科', '消化内科'], wechatPushEnabled: true, wechatPushReportType: '全部', enabled: true },
  { id: 'R008', name: '尿酸偏高', indicator: '尿酸', operator: '>', threshold: 400, unit: 'μmol/L', riskLevel: '低', priority: 6, message: '尿酸偏高，存在<b>痛风</b>风险，建议低嘌呤饮食并多饮水。', reportType: '全部', referralEnabled: false, referralCampuses: [], referralDepts: [], wechatPushEnabled: false, wechatPushReportType: '全部', enabled: true },
];

function matchRules(items: { name: string; value: string; unit: string }[], reportType: string) {
  const results: typeof annotationRules[number][] = [];

  for (const rule of annotationRules) {
    if (!rule.enabled) continue;
    if (rule.reportType !== '全部' && rule.reportType !== reportType) continue;

    const item = items.find(i => i.name === rule.indicator);
    if (!item) continue;

    const val = parseFloat(item.value);
    if (isNaN(val)) continue;

    let matched = false;
    switch (rule.operator) {
      case '>': matched = val > rule.threshold; break;
      case '<': matched = val < rule.threshold; break;
      case '>=': matched = val >= rule.threshold; break;
      case '<=': matched = val <= rule.threshold; break;
    }

    if (matched) results.push(rule);
  }

  return results.sort((a, b) => a.priority - b.priority);
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { patientId, reportType, items } = body;

    if (!patientId || !reportType || !items || !Array.isArray(items)) {
      return NextResponse.json({ success: false, error: '缺少必要参数: patientId, reportType, items' }, { status: 400 });
    }

    const matched = matchRules(items, reportType);

    const annotations = matched.map(rule => ({
      ruleName: rule.name,
      riskLevel: rule.riskLevel,
      priority: rule.priority,
      message: rule.message,
      referral: rule.referralEnabled
        ? { enabled: true, campuses: rule.referralCampuses, departments: rule.referralDepts }
        : { enabled: false },
      wechatPush: rule.wechatPushEnabled,
    }));

    return NextResponse.json({
      success: true,
      patientId,
      reportType,
      annotationCount: annotations.length,
      annotations,
    });
  } catch {
    return NextResponse.json({ success: false, error: '请求格式错误' }, { status: 400 });
  }
}
