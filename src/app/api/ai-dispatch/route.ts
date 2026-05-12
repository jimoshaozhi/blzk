import { NextRequest, NextResponse } from 'next/server';

const DEEPSEEK_API_URL = 'https://api.deepseek.com/chat/completions';

const NURSES_INFO = `可用护士资源：
1. 王丽护士 - 擅长：术后护理、换药护理 | 评分4.95 | 当日已接3单 | 距离患者3.2km | 外科专长
2. 张芳护士 - 擅长：产后护理、母婴护理 | 评分4.90 | 当日已接2单 | 距离患者1.8km | 妇产科专长
3. 刘婷护士 - 擅长：老年护理、老年陪护 | 评分4.85 | 当日已接2单 | 距离患者4.5km | 老年科专长
4. 陈梅护士 - 擅长：换药护理、静脉输液 | 评分4.12 | 当日已接1单 | 距离患者2.1km | 近期评分下降
5. 林静护士 - 擅长：静脉输液、术后护理 | 评分4.78 | 当日已接1单 | 距离患者5.0km | 内科专长
6. 赵敏护士 - 擅长：母婴护理、产后护理 | 评分4.92 | 当日已接0单 | 距离患者2.3km | 妇产科专长`;

const SYSTEM_PROMPT = `你是AI护理服务平台的智能派单引擎。根据订单信息和可用护士资源，推荐最佳护士并说明理由。

${NURSES_INFO}

匹配规则优先级：
1. 专业对口（服务项目与护士擅长领域匹配）
2. 护士评分（优先高评分护士）
3. 地理距离（距离近优先）
4. 工作负载（当日接单少的优先）
5. 近期服务质量（评分下降的护士降低优先级）

请严格按以下JSON格式返回，不要输出任何其他内容：
{
  "recommendNurse": "推荐护士姓名",
  "matchScore": 匹配度分数(0-100),
  "reasons": ["理由1", "理由2", "理由3"],
  "alternatives": [
    { "nurse": "备选护士1", "score": 分数, "reason": "简短理由" },
    { "nurse": "备选护士2", "score": 分数, "reason": "简短理由" }
  ]
}`;

export async function POST(req: NextRequest) {
  const { order } = await req.json();

  const userMessage = `请为以下订单智能派单：
订单号：${order.id}
患者：${order.patient}
服务项目：${order.service}
医院科室：${order.hospital} ${order.dept}
服务日期：${order.date}
服务时段：${order.time}
金额：¥${order.amount}`;

  const response = await fetch(DEEPSEEK_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${process.env.DEEPSEEK_API_KEY}`,
    },
    body: JSON.stringify({
      model: 'deepseek-v4-flash',
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: userMessage },
      ],
      stream: false,
      temperature: 0.3,
    }),
  });

  if (!response.ok) {
    const err = await response.text();
    return new Response(err, { status: response.status });
  }

  const data = await response.json();
  const content = data.choices?.[0]?.message?.content || '';

  try {
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    const parsed = JSON.parse(jsonMatch ? jsonMatch[0] : content);
    return NextResponse.json(parsed);
  } catch {
    return NextResponse.json(
      { error: 'AI分析失败', raw: content.slice(0, 200) },
      { status: 500 }
    );
  }
}
