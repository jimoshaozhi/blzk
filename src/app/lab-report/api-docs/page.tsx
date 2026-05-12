'use client';

import { useState } from 'react';
import { Copy, CheckCircle, Server, FileJson, ArrowRight, Code, Shield } from 'lucide-react';

const baseUrl = '/api/lab-report';

const requestExample = JSON.stringify({
  patientId: 'P20260001',
  reportType: '门诊',
  items: [
    { name: '空腹血糖', value: '8.5', unit: 'mmol/L' },
    { name: '糖化血红蛋白', value: '7.2', unit: '%' },
    { name: '总胆固醇', value: '6.8', unit: 'mmol/L' },
  ],
}, null, 2);

const responseExample = JSON.stringify({
  success: true,
  patientId: 'P20260001',
  reportType: '门诊',
  annotationCount: 3,
  annotations: [
    {
      ruleName: '空腹血糖偏高',
      riskLevel: '高',
      priority: 1,
      message: '空腹血糖<b>明显偏高</b>（8.5 mmol/L），建议尽快至内分泌科就诊复查。',
      referral: { enabled: true, campuses: ['总院'], departments: ['内分泌科'] },
      wechatPush: true,
    },
    {
      ruleName: '糖化血红蛋白异常',
      riskLevel: '中',
      priority: 2,
      message: '糖化血红蛋白偏高（7.2%），提示近3个月<b>血糖控制欠佳</b>，建议调整治疗方案。',
      referral: { enabled: true, campuses: ['总院', '东院区'], departments: ['内分泌科'] },
      wechatPush: false,
    },
    {
      ruleName: '总胆固醇偏高',
      riskLevel: '低',
      priority: 5,
      message: '总胆固醇偏高（6.8 mmol/L），建议<b>低脂饮食</b>并定期复查血脂。',
      referral: { enabled: false },
      wechatPush: false,
    },
  ],
}, null, 2);

const paramRows = [
  { name: 'patientId', type: 'string', required: '是', desc: '患者唯一标识' },
  { name: 'reportType', type: 'string', required: '是', desc: '报告类型：门诊 / 住院' },
  { name: 'items', type: 'array', required: '是', desc: '检验项目数组' },
  { name: 'items[].name', type: 'string', required: '是', desc: '检验指标名称（如：空腹血糖）' },
  { name: 'items[].value', type: 'string', required: '是', desc: '检验结果数值' },
  { name: 'items[].unit', type: 'string', required: '是', desc: '单位（如：mmol/L）' },
];

const respRows = [
  { name: 'success', type: 'boolean', desc: '是否成功' },
  { name: 'patientId', type: 'string', desc: '患者ID（回传）' },
  { name: 'annotationCount', type: 'number', desc: '命中注解规则数' },
  { name: 'annotations', type: 'array', desc: '注解提示列表（按优先级排序）' },
  { name: 'annotations[].ruleName', type: 'string', desc: '命中规则名称' },
  { name: 'annotations[].riskLevel', type: 'string', desc: '风险等级：高/中/低' },
  { name: 'annotations[].priority', type: 'number', desc: '优先级（数字越小越优先）' },
  { name: 'annotations[].message', type: 'string', desc: '提示语（可含HTML加粗标记）' },
  { name: 'annotations[].referral', type: 'object', desc: '转诊配置（含 enabled, campuses, departments）' },
  { name: 'annotations[].wechatPush', type: 'boolean', desc: '是否微信推送' },
];

