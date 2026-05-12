'use client';

import { useState } from 'react';
import { Search, RotateCcw, Plus, Eye, Edit, Trash2, Flag, X, CheckCircle } from 'lucide-react';

interface ResearchProject {
  id: number;
  priority: '高' | '中' | '低';
  name: string;
  department: string;
  condition: string;
  leader: string;
  participants: string;
  createdAt: string;
  enrollCount: string;
}

const defaultProjects: ResearchProject[] = [
  { id: 1, priority: '高', name: '肝功能异常患者预后分析', department: '消化内科', condition: 'ALT>80', leader: '张教授', participants: '李医生,王医生', createdAt: '2026-01-15', enrollCount: '128人' },
  { id: 2, priority: '中', name: 'CKD患者电解质监测研究', department: '肾内科', condition: 'Cr>133', leader: '孙教授', participants: '赵医生', createdAt: '2026-02-20', enrollCount: '85人' },
  { id: 3, priority: '高', name: '糖尿病并发症早期预警', department: '内分泌科', condition: 'HbA1c>8%', leader: '吴教授', participants: '陈医生,周医生', createdAt: '2026-03-01', enrollCount: '210人' },
  { id: 4, priority: '低', name: '血液病患者凝血功能研究', department: '血液科', condition: 'PLT<100', leader: '郑教授', participants: '钱医生', createdAt: '2025-12-10', enrollCount: '56人' },
  { id: 5, priority: '中', name: '甲状腺功能与心血管关联研究', department: '心内科', condition: 'TSH异常', leader: '王教授', participants: '刘医生,马医生', createdAt: '2026-01-08', enrollCount: '165人' },
  { id: 6, priority: '低', name: '肿瘤标志物联合筛查效能评估', department: '肿瘤科', condition: 'AFP/CEA异常', leader: '李教授', participants: '黄医生', createdAt: '2026-04-01', enrollCount: '42人' },
];

const priorityStyles: Record<string, string> = {
  高: 'bg-red-50 text-[#FF4D4F]',
  中: 'bg-orange-50 text-[#FAAD14]',
  低: 'bg-blue-50 text-[#1677FF]',
};

const departments = ['全部', '消化内科', '肾内科', '内分泌科', '血液科', '心内科', '肿瘤科'];

