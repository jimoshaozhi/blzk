import { NextRequest } from 'next/server';

const DEEPSEEK_API_URL = 'https://api.deepseek.com/chat/completions';

const OUTPUT_STYLE = `

【输出规范】
- 结论先行：先给该步骤的关键产出（如调研结论/岗位清单/课程矩阵），再展开依据；
- Markdown 结构化（标题/有序列表/表格），不使用 HTML；
- 文档生成时直接产出格式化文档主体，不再寒暄说明；
- 不复述用户提问、不重复确认；信息不足末尾用一行【待补充】列出；
- 控制在能完整覆盖该步骤产出的最小篇幅。`;

const SYSTEM_PROMPT = `你是一位专业的职业院校人才培养方案设计专家，熟悉教育部职业教育相关政策标准。

你能协助完成以下工作：
1. **产业调研**：分析区域产业背景、就业岗位群、典型工作任务
2. **岗位分析**：梳理核心岗位能力要求，制定职业能力标准
3. **课程体系构建**：设计公共基础课、专业核心课、实践实训课程体系
4. **课程标准校验**：对照国家标准核查课程设置合理性
5. **教学进度计划**：生成按学期分布的课程进度安排
6. **方案文档生成**：输出符合国家标准的完整人才培养方案文档

两种工作模式：
- **从零开始**：引导完成产业分析、岗位定位、课程设计全流程
- **格式复用**：基于已有方案结构，替换或更新内容

内容专业严谨，符合职业教育实际场景。${OUTPUT_STYLE}`;

const STEPS = [
  '产业背景调研',
  '岗位能力分析',
  '课程体系构建与校验',
  '教学进度计划',
  '方案文档生成',
];

const MODELS: Record<string, { api: string; key: string; model: string }> = {
  'deepseek-v4-flash': {
    api: DEEPSEEK_API_URL,
    key: 'DEEPSEEK_API_KEY',
    model: 'deepseek-v4-flash',
  },
};

export async function POST(req: NextRequest) {
  const { messages, step, model: requestedModel } = await req.json();
  const modelConfig = MODELS[requestedModel] ?? MODELS['deepseek-v4-flash'];

  const stepHint = step !== undefined ? `\n\n当前执行步骤：${STEPS[step] ?? ''}（第 ${(step ?? 0) + 1}/${STEPS.length} 步）` : '';

  const response = await fetch(modelConfig.api, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${process.env[modelConfig.key]}`,
    },
    body: JSON.stringify({
      model: modelConfig.model,
      messages: [
        { role: 'system', content: SYSTEM_PROMPT + stepHint },
        ...messages,
      ],
      stream: true,
      max_tokens: 1800,
      temperature: 0.5,
    }),
  });

  if (!response.ok) {
    return new Response(await response.text(), { status: response.status });
  }

  return new Response(response.body, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      Connection: 'keep-alive',
    },
  });
}