export default function ApiDocsPage() {
  const [copiedReq, setCopiedReq] = useState(false);
  const [copiedResp, setCopiedResp] = useState(false);

  const copyToClipboard = (text: string, setter: (v: boolean) => void) => {
    navigator.clipboard.writeText(text);
    setter(true);
    setTimeout(() => setter(false), 2000);
  };

  return (
    <div className="p-6 space-y-6 max-w-4xl">
      <div>
        <h1 className="text-xl font-semibold text-slate-800">LIS系统对接 API 文档</h1>
        <p className="mt-1 text-sm text-slate-500">供LIS系统传入患者报告数据，返回AI注解提示内容，可将结果打印在纸质报告单上。</p>
      </div>

      {/* 接口概览 */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 space-y-4">
        <h2 className="text-base font-semibold text-slate-700 flex items-center gap-2"><Server size={16} className="text-[#1677FF]" />接口概览</h2>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="space-y-2">
            <div className="flex items-center gap-2"><span className="text-slate-500 w-20">请求地址</span><code className="bg-slate-100 px-2 py-1 rounded text-xs font-mono">POST {baseUrl}</code></div>
            <div className="flex items-center gap-2"><span className="text-slate-500 w-20">Content-Type</span><code className="bg-slate-100 px-2 py-1 rounded text-xs font-mono">application/json</code></div>
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-2"><span className="text-slate-500 w-20">认证方式</span><code className="bg-slate-100 px-2 py-1 rounded text-xs font-mono">Bearer Token</code></div>
            <div className="flex items-center gap-2"><span className="text-slate-500 w-20">响应格式</span><code className="bg-slate-100 px-2 py-1 rounded text-xs font-mono">JSON</code></div>
          </div>
        </div>
      </div>

      {/* 调用流程 */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
        <h2 className="text-base font-semibold text-slate-700 flex items-center gap-2 mb-4"><ArrowRight size={16} className="text-[#1677FF]" />调用流程</h2>
        <div className="flex items-center gap-3 text-sm">
          {['LIS系统采集报告数据', '调用POST接口', '系统匹配注解规则', '返回注解结果', 'LIS打印到纸质报告'].map((s, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="flex items-center gap-2 bg-blue-50 text-[#1677FF] px-3 py-2 rounded-lg font-medium">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#1677FF] text-white text-xs">{i + 1}</span>
                {s}
              </div>
              {i < 4 && <ArrowRight size={14} className="text-slate-300" />}
            </div>
          ))}
        </div>
      </div>

      {/* 请求参数 */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
        <h2 className="text-base font-semibold text-slate-700 flex items-center gap-2 mb-4"><FileJson size={16} className="text-[#1677FF]" />请求参数</h2>
        <table className="w-full text-sm">
          <thead><tr className="bg-slate-50 text-slate-600"><th className="text-left px-3 py-2 font-medium">参数名</th><th className="text-left px-3 py-2 font-medium">类型</th><th className="text-left px-3 py-2 font-medium">必填</th><th className="text-left px-3 py-2 font-medium">说明</th></tr></thead>
          <tbody>
            {paramRows.map(r => (
              <tr key={r.name} className="border-t border-slate-100"><td className="px-3 py-2 font-mono text-xs text-[#1677FF]">{r.name}</td><td className="px-3 py-2 text-slate-500">{r.type}</td><td className="px-3 py-2">{r.required === '是' ? <span className="text-red-500">是</span> : '否'}</td><td className="px-3 py-2 text-slate-600">{r.desc}</td></tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 请求示例 */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base font-semibold text-slate-700 flex items-center gap-2"><Code size={16} className="text-[#1677FF]" />请求示例</h2>
          <button onClick={() => copyToClipboard(requestExample, setCopiedReq)} className="flex items-center gap-1 text-xs text-slate-500 hover:text-[#1677FF]">
            {copiedReq ? <><CheckCircle size={13} className="text-green-500" />已复制</> : <><Copy size={13} />复制</>}
          </button>
        </div>
        <pre className="bg-slate-900 text-green-400 rounded-lg p-4 text-xs overflow-x-auto font-mono">{requestExample}</pre>
      </div>

      {/* 响应参数 */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
        <h2 className="text-base font-semibold text-slate-700 flex items-center gap-2 mb-4"><Shield size={16} className="text-[#1677FF]" />响应参数</h2>
        <table className="w-full text-sm">
          <thead><tr className="bg-slate-50 text-slate-600"><th className="text-left px-3 py-2 font-medium">字段</th><th className="text-left px-3 py-2 font-medium">类型</th><th className="text-left px-3 py-2 font-medium">说明</th></tr></thead>
          <tbody>
            {respRows.map(r => (
              <tr key={r.name} className="border-t border-slate-100"><td className="px-3 py-2 font-mono text-xs text-[#1677FF]">{r.name}</td><td className="px-3 py-2 text-slate-500">{r.type}</td><td className="px-3 py-2 text-slate-600">{r.desc}</td></tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 响应示例 */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base font-semibold text-slate-700 flex items-center gap-2"><Code size={16} className="text-[#1677FF]" />响应示例</h2>
          <button onClick={() => copyToClipboard(responseExample, setCopiedResp)} className="flex items-center gap-1 text-xs text-slate-500 hover:text-[#1677FF]">
            {copiedResp ? <><CheckCircle size={13} className="text-green-500" />已复制</> : <><Copy size={13} />复制</>}
          </button>
        </div>
        <pre className="bg-slate-900 text-green-400 rounded-lg p-4 text-xs overflow-x-auto font-mono">{responseExample}</pre>
      </div>
    </div>
  );
}
