'use client';

import { useState } from 'react';
import {
  FolderPlus,
  Search,
  ChevronRight,
  ChevronDown,
  Folder,
  FileText,
  Upload,
  Download,
  Trash2,
  X,
  CheckCircle,
  Plus,
} from 'lucide-react';

interface FolderNode {
  id: string;
  name: string;
  children?: FolderNode[];
}

interface FileItem {
  id: string;
  name: string;
  type: string;
  size: string;
  uploadTime: string;
  folderId: string;
}

const defaultFolders: FolderNode[] = [
  {
    id: '1',
    name: '临床研究数据',
    children: [
      { id: '1-1', name: '肝功能研究' },
      { id: '1-2', name: '肾功能研究' },
    ],
  },
  {
    id: '2',
    name: '检验质控数据',
    children: [
      { id: '2-1', name: '室内质控' },
      { id: '2-2', name: '室间质评' },
    ],
  },
  {
    id: '3',
    name: '科研样本数据',
    children: [
      { id: '3-1', name: '血液样本' },
      { id: '3-2', name: '尿液样本' },
    ],
  },
];

const defaultFiles: FileItem[] = [
  { id: 'f1', name: '肝功能异常统计_2026Q1.xlsx', type: 'Excel', size: '2.3 MB', uploadTime: '2026-04-10 09:30', folderId: '1-1' },
  { id: 'f2', name: 'ALT数据分析报告.pdf', type: 'PDF', size: '1.1 MB', uploadTime: '2026-04-08 14:20', folderId: '1-1' },
  { id: 'f3', name: '患者信息脱敏表.csv', type: 'CSV', size: '856 KB', uploadTime: '2026-03-28 11:00', folderId: '1-1' },
  { id: 'f4', name: '肾功能随访数据.xlsx', type: 'Excel', size: '3.8 MB', uploadTime: '2026-04-12 16:45', folderId: '1-2' },
  { id: 'f5', name: '质控月报_2026-03.pdf', type: 'PDF', size: '520 KB', uploadTime: '2026-04-01 08:00', folderId: '2-1' },
];

