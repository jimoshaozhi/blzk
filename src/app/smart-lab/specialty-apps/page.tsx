'use client';

import { Heart, Stethoscope, Wind, Beaker, FlaskConical, Droplets, Pill, Dna } from 'lucide-react';

const apps = [
  {
    name: 'Grace缺血风险评估',
    desc: 'Grace评分为国际指南推荐作为ACS入院和出院时以及院外的主要评分工具之一',
    icon: Heart,
    color: '#FF4D4F',
    bg: 'bg-red-50',
  },
  {
    name: '老年肾上腺皮质功能不全辅助分析',
    desc: '根据血糖、血钠、血钾、血钙等指标对60岁以上老人进行分析',
    icon: Stethoscope,
    color: '#FAAD14',
    bg: 'bg-amber-50',
  },
  {
    name: '血气分析智能解读',
    desc: '血气指标智能解读工具是临床工作中多个场景下的必备利器',
    icon: Wind,
    color: '#1677FF',
    bg: 'bg-blue-50',
  },
  {
    name: 'CKD分期评分工具',
    desc: '根据GFR下降的程度可将CKD分为5期',
    icon: Beaker,
    color: '#52C41A',
    bg: 'bg-green-50',
  },
  {
    name: '胃黏膜血清学检测综合分析应用',
    desc: '根据胃泌素+幽门螺杆菌检验推理知识整理',
    icon: FlaskConical,
    color: '#722ED1',
    bg: 'bg-purple-50',
  },
  {
    name: '胸水渗出液/漏出液鉴别-light标准',
    desc: '将胸腔积液分为渗出液和漏出液的鉴别',
    icon: Droplets,
    color: '#13C2C2',
    bg: 'bg-teal-50',
  },
  {
    name: '甲状腺术后用药随访应用',
    desc: '与甲乳外科联合后用药随访应用',
    icon: Pill,
    color: '#EB2F96',
    bg: 'bg-pink-50',
  },
  {
    name: '泛癌种辅助诊断模型',
    desc: '恶性肿瘤的早期筛查工具',
    icon: Dna,
    color: '#FA8C16',
    bg: 'bg-orange-50',
  },
];

export default function SpecialtyAppsPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-white border-b border-slate-200 px-6 py-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-xl font-semibold text-slate-800">专病应用</h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-4 gap-5">
          {apps.map((app) => {
            const Icon = app.icon;
            return (
              <div
                key={app.name}
                className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 hover:shadow-md transition cursor-pointer group"
              >
                <div className="flex flex-col items-center text-center">
                  <div
                    className={`w-14 h-14 rounded-full ${app.bg} flex items-center justify-center mb-4`}
                  >
                    <Icon className="w-7 h-7" style={{ color: app.color }} />
                  </div>
                  <h3 className="text-sm font-semibold text-slate-800 group-hover:text-[#1677FF] transition mb-2 line-clamp-1">
                    {app.name}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">{app.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
