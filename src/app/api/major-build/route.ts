import { NextRequest } from 'next/server';

const DEEPSEEK_API_URL = 'https://api.deepseek.com/chat/completions';

const OUTPUT_STYLE = `

【输出规范】
- 结论/产出先行：第一段直接给该任务的核心结论或主表，再展开依据；
- Markdown 结构化（小标题/有序列表/表格），不使用 HTML；
- 数据/标准/比例等用表格呈现，文字段落避免冗长；
- 不寒暄、不复述提问、不重复确认；信息不足末尾用一行【待补充】列出；
- 控制在能完整覆盖该任务的最小篇幅。`;

const STEP_PROMPTS: Record<string, string> = {
  '专业需求调研': `你是职业教育专业建设专家，正在执行"专业需求调研"。
任务：行业数据分析、政策文件解读、竞品专业分析、调研报告生成。
要求：数据翔实、分析透彻。${OUTPUT_STYLE}`,

  '培养方案制定': `你是职业教育人才培养方案设计专家，正在执行"培养方案制定"。
任务：方案框架生成、标准合规校验、能力矩阵构建、方案文档输出。
要求：学时比例、实践占比等符合教育部最新要求。${OUTPUT_STYLE}`,

  '课程体系设计': `你是课程体系设计专家，正在执行"课程体系设计"。
任务：课程体系校验、课程内容生成、知识图谱构建、课程资源推荐。
要求：理清课程间逻辑关系（先修/后续）。${OUTPUT_STYLE}`,

  '师资队伍建设': `你是师资建设规划专家，正在执行"师资队伍建设"。
任务：师资结构分析、培训方案推荐、教学评价分析、双师认定辅助。${OUTPUT_STYLE}`,

  '实训基地落地': `你是实训基地建设专家，正在执行"实训基地落地"。
任务：建设方案生成、设备清单推荐、利用率分析、虚拟仿真资源推荐。
要求：注意预算合理性。${OUTPUT_STYLE}`,

  '评估验收': `你是专业建设评估验收专家，正在执行"评估验收"。
任务：数据汇总分析、自评报告生成、对标差距分析、改进建议生成。
要求：客观、可操作。${OUTPUT_STYLE}`,
};

const MODELS: Record<string, { model: string }> = {
  'deepseek-v4-flash': { model: 'deepseek-v4-flash' },
};

export async function POST(req: NextRequest) {
  const { step, taskName, majorInfo, model: requestedModel } = await req.json();
  const modelConfig = MODELS[requestedModel] ?? MODELS['deepseek-v4-flash'];
  const systemPrompt = STEP_PROMPTS[step] ?? STEP_PROMPTS['专业需求调研'];

  const userMessage = `专业信息：
- 专业名称：${majorInfo.name}
- 专业代码：${majorInfo.code}
- 办学层次：${majorInfo.level}
- 专业方向：${majorInfo.direction}
- 在校学生：${majorInfo.students}人
- 专任教师：${majorInfo.teachers}人

当前执行任务：${taskName}

请针对以上信息，完成该任务并输出详细结果。`;

  const response = await fetch(DEEPSEEK_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${process.env.DEEPSEEK_API_KEY}`,
    },
    body: JSON.stringify({
      model: modelConfig.model,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userMessage },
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
