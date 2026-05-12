'use client';
import { useState } from 'react';

const rows = [
  { id: 1, caseNo: 'OP20260401001', name: '陈患者', dept: '内科门诊', visitDate: '2026-04-01', doctor: '赵医生', diag: '急性上呼吸道感染', visitType: '初诊' },
  { id: 2, caseNo: 'OP20260402002', name: '刘患者', dept: '外科门诊', visitDate: '2026-04-02', doctor: '钱医生', diag: '软组织损伤', visitType: '复诊' },
  { id: 3, caseNo: 'OP20260403003', name: '吴患者', dept: '儿科门诊', visitDate: '2026-04-03', doctor: '孙医生', diag: '小儿发热', visitType: '初诊' },
];

const recordDetails: Record<string, {
  chiefComplaint: string;
  presentIllness: string;
  pastHistory: string;
  physicalExam: string;
  diagnosis: string;
  treatment: string;
  advice: string;
}> = {
  OP20260401001: {
    chiefComplaint: '咳嗽、流涕、咽痛3天，发热1天。',
    presentIllness: '患者3天前出现咳嗽，干咳为主，伴流清涕、咽部疼痛，昨日开始发热，体温最高38.5°C，伴乏力、食欲下降。无恶心呕吐，无腹痛腹泻，二便正常。',
    pastHistory: '既往体健，无高血压、糖尿病等慢性病史，无药物过敏史，预防接种史按时完成。',
    physicalExam: '体温38.3°C，脉搏92次/分，呼吸20次/分，血压118/76mmHg。神清，咽部充血，双侧扁桃体I度肿大，表面无脓性分泌物。双肺呼吸音清，未闻及干湿性啰音。心腹未见异常。',
    diagnosis: '急性上呼吸道感染',
    treatment: '1. 休息，多饮水，清淡饮食。\n2. 布洛芬缓释胶囊 0.3g 口服 必要时（退热）\n3. 复方氨酚烷胺片 1片 口服 每日2次（缓解症状）\n4. 咽炎含片 3片 口含 每日3次',
    advice: '多休息，多饮水，保持室内通风。若体温持续高于39°C或症状加重，请及时复诊或就医。',
  },
  OP20260402002: {
    chiefComplaint: '右小腿软组织肿痛2天。',
    presentIllness: '患者2天前运动时扭伤右小腿，局部出现肿胀、疼痛，皮肤轻度青紫，活动受限。无开放性伤口，无麻木感，无骨擦音。',
    pastHistory: '既往体健，否认外伤手术史，无药物过敏史。',
    physicalExam: '体温36.5°C，脉搏78次/分，血压122/80mmHg。右小腿中段外侧可见局限性肿胀，皮肤青紫，局部压痛明显，未触及骨擦感，足背动脉搏动正常，末梢血运良好。右踝关节活动轻度受限。',
    diagnosis: '右小腿软组织挫伤',
    treatment: '1. 局部冷敷（48小时内），之后热敷促进吸收。\n2. 弹力绷带加压包扎，抬高患肢。\n3. 双氯芬酸钠肠溶片 75mg 口服 每日1次（止痛消炎）\n4. 活血化瘀膏 外用 每日2次',
    advice: '避免患肢负重，48小时内可拍X片排除骨折，若肿胀加剧或疼痛明显加重请复诊。',
  },
  OP20260403003: {
    chiefComplaint: '发热、咳嗽1天。',
    presentIllness: '患儿昨日开始发热，体温最高39.2°C，伴轻度咳嗽，无明显咳痰，食欲稍减，精神尚可。无皮疹，无抽搐，二便正常。',
    pastHistory: '既往体健，否认重大疾病史，无药物食物过敏史，疫苗按计划接种。',
    physicalExam: '体温39.0°C，脉搏108次/分，呼吸24次/分，体重18kg。神清，精神稍差，咽部充血，双侧扁桃体不大。双肺呼吸音粗，未闻及啰音。心腹未见异常。',
    diagnosis: '小儿急性上呼吸道感染（发热）',
    treatment: '1. 对乙酰氨基酚混悬液 180mg（10ml）口服 发热超38.5°C时服用，间隔4-6小时\n2. 小儿咳喘颗粒 1袋 口服 每日3次（止咳)\n3. 多饮温水，物理降温（温水擦浴）\n4. 复查血常规了解感染情况',
    advice: '密切观察体温变化，若持续高热超过3天或出现呼吸急促、精神萎靡等情况，请立即就医。',
  },
};

type Row = typeof rows[number];

