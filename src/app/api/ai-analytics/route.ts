import { NextRequest, NextResponse } from 'next/server';

const DEEPSEEK_API_URL = 'https://api.deepseek.com/chat/completions';

const SYSTEM_PROMPT = `你是AI护理服务平台的智能运营分析师。根据提供的平台运营数据，给出专业的分析和建议。

你需要分析三个维度，每个维度返回一个 highlight（核心结论，10字以内）和 desc（详细分析，50-80字）。

运营数据如下：
- 本周每日AI派单数据：周一36单, 周二40单, 周三33单, 周四50单, 周五60单, 周六72单, 周日57单
- 本周每日人工派单数据：周一6单, 周二7单, 周三5单, 周四6单, 周五7单, 周六7单, 周日6单
- 服务项目营收：术后护理¥87,360(312单,+12.3%), 产后护理¥78,400(245单,+8.7%), 老年护理¥39,600(198单,+15.2%), 母婴护理¥63,460(167单,-2.4%)
- AI派单成功率94.6%, 智能匹配准确率97.8%, AI响应时间1.2s
- 异常监控：订单异常3项, 评分异常1项(护士陈梅评分骤降), 超时预警5项, 投诉风险2项
- 用户画像：31-45岁占28%, 46-60岁占25%, 19-30岁占22%

请严格按以下JSON格式返回，不要输出任何其他内容：
{
  "demand": { "highlight": "...", "desc": "..." },
  "revenue": { "highlight": "...", "desc": "..." },
  "suggestion": { "highlight": "...", "desc": "..." }
}

demand是需求预测，revenue是营收预测，suggestion是运营建议。`;

export async function POST(req: NextRequest) {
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
        { role: 'user', content: '请根据以上数据，给出本周的需求预测、营收预测和运营建议。' },
      ],
      stream: false,
      temperature: 0.7,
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
    return NextResponse.json({
      demand: { highlight: '预测生成失败', desc: content.slice(0, 100) },
      revenue: { highlight: '预测生成失败', desc: '请稍后重试' },
      suggestion: { highlight: '建议生成失败', desc: '请稍后重试' },
    });
  }
}
