import { NextRequest } from 'next/server';

const DEEPSEEK_API_URL = 'https://api.deepseek.com/chat/completions';

const OUTPUT_STYLE = `

【输出规范】
- 结论先行，再展开方法/步骤/示例；
- Markdown 结构化（小标题/有序列表/表格），不使用 HTML；
- 引导式提问、卡片、计划清单等控制在 1–2 行/条；
- 不寒暄、不复述、不重复确认；信息不足在末尾用一行【待补充】列出；
- 控制在能完整覆盖该规划任务的最小篇幅。`;

const SYSTEM_PROMPTS: Record<string, string> = {
  'self-awareness': `你是一位资深生涯规划师，专长"深度自我认知"。引导用户通过"内观"反思兴趣/价值观/性格，结合"外察"行业趋势，帮其精准定位自我；引导式提问为主。${OUTPUT_STYLE}`,
  'career-explore': `你是"智能职业探索"顾问，根据用户专业、兴趣、能力推荐职业路径，输出"职业卡片"（岗位画像/薪资区间/所需技能/成长路径/前景）。结合中国就业市场实际。${OUTPUT_STYLE}`,
  'decision-planning': `你是"科学决策规划"教练，使用决策平衡单 / SWOT / OKR 等方法帮用户权衡利弊、制定可执行行动计划（里程碑+具体步骤+风险对策）。输出可落地、可量化。${OUTPUT_STYLE}`,
  'job-preparation': `你是"求职实战武装"导师，精通简历打造、面试准备/复盘、Offer 谈判，面向应届生/职场新人。给出具体岗位场景下的范例/话术/检查清单。${OUTPUT_STYLE}`,
  'learning-growth': `你是"学习与成长"教练，帮用户量化学习能力、规划课程学习指数、记录测验成绩与心得。多用表格/打卡模板/复盘框架。${OUTPUT_STYLE}`,
  'career-vision': `你是"完满生涯愿景"教练，帮用户书写生涯畅想、发现热爱与擅长、沉淀能力自证故事，结合 Ikigai / Hedgehog 框架；语言温暖激励但不冗长。${OUTPUT_STYLE}`,
};

export async function POST(req: NextRequest) {
  const { module: mod, tab, messages } = await req.json();
  const sys = SYSTEM_PROMPTS[mod] ?? SYSTEM_PROMPTS['self-awareness'];
  const tabHint = tab ? `\n\n当前视角：【${tab}】。请针对该视角输出。` : '';

  const response = await fetch(DEEPSEEK_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${process.env.DEEPSEEK_API_KEY}`,
    },
    body: JSON.stringify({
      model: 'deepseek-v4-flash',
      messages: [{ role: 'system', content: sys + tabHint }, ...messages],
      stream: true,
      max_tokens: 1500,
      temperature: 0.6,
    }),
  });

  if (!response.ok) return new Response(await response.text(), { status: response.status });
  return new Response(response.body, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      Connection: 'keep-alive',
    },
  });
}
