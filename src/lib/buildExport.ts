import { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType } from 'docx';
import ExcelJS from 'exceljs';
import { saveAs } from 'file-saver';

/**
 * Generate a Word document from step results and trigger download.
 */
export async function downloadStepReport(
  stepName: string,
  majorName: string,
  humanTasks: { label: string; checked: boolean; note: string }[],
  aiResults: { label: string; content: string }[],
) {
  const children: Paragraph[] = [];

  // Title
  children.push(
    new Paragraph({
      text: `${majorName} - ${stepName}报告`,
      heading: HeadingLevel.TITLE,
      alignment: AlignmentType.CENTER,
      spacing: { after: 400 },
    }),
  );

  // Meta
  children.push(
    new Paragraph({
      children: [new TextRun({ text: `生成时间：${new Date().toLocaleString('zh-CN')}`, color: '888888', size: 20 })],
      spacing: { after: 300 },
      alignment: AlignmentType.CENTER,
    }),
  );

  // Human tasks section
  children.push(
    new Paragraph({
      text: '一、人工任务完成情况',
      heading: HeadingLevel.HEADING_1,
      spacing: { before: 400, after: 200 },
    }),
  );

  humanTasks.forEach((t, i) => {
    children.push(
      new Paragraph({
        children: [
          new TextRun({ text: `${i + 1}. ${t.label}`, bold: true }),
          new TextRun({ text: `  [${t.checked ? '✓ 已完成' : '○ 未完成'}]`, color: t.checked ? '059669' : '999999' }),
        ],
        spacing: { after: 100 },
      }),
    );
    if (t.note) {
      children.push(
        new Paragraph({
          children: [new TextRun({ text: `   备注：${t.note}`, italics: true, color: '666666', size: 20 })],
          spacing: { after: 150 },
        }),
      );
    }
  });

  // AI results section
  children.push(
    new Paragraph({
      text: '二、AI辅助分析结果',
      heading: HeadingLevel.HEADING_1,
      spacing: { before: 400, after: 200 },
    }),
  );

  aiResults.forEach((r) => {
    children.push(
      new Paragraph({
        text: r.label,
        heading: HeadingLevel.HEADING_2,
        spacing: { before: 300, after: 100 },
      }),
    );

    // Convert markdown-ish content to paragraphs
    const lines = r.content.split('\n');
    for (const line of lines) {
      if (!line.trim()) continue;
      const isBold = line.startsWith('**') || line.startsWith('# ');
      const clean = line.replace(/^#{1,4}\s*/, '').replace(/\*\*/g, '');
      children.push(
        new Paragraph({
          children: [new TextRun({ text: clean, bold: isBold, size: 22 })],
          spacing: { after: 80 },
        }),
      );
    }
  });

  const doc = new Document({ sections: [{ children }] });
  const blob = await Packer.toBlob(doc);
  saveAs(blob, `${majorName}_${stepName}报告.docx`);
}

/**
 * Generate an Excel file from step results and trigger download.
 */
export async function downloadStepExcel(
  stepName: string,
  majorName: string,
  humanTasks: { label: string; checked: boolean; note: string }[],
  aiResults: { label: string; content: string }[],
) {
  const wb = new ExcelJS.Workbook();
  wb.creator = 'AI教育管理平台';
  wb.created = new Date();

  // Sheet 1: Human task summary
  const ws1 = wb.addWorksheet('人工任务');
  ws1.columns = [
    { header: '序号', key: 'idx', width: 8 },
    { header: '任务名称', key: 'name', width: 30 },
    { header: '完成状态', key: 'status', width: 12 },
    { header: '备注', key: 'note', width: 50 },
  ];
  ws1.getRow(1).font = { bold: true };
  ws1.getRow(1).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFE0F2FE' } };
  humanTasks.forEach((t, i) => {
    ws1.addRow({ idx: i + 1, name: t.label, status: t.checked ? '已完成' : '未完成', note: t.note });
  });

  // Sheet 2: AI results
  const ws2 = wb.addWorksheet('AI分析结果');
  ws2.columns = [
    { header: '任务名称', key: 'name', width: 25 },
    { header: '分析内容', key: 'content', width: 100 },
  ];
  ws2.getRow(1).font = { bold: true };
  ws2.getRow(1).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFF0E6FF' } };
  aiResults.forEach((r) => {
    ws2.addRow({ name: r.label, content: r.content.slice(0, 32000) });
  });

  const buf = await wb.xlsx.writeBuffer();
  const blob = new Blob([buf], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
  saveAs(blob, `${majorName}_${stepName}数据表.xlsx`);
}

/**
 * Download a resource pack (zip-like) - for now just bundles Word + Excel together.
 * In practice, triggers both downloads.
 */
export async function downloadResourcePack(
  stepName: string,
  majorName: string,
  humanTasks: { label: string; checked: boolean; note: string }[],
  aiResults: { label: string; content: string }[],
) {
  await downloadStepReport(stepName, majorName, humanTasks, aiResults);
  // Small delay then Excel
  setTimeout(async () => {
    await downloadStepExcel(stepName, majorName, humanTasks, aiResults);
  }, 500);
}