function FolderTree({
  nodes,
  selectedId,
  onSelect,
  search,
}: {
  nodes: FolderNode[];
  selectedId: string;
  onSelect: (id: string) => void;
  search: string;
}) {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({ '1': true });

  const toggle = (id: string) => setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));

  const filterNodes = (nodes: FolderNode[]): FolderNode[] => {
    if (!search) return nodes;
    return nodes
      .map((n) => {
        const childMatch = n.children ? filterNodes(n.children) : [];
        if (n.name.includes(search) || childMatch.length > 0) {
          return { ...n, children: childMatch.length > 0 ? childMatch : n.children };
        }
        return null;
      })
      .filter(Boolean) as FolderNode[];
  };

  const visibleNodes = filterNodes(nodes);

  return (
    <div className="space-y-0.5">
      {visibleNodes.map((node) => (
        <div key={node.id}>
          <button
            onClick={() => {
              if (node.children) toggle(node.id);
              onSelect(node.id);
            }}
            className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition ${
              selectedId === node.id ? 'bg-blue-50 text-[#1677FF]' : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            {node.children ? (
              expanded[node.id] ? <ChevronDown className="w-4 h-4 shrink-0" /> : <ChevronRight className="w-4 h-4 shrink-0" />
            ) : (
              <span className="w-4" />
            )}
            <Folder className="w-4 h-4 shrink-0 text-[#FAAD14]" />
            <span className="truncate">{node.name}</span>
          </button>
          {node.children && expanded[node.id] && (
            <div className="ml-4">
              <FolderTree nodes={node.children} selectedId={selectedId} onSelect={onSelect} search={search} />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default function DataCenterPage() {
  const [folders, setFolders] = useState(defaultFolders);
  const [files, setFiles] = useState(defaultFiles);
  const [selectedFolder, setSelectedFolder] = useState('1-1');
  const [folderSearch, setFolderSearch] = useState('');
  const [showNewFolderModal, setShowNewFolderModal] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');
  const [notice, setNotice] = useState<string | null>(null);

  const currentFiles = files.filter((f) => f.folderId === selectedFolder);

  const showNotice = (msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice(null), 2500);
  };

  const handleCreateFolder = () => {
    if (!newFolderName.trim()) return;
    const newId = String(Date.now());
    setFolders((prev) => [...prev, { id: newId, name: newFolderName.trim(), children: [] }]);
    setNewFolderName('');
    setShowNewFolderModal(false);
    showNotice('文件夹创建成功');
  };

  const handleDeleteFile = (id: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== id));
    showNotice('文件已删除');
  };

  const handleDownloadFile = (file: FileItem) => {
    showNotice(`开始下载: ${file.name}`);
  };

  const handleUploadFile = () => {
    const mockFile: FileItem = {
      id: `f${Date.now()}`,
      name: `新上传文件_${new Date().toLocaleDateString()}.pdf`,
      type: 'PDF',
      size: '1.0 MB',
      uploadTime: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-'),
      folderId: selectedFolder,
    };
    setFiles((prev) => [...prev, mockFile]);
    showNotice('文件上传成功');
  };

  return (
    <div className="space-y-4 p-6">
      <h1 className="text-xl font-semibold text-slate-900">数据中心</h1>

      {notice && (
        <div className="flex items-center gap-2 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
          <CheckCircle className="h-4 w-4 shrink-0" />
          <span>{notice}</span>
        </div>
      )}

      <div className="flex gap-4 min-h-[600px]">
        {/* Left Panel */}
        <div className="w-64 shrink-0 bg-white rounded-xl border border-slate-200 shadow-sm p-4 space-y-3">
          <button
            onClick={() => setShowNewFolderModal(true)}
            className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 border border-dashed border-slate-300 text-sm text-slate-600 rounded-lg hover:border-[#1677FF] hover:text-[#1677FF] transition"
          >
            <FolderPlus className="w-4 h-4" />
            新建父文件夹
          </button>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="搜索文件夹"
              value={folderSearch}
              onChange={(e) => setFolderSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20 focus:border-[#1677FF]"
            />
          </div>
          {folders.length === 0 ? (
            <div className="text-center text-sm text-slate-400 py-10">请先创建父文件夹</div>
          ) : (
            <FolderTree nodes={folders} selectedId={selectedFolder} onSelect={setSelectedFolder} search={folderSearch} />
          )}
        </div>

        {/* Right Panel */}
        <div className="flex-1 bg-white rounded-xl border border-slate-200 shadow-sm p-4">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm text-slate-500">
              {currentFiles.length} 个文件
            </span>
            <button
              onClick={handleUploadFile}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#1677FF] text-white text-sm rounded-lg hover:bg-blue-600 transition"
            >
              <Upload className="w-4 h-4" />
              上传文件
            </button>
          </div>
          {currentFiles.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-slate-400">
              <FileText className="w-12 h-12 mb-3" />
              <p className="text-sm">暂无文件</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500 bg-slate-50">
                    <th className="text-left py-3 px-4 font-medium">文件名</th>
                    <th className="text-left py-3 px-4 font-medium">类型</th>
                    <th className="text-left py-3 px-4 font-medium">大小</th>
                    <th className="text-left py-3 px-4 font-medium">上传时间</th>
                    <th className="text-left py-3 px-4 font-medium">操作</th>
                  </tr>
                </thead>
                <tbody>
                  {currentFiles.map((file) => (
                    <tr key={file.id} className="border-b border-slate-100 hover:bg-slate-50">
                      <td className="py-3 px-4 font-medium text-slate-900 flex items-center gap-2">
                        <FileText className="w-4 h-4 text-[#1677FF]" />
                        {file.name}
                      </td>
                      <td className="py-3 px-4 text-slate-600">{file.type}</td>
                      <td className="py-3 px-4 text-slate-600">{file.size}</td>
                      <td className="py-3 px-4 text-slate-500">{file.uploadTime}</td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        <button
                          onClick={() => handleDownloadFile(file)}
                          className="inline-flex items-center gap-1 text-[#1677FF] hover:text-blue-700 mr-3 text-sm"
                        >
                          <Download className="w-3.5 h-3.5" />
                          下载
                        </button>
                        <button
                          onClick={() => handleDeleteFile(file.id)}
                          className="inline-flex items-center gap-1 text-[#FF4D4F] hover:text-red-600 text-sm"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          删除
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* New Folder Modal */}
      {showNewFolderModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
              <h2 className="text-base font-semibold text-slate-800">新建文件夹</h2>
              <button onClick={() => setShowNewFolderModal(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="px-6 py-5">
              <label className="block text-sm font-medium text-slate-700 mb-1.5">文件夹名称</label>
              <input
                autoFocus
                value={newFolderName}
                onChange={(e) => setNewFolderName(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleCreateFolder()}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#1677FF] focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20"
                placeholder="请输入文件夹名称"
              />
            </div>
            <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-slate-200">
              <button
                onClick={() => setShowNewFolderModal(false)}
                className="rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-600 transition hover:bg-slate-50"
              >
                取消
              </button>
              <button
                onClick={handleCreateFolder}
                className="rounded-lg bg-[#1677FF] px-4 py-2 text-sm text-white transition hover:bg-blue-600"
              >
                创建
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
