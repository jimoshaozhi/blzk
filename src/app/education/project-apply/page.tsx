'use client';

import { useRef, useState } from 'react';
import {
  FlaskConical,
  Sparkles,
  CheckCircle,
  ChevronRight,
  Home,
  Download,
  Eye,
  BookOpen,
  GraduationCap,
  Lightbulb,
  Award,
  Layers,
  PenTool,
  ClipboardList,
  Trophy,
  RefreshCw,
  Copy,
  Edit3,
} from 'lucide-react';
import Link from 'next/link';

/* ── Step 1 Project Types ── */
const projectCategories = {
  本科: [
    { id: 'p1', name: '校企人培方案', icon: GraduationCap, desc: '校企合作人才培养方案申报' },
    { id: 'p2', name: '创新创业大赛申报', icon: Lightbulb, desc: '大学生创新创业比赛项目' },
    { id: 'p3', name: '社科院课题', icon: BookOpen, desc: '社会科学院课题申报' },
    { id: 'p4', name: '教学能力比赛', icon: Award, desc: '教师教学能力竞赛申报' },
    { id: 'p5', name: '金专业群', icon: Layers, desc: '高水平专业群建设申报' },
    { id: 'p6', name: '教案设计', icon: PenTool, desc: '优秀教案设计评选申报' },
    { id: 'p7', name: '教改课题', icon: ClipboardList, desc: '教育教学改革课题申报' },
    { id: 'p8', name: '教学成果奖', icon: Trophy, desc: '各级教学成果奖申报' },
  ],
  专科: [
    { id: 's1', name: '校企人培方案', icon: GraduationCap, desc: '专科校企合作培养方案' },
    { id: 's2', name: '技能大赛申报', icon: Award, desc: '专科技能大赛项目申报' },
    { id: 's3', name: '教改课题', icon: ClipboardList, desc: '专科教育教学改革课题' },
    { id: 's4', name: '实训基地建设', icon: Layers, desc: '实训基地建设项目申报' },
    { id: 's5', name: '精品课程', icon: BookOpen, desc: '精品在线开放课程申报' },
    { id: 's6', name: '教学成果奖', icon: Trophy, desc: '专科教学成果奖申报' },
  ],
};

const classificationOptions = [
  '教育学', '管理学', '医学', '工学', '理学', '文学', '经济学', '法学', '艺术学',
];

interface OutlineSection {
  title: string;
  children: string[];
}

const steps = [
  { num: 1, label: '选择项目' },
  { num: 2, label: '创建申报' },
  { num: 3, label: '生成大纲' },
  { num: 4, label: '生成内容' },
];

// 尝试从任意文本中提取 JSON 数组（兼容模型偶发包裹的 ``` 代码块）
function extractJsonArray(text: string): unknown {
  const cleaned = text
    .replace(/^```(?:json)?/i, '')
    .replace(/```\s*$/m, '')
    .trim();
  const start = cleaned.indexOf('[');
  const end = cleaned.lastIndexOf(']');
  if (start === -1 || end === -1) throw new Error('未找到 JSON 数组');
  return JSON.parse(cleaned.slice(start, end + 1));
}

async function streamDeepseek(body: Record<string, unknown>, onDelta: (d: string) => void, signal?: AbortSignal): Promise<string> {
  const res = await fetch('/api/project-apply', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    signal,
  });
  if (!res.ok) throw new Error(await res.text());
  const reader = res.body!.getReader();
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
      if (data === '[DONE]') continue;
      try {
        const parsed = JSON.parse(data);
        const delta = parsed.choices?.[0]?.delta?.content;
        if (delta) {
          accumulated += delta;
          onDelta(delta);
        }
      } catch {
        // ignore malformed chunks
      }
    }
  }
  return accumulated;
}

