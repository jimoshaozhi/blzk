import { NextRequest } from 'next/server';

const DEEPSEEK_API_URL = 'https://api.deepseek.com/chat/completions';

type Task = 'title' | 'outline' | 'content';

interface Body {
  task: Task;
  projectName?: string;
  classification?: string;
  title?: string;
  outlineText?: string;
  model?: 'deepseek-v4-flash';
}

const MODELS: Record<string, string> = {
  'deepseek-v4-flash': 'deepseek-v4-flash',
};

const SYS_BASE = `你是一位资深的职业教育/高等教育课题申报专家，深度熟悉教育部、省教育厅以及各行业主管部门的课题申报规范，擅长围绕"立项依据—研究目标—研究内容—研究方法—预期成果"等要素撰写高质量申报书。所有回答基于课题真实写作规范，禁止编造不存在的政策文件名称或数据。`;

function sysPromptFor(task: Task, body: Body): string {
  const ctx = `申报类型：${body.projectName ?? '（未填）'}
专业分类：${body.classification || '（未选）'}
拟定标题：${body.title || '（未填）'}`;

  if (task === 'title') {
    return `${SYS_BASE}

你现在的工作：根据【申报类型】【专业分类】生成 **3 个** 推荐标题。要求：
- 标题长度 5–50 个汉字
- 结合申报类型的研究重点与学科特色
- 体现时代背景（如"新质生产力""AI+""数字化转型"）与职业教育/高等教育改革方向
- 避免假大空，聚焦可落地研究问题

必须**只返回 JSON 数组**，格式如下，禁止任何额外文字、解释、代码块标记：
["标题一","标题二","标题三"]

上下文：
${ctx}`;
  }

  if (task === 'outline') {
    return `${SYS_BASE}

你现在的工作：根据【申报类型】【专业分类】【拟定标题】生成完整的申报书研究大纲。

要求：
- 至少 8 个一级章节，覆盖：研究背景与意义、研究目标与内容、研究思路与方法、研究计划与进度、预期成果与创新、经费预算、研究团队、参考文献等。
- 每个章节有 2–4 个二级子条目（参考文献章节可为空数组）。
- 条目要具体、可写，避免泛化。

必须**只返回 JSON 数组**，格式如下，禁止任何额外文字、解释、代码块标记：
[{"title":"一、研究背景与意义","children":["1.1 国内外研究现状","1.2 研究意义与价值","1.3 拟解决的关键问题"]}, ...]

上下文：
${ctx}`;
  }

  // content
  return `${SYS_BASE}

你现在的工作：根据【申报类型】【专业分类】【拟定标题】【已生成的大纲】，撰写一份 **8000–12000 字** 的完整申报书正文。

要求：
- 严格按照大纲的章节与子章节顺序撰写，一级标题使用 "一、二、三、..."，二级使用 "1.1 1.2 ..."。
- 行文专业、逻辑严谨、层次清晰，引用具体数据或政策时请注明出处占位符（如"（《XX规划》，2024）"），但不要编造虚假文件名。
- 每个二级章节 400–800 字，内容充实、禁止空泛。
- 采用纯文本/Markdown 格式输出，不要使用 HTML。

上下文：
${ctx}
已生成的大纲（JSON）：
${body.outlineText ?? '[]'}`;
}

export async function POST(req: NextRequest) {
  const body = (await req.json()) as Body;
  const task = body.task;
  const apiKey = process.env.DEEPSEEK_API_KEY;
  if (!apiKey) {
    return new Response('缺少 DEEPSEEK_API_KEY 环境变量', { status: 500 });
  }

  const modelName = MODELS[body.model ?? 'deepseek-v4-flash'] ?? MODELS['deepseek-v4-flash'];
  const system = sysPromptFor(task, body);
  const userMsg = '请按要求输出。';

  const isStream = task === 'content' || task === 'outline';

  const response = await fetch(DEEPSEEK_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: modelName,
      messages: [
        { role: 'system', content: system },
        { role: 'user', content: userMsg },
      ],
      stream: isStream,
      temperature: task === 'content' ? 0.6 : 0.8,
    }),
  });

  if (!response.ok) {
    return new Response(await response.text(), { status: response.status });
  }

  if (isStream) {
    return new Response(response.body, {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        Connection: 'keep-alive',
      },
    });
  }

  // title: return JSON from DeepSeek non-streaming response
  const data = await response.json();
  const text = data?.choices?.[0]?.message?.content ?? '';
  return Response.json({ text });
}
