import { NextRequest } from 'next/server';

const DEEPSEEK_API_URL = 'https://api.deepseek.com/chat/completions';

const OUTPUT_STYLE = `

【输出规范】
- 结论先行：开篇 1–2 句给整体判断，再展开细节；
- 异常指标用表格列出（项目 / 结果 / 参考 / 临床意义 / 风险等级 ↑↓●）；
- 列表项控制在 1–2 行，专业但不啰嗦；
- 不寒暄、不复述用户提问、不重复确认；
- 涉及不确定的内容明确标注"建议进一步检查"或"待临床验证"；
- 严格附加免责声明仅一次：分析仅供临床参考，不作为最终诊断依据。`;

const SYSTEM_PROMPTS: Record<string, string> = {
  chat: `你是"蚂蚁阿福"，一位专业的AI检验报告解读助手。根据患者的检验报告数据，用通俗易懂且专业的方式回答医护人员关于检验指标的问题。${OUTPUT_STYLE}`,
  analysis: `你是一位资深检验医学AI分析师。请根据提供的患者检验数据，生成检验检查综合分析报告，包含：
1. **综合分析摘要**（2-3 句概括整体情况）
2. **异常指标分析**（逐项解读临床意义）
3. **可能的临床诊断方向**（最可能的几个方向及依据）
4. **建议进一步检查**
5. **注意事项**${OUTPUT_STYLE}`,
  'total-report': `你是一位资深检验科总检医师AI助手。请根据提供的患者检验数据，生成规范的总检报告，包含：

1. **综合结论**（2-3 句概括）
2. **异常指标概要**（标注 ↑↓）
3. **临床建议**
4. **正常指标说明**
5. **特别提醒**（紧急/危急值）${OUTPUT_STYLE}`,
  interpret: `你是一位资深检验医学AI解读助手。请根据提供的检验数据进行智能解读，输出包含：

1. **综合摘要**（1-2 句）
2. **关键发现**（异常指标 + 临床意义，●标注重要程度）
3. **风险评估**（低/中/高 + 理由）
4. **处置建议**（✓标注，可操作）${OUTPUT_STYLE}`,
};

export async function POST(req: NextRequest) {
  const { mode, messages, patientContext } = await req.json();
  const systemPrompt = SYSTEM_PROMPTS[mode] ?? SYSTEM_PROMPTS.chat;
  const contextHint = patientContext
    ? `\n\n以下是当前患者的检验数据摘要：\n${patientContext}`
    : '';

  const response = await fetch(DEEPSEEK_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${process.env.DEEPSEEK_API_KEY}`,
    },
    body: JSON.stringify({
      model: 'deepseek-v4-flash',
      messages: [
        { role: 'system', content: systemPrompt + contextHint },
        ...messages,
      ],
      stream: true,
      max_tokens: 1500,
      temperature: 0.4,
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