export default function ResearchPage() {
  const [projects, setProjects] = useState(defaultProjects);
  const [searchName, setSearchName] = useState('');
  const [selectedDept, setSelectedDept] = useState('全部');
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState<Partial<ResearchProject>>({});
  const [notice, setNotice] = useState<string | null>(null);
  const [viewProject, setViewProject] = useState<ResearchProject | null>(null);

  const filtered = projects.filter((p) => {
    const nameMatch = !searchName || p.name.includes(searchName);
    const deptMatch = selectedDept === '全部' || p.department === selectedDept;
    return nameMatch && deptMatch;
  });

  const reset = () => {
    setSearchName('');
    setSelectedDept('全部');
  };

  const showNotice = (msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice(null), 2500);
  };

  const openAddModal = () => {
    setEditingId(null);
    setForm({ priority: '中', name: '', department: '消化内科', condition: '', leader: '', participants: '', createdAt: new Date().toISOString().split('T')[0], enrollCount: '0人' });
    setShowModal(true);
  };

  const openEditModal = (project: ResearchProject) => {
    setEditingId(project.id);
    setForm({ ...project });
    setShowModal(true);
  };

  const handleSave = () => {
    if (!form.name || !form.department || !form.condition || !form.leader) return;
    if (editingId === null) {
      setProjects((prev) => [...prev, { ...form as ResearchProject, id: Date.now() }]);
      showNotice('科研项目添加成功');
    } else {
      setProjects((prev) => prev.map((p) => (p.id === editingId ? { ...form as ResearchProject, id: editingId } : p)));
      showNotice('科研项目修改已保存');
    }
    setShowModal(false);
  };

  const handleDelete = (id: number) => {
    setProjects((prev) => prev.filter((p) => p.id !== id));
    showNotice('科研项目已删除');
  };

  return (
    <div className="space-y-4 p-6">
      <h1 className="text-xl font-semibold text-slate-900">科研项目管理</h1>

      {notice && (
        <div className="flex items-center gap-2 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
          <CheckCircle className="h-4 w-4 shrink-0" />
          <span>{notice}</span>
        </div>
      )}

      {/* Filters */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <label className="text-sm text-slate-600 shrink-0">项目名称</label>
            <input
              type="text"
              placeholder="请输入项目名称"
              value={searchName}
              onChange={(e) => setSearchName(e.target.value)}
              className="w-48 px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20 focus:border-[#1677FF]"
            />
          </div>
          <div className="flex items-center gap-2">
            <label className="text-sm text-slate-600 shrink-0">科室</label>
            <select
              value={selectedDept}
              onChange={(e) => setSelectedDept(e.target.value)}
              className="w-40 px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20 focus:border-[#1677FF] bg-white"
            >
              {departments.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </div>
          <button
            onClick={reset}
            className="inline-flex items-center gap-1.5 px-4 py-2 border border-slate-200 text-sm text-slate-600 rounded-lg hover:bg-slate-50 transition"
          >
            <RotateCcw className="w-4 h-4" />
            重置
          </button>
          <div className="flex-1" />
          <button
            onClick={openAddModal}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#1677FF] text-white text-sm rounded-lg hover:bg-blue-600 transition"
          >
            <Plus className="w-4 h-4" />
            新增科研
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-slate-500 bg-slate-50">
              <th className="text-left py-3 px-4 font-medium">优先级</th>
              <th className="text-left py-3 px-4 font-medium">科研项目</th>
              <th className="text-left py-3 px-4 font-medium">所属科室</th>
              <th className="text-left py-3 px-4 font-medium">条件</th>
              <th className="text-left py-3 px-4 font-medium">负责人</th>
              <th className="text-left py-3 px-4 font-medium">参与人</th>
              <th className="text-left py-3 px-4 font-medium">创建时间</th>
              <th className="text-left py-3 px-4 font-medium">科研入组人数</th>
              <th className="text-left py-3 px-4 font-medium">操作</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((row) => (
              <tr key={row.id} className="border-b border-slate-100 hover:bg-slate-50">
                <td className="py-3 px-4">
                  <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium ${priorityStyles[row.priority]}`}>
                    <Flag className="w-3 h-3" />
                    {row.priority}
                  </span>
                </td>
                <td className="py-3 px-4 font-medium text-slate-900">{row.name}</td>
                <td className="py-3 px-4 text-slate-600">{row.department}</td>
                <td className="py-3 px-4">
                  <code className="px-1.5 py-0.5 bg-slate-100 rounded text-xs text-slate-700">{row.condition}</code>
                </td>
                <td className="py-3 px-4 text-slate-700">{row.leader}</td>
                <td className="py-3 px-4 text-slate-500">{row.participants}</td>
                <td className="py-3 px-4 text-slate-500">{row.createdAt}</td>
                <td className="py-3 px-4 text-slate-700 font-medium">{row.enrollCount}</td>
                <td className="py-3 px-4 whitespace-nowrap">
                  <button onClick={() => setViewProject(row)} className="inline-flex items-center gap-1 text-[#1677FF] hover:text-blue-700 mr-2 text-sm">
                    <Eye className="w-3.5 h-3.5" />
                    查看
                  </button>
                  <button onClick={() => openEditModal(row)} className="inline-flex items-center gap-1 text-[#1677FF] hover:text-blue-700 mr-2 text-sm">
                    <Edit className="w-3.5 h-3.5" />
                    编辑
                  </button>
                  <button onClick={() => handleDelete(row.id)} className="inline-flex items-center gap-1 text-[#FF4D4F] hover:text-red-600 text-sm">
                    <Trash2 className="w-3.5 h-3.5" />
                    删除
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* View Modal */}
      {viewProject && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-lg">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
              <h2 className="text-base font-semibold text-slate-800">科研项目详情</h2>
              <button onClick={() => setViewProject(null)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="px-6 py-5 space-y-3">
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div><span className="text-slate-500">项目名称：</span><span className="text-slate-900 font-medium">{viewProject.name}</span></div>
                <div><span className="text-slate-500">优先级：</span><span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium ${priorityStyles[viewProject.priority]}`}><Flag className="w-3 h-3" />{viewProject.priority}</span></div>
                <div><span className="text-slate-500">所属科室：</span><span className="text-slate-900">{viewProject.department}</span></div>
                <div><span className="text-slate-500">负责人：</span><span className="text-slate-900">{viewProject.leader}</span></div>
                <div><span className="text-slate-500">参与人：</span><span className="text-slate-900">{viewProject.participants}</span></div>
                <div><span className="text-slate-500">入组人数：</span><span className="text-slate-900 font-medium">{viewProject.enrollCount}</span></div>
                <div><span className="text-slate-500">创建时间：</span><span className="text-slate-900">{viewProject.createdAt}</span></div>
              </div>
              <div className="pt-2">
                <span className="text-sm text-slate-500">入组条件：</span>
                <code className="ml-2 px-2 py-1 bg-slate-100 rounded text-xs text-slate-700">{viewProject.condition}</code>
              </div>
            </div>
            <div className="flex items-center justify-end px-6 py-4 border-t border-slate-200">
              <button onClick={() => setViewProject(null)} className="rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-600 transition hover:bg-slate-50">
                关闭
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-lg">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
              <h2 className="text-base font-semibold text-slate-800">{editingId === null ? '新增科研项目' : '编辑科研项目'}</h2>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="px-6 py-5 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">项目名称 <span className="text-red-500">*</span></label>
                  <input
                    value={form.name || ''}
                    onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#1677FF] focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20"
                    placeholder="项目名称"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">优先级</label>
                  <select
                    value={form.priority || '中'}
                    onChange={(e) => setForm((p) => ({ ...p, priority: e.target.value as '高' | '中' | '低' }))}
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#1677FF] focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20 bg-white"
                  >
                    <option value="高">高</option>
                    <option value="中">中</option>
                    <option value="低">低</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">所属科室 <span className="text-red-500">*</span></label>
                  <select
                    value={form.department || '消化内科'}
                    onChange={(e) => setForm((p) => ({ ...p, department: e.target.value }))}
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#1677FF] focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20 bg-white"
                  >
                    {departments.filter((d) => d !== '全部').map((d) => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">入组条件 <span className="text-red-500">*</span></label>
                  <input
                    value={form.condition || ''}
                    onChange={(e) => setForm((p) => ({ ...p, condition: e.target.value }))}
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#1677FF] focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20"
                    placeholder="如：ALT>80"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">负责人 <span className="text-red-500">*</span></label>
                  <input
                    value={form.leader || ''}
                    onChange={(e) => setForm((p) => ({ ...p, leader: e.target.value }))}
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#1677FF] focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20"
                    placeholder="如：张教授"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">参与人</label>
                  <input
                    value={form.participants || ''}
                    onChange={(e) => setForm((p) => ({ ...p, participants: e.target.value }))}
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#1677FF] focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20"
                    placeholder="如：李医生,王医生"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">创建时间</label>
                  <input
                    type="date"
                    value={form.createdAt || ''}
                    onChange={(e) => setForm((p) => ({ ...p, createdAt: e.target.value }))}
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#1677FF] focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">入组人数</label>
                  <input
                    value={form.enrollCount || ''}
                    onChange={(e) => setForm((p) => ({ ...p, enrollCount: e.target.value }))}
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#1677FF] focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20"
                    placeholder="如：100人"
                  />
                </div>
              </div>
            </div>
            <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-slate-200">
              <button onClick={() => setShowModal(false)} className="rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-600 transition hover:bg-slate-50">
                取消
              </button>
              <button onClick={handleSave} className="rounded-lg bg-[#1677FF] px-4 py-2 text-sm text-white transition hover:bg-blue-600">
                保存
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
