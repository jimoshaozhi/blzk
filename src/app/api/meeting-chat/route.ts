import { NextRequest } from 'next/server';

const DEEPSEEK_API_URL = 'https://api.deepseek.com/chat/completions';

const OUTPUT_STYLE = `

【输出规范】
- 结论先行：第一段就给关键判断/答案/纪要核心；
- 用 Markdown 结构化（标题/有序列表/表格），不要使用 HTML；
- 每个要点保持 1–2 行，保留关键数据、人名、时间、责任方；
- 不寒暄、不复述用户提问、不反问"请先确认"；如信息不足，仅在末尾用 1 行【待补充信息】列出；
- 控制在能完整覆盖该任务的最小篇幅，禁止冗长铺陈与重复总结。`;

const TAB_PROMPTS: Record<string, string> = {
  '会议纪要': `你是会议纪要专家。根据用户提供的会议内容，按需输出：会议摘要 / 关键议题 / 讨论要点 / 录音转写整理 / 标准纪要格式。
默认输出结构：① 会议基本信息（时间/参会人/主题）② 核心议题与决议 ③ 各方观点要点 ④ 行动项（责任人+时限）⑤ 风险与待跟进。${OUTPUT_STYLE}`,

  '决议提取': `你是决议提取专家。从用户提供的会议内容中精准抽取决议、依据、责任人、优先级与执行标记。
默认输出表格列：决议事项 | 依据 | 责任人/配合方 | 优先级 | 完成时限 | 验收标准。${OUTPUT_STYLE}`,

  '任务跟踪': `你是任务跟踪管家。基于会议决策或任务清单，输出行动项分解、进度跟踪、障碍识别、催办通知或复盘报告。
默认输出：① 任务清单（任务/责任人/时限/状态）② 偏差与风险 ③ 下一步行动建议；如生成催办，按"@责任人 + 行动项 + 截止 + 验收"格式。${OUTPUT_STYLE}`,

  '跨境会议': `你是跨境会议助手，专注多语言、跨文化沟通与跨境决策。
默认输出：① 各方核心立场与诉求 ② 分歧/共识/妥协空间 ③ 关键术语对照（中⇄外）④ 跨文化注意事项 ⑤ 推荐谈判/沟通策略；必要时给双语版本。${OUTPUT_STYLE}`,

  '合规记录': `你是合规记录顾问，专注会议内容合规记录、跨境数据处理与审计追溯。
默认输出：① 涉及法规与合规要求 ② 风险点与等级（高/中/低）③ 整改/管控建议 ④ 审计证据清单 ⑤ 数据脱敏/留存要点。${OUTPUT_STYLE}`,
};

export async function POST(req: NextRequest) {
  const { messages, tab } = await req.json();

  const systemContent = TAB_PROMPTS[tab] || TAB_PROMPTS['会议纪要'];

  const response = await fetch(DEEPSEEK_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${process.env.DEEPSEEK_API_KEY}`,
    },
    body: JSON.stringify({
      model: 'deepseek-v4-flash',
      messages: [{ role: 'system', content: systemContent }, ...messages],
      stream: true,
      max_tokens: 1500,
      temperature: 0.5,
    }),
  });

  if (!response.ok) {
    const err = await response.text();
    return new Response(err, { status: response.status });
  }

  // Pass the SSE stream through
  return new Response(response.body, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      Connection: 'keep-alive',
    },
  });
}
