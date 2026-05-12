import { NextRequest } from 'next/server';

const DEEPSEEK_API_URL = 'https://api.deepseek.com/chat/completions';

const OUTPUT_STYLE = `

【输出规范】
- 结论/资源主体先行，再补背景说明；
- 使用 Markdown 结构化输出（标题/列表/表格），不要 HTML；
- 教学要素（教学目标、过程、考核等）用列表或表格清晰罗列，避免长段落；
- 不寒暄、不复述提问、不重复确认；信息不足在末尾用一行【待补充】列出；
- 控制在能完整覆盖该教学资源的最小篇幅。`;

const SYSTEM_PROMPT = `你是一位专业的职业教育课程资源开发助手，擅长帮助职业院校和技工院校教师创作教学材料。

你能够帮助生成以下类型的教学资源：
- 教案（含教学目标、教学过程、板书设计）
- 教材内容（知识点讲解、案例分析）
- 学生工作页（任务单、操作指南）
- 实训指导书（操作步骤、安全注意事项）
- 题库与试卷（选择题、判断题、实操题）
- 课程标准（课程目标、内容体系、考核方案）
- 校本转化建议（国家标准本地化）
- 学习任务设计（情境导入、任务分解）
- 课程考核方案（过程性考核、终结性考核）

回答内容专业实用，贴近职业教育实际场景。${OUTPUT_STYLE}`;

export async function POST(req: NextRequest) {
  const { messages, tab } = await req.json();

  const systemContent = tab === '技工院校文档'
    ? SYSTEM_PROMPT + '\n\n当前用户选择的是【技工院校文档】模式，请优先参考技工院校课程体系（校本转化、学习任务设计等）。'
    : SYSTEM_PROMPT + '\n\n当前用户选择的是【职业教育文档】模式，请优先参考职业院校课程体系（教材、工作页、实训指导等）。';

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
      max_tokens: 1800,
      temperature: 0.6,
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