export default function ProjectApply() {
  const [currentStep, setCurrentStep] = useState(1);
  const [categoryTab, setCategoryTab] = useState<'本科' | '专科'>('本科');
  const [selectedProject, setSelectedProject] = useState<string | null>(null);
  const [selectedProjectName, setSelectedProjectName] = useState('');

  // Step 2 state
  const [classification, setClassification] = useState('');
  const [title, setTitle] = useState('');
  const [createMode, setCreateMode] = useState<'direct' | 'case'>('direct');
  const [titleSuggestions, setTitleSuggestions] = useState<string[]>([]);
  const [titleLoading, setTitleLoading] = useState(false);
  const [titleError, setTitleError] = useState('');

  // Step 3 state
  const [outlineLoading, setOutlineLoading] = useState(false);
  const [outlineReady, setOutlineReady] = useState(false);
  const [outline, setOutline] = useState<OutlineSection[]>([]);
  const [outlineRaw, setOutlineRaw] = useState('');
  const [outlineStreamText, setOutlineStreamText] = useState('');
  const [outlineError, setOutlineError] = useState('');

  // Step 4 state
  const [contentLoading, setContentLoading] = useState(false);
  const [contentReady, setContentReady] = useState(false);
  const [contentText, setContentText] = useState('');
  const [contentError, setContentError] = useState('');
  const [copied, setCopied] = useState(false);

  const abortRef = useRef<AbortController | null>(null);

  const handleSelectProject = (id: string, name: string) => {
    setSelectedProject(id);
    setSelectedProjectName(name);
    setCurrentStep(2);
    setTitleSuggestions([]);
    setTitleError('');
  };

  // 推荐标题（调用 DeepSeek task=title 非流式）
  const handleRecommendTitle = async () => {
    if (!selectedProjectName) return;
    setTitleLoading(true);
    setTitleError('');
    setTitleSuggestions([]);
    try {
      const res = await fetch('/api/project-apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          task: 'title',
          projectName: selectedProjectName,
          classification,
          title,
        }),
      });
      if (!res.ok) throw new Error(await res.text());
      const { text } = await res.json();
      const arr = extractJsonArray(text) as string[];
      if (Array.isArray(arr) && arr.length) {
        setTitleSuggestions(arr.slice(0, 3));
        if (!title) setTitle(arr[0]);
      } else {
        setTitleError('模型未返回有效标题，请重试。');
      }
    } catch (e) {
      setTitleError((e as Error).message || '生成失败');
    } finally {
      setTitleLoading(false);
    }
  };

  // 生成大纲（流式，结束后解析 JSON）
  const generateOutline = async () => {
    setCurrentStep(3);
    setOutlineLoading(true);
    setOutlineReady(false);
    setOutline([]);
    setOutlineRaw('');
    setOutlineStreamText('');
    setOutlineError('');
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    try {
      let full = '';
      await streamDeepseek(
        {
          task: 'outline',
          projectName: selectedProjectName,
          classification,
          title,
        },
        (delta) => {
          full += delta;
          setOutlineStreamText(full);
        },
        controller.signal,
      );
      setOutlineRaw(full);
      try {
        const arr = extractJsonArray(full) as OutlineSection[];
        setOutline(arr);
        setOutlineReady(true);
      } catch {
        setOutlineError('解析大纲失败：模型返回内容不是合法 JSON，请点击重新生成。');
      }
    } catch (e) {
      if ((e as Error).name !== 'AbortError') setOutlineError((e as Error).message || '生成失败');
    } finally {
      setOutlineLoading(false);
    }
  };

  // 生成内容（流式，边流边显示）
  const generateContent = async () => {
    setCurrentStep(4);
    setContentLoading(true);
    setContentReady(false);
    setContentText('');
    setContentError('');
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    try {
      await streamDeepseek(
        {
          task: 'content',
          projectName: selectedProjectName,
          classification,
          title,
          outlineText: outlineRaw || JSON.stringify(outline),
        },
        (delta) => setContentText((prev) => prev + delta),
        controller.signal,
      );
      setContentReady(true);
    } catch (e) {
      if ((e as Error).name !== 'AbortError') setContentError((e as Error).message || '生成失败');
    } finally {
      setContentLoading(false);
    }
  };

  const copyContent = async () => {
    try {
      await navigator.clipboard.writeText(contentText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // ignore
    }
  };

  const downloadWord = () => {
    // 用 .doc 包裹 HTML 即可被 Word 打开
    const html = `<!doctype html><html><head><meta charset="utf-8"><title>${title}</title></head><body>${contentText
      .split('\n')
      .map((l) => {
        if (!l.trim()) return '<br/>';
        if (/^[一二三四五六七八九十]+[、.]/.test(l)) return `<h2>${l}</h2>`;
        if (/^\d+\.\d+/.test(l)) return `<h3>${l}</h3>`;
        if (/^#{1,3}\s/.test(l)) return `<h2>${l.replace(/^#+\s/, '')}</h2>`;
        return `<p>${l}</p>`;
      })
      .join('')}</body></html>`;
    const blob = new Blob([html], { type: 'application/msword' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${title || '课题申报'}.doc`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const resetAll = () => {
    abortRef.current?.abort();
    setCurrentStep(1);
    setSelectedProject(null);
    setSelectedProjectName('');
    setClassification('');
    setTitle('');
    setTitleSuggestions([]);
    setOutline([]);
    setOutlineReady(false);
    setOutlineRaw('');
    setOutlineStreamText('');
    setContentText('');
    setContentReady(false);
  };

  return (
    <div className="h-screen flex flex-col bg-[var(--background)] overflow-hidden">
      {/* Header */}
      <header className="bg-white border-b border-[var(--border)] px-5 py-3 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-amber-500 rounded-lg flex items-center justify-center">
            <FlaskConical className="w-4 h-4 text-white" />
          </div>
          <Link href="/education" className="p-1.5 hover:bg-gray-50 rounded-lg">
            <Home size={16} className="text-[var(--text-secondary)]" />
          </Link>
          <span className="text-base font-semibold text-[var(--text-primary)]">课题申报</span>
        </div>
      </header>

      {/* Step Indicator */}
      <div className="bg-white border-b border-[var(--border)] px-5 py-3 shrink-0">
        <div className="max-w-3xl mx-auto flex items-center">
          {steps.map((step, i) => {
            const isActive = currentStep === step.num;
            const isDone = currentStep > step.num;
            return (
              <div key={step.num} className="flex items-center flex-1">
                <div
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg flex-1 justify-center transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-amber-500 text-white'
                      : isDone
                      ? 'bg-amber-50 text-amber-600'
                      : 'bg-gray-50 text-[var(--text-disabled)]'
                  }`}
                  onClick={() => {
                    if (isDone) setCurrentStep(step.num);
                  }}
                >
                  {isDone ? (
                    <CheckCircle size={14} />
                  ) : (
                    <span className="text-xs font-bold">{step.num}</span>
                  )}
                  <span className="text-xs font-medium">{step.label}</span>
                </div>
                {i < steps.length - 1 && (
                  <ChevronRight size={14} className="mx-1 text-gray-300 shrink-0" />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {/* ───── Step 1: 选择项目 ───── */}
        {currentStep === 1 && (
          <div className="max-w-4xl mx-auto py-6 px-4">
            {/* Category Tabs */}
            <div className="flex justify-center mb-6">
              <div className="inline-flex border border-[var(--border)] rounded-lg overflow-hidden">
                {(['本科', '专科'] as const).map(tab => (
                  <button
                    key={tab}
                    onClick={() => setCategoryTab(tab)}
                    className={`px-6 py-2 text-sm font-medium transition-colors ${
                      categoryTab === tab
                        ? 'bg-amber-500 text-white'
                        : 'bg-white text-[var(--text-secondary)] hover:text-amber-600'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            {/* Project Cards Grid */}
            <div className="grid grid-cols-4 gap-4">
              {projectCategories[categoryTab].map(proj => {
                const Icon = proj.icon;
                const isSelected = selectedProject === proj.id;
                return (
                  <div
                    key={proj.id}
                    onClick={() => handleSelectProject(proj.id, proj.name)}
                    className={`bg-white rounded-xl border-2 p-5 cursor-pointer transition-all hover:shadow-md hover:border-amber-300 flex flex-col items-center text-center gap-3 ${
                      isSelected ? 'border-amber-400 shadow-md' : 'border-[var(--border)]'
                    }`}
                  >
                    <div className="w-14 h-14 rounded-2xl bg-amber-50 flex items-center justify-center">
                      <Icon size={26} className="text-amber-500" />
                    </div>
                    <h3 className="text-sm font-semibold text-[var(--text-primary)]">{proj.name}</h3>
                    <p className="text-[11px] text-[var(--text-secondary)] leading-relaxed">{proj.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ───── Step 2: 创建申报 ───── */}
        {currentStep === 2 && (
          <div className="max-w-2xl mx-auto py-6 px-4">
            <h2 className="text-lg font-bold text-center text-[var(--text-primary)] mb-6">{selectedProjectName}</h2>

            {/* Mode Tabs */}
            <div className="flex justify-center mb-6">
              <div className="inline-flex border border-[var(--border)] rounded-lg overflow-hidden">
                {([
                  { key: 'direct' as const, label: '直接创建' },
                  { key: 'case' as const, label: '案例创建' },
                ]).map(m => (
                  <button
                    key={m.key}
                    onClick={() => setCreateMode(m.key)}
                    className={`px-5 py-2 text-sm font-medium transition-colors ${
                      createMode === m.key
                        ? 'bg-amber-500 text-white'
                        : 'bg-white text-[var(--text-secondary)] hover:text-amber-600'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl border border-[var(--border)] p-6 space-y-5">
              {/* Classification */}
              <div className="flex items-center gap-4">
                <label className="text-sm text-[var(--text-secondary)] w-20 shrink-0 text-right">专业分类：</label>
                <select
                  value={classification}
                  onChange={e => setClassification(e.target.value)}
                  className="flex-1 px-3 py-2.5 text-sm border border-[var(--border)] rounded-lg outline-none focus:border-amber-400 bg-white"
                >
                  <option value="">请选择专业分类</option>
                  {classificationOptions.map(o => (
                    <option key={o} value={o}>{o}</option>
                  ))}
                </select>
              </div>

              {/* Title */}
              <div className="flex items-start gap-4">
                <label className="text-sm text-[var(--text-secondary)] w-20 shrink-0 text-right pt-2.5">
                  <span className="text-red-500">*</span> 申报标题：
                </label>
                <div className="flex-1">
                  <div className="relative">
                    <input
                      value={title}
                      onChange={e => setTitle(e.target.value)}
                      placeholder="输入5-50字文章标题，或点击右侧由 AI 推荐"
                      maxLength={50}
                      className="w-full px-3 py-2.5 pr-28 text-sm border border-[var(--border)] rounded-lg outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-100"
                    />
                    <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-2">
                      <span className="text-[11px] text-[var(--text-disabled)]">{title.length}/50</span>
                      <button
                        onClick={handleRecommendTitle}
                        disabled={titleLoading || !selectedProjectName}
                        className="px-2.5 py-1 text-[11px] bg-amber-500 text-white rounded-md hover:bg-amber-600 disabled:opacity-50 flex items-center gap-1"
                      >
                        {titleLoading ? (
                          <>
                            <RefreshCw size={11} className="animate-spin" /> 生成中
                          </>
                        ) : (
                          <>
                            <Sparkles size={11} /> AI 推荐
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                  {titleError && <p className="mt-2 text-[11px] text-red-500">{titleError}</p>}
                  {titleSuggestions.length > 0 && (
                    <div className="mt-3 space-y-1.5">
                      <p className="text-[11px] text-[var(--text-disabled)]">点击采用：</p>
                      {titleSuggestions.map((s, i) => (
                        <button
                          key={i}
                          onClick={() => setTitle(s)}
                          className={`w-full text-left text-xs px-3 py-2 rounded-lg border transition-colors ${
                            title === s
                              ? 'border-amber-400 bg-amber-50 text-amber-700'
                              : 'border-[var(--border)] hover:border-amber-300 hover:bg-amber-50/40 text-[var(--text-primary)]'
                          }`}
                        >
                          <span className="text-amber-500 mr-1">{i + 1}.</span>
                          {s}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Submit */}
              <div className="pt-2 flex justify-center">
                <button
                  onClick={generateOutline}
                  disabled={!title.trim()}
                  className="px-10 py-3 bg-amber-500 text-white text-sm font-medium rounded-xl hover:bg-amber-600 transition-colors disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  <Sparkles size={15} /> 生成大纲
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ───── Step 3: 生成大纲 ───── */}
        {currentStep === 3 && (
          <div className="max-w-3xl mx-auto py-6 px-4">
            <h2 className="text-lg font-bold text-center text-[var(--text-primary)] mb-2">{title}</h2>
            <p className="text-xs text-center text-[var(--text-secondary)] mb-6">
              DeepSeek 正在为您生成申报大纲（实时流式输出）
            </p>

            {outlineLoading ? (
              <div className="bg-white rounded-xl border border-[var(--border)] p-6 flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 border-2 border-amber-500 border-t-transparent rounded-full animate-spin shrink-0" />
                  <p className="text-sm text-[var(--text-secondary)]">AI 正在生成大纲结构（DeepSeek V3）...</p>
                </div>
                {outlineStreamText && (
                  <pre className="mt-2 max-h-72 overflow-y-auto rounded-lg bg-slate-50 p-3 text-[11px] leading-relaxed text-slate-600 whitespace-pre-wrap">
                    {outlineStreamText}
                  </pre>
                )}
              </div>
            ) : outlineError ? (
              <div className="bg-white rounded-xl border border-red-200 p-6 text-sm text-red-600 space-y-3">
                <p>{outlineError}</p>
                {outlineStreamText && (
                  <details className="text-[11px] text-slate-500">
                    <summary className="cursor-pointer">查看模型原始输出</summary>
                    <pre className="mt-2 whitespace-pre-wrap">{outlineStreamText}</pre>
                  </details>
                )}
                <button
                  onClick={generateOutline}
                  className="px-4 py-1.5 border border-amber-300 text-amber-600 rounded-lg hover:bg-amber-50 flex items-center gap-2"
                >
                  <RefreshCw size={13} /> 重新生成
                </button>
              </div>
            ) : outlineReady ? (
              <>
                <div className="bg-white rounded-xl border border-[var(--border)] divide-y divide-[var(--border)]">
                  {outline.map((section, i) => (
                    <div key={i} className="p-4 hover:bg-amber-50/30 transition-colors">
                      <div className="flex items-center justify-between">
                        <h3 className="text-sm font-semibold text-[var(--text-primary)]">{section.title}</h3>
                        <button className="p-1 hover:bg-amber-50 rounded text-[var(--text-disabled)] hover:text-amber-500" title="编辑（暂未启用）">
                          <Edit3 size={13} />
                        </button>
                      </div>
                      {section.children && section.children.length > 0 && (
                        <div className="mt-2 pl-4 space-y-1">
                          {section.children.map((child, j) => (
                            <p key={j} className="text-xs text-[var(--text-secondary)]">{child}</p>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <div className="flex justify-center gap-3 mt-6">
                  <button
                    onClick={generateOutline}
                    className="px-5 py-2.5 border border-[var(--border)] text-sm text-[var(--text-secondary)] rounded-xl hover:border-amber-300 hover:text-amber-600 flex items-center gap-2"
                  >
                    <RefreshCw size={14} /> 重新生成
                  </button>
                  <button
                    onClick={generateContent}
                    className="px-8 py-2.5 bg-amber-500 text-white text-sm font-medium rounded-xl hover:bg-amber-600 flex items-center gap-2"
                  >
                    <Sparkles size={14} /> 生成内容
                  </button>
                </div>
              </>
            ) : null}
          </div>
        )}

        {/* ───── Step 4: 生成内容 ───── */}
        {currentStep === 4 && (
          <div className="max-w-3xl mx-auto py-6 px-4">
            <h2 className="text-lg font-bold text-center text-[var(--text-primary)] mb-2">{title}</h2>
            <p className="text-xs text-center text-[var(--text-secondary)] mb-6">
              DeepSeek 正在生成完整申报材料（{contentText.length} 字 · {contentLoading ? '生成中' : contentReady ? '已完成' : '待开始'}）
            </p>

            {contentError && (
              <div className="bg-white rounded-xl border border-red-200 p-4 text-sm text-red-600 mb-4">{contentError}</div>
            )}

            {(contentLoading || contentReady) && (
              <>
                {/* Toolbar */}
                <div className="bg-white rounded-t-xl border border-[var(--border)] border-b-0 px-4 py-2.5 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {contentReady ? (
                      <>
                        <CheckCircle size={14} className="text-emerald-500" />
                        <span className="text-xs font-medium text-emerald-600">生成完成</span>
                      </>
                    ) : (
                      <>
                        <div className="w-3.5 h-3.5 border-2 border-amber-500 border-t-transparent rounded-full animate-spin" />
                        <span className="text-xs font-medium text-amber-600">流式生成中</span>
                      </>
                    )}
                    <span className="text-[11px] text-[var(--text-disabled)]">{contentText.length} 字</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={copyContent}
                      disabled={!contentText}
                      className="flex items-center gap-1 px-2.5 py-1.5 text-[11px] border border-[var(--border)] rounded-md text-[var(--text-secondary)] hover:border-amber-300 hover:text-amber-600 disabled:opacity-40"
                    >
                      <Copy size={11} /> {copied ? '已复制' : '复制'}
                    </button>
                    <button className="flex items-center gap-1 px-2.5 py-1.5 text-[11px] border border-[var(--border)] rounded-md text-[var(--text-secondary)] hover:border-amber-300 hover:text-amber-600">
                      <Eye size={11} /> 预览
                    </button>
                    <button
                      onClick={downloadWord}
                      disabled={!contentText}
                      className="flex items-center gap-1 px-2.5 py-1.5 text-[11px] bg-amber-500 text-white rounded-md hover:bg-amber-600 disabled:opacity-40"
                    >
                      <Download size={11} /> 下载Word
                    </button>
                  </div>
                </div>

                {/* Content Area */}
                <div className="bg-white rounded-b-xl border border-[var(--border)] p-6 max-h-[450px] overflow-y-auto">
                  {contentText ? (
                    <div className="prose prose-sm max-w-none">
                      {contentText.split('\n').map((line, i) => {
                        if (!line.trim()) return <br key={i} />;
                        if (/^#{1,3}\s+/.test(line)) {
                          const lvl = line.match(/^(#+)/)![1].length;
                          const txt = line.replace(/^#+\s+/, '');
                          if (lvl <= 1) return <h2 key={i} className="text-base font-bold text-[var(--text-primary)] mt-4 mb-2">{txt}</h2>;
                          if (lvl === 2) return <h3 key={i} className="text-sm font-bold text-[var(--text-primary)] mt-4 mb-2">{txt}</h3>;
                          return <h4 key={i} className="text-sm font-semibold text-amber-700 mt-3 mb-1">{txt}</h4>;
                        }
                        if (/^[一二三四五六七八九十]+[、.]/.test(line)) {
                          return <h3 key={i} className="text-sm font-bold text-[var(--text-primary)] mt-4 mb-2">{line}</h3>;
                        }
                        if (/^\d+\.\d+/.test(line)) {
                          return <h4 key={i} className="text-sm font-semibold text-amber-700 mt-3 mb-1">{line}</h4>;
                        }
                        return <p key={i} className="text-xs text-[var(--text-primary)] leading-relaxed mb-2">{line}</p>;
                      })}
                      {contentLoading && <span className="inline-block w-1.5 h-3.5 bg-amber-400 animate-pulse align-middle" />}
                    </div>
                  ) : (
                    <p className="text-xs text-[var(--text-disabled)]">等待模型输出...</p>
                  )}
                </div>

                <div className="flex justify-center gap-3 mt-6">
                  <button
                    onClick={generateContent}
                    disabled={contentLoading}
                    className="px-5 py-2.5 border border-[var(--border)] text-sm text-[var(--text-secondary)] rounded-xl hover:border-amber-300 hover:text-amber-600 disabled:opacity-50 flex items-center gap-2"
                  >
                    <RefreshCw size={14} /> 重新生成
                  </button>
                  <button
                    onClick={resetAll}
                    className="px-5 py-2.5 border border-amber-300 text-sm text-amber-600 rounded-xl hover:bg-amber-50 flex items-center gap-2"
                  >
                    <FlaskConical size={14} /> 新建申报
                  </button>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
