'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import {
  ChevronLeft,
  ChevronDown,
  ChevronUp,
  ChevronRight,
  Bell,
  LayoutGrid,
  FileText,
  FileSpreadsheet,
  FileCode,
  FolderOpen,
  RefreshCw,
  Plus,
  Bold,
  Italic,
  Strikethrough,
  Underline,
  Highlighter,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  Quote,
  Code,
  Minus,
  Link2,
  Image,
  Table,
  Undo2,
  Redo2,
  Search,
  Trash2,
  Copy,
  Send,
  Sparkles,
  Wrench,
  ZoomIn,
  ZoomOut,
  Loader2,
  Square,
  Check,
  X,
  Download,
  Save,
  Pencil,
} from 'lucide-react';

// ---------- Types ----------
interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  time: string;
}

// ---------- Data ----------
const plans = [
  {
    id: 'P001',
    name: '智能医疗信息管理专业2025级培养方案',
    major: '智能医疗信息管理',
    grade: '2025级',
    level: '本科',
    years: 4,
    status: '审核中',
    updatedAt: '2026-04-18',
  },
  {
    id: 'P002',
    name: '卫生信息管理专业2024级培养方案',
    major: '卫生信息管理',
    grade: '2024级',
    level: '本科',
    years: 4,
    status: '已发布',
    updatedAt: '2025-09-10',
  },
];

const outputFiles = [
  { name: 'scheme.html', size: '40 KB', icon: FileCode, ext: 'html' },
  { name: 'scheme.docx', size: '53.4 KB', icon: FileText, ext: 'docx' },
  { name: 'output_excel.xlsx', size: '9.7 KB', icon: FileSpreadsheet, ext: 'xlsx' },
  { name: 'teaching_schedule.xlsx', size: '9.6 KB', icon: FileSpreadsheet, ext: 'xlsx' },
  { name: '教学安排进度表.xlsx', size: '9.6 KB', icon: FileSpreadsheet, ext: 'xlsx' },
];

const steps = [
  { label: '产业调研', desc: '调研区域产业结构与人才需求' },
  { label: '岗位分析', desc: '分析典型岗位与职业能力要求' },
  { label: '课程体系构建与校验', desc: '构建课程体系并校验合规性' },
  { label: '教学计划', desc: '编排学期教学进度与学时分配' },
  { label: '文档生成', desc: '汇总输出完整培养方案文档' },
];

const MODEL_OPTIONS = [
  { value: 'deepseek-v4-flash', label: 'DeepSeek V4 Flash' },
];

