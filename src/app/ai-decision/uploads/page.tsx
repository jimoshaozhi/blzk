'use client';

import { useMemo, useRef, useState } from 'react';
import {
  Upload,
  FileAudio,
  FileText,
  Search,
  Trash2,
  Download,
  Play,
  Pause,
  X,
  CheckCircle2,
  Loader2,
  Paperclip,
  Mic,
} from 'lucide-react';

type UploadKind = 'audio' | 'attachment';
type UploadStatus = 'uploading' | 'success' | 'failed';

interface UploadItem {
  id: string;
  name: string;
  size: number;
  type: string; // MIME
  kind: UploadKind;
  status: UploadStatus;
  progress: number;
  uploadedAt: string;
  url?: string; // object URL
  remark?: string;
}

const SEED: UploadItem[] = [
  {
    id: 'a1',
    name: '2026Q1战略决策会议录音.mp3',
    size: 18_650_240,
    type: 'audio/mpeg',
    kind: 'audio',
    status: 'success',
    progress: 100,
    uploadedAt: '2026-05-08 10:32',
    remark: '战略决策方向 · 共42分钟',
  },
  {
    id: 'a2',
    name: '跨境合规专项讨论.wav',
    size: 42_120_000,
    type: 'audio/wav',
    kind: 'audio',
    status: 'success',
    progress: 100,
    uploadedAt: '2026-05-06 16:11',
    remark: '合规规则方向',
  },
  {
    id: 'f1',
    name: '2026年度风险报告.pdf',
    size: 3_240_960,
    type: 'application/pdf',
    kind: 'attachment',
    status: 'success',
    progress: 100,
    uploadedAt: '2026-05-09 09:20',
    remark: '风险案例方向',
  },
  {
    id: 'f2',
    name: '海外市场调研数据.xlsx',
    size: 1_520_640,
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    kind: 'attachment',
    status: 'success',
    progress: 100,
    uploadedAt: '2026-05-07 14:05',
    remark: '跨境资料方向',
  },
];

function fmtSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
  return `${(bytes / 1024 / 1024 / 1024).toFixed(2)} GB`;
}