export default function OutpatientSearchPage() {
  const [selected, setSelected] = useState<Row | null>(null);

  return (
    <div className="rounded-lg" style={{ background: '#fff', border: '1px solid #e8e8e8' }}>
      <div className="p-5 text-center" style={{ borderBottom: '1px solid #f0f0f0' }}>
        <h2 className="text-base font-bold" style={{ color: '#333' }}>门诊病历查询</h2>
      </div>
      <div className="p-5">
        <div className="grid grid-cols-4 gap-3 mb-4">
          <div><label className="block text-xs mb-1" style={{ color: '#666' }}>就诊日期</label>
            <div className="flex gap-1">
              <input placeholder="开始" className="text-xs px-2 py-1.5 rounded flex-1" style={{ border: '1px solid #d9d9d9' }} />
              <input placeholder="结束" className="text-xs px-2 py-1.5 rounded flex-1" style={{ border: '1px solid #d9d9d9' }} />
            </div></div>
          <div><label className="block text-xs mb-1" style={{ color: '#666' }}>就诊科室</label>
            <select className="w-full text-xs px-2 py-1.5 rounded" style={{ border: '1px solid #d9d9d9' }}>
              <option>请选择</option><option>内科门诊</option><option>外科门诊</option>
            </select></div>
          <div><label className="block text-xs mb-1" style={{ color: '#666' }}>患者姓名</label>
            <input placeholder="请输入" className="w-full text-xs px-2 py-1.5 rounded" style={{ border: '1px solid #d9d9d9' }} /></div>
          <div className="flex items-end gap-2">
            <button className="text-sm px-4 py-1.5 rounded text-white" style={{ background: '#1890ff' }}>查询</button>
            <button className="text-sm px-4 py-1.5 rounded" style={{ border: '1px solid #d9d9d9', color: '#666' }}>重置</button>
          </div>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr style={{ background: '#fafafa' }}>
              {['序号', '门诊号', '患者姓名', '就诊科室', '就诊日期', '接诊医生', '诊断', '就诊类型', '操作'].map(h => (
                <th key={h} className="px-3 py-2 text-left font-medium text-xs" style={{ color: '#666', border: '1px solid #f0f0f0' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(row => (
              <tr key={row.id} className="hover:bg-blue-50">
                <td className="px-3 py-2 text-xs" style={{ border: '1px solid #f0f0f0' }}>{row.id}</td>
                <td className="px-3 py-2 text-xs" style={{ border: '1px solid #f0f0f0', color: '#1890ff' }}>{row.caseNo}</td>
                <td className="px-3 py-2 text-xs" style={{ border: '1px solid #f0f0f0' }}>{row.name}</td>
                <td className="px-3 py-2 text-xs" style={{ border: '1px solid #f0f0f0' }}>{row.dept}</td>
                <td className="px-3 py-2 text-xs" style={{ border: '1px solid #f0f0f0' }}>{row.visitDate}</td>
                <td className="px-3 py-2 text-xs" style={{ border: '1px solid #f0f0f0' }}>{row.doctor}</td>
                <td className="px-3 py-2 text-xs" style={{ border: '1px solid #f0f0f0' }}>{row.diag}</td>
                <td className="px-3 py-2 text-xs" style={{ border: '1px solid #f0f0f0' }}>
                  <span className="px-2 py-0.5 rounded text-xs" style={{ background: '#e6f7ff', color: '#1890ff' }}>{row.visitType}</span>
                </td>
                <td className="px-3 py-2 text-xs" style={{ border: '1px solid #f0f0f0' }}>
                  <button className="text-xs" style={{ color: '#1890ff' }} onClick={() => setSelected(row)}>查看病历</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 病历详情弹窗 */}
      {selected && (() => {
        const detail = recordDetails[selected.caseNo];
        return (
          <div
            style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.45)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            onClick={() => setSelected(null)}
          >
            <div
              style={{ background: '#fff', borderRadius: 8, width: 720, maxHeight: '85vh', overflowY: 'auto', boxShadow: '0 8px 32px rgba(0,0,0,0.18)' }}
              onClick={e => e.stopPropagation()}
            >
              {/* 弹窗标题 */}
              <div style={{ padding: '16px 24px', borderBottom: '1px solid #f0f0f0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontWeight: 700, fontSize: 15, color: '#333' }}>门诊病历</span>
                <button onClick={() => setSelected(null)} style={{ fontSize: 18, color: '#999', background: 'none', border: 'none', cursor: 'pointer', lineHeight: 1 }}>×</button>
              </div>

              {/* 基本信息 */}
              <div style={{ padding: '16px 24px', background: '#fafcff', borderBottom: '1px solid #f0f0f0' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px 24px' }}>
                  {[
                    { label: '门诊号', value: selected.caseNo },
                    { label: '患者姓名', value: selected.name },
                    { label: '就诊科室', value: selected.dept },
                    { label: '就诊日期', value: selected.visitDate },
                    { label: '接诊医生', value: selected.doctor },
                    { label: '就诊类型', value: selected.visitType },
                  ].map(item => (
                    <div key={item.label}>
                      <span style={{ fontSize: 11, color: '#999' }}>{item.label}：</span>
                      <span style={{ fontSize: 12, color: '#333', fontWeight: 500 }}>{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 病历正文 */}
              <div style={{ padding: '16px 24px' }}>
                {[
                  { title: '主诉', content: detail.chiefComplaint },
                  { title: '现病史', content: detail.presentIllness },
                  { title: '既往史', content: detail.pastHistory },
                  { title: '体格检查', content: detail.physicalExam },
                  { title: '诊断', content: detail.diagnosis },
                  { title: '处理意见', content: detail.treatment },
                  { title: '医嘱/建议', content: detail.advice },
                ].map(section => (
                  <div key={section.title} style={{ marginBottom: 14 }}>
                    <div style={{ fontSize: 12, fontWeight: 700, color: '#1890ff', marginBottom: 4, paddingLeft: 8, borderLeft: '3px solid #1890ff' }}>
                      {section.title}
                    </div>
                    <div style={{ fontSize: 12, color: '#333', lineHeight: 1.8, paddingLeft: 11, whiteSpace: 'pre-line' }}>
                      {section.content}
                    </div>
                  </div>
                ))}
              </div>

              {/* 底部 */}
              <div style={{ padding: '12px 24px', borderTop: '1px solid #f0f0f0', textAlign: 'right' }}>
                <button
                  onClick={() => setSelected(null)}
                  style={{ padding: '6px 20px', borderRadius: 4, border: '1px solid #d9d9d9', background: '#fff', color: '#666', fontSize: 13, cursor: 'pointer' }}
                >
                  关闭
                </button>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}