function nowTime() {
  const d = new Date();
  return `${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

function renderMarkdown(text: string) {
  return text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
}

// 根据所选方案 + 阶段生成默认文档 HTML
function buildInitialDoc(sel: typeof plans[number], stepIdx: number) {
  const header = `<p class="intro">【${steps[stepIdx].label}】阶段 · <strong>${sel.name}</strong>。${steps[stepIdx].desc}。</p>`;
  switch (stepIdx) {
    case 0: // 产业调研
      return `${header}
<h2>一、区域产业发展概况</h2>
<p>分析所在区域医疗健康产业规模、增速、重点企业、产业集群特征。</p>
<ul>
  <li>产业规模（亿元）</li>
  <li>年增速（%）</li>
  <li>龙头企业数量</li>
  <li>数字化/AI渗透率</li>
</ul>
<h2>二、人才需求趋势</h2>
<table>
  <thead><tr><th>岗位方向</th><th>未来3年需求量</th><th>学历要求</th><th>AI能力偏好</th></tr></thead>
  <tbody>
    <tr><td>医疗信息管理</td><td>中等</td><td>本科及以上</td><td>数据治理、BI</td></tr>
    <tr><td>AI医疗应用</td><td>高</td><td>本科及以上</td><td>大模型、RAG</td></tr>
    <tr><td>数据分析</td><td>高</td><td>本科及以上</td><td>建模、可视化</td></tr>
  </tbody>
</table>
<h2>三、政策与标准依据</h2>
<ul>
  <li>《职业教育专业目录》</li>
  <li>《1+X 证书相关标准》</li>
  <li>地方产业发展规划</li>
</ul>`.trim();
    case 1: // 岗位分析
      return `${header}
<h2>一、典型岗位梳理</h2>
<table>
  <thead><tr><th>岗位名称</th><th>工作任务</th><th>核心能力</th><th>证书要求</th></tr></thead>
  <tbody>
    <tr><td>医疗信息员</td><td>HIS维护、数据录入、报表</td><td>系统操作、统计</td><td>医疗信息技术员</td></tr>
    <tr><td>AI应用工程师</td><td>大模型集成、智能问答开发</td><td>Python、提示工程</td><td>AI应用工程师（1+X）</td></tr>
    <tr><td>数据分析师</td><td>医疗BI、趋势预测</td><td>SQL、可视化</td><td>数据分析师</td></tr>
  </tbody>
</table>
<h2>二、职业能力分解</h2>
<h3>专业能力</h3>
<ul>
  <li>医疗信息系统应用与维护</li>
  <li>AI工具在临床/管理场景中的应用</li>
  <li>医疗数据治理与分析</li>
</ul>
<h3>方法能力</h3>
<ul><li>自主学习</li><li>问题分析与解决</li><li>创新思维</li></ul>
<h3>社会能力</h3>
<ul><li>团队协作</li><li>医患沟通</li><li>职业道德与伦理</li></ul>`.trim();
    case 2: // 课程体系
      return `${header}
<h2>📋 方案框架大纲</h2>
<h3>一、专业定位与培养目标</h3>
<p><strong>专业名称</strong>：${sel.major}</p>
<p><strong>培养层次</strong>：${sel.level}（${sel.years}年制）</p>
<p><strong>培养年级</strong>：${sel.grade}</p>
<h4>培养目标：</h4>
<ul>
  <li>掌握医疗信息化核心技术与管理方法</li>
  <li>具备AI医疗应用系统设计与实施能力</li>
  <li>能够独立完成医疗数据分析与决策支持</li>
  <li>具有良好职业道德与沟通协作能力</li>
</ul>
<h3>二、岗位群与职业带划分</h3>
<table>
  <thead><tr><th>岗位群</th><th>职业带</th><th>AI技能要求</th></tr></thead>
  <tbody>
    <tr><td><strong>医疗信息管理岗</strong></td><td>信息员 → 系统管理员 → 信息科主任</td><td>AI数据治理、智能分析</td></tr>
    <tr><td><strong>AI医疗应用岗</strong></td><td>开发助理 → AI应用工程师 → 技术总监</td><td>大模型应用、智能诊断辅助</td></tr>
    <tr><td><strong>数据分析与决策岗</strong></td><td>数据专员 → 分析师 → 数据科学家</td><td>医疗BI、预测模型、可视化</td></tr>
  </tbody>
</table>
<h3>三、课程体系架构</h3>
<h4>3.1 公共基础课（必修，8门）</h4>
<p>思想政治理论课、体育、军事理论、心理健康教育、信息技术、大学英语、高等数学、创新创业教育</p>
<h4>3.2 专业基础课（10门）</h4>
<ul>
  <li>医学信息学导论</li><li>医院管理学</li>
  <li><strong>人工智能应用基础</strong>（AI通识课）</li>
  <li>数据库原理与应用</li><li>卫生统计学</li><li>程序设计基础</li>
</ul>
<h4>3.3 专业核心课（12门，体现AI应用）</h4>
<ul>
  <li><strong>AI辅助医疗信息处理</strong></li>
  <li><strong>智能医疗数据分析与决策</strong></li>
  <li><strong>医疗大模型应用开发</strong></li>
  <li><strong>AIGC在医疗文档中的应用</strong></li>
  <li>医院信息系统（HIS）</li>
  <li>电子病历系统设计与实施</li>
  <li>医疗数据可视化</li>
  <li>卫生信息标准与互操作</li>
</ul>
<h3>四、核心参数设定</h3>
<ul>
  <li><strong>总学时</strong>：2800学时</li>
  <li><strong>学分换算标准</strong>：16学时=1学分</li>
  <li><strong>公共基础课学时</strong>：720学时（占比25.7%）</li>
  <li><strong>实践教学学时</strong>：1400学时（占比50%）</li>
</ul>`.trim();
    case 3: // 教学计划
      return `${header}
<h2>一、学期教学安排</h2>
<table>
  <thead><tr><th>学期</th><th>公共基础</th><th>专业基础</th><th>专业核心</th><th>实践</th><th>周学时</th></tr></thead>
  <tbody>
    <tr><td>第1学期</td><td>160</td><td>80</td><td>0</td><td>40</td><td>18</td></tr>
    <tr><td>第2学期</td><td>160</td><td>120</td><td>0</td><td>60</td><td>20</td></tr>
    <tr><td>第3学期</td><td>80</td><td>120</td><td>80</td><td>80</td><td>22</td></tr>
    <tr><td>第4学期</td><td>80</td><td>80</td><td>120</td><td>120</td><td>24</td></tr>
    <tr><td>第5学期</td><td>40</td><td>40</td><td>160</td><td>180</td><td>26</td></tr>
    <tr><td>第6学期</td><td>0</td><td>0</td><td>40</td><td>520</td><td>顶岗实习</td></tr>
  </tbody>
</table>
<h2>二、重要教学环节</h2>
<ol>
  <li>认知实习（第2学期，2周）</li>
  <li>课程综合实训（第3–5学期，每学期2周）</li>
  <li>毕业设计/顶岗实习（第6学期，20周）</li>
</ol>`.trim();
    case 4: // 文档生成
      return `${header}
<h2>文档生成清单</h2>
<ul>
  <li>scheme.html — 主方案 Web 版</li>
  <li>scheme.docx — 主方案 Word 版</li>
  <li>output_excel.xlsx — 课程设置一览表</li>
  <li>teaching_schedule.xlsx — 教学进度安排</li>
  <li>教学安排进度表.xlsx — 面向教务系统的导入表</li>
</ul>
<p>点击左侧"输出文件"中的条目可直接打开编辑并保存。</p>
<h2>发布检查</h2>
<ul>
  <li>总学时 ≥ 2500</li>
  <li>公共基础课占比 ≥ 25%</li>
  <li>实践教学占比 ≥ 50%</li>
  <li>AI相关课程覆盖 ≥ 4 门</li>
</ul>`.trim();
    default:
      return `${header}<p>请在右侧 AI 助手中发起本阶段任务。</p>`;
  }
}

const DOC_STORAGE = 'edu.talent-plan.docs.v2';
function loadDocs(): Record<string, string> {
  if (typeof window === 'undefined') return {};
  try { return JSON.parse(localStorage.getItem(DOC_STORAGE) || '{}'); } catch { return {}; }
}
function saveDoc(key: string, html: string) {
  if (typeof window === 'undefined') return;
  const all = loadDocs();
  all[key] = html;
  localStorage.setItem(DOC_STORAGE, JSON.stringify(all));
}
function docKey(planId: string, stepIdx: number) { return `${planId}::${stepIdx}`; }

// === 输出文件存储 ===
const FILE_STORAGE = 'edu.talent-plan.files.v1';
function loadFiles(): Record<string, string> {
  if (typeof window === 'undefined') return {};
  try { return JSON.parse(localStorage.getItem(FILE_STORAGE) || '{}'); } catch { return {}; }
}
function saveFile(name: string, content: string) {
  if (typeof window === 'undefined') return;
  const all = loadFiles();
  all[name] = content;
  localStorage.setItem(FILE_STORAGE, JSON.stringify(all));
}
function defaultFileContent(name: string): string {
  if (name === 'scheme.html') return '<!doctype html>\n<html>\n  <head><meta charset="utf-8"><title>培养方案</title></head>\n  <body>\n    <h1>培养方案</h1>\n    <p>请在这里编辑方案的 HTML 内容。</p>\n  </body>\n</html>';
  if (name === 'scheme.docx') return '# 培养方案\n\n## 一、专业概况\n\n- 专业名称：...\n- 培养层次：...\n\n## 二、课程体系\n\n...';
  if (name.endsWith('.xlsx')) {
    return [
      '课程编码,课程名称,学时,学分,课程类别,学期',
      'GB001,思想政治理论,72,4,公共基础,1-2',
      'PB002,医学信息学导论,48,3,专业基础,1',
      'PC003,人工智能应用基础,64,4,专业基础,2',
      'PC101,AI辅助医疗信息处理,80,5,专业核心,3',
      'PC102,智能医疗数据分析,80,5,专业核心,4',
    ].join('\n');
  }
  return '';
}
function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
}

// ---------- Component ----------
export default function TalentPlan() {
  const [selected, setSelected] = useState(plans[0]);
  const [leftCollapsed, setLeftCollapsed] = useState(false);
  const [sourcesOpen, setSourcesOpen] = useState(true);
  const [outputOpen, setOutputOpen] = useState(true);
  const [toolboxOpen, setToolboxOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [zoom, setZoom] = useState(100);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [streaming, setStreaming] = useState(false);
  const [model, setModel] = useState('deepseek-v4-flash');
  const chatEndRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  // === 文档编辑器状态 ===
  const editorRef = useRef<HTMLDivElement>(null);
  const [wordCount, setWordCount] = useState(0);
  const [savedFlag, setSavedFlag] = useState<'saved' | 'dirty' | 'saving'>('saved');
  const [savedAt, setSavedAt] = useState<string>('刚刚');
  const [blockTag, setBlockTag] = useState('p');
  const [fontSize, setFontSize] = useState('16');
  const [currentStep, setCurrentStep] = useState(2);

  // === 输出文件 ===
  const [fileSizes, setFileSizes] = useState<Record<string, string>>(() => {
    const map: Record<string, string> = {};
    outputFiles.forEach((f) => { map[f.name] = f.size; });
    return map;
  });
  const [editingFile, setEditingFile] = useState<string | null>(null);
  const [editingFileContent, setEditingFileContent] = useState('');
  const [fileDirty, setFileDirty] = useState(false);

  // 初次装载时：使用已保存大小
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const stored = loadFiles();
    setFileSizes((prev) => {
      const next = { ...prev };
      outputFiles.forEach((f) => {
        if (stored[f.name] != null) {
          next[f.name] = formatSize(new Blob([stored[f.name]]).size);
        }
      });
      return next;
    });
  }, []);

  const openFile = useCallback((name: string) => {
    const all = loadFiles();
    const content = all[name] ?? defaultFileContent(name);
    setEditingFile(name);
    setEditingFileContent(content);
    setFileDirty(false);
  }, []);

  const saveEditingFile = useCallback(() => {
    if (!editingFile) return;
    saveFile(editingFile, editingFileContent);
    const size = formatSize(new Blob([editingFileContent]).size);
    setFileSizes((prev) => ({ ...prev, [editingFile]: size }));
    setFileDirty(false);
  }, [editingFile, editingFileContent]);

  const downloadEditingFile = useCallback(() => {
    if (!editingFile) return;
    const mime = editingFile.endsWith('.html') ? 'text/html' : editingFile.endsWith('.xlsx') ? 'text/csv' : 'text/plain';
    const blob = new Blob([editingFileContent], { type: `${mime};charset=utf-8` });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    // .xlsx 保存内容是 csv 格式，下载时对应改为 .csv 便于直接打开
    a.download = editingFile.endsWith('.xlsx') ? editingFile.replace(/\.xlsx$/, '.csv') : editingFile;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }, [editingFile, editingFileContent]);

  // 选中方案 / 阶段切换：加载文档
  useEffect(() => {
    const docs = loadDocs();
    const key = docKey(selected.id, currentStep);
    const html = docs[key] ?? buildInitialDoc(selected, currentStep);
    if (editorRef.current) {
      editorRef.current.innerHTML = html;
      setWordCount((editorRef.current.innerText || '').replace(/\s/g, '').length);
    }
    try { document.execCommand('styleWithCSS', false, 'true'); } catch {}
    setSavedFlag('saved');
  }, [selected, currentStep]);

  // 自动保存（防抖）
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const scheduleSave = useCallback(() => {
    setSavedFlag('dirty');
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => {
      if (!editorRef.current) return;
      setSavedFlag('saving');
      saveDoc(docKey(selected.id, currentStep), editorRef.current.innerHTML);
      const d = new Date();
      setSavedAt(`${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}:${String(d.getSeconds()).padStart(2, '0')}`);
      setSavedFlag('saved');
    }, 600);
  }, [selected.id, currentStep]);

  const handleEditorInput = useCallback(() => {
    if (!editorRef.current) return;
    setWordCount((editorRef.current.innerText || '').replace(/\s/g, '').length);
    scheduleSave();
  }, [scheduleSave]);

  // 工具栏命令封装
  const exec = useCallback((cmd: string, value?: string) => {
    editorRef.current?.focus();
    document.execCommand(cmd, false, value);
    handleEditorInput();
  }, [handleEditorInput]);

  const applyBlock = useCallback((tag: string) => {
    setBlockTag(tag);
    exec('formatBlock', tag.toUpperCase() === 'P' ? '<p>' : `<${tag}>`);
  }, [exec]);

  const applyFontSize = useCallback((px: string) => {
    setFontSize(px);
    editorRef.current?.focus();
    // 用 span 包裹选区设置自定义 font-size（execCommand fontSize 仅 1-7）
    const sel = window.getSelection();
    if (!sel || sel.rangeCount === 0 || sel.isCollapsed) return;
    const range = sel.getRangeAt(0);
    const span = document.createElement('span');
    span.style.fontSize = `${px}px`;
    span.appendChild(range.extractContents());
    range.insertNode(span);
    sel.removeAllRanges();
    handleEditorInput();
  }, [handleEditorInput]);

  const insertLink = useCallback(() => {
    const url = prompt('请输入链接地址：', 'https://');
    if (url) exec('createLink', url);
  }, [exec]);

  const insertImage = useCallback(() => {
    const url = prompt('请输入图片 URL：');
    if (url) exec('insertImage', url);
  }, [exec]);

  const insertTable = useCallback(() => {
    const rowsStr = prompt('行数（含表头）', '3');
    const colsStr = prompt('列数', '3');
    const rows = Math.max(1, Math.min(20, parseInt(rowsStr || '3', 10) || 3));
    const cols = Math.max(1, Math.min(10, parseInt(colsStr || '3', 10) || 3));
    let html = '<table><thead><tr>';
    for (let c = 0; c < cols; c++) html += `<th>列${c + 1}</th>`;
    html += '</tr></thead><tbody>';
    for (let r = 1; r < rows; r++) {
      html += '<tr>';
      for (let c = 0; c < cols; c++) html += '<td>&nbsp;</td>';
      html += '</tr>';
    }
    html += '</tbody></table>';
    exec('insertHTML', html);
  }, [exec]);

  const insertHorizontalRule = useCallback(() => exec('insertHorizontalRule'), [exec]);

  const handleManualSave = useCallback(() => {
    if (!editorRef.current) return;
    saveDoc(docKey(selected.id, currentStep), editorRef.current.innerHTML);
    setSavedFlag('saved');
    const d = new Date();
    setSavedAt(`${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}:${String(d.getSeconds()).padStart(2, '0')}`);
  }, [selected.id, currentStep]);

  const handleExport = useCallback(() => {
    if (!editorRef.current) return;
    const html = `<!doctype html><html><head><meta charset="utf-8"><title>${selected.name}</title></head><body>${editorRef.current.innerHTML}</body></html>`;
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${selected.name}.html`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }, [selected]);

  // 检测当前光标块级标签，同步选择器
  const handleSelectionChange = useCallback(() => {
    const sel = window.getSelection();
    if (!sel || !sel.anchorNode || !editorRef.current?.contains(sel.anchorNode)) return;
    let node: Node | null = sel.anchorNode;
    while (node && node !== editorRef.current) {
      if (node.nodeType === 1) {
        const tag = (node as HTMLElement).tagName.toLowerCase();
        if (['p', 'h1', 'h2', 'h3', 'h4'].includes(tag)) {
          setBlockTag(tag);
          break;
        }
      }
      node = node.parentNode;
    }
  }, []);
  useEffect(() => {
    document.addEventListener('selectionchange', handleSelectionChange);
    return () => document.removeEventListener('selectionchange', handleSelectionChange);
  }, [handleSelectionChange]);

  const scrollToBottom = useCallback(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  useEffect(scrollToBottom, [messages, scrollToBottom]);

  const stopStreaming = useCallback(() => {
    abortRef.current?.abort();
    abortRef.current = null;
    setStreaming(false);
  }, []);

  const sendMessage = useCallback(async () => {
    const text = chatInput.trim();
    if (!text || streaming) return;

    const userMsg: ChatMessage = { role: 'user', content: text, time: nowTime() };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setChatInput('');
    setStreaming(true);

    const assistantMsg: ChatMessage = { role: 'assistant', content: '', time: nowTime() };
    setMessages([...newMessages, assistantMsg]);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const apiMessages = newMessages.map((m) => ({ role: m.role, content: m.content }));
      const res = await fetch('/api/talent-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: apiMessages, step: currentStep, model }),
        signal: controller.signal,
      });

      if (!res.ok) {
        const errText = await res.text();
        setMessages((prev) => {
          const copy = [...prev];
          copy[copy.length - 1] = { ...copy[copy.length - 1], content: `请求失败: ${res.status} ${errText}` };
          return copy;
        });
        setStreaming(false);
        return;
      }

      const reader = res.body?.getReader();
      if (!reader) return;

      const decoder = new TextDecoder();
      let buffer = '';
      let accumulated = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() ?? '';

        for (const line of lines) {
          const trimmed = line.trim();
          if (!trimmed.startsWith('data: ')) continue;
          const data = trimmed.slice(6);
          if (data === '[DONE]') break;

          try {
            const parsed = JSON.parse(data);
            const delta = parsed.choices?.[0]?.delta?.content;
            if (delta) {
              accumulated += delta;
              const snap = accumulated;
              setMessages((prev) => {
                const copy = [...prev];
                copy[copy.length - 1] = { ...copy[copy.length - 1], content: snap };
                return copy;
              });
            }
          } catch {
            // skip malformed chunks
          }
        }
      }
    } catch (err: unknown) {
      if (err instanceof Error && err.name === 'AbortError') {
        // user stopped
      } else {
        setMessages((prev) => {
          const copy = [...prev];
          copy[copy.length - 1] = {
            ...copy[copy.length - 1],
            content: copy[copy.length - 1].content || `请求异常: ${err}`,
          };
          return copy;
        });
      }
    } finally {
      abortRef.current = null;
      setStreaming(false);
    }
  }, [chatInput, messages, streaming, model, currentStep]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
      }
    },
    [sendMessage],
  );

  const clearChat = useCallback(() => {
    if (streaming) stopStreaming();
    setMessages([]);
  }, [streaming, stopStreaming]);

  return (
    <div className="h-screen flex flex-col bg-[var(--background)] overflow-hidden">
      {/* Top Header */}
      <header className="bg-white border-b border-[var(--border)] px-4 py-2.5 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <button className="p-1 hover:bg-gray-100 rounded">
            <ChevronLeft size={18} className="text-[var(--text-secondary)]" />
          </button>
          <h1 className="text-sm font-medium text-[var(--text-primary)]">{selected.name}</h1>
          <span className="text-xs text-[var(--text-disabled)]">
            <span className={`inline-block w-1.5 h-1.5 rounded-full mr-1 align-middle ${
              savedFlag === 'saved' ? 'bg-emerald-400' : savedFlag === 'saving' ? 'bg-amber-400 animate-pulse' : 'bg-slate-300'
            }`} />
            {savedFlag === 'saved' ? `已保存 ${savedAt}` : savedFlag === 'saving' ? '保存中...' : '未保存'}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button className="p-1.5 hover:bg-gray-100 rounded relative">
            <Bell size={16} className="text-[var(--text-secondary)]" />
          </button>
          <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs border border-[var(--border)] rounded-lg text-[var(--text-secondary)] hover:bg-gray-50">
            <LayoutGrid size={14} /> 新建工作室
          </button>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Left Panel */}
        {!leftCollapsed && (
          <div className="w-60 bg-white border-r border-[var(--border)] flex flex-col shrink-0 overflow-hidden">
            <div className="border-b border-[var(--border)]">
              <div className="flex items-center justify-between px-3 py-2">
                <span className="text-xs font-medium text-[var(--text-primary)]">信息来源</span>
                <div className="flex items-center gap-1">
                  <button className="p-0.5 hover:bg-gray-100 rounded" onClick={() => setLeftCollapsed(true)}>
                    <ChevronLeft size={14} className="text-[var(--text-disabled)]" />
                  </button>
                  <button className="p-0.5 hover:bg-gray-100 rounded" onClick={() => setSourcesOpen(!sourcesOpen)}>
                    {sourcesOpen ? <ChevronUp size={14} className="text-[var(--text-disabled)]" /> : <ChevronDown size={14} className="text-[var(--text-disabled)]" />}
                  </button>
                </div>
              </div>
              {sourcesOpen && (
                <div className="px-3 pb-3">
                  <div className="flex items-center justify-between text-[11px] text-[var(--text-secondary)] mb-2">
                    <span>全选 (0/0)</span>
                    <button className="flex items-center gap-0.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)]">
                      <Plus size={12} /> 添加文件
                    </button>
                  </div>
                  {plans.map((plan) => (
                    <button
                      key={plan.id}
                      onClick={() => setSelected(plan)}
                      className={`w-full text-left px-2 py-1.5 rounded text-xs mb-1 transition-colors ${
                        selected.id === plan.id ? 'bg-blue-50 text-blue-700' : 'text-[var(--text-secondary)] hover:bg-gray-50'
                      }`}
                    >
                      <div className="flex items-center gap-1.5">
                        <FileText size={12} className="shrink-0" />
                        <span className="truncate">{plan.name}</span>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div className="flex-1 overflow-y-auto">
              <div className="flex items-center justify-between px-3 py-2">
                <div className="flex items-center gap-1">
                  <span className="text-xs font-medium text-[var(--text-primary)]">输出文件</span>
                  <span className="text-[11px] text-[var(--text-disabled)]">({outputFiles.length})</span>
                </div>
                <div className="flex items-center gap-1">
                  <button className="p-0.5 hover:bg-gray-100 rounded">
                    <RefreshCw size={12} className="text-[var(--text-disabled)]" />
                  </button>
                  <button className="p-0.5 hover:bg-gray-100 rounded" onClick={() => setOutputOpen(!outputOpen)}>
                    {outputOpen ? <ChevronUp size={14} className="text-[var(--text-disabled)]" /> : <ChevronDown size={14} className="text-[var(--text-disabled)]" />}
                  </button>
                </div>
              </div>
              {outputOpen && (
                <div className="px-3 pb-3">
                  <div className="flex items-center gap-1 text-[11px] text-[var(--text-secondary)] mb-1.5 px-1">
                    <FolderOpen size={12} />
                    <span>output</span>
                  </div>
                  {outputFiles.map((file) => {
                    const Icon = file.icon;
                    const isEditing = editingFile === file.name;
                    return (
                      <button
                        key={file.name}
                        onClick={() => openFile(file.name)}
                        className={`w-full flex items-center gap-2 px-3 py-1.5 text-xs rounded transition-colors ${
                          isEditing
                            ? 'bg-blue-50 text-blue-700'
                            : 'text-[var(--text-secondary)] hover:bg-gray-50'
                        }`}
                      >
                        <Icon size={14} className="text-emerald-500 shrink-0" />
                        <span className="truncate flex-1 text-left">{file.name}</span>
                        <Pencil size={10} className="text-slate-300 shrink-0" />
                        <span className="text-[10px] text-[var(--text-disabled)] shrink-0">{fileSizes[file.name] ?? file.size}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}

        {leftCollapsed && (
          <button className="w-6 bg-white border-r border-[var(--border)] flex items-center justify-center hover:bg-gray-50 shrink-0" onClick={() => setLeftCollapsed(false)}>
            <ChevronRight size={14} className="text-[var(--text-disabled)]" />
          </button>
        )}

        {/* Center Panel - Document Editor */}
        <div className="flex-1 flex flex-col min-w-0 bg-[var(--background)]">
          <div className="bg-white border-b border-[var(--border)] px-4 flex items-center">
            <div className="flex items-center gap-2 px-3 py-2 border-b-2 border-emerald-500 text-sm text-[var(--text-primary)]">
              <FileText size={14} />
              <span>人培方案 - {selected.updatedAt}</span>
            </div>
          </div>

          <div className="bg-white border-b border-[var(--border)] px-4 py-2 flex items-center justify-end gap-2">
            <button className="flex items-center gap-1 px-3 py-1.5 text-xs border border-[var(--border)] rounded-lg text-[var(--text-secondary)] hover:bg-gray-50">
              <Plus size={13} /> 添加到来源
            </button>
            <button onClick={handleManualSave} className="flex items-center gap-1 px-3 py-1.5 text-xs border border-[var(--border)] rounded-lg text-[var(--text-secondary)] hover:bg-gray-50">
              <FileText size={13} /> 保存
            </button>
            <button onClick={handleExport} className="flex items-center gap-1 px-3 py-1.5 text-xs border border-[var(--border)] rounded-lg text-[var(--text-secondary)] hover:bg-gray-50">
              ↓ 导出
            </button>
          </div>

          {/* Progress Stepper */}
          <div className="bg-white border-b border-[var(--border)] px-6 py-3">
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 rounded-full bg-emerald-600 text-white text-[11px] font-bold flex items-center justify-center shrink-0">
                {currentStep + 1}/{steps.length}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-[var(--text-primary)]">
                    执行计划 · <span className="text-emerald-700">{steps[currentStep].label}</span>
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => setCurrentStep((s) => Math.max(0, s - 1))}
                      disabled={currentStep === 0}
                      className="p-0.5 hover:bg-gray-100 rounded disabled:opacity-30"
                      title="上一步"
                    >
                      <ChevronLeft size={14} className="text-[var(--text-disabled)]" />
                    </button>
                    <button
                      onClick={() => setCurrentStep((s) => Math.min(steps.length - 1, s + 1))}
                      disabled={currentStep === steps.length - 1}
                      className="p-0.5 hover:bg-gray-100 rounded disabled:opacity-30"
                      title="下一步"
                    >
                      <ChevronRight size={14} className="text-[var(--text-disabled)]" />
                    </button>
                  </div>
                </div>
                <div className="text-xs text-[var(--text-secondary)] mb-2">{steps[currentStep].desc}</div>
                <div className="flex gap-1.5 flex-wrap">
                  {steps.map((s, i) => {
                    const done = i < currentStep;
                    const active = i === currentStep;
                    return (
                      <button
                        key={s.label}
                        onClick={() => setCurrentStep(i)}
                        className={`group flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] border transition-all ${
                          active
                            ? 'bg-cyan-50 border-cyan-400 text-cyan-700 shadow-sm'
                            : done
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-700 hover:border-emerald-400'
                            : 'bg-white border-slate-200 text-slate-500 hover:border-slate-400 hover:text-slate-700'
                        }`}
                        title={`切换到「${s.label}」`}
                      >
                        <span className={`w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-bold ${
                          active ? 'bg-cyan-500 text-white' : done ? 'bg-emerald-500 text-white' : 'bg-slate-200 text-slate-500'
                        }`}>
                          {done ? <Check size={9} /> : i + 1}
                        </span>
                        <span>{s.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Rich Text Toolbar */}
          <div className="bg-white border-b border-[var(--border)] px-4 py-1.5 flex items-center gap-1 flex-wrap">
            <select
              value={blockTag}
              onChange={(e) => applyBlock(e.target.value)}
              className="text-xs border border-[var(--border)] rounded px-2 py-1 text-[var(--text-secondary)]"
            >
              <option value="p">正文</option>
              <option value="h1">标题1</option>
              <option value="h2">标题2</option>
              <option value="h3">标题3</option>
              <option value="h4">标题4</option>
            </select>
            <select
              value={fontSize}
              onChange={(e) => applyFontSize(e.target.value)}
              className="text-xs border border-[var(--border)] rounded px-2 py-1 text-[var(--text-secondary)] ml-1"
            >
              {['12', '14', '16', '18', '20', '24', '28', '32'].map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
            <div className="w-px h-5 bg-[var(--border)] mx-1.5" />
            <button onClick={() => exec('bold')} className="p-1.5 hover:bg-gray-100 rounded text-[var(--text-secondary)]" title="加粗"><Bold size={14} /></button>
            <button onClick={() => exec('italic')} className="p-1.5 hover:bg-gray-100 rounded text-[var(--text-secondary)]" title="斜体"><Italic size={14} /></button>
            <button onClick={() => exec('strikeThrough')} className="p-1.5 hover:bg-gray-100 rounded text-[var(--text-secondary)]" title="删除线"><Strikethrough size={14} /></button>
            <button onClick={() => exec('underline')} className="p-1.5 hover:bg-gray-100 rounded text-[var(--text-secondary)]" title="下划线"><Underline size={14} /></button>
            <button onClick={() => exec('hiliteColor', '#fef08a')} className="p-1.5 hover:bg-gray-100 rounded text-[var(--text-secondary)]" title="高亮"><Highlighter size={14} /></button>
            <div className="w-px h-5 bg-[var(--border)] mx-1.5" />
            <button onClick={() => exec('justifyLeft')} className="p-1.5 hover:bg-gray-100 rounded text-[var(--text-secondary)]" title="左对齐"><AlignLeft size={14} /></button>
            <button onClick={() => exec('justifyCenter')} className="p-1.5 hover:bg-gray-100 rounded text-[var(--text-secondary)]" title="居中"><AlignCenter size={14} /></button>
            <button onClick={() => exec('justifyRight')} className="p-1.5 hover:bg-gray-100 rounded text-[var(--text-secondary)]" title="右对齐"><AlignRight size={14} /></button>
            <button onClick={() => exec('justifyFull')} className="p-1.5 hover:bg-gray-100 rounded text-[var(--text-secondary)]" title="两端对齐"><AlignJustify size={14} /></button>
            <div className="w-px h-5 bg-[var(--border)] mx-1.5" />
            <button onClick={() => applyBlock('blockquote')} className="p-1.5 hover:bg-gray-100 rounded text-[var(--text-secondary)]" title="引用"><Quote size={14} /></button>
            <button onClick={() => exec('insertHTML', '<code>代码</code>')} className="p-1.5 hover:bg-gray-100 rounded text-[var(--text-secondary)]" title="行内代码"><Code size={14} /></button>
            <button onClick={insertHorizontalRule} className="p-1.5 hover:bg-gray-100 rounded text-[var(--text-secondary)]" title="分隔线"><Minus size={14} /></button>
            <div className="w-px h-5 bg-[var(--border)] mx-1.5" />
            <button onClick={() => exec('insertUnorderedList')} className="p-1.5 hover:bg-gray-100 rounded text-[var(--text-secondary)] text-xs" title="无序列表">• 列表</button>
            <button onClick={() => exec('insertOrderedList')} className="p-1.5 hover:bg-gray-100 rounded text-[var(--text-secondary)] text-xs" title="有序列表">1. 列表</button>
            <div className="w-px h-5 bg-[var(--border)] mx-1.5" />
            <button onClick={insertLink} className="p-1.5 hover:bg-gray-100 rounded text-[var(--text-secondary)]" title="插入链接"><Link2 size={14} /></button>
            {/* eslint-disable-next-line jsx-a11y/alt-text */}
            <button onClick={insertImage} className="p-1.5 hover:bg-gray-100 rounded text-[var(--text-secondary)]" title="插入图片"><Image size={14} /></button>
            <button onClick={insertTable} className="p-1.5 hover:bg-gray-100 rounded text-[var(--text-secondary)]" title="插入表格"><Table size={14} /></button>
            <div className="w-px h-5 bg-[var(--border)] mx-1.5" />
            <button onClick={() => exec('undo')} className="p-1.5 hover:bg-gray-100 rounded text-[var(--text-secondary)]" title="撤销"><Undo2 size={14} /></button>
            <button onClick={() => exec('redo')} className="p-1.5 hover:bg-gray-100 rounded text-[var(--text-secondary)]" title="重做"><Redo2 size={14} /></button>
          </div>

          {/* Document Content */}
          <div className="flex-1 overflow-y-auto">
            <div
              className="max-w-3xl mx-auto my-4 bg-white rounded shadow-sm border border-[var(--border)] min-h-[600px] origin-top"
              style={{ transform: `scale(${zoom / 100})`, transformOrigin: 'top center' }}
            >
              <div
                ref={editorRef}
                contentEditable
                suppressContentEditableWarning
                onInput={handleEditorInput}
                onBlur={handleManualSave}
                spellCheck={false}
                className="talent-editor px-8 py-6 text-sm text-[var(--text-primary)] outline-none focus:outline-none"
              />
            </div>
            <div className="bg-white border-t border-[var(--border)] px-4 py-1.5 flex items-center justify-between text-xs text-[var(--text-disabled)]">
              <span>{wordCount} 字</span>
              <div className="flex items-center gap-2">
                <button onClick={() => setZoom(Math.max(50, zoom - 10))} className="p-0.5 hover:bg-gray-100 rounded"><ZoomOut size={13} /></button>
                <span>{zoom}%</span>
                <button onClick={() => setZoom(Math.min(200, zoom + 10))} className="p-0.5 hover:bg-gray-100 rounded"><ZoomIn size={13} /></button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel - AI Assistant */}
        <div className="w-[360px] bg-white border-l border-[var(--border)] flex flex-col shrink-0">
          {/* Toolbox */}
          <button className="flex items-center justify-between px-4 py-2.5 border-b border-[var(--border)] hover:bg-gray-50 transition-colors" onClick={() => setToolboxOpen(!toolboxOpen)}>
            <div className="flex items-center gap-2 text-sm text-[var(--text-primary)]">
              <Wrench size={14} />
              <span>工具箱</span>
            </div>
            {toolboxOpen ? <ChevronUp size={14} className="text-[var(--text-disabled)]" /> : <ChevronDown size={14} className="text-[var(--text-disabled)]" />}
          </button>
          {toolboxOpen && (
            <div className="border-b border-[var(--border)] px-4 py-3 text-xs text-[var(--text-secondary)]">
              <p>可用工具：方案模板、产业数据查询、政策标准查询、课程体系校验...</p>
            </div>
          )}

          {/* AI Chat Header */}
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-[var(--border)]">
            <div className="flex items-center gap-2">
              <Sparkles size={16} className="text-[var(--text-primary)]" />
              <span className="text-sm font-medium text-[var(--text-primary)]">AI助手</span>
              <span className="text-[var(--text-disabled)]">·</span>
              <span className="text-sm text-[var(--text-primary)]">人培</span>
            </div>
            <div className="flex items-center gap-1">
              <button className="p-1 hover:bg-gray-100 rounded"><Search size={14} className="text-[var(--text-disabled)]" /></button>
              <button className="p-1 hover:bg-gray-100 rounded" onClick={clearChat} title="清除聊天记录"><Trash2 size={14} className="text-[var(--text-disabled)]" /></button>
            </div>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-3 space-y-4">
            {messages.length === 0 && (
              <div className="flex flex-col items-center justify-center h-full text-center text-[var(--text-disabled)]">
                <Sparkles size={32} className="mb-3 opacity-30" />
                <p className="text-xs">输入需求开始对话</p>
                <p className="text-[10px] mt-1">AI将协助你完成人才培养方案设计</p>
              </div>
            )}
            {messages.map((msg, i) => (
              <div key={i}>
                <div className="text-[10px] text-[var(--text-disabled)] mb-1 text-center">{msg.time}</div>
                {msg.role === 'user' ? (
                  <div className="flex justify-end">
                    <div className="bg-blue-50 rounded-lg rounded-tr-sm px-3 py-2 text-xs text-[var(--text-primary)] max-w-[85%] whitespace-pre-wrap">{msg.content}</div>
                  </div>
                ) : (
                  <div className="flex justify-start">
                    <div className="bg-gray-50 rounded-lg rounded-tl-sm px-3 py-2 text-xs text-[var(--text-primary)] max-w-[85%]">
                      {msg.content ? (
                        msg.content.split('\n').map((line, j) => (
                          <span key={j}>
                            <span dangerouslySetInnerHTML={{ __html: renderMarkdown(line) }} />
                            {j < msg.content.split('\n').length - 1 && <br />}
                          </span>
                        ))
                      ) : (
                        <span className="flex items-center gap-1.5 text-[var(--text-disabled)]">
                          <Loader2 size={12} className="animate-spin" /> 思考中...
                        </span>
                      )}
                    </div>
                  </div>
                )}
                <div className="flex items-center gap-1 mt-1 justify-end">
                  <button
                    className="p-0.5 hover:bg-gray-100 rounded"
                    onClick={() => navigator.clipboard.writeText(msg.content)}
                    title="复制"
                  >
                    <Copy size={11} className="text-[var(--text-disabled)]" />
                  </button>
                </div>
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>

          {/* Chat Input */}
          <div className="border-t border-[var(--border)] p-3 space-y-2">
            {/* Model Selector */}
            <div className="flex items-center gap-2">
              <span className="text-[10px] text-[var(--text-disabled)] shrink-0">模型</span>
              <select
                value={model}
                onChange={(e) => setModel(e.target.value)}
                className="flex-1 text-xs border border-[var(--border)] rounded-md px-2 py-1 text-[var(--text-primary)] bg-white hover:border-blue-300 focus:border-blue-400 focus:outline-none transition-colors"
              >
                {MODEL_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>

            <div className="bg-gray-50 rounded-lg border border-[var(--border)] focus-within:border-blue-300 transition-colors">
              <textarea
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="输入需求，系统会自动处理"
                className="w-full resize-none bg-transparent px-3 py-2 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-disabled)] outline-none"
                rows={2}
                disabled={streaming}
              />
              <div className="flex items-center justify-between px-3 pb-2">
                <span className="text-[10px] text-[var(--text-disabled)]">Enter 发送，Shift+Enter 换行</span>
                {streaming ? (
                  <button className="p-1.5 rounded-lg bg-red-500 text-white hover:bg-red-600 transition-colors" onClick={stopStreaming} title="停止生成">
                    <Square size={12} />
                  </button>
                ) : (
                  <button
                    className={`p-1.5 rounded-lg transition-colors ${chatInput.trim() ? 'bg-blue-500 text-white hover:bg-blue-600' : 'bg-gray-200 text-[var(--text-disabled)]'}`}
                    disabled={!chatInput.trim()}
                    onClick={sendMessage}
                  >
                    <Send size={12} />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* File editor modal */}
      {editingFile && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4" onClick={() => { if (!fileDirty || confirm('尚未保存，确定关闭？')) setEditingFile(null); }}>
          <div className="flex w-full max-w-4xl flex-col rounded-2xl bg-white shadow-xl" style={{ maxHeight: 'calc(100vh - 4rem)' }} onClick={(e) => e.stopPropagation()}>
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-3">
              <div className="flex items-center gap-2">
                <FileText size={16} className="text-emerald-500" />
                <span className="text-sm font-medium text-[var(--text-primary)]">{editingFile}</span>
                {fileDirty && <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] text-amber-700">未保存</span>}
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => { saveEditingFile(); }}
                  className="flex items-center gap-1 rounded-lg bg-blue-500 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-600"
                >
                  <Save size={12} /> 保存
                </button>
                <button
                  onClick={downloadEditingFile}
                  className="flex items-center gap-1 rounded-lg border border-[var(--border)] px-3 py-1.5 text-xs text-[var(--text-secondary)] hover:bg-gray-50"
                >
                  <Download size={12} /> 下载
                </button>
                <button
                  onClick={() => { if (!fileDirty || confirm('尚未保存，确定关闭？')) setEditingFile(null); }}
                  className="p-1 hover:bg-gray-100 rounded"
                >
                  <X size={16} className="text-[var(--text-disabled)]" />
                </button>
              </div>
            </div>
            {/* Textarea editor */}
            <div className="flex-1 overflow-auto p-0">
              <textarea
                value={editingFileContent}
                onChange={(e) => { setEditingFileContent(e.target.value); setFileDirty(true); }}
                spellCheck={false}
                className="block w-full h-full min-h-[400px] resize-none bg-slate-50 p-5 font-mono text-xs text-[var(--text-primary)] leading-relaxed outline-none"
                style={{ tabSize: 2 }}
              />
            </div>
            {/* Footer */}
            <div className="flex items-center justify-between border-t border-[var(--border)] px-5 py-2 text-[11px] text-[var(--text-disabled)]">
              <span>{formatSize(new Blob([editingFileContent]).size)}</span>
              <span>Ctrl/Cmd+S 快捷保存暂不支持，请点击保存按钮</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