function nowStr() {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export default function UploadsPage() {
  const [items, setItems] = useState<UploadItem[]>(SEED);
  const [tab, setTab] = useState<'all' | UploadKind>('all');
  const [query, setQuery] = useState('');
  const [playingId, setPlayingId] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioInput = useRef<HTMLInputElement | null>(null);
  const fileInput = useRef<HTMLInputElement | null>(null);
  const [dragKind, setDragKind] = useState<UploadKind | null>(null);

  const filtered = useMemo(() => {
    let r = items;
    if (tab !== 'all') r = r.filter((i) => i.kind === tab);
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      r = r.filter((i) => i.name.toLowerCase().includes(q) || (i.remark ?? '').toLowerCase().includes(q));
    }
    return r;
  }, [items, tab, query]);

  const stats = useMemo(() => {
    const audios = items.filter((i) => i.kind === 'audio');
    const files = items.filter((i) => i.kind === 'attachment');
    const totalBytes = items.reduce((a, b) => a + b.size, 0);
    return { audios: audios.length, files: files.length, totalBytes };
  }, [items]);

  const handleFiles = (fileList: FileList | null, kind: UploadKind) => {
    if (!fileList || fileList.length === 0) return;
    const newItems: UploadItem[] = Array.from(fileList).map((f) => ({
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      name: f.name,
      size: f.size,
      type: f.type || (kind === 'audio' ? 'audio/*' : 'application/octet-stream'),
      kind,
      status: 'uploading',
      progress: 0,
      uploadedAt: nowStr(),
      url: URL.createObjectURL(f),
    }));
    setItems((prev) => [...newItems, ...prev]);

    // 模拟上传进度
    newItems.forEach((it) => {
      let p = 0;
      const timer = setInterval(() => {
        p += Math.round(8 + Math.random() * 18);
        if (p >= 100) {
          p = 100;
          clearInterval(timer);
          setItems((prev) =>
            prev.map((x) => (x.id === it.id ? { ...x, progress: 100, status: 'success' } : x)),
          );
        } else {
          setItems((prev) => prev.map((x) => (x.id === it.id ? { ...x, progress: p } : x)));
        }
      }, 220);
    });
  };

  const remove = (id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
    if (playingId === id) {
      audioRef.current?.pause();
      setPlayingId(null);
    }
  };

  const togglePlay = (it: UploadItem) => {
    if (!it.url) return;
    if (playingId === it.id) {
      audioRef.current?.pause();
      setPlayingId(null);
      return;
    }
    if (audioRef.current) {
      audioRef.current.pause();
    }
    const a = new Audio(it.url);
    audioRef.current = a;
    a.onended = () => setPlayingId(null);
    a.play().catch(() => setPlayingId(null));
    setPlayingId(it.id);
  };

  const onDrop = (e: React.DragEvent, kind: UploadKind) => {
    e.preventDefault();
    setDragKind(null);
    handleFiles(e.dataTransfer.files, kind);
  };

  return (
    <div className="min-h-screen bg-[#f5f7fb]">
      <div className="mx-auto w-full max-w-6xl px-6 py-8">
        {/* Header */}
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#edf4ff] text-[#1d67d9]">
                <Upload size={18} />
              </div>
              <h1 className="text-2xl font-bold text-slate-900">上传管理</h1>
            </div>
            <p className="mt-2 text-sm text-slate-500">
              管理决策对话所需的录音文件与附件资料。支持上传后用于会议转写、要点提取与知识库回填。
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="mb-6 grid grid-cols-3 gap-3">
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <p className="text-xs text-slate-400">录音文件</p>
            <p className="mt-1 text-2xl font-semibold text-slate-800">{stats.audios}</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <p className="text-xs text-slate-400">附件文件</p>
            <p className="mt-1 text-2xl font-semibold text-slate-800">{stats.files}</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <p className="text-xs text-slate-400">占用空间</p>
            <p className="mt-1 text-2xl font-semibold text-slate-800">{fmtSize(stats.totalBytes)}</p>
          </div>
        </div>

        {/* Upload zones */}
        <div className="mb-6 grid grid-cols-2 gap-4">
          {/* Audio zone */}
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDragKind('audio');
            }}
            onDragLeave={() => setDragKind(null)}
            onDrop={(e) => onDrop(e, 'audio')}
            onClick={() => audioInput.current?.click()}
            className={`group cursor-pointer rounded-xl border-2 border-dashed bg-white p-5 transition-all ${
              dragKind === 'audio'
                ? 'border-[#1d67d9] bg-[#edf4ff]'
                : 'border-slate-200 hover:border-[#1d67d9]/50'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#4c8df6] to-[#1557ba] text-white shadow-sm">
                <Mic size={22} />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-slate-800">上传录音</p>
                <p className="mt-0.5 text-xs text-slate-500">支持 mp3、wav、m4a、aac 等，单文件 ≤ 200MB</p>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  audioInput.current?.click();
                }}
                className="flex items-center gap-1.5 rounded-lg bg-[#1d67d9] px-3 py-2 text-sm font-medium text-white shadow-sm hover:bg-[#1557ba]"
              >
                <Upload size={14} /> 选择文件
              </button>
            </div>
            <input
              ref={audioInput}
              type="file"
              accept="audio/*"
              multiple
              className="hidden"
              onChange={(e) => {
                handleFiles(e.target.files, 'audio');
                e.target.value = '';
              }}
            />
          </div>

          {/* Attachment zone */}
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDragKind('attachment');
            }}
            onDragLeave={() => setDragKind(null)}
            onDrop={(e) => onDrop(e, 'attachment')}
            onClick={() => fileInput.current?.click()}
            className={`group cursor-pointer rounded-xl border-2 border-dashed bg-white p-5 transition-all ${
              dragKind === 'attachment'
                ? 'border-[#1d67d9] bg-[#edf4ff]'
                : 'border-slate-200 hover:border-[#1d67d9]/50'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#36b8a8] to-[#2a8c80] text-white shadow-sm">
                <Paperclip size={22} />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-slate-800">上传附件</p>
                <p className="mt-0.5 text-xs text-slate-500">支持 PDF、Word、Excel、PPT、图片等，单文件 ≤ 100MB</p>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  fileInput.current?.click();
                }}
                className="flex items-center gap-1.5 rounded-lg bg-[#36b8a8] px-3 py-2 text-sm font-medium text-white shadow-sm hover:bg-[#2a8c80]"
              >
                <Upload size={14} /> 选择文件
              </button>
            </div>
            <input
              ref={fileInput}
              type="file"
              accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.csv,image/*"
              multiple
              className="hidden"
              onChange={(e) => {
                handleFiles(e.target.files, 'attachment');
                e.target.value = '';
              }}
            />
          </div>
        </div>

        {/* Tabs + search */}
        <div className="mb-4 flex items-center justify-between gap-3">
          <div className="flex gap-2">
            {([
              { key: 'all', label: '全部', count: items.length },
              { key: 'audio', label: '录音', count: stats.audios },
              { key: 'attachment', label: '附件', count: stats.files },
            ] as const).map((t) => (
              <button
                key={t.key}
                onClick={() => setTab(t.key)}
                className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs transition-colors ${
                  tab === t.key
                    ? 'border-[#1d67d9] bg-[#1d67d9] text-white'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                }`}
              >
                {t.label}
                <span className={`rounded-full px-1.5 ${tab === t.key ? 'bg-white/20' : 'bg-slate-100 text-slate-500'}`}>
                  {t.count}
                </span>
              </button>
            ))}
          </div>
          <div className="relative w-72">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜索文件名或备注..."
              className="w-full rounded-lg border border-slate-200 bg-white pl-9 pr-8 py-2 text-sm shadow-sm focus:border-[#1d67d9] focus:outline-none focus:ring-2 focus:ring-[#1d67d9]/20"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>

        {/* List */}
        {filtered.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white py-16 text-center">
            <Upload size={32} className="mx-auto text-slate-300" />
            <p className="mt-2 text-sm text-slate-500">暂无文件，先上传一个吧</p>
          </div>
        ) : (
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-xs text-slate-500">
                <tr>
                  <th className="px-4 py-3 text-left font-medium">文件</th>
                  <th className="px-4 py-3 text-left font-medium w-24">类型</th>
                  <th className="px-4 py-3 text-left font-medium w-24">大小</th>
                  <th className="px-4 py-3 text-left font-medium w-40">上传时间</th>
                  <th className="px-4 py-3 text-left font-medium w-36">状态</th>
                  <th className="px-4 py-3 text-right font-medium w-32">操作</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((it) => (
                  <tr key={it.id} className="hover:bg-slate-50/60">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                            it.kind === 'audio' ? 'bg-[#edf4ff] text-[#1d67d9]' : 'bg-[#e8f7f4] text-[#2a8c80]'
                          }`}
                        >
                          {it.kind === 'audio' ? <FileAudio size={16} /> : <FileText size={16} />}
                        </div>
                        <div className="min-w-0">
                          <p className="truncate font-medium text-slate-800">{it.name}</p>
                          {it.remark && <p className="truncate text-xs text-slate-400">{it.remark}</p>}
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-slate-500">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium ${
                          it.kind === 'audio'
                            ? 'bg-[#edf4ff] text-[#1d67d9]'
                            : 'bg-[#e8f7f4] text-[#2a8c80]'
                        }`}
                      >
                        {it.kind === 'audio' ? '录音' : '附件'}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-500">{fmtSize(it.size)}</td>
                    <td className="px-4 py-3 text-slate-500">{it.uploadedAt}</td>
                    <td className="px-4 py-3">
                      {it.status === 'success' && (
                        <span className="inline-flex items-center gap-1 text-xs text-emerald-600">
                          <CheckCircle2 size={13} /> 已完成
                        </span>
                      )}
                      {it.status === 'uploading' && (
                        <div className="flex items-center gap-2">
                          <div className="h-1.5 w-20 overflow-hidden rounded-full bg-slate-100">
                            <div
                              className="h-full bg-[#1d67d9] transition-all"
                              style={{ width: `${it.progress}%` }}
                            />
                          </div>
                          <span className="flex items-center gap-1 text-xs text-slate-500">
                            <Loader2 size={12} className="animate-spin" />
                            {it.progress}%
                          </span>
                        </div>
                      )}
                      {it.status === 'failed' && (
                        <span className="text-xs text-red-500">上传失败</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-1">
                        {it.kind === 'audio' && it.status === 'success' && it.url && (
                          <button
                            onClick={() => togglePlay(it)}
                            className="rounded-md p-1.5 text-slate-400 hover:bg-slate-100 hover:text-[#1d67d9]"
                            title={playingId === it.id ? '暂停' : '试听'}
                          >
                            {playingId === it.id ? <Pause size={14} /> : <Play size={14} />}
                          </button>
                        )}
                        {it.url && (
                          <a
                            href={it.url}
                            download={it.name}
                            className="rounded-md p-1.5 text-slate-400 hover:bg-slate-100 hover:text-[#1d67d9]"
                            title="下载"
                          >
                            <Download size={14} />
                          </a>
                        )}
                        <button
                          onClick={() => {
                            if (confirm(`确认删除「${it.name}」？`)) remove(it.id);
                          }}
                          className="rounded-md p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-500"
                          title="删除"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
