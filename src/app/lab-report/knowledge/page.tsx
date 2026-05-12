'use client';

import { useState, useMemo } from 'react';
import {
  Search,
  Plus,
  FileText,
  Upload,
  Trash2,
  Pencil,
  Eye,
  X,
  ChevronRight,
  BookOpen,
  Database,
  Clock,
  Tag,
  CheckCircle,
  AlertCircle,
  Loader2,
  Download,
  Filter,
} from 'lucide-react';

/* ------------------------------------------------------------------ */
/*  Types & Data                                                       */
/* ------------------------------------------------------------------ */

interface KnowledgeDoc {
  id: string;
  title: string;
  category: string;
  source: string;
  content: string;
  tags: string[];
  status: '已发布' | '草稿' | '解析中';
  fileType: 'PDF' | 'Word' | '网页' | '手动录入';
  pageCount?: number;
  updatedAt: string;
  createdBy: string;
}

const CATEGORIES = ['全部', '检验指南', '临床解读', '参考范围', '疾病关联', '药物影响', '质控标准'];

const categoryColor: Record<string, string> = {
  '检验指南': 'bg-blue-50 text-blue-700 border-blue-200',
  '临床解读': 'bg-purple-50 text-purple-700 border-purple-200',
  '参考范围': 'bg-green-50 text-green-700 border-green-200',
  '疾病关联': 'bg-red-50 text-red-700 border-red-200',
  '药物影响': 'bg-amber-50 text-amber-700 border-amber-200',
  '质控标准': 'bg-teal-50 text-teal-700 border-teal-200',
};

const statusStyle: Record<string, { bg: string; color: string; icon: React.ReactNode }> = {
  '已发布': { bg: 'bg-green-50', color: 'text-green-600', icon: <CheckCircle size={12} /> },
  '草稿': { bg: 'bg-slate-100', color: 'text-slate-500', icon: <AlertCircle size={12} /> },
  '解析中': { bg: 'bg-blue-50', color: 'text-blue-500', icon: <Loader2 size={12} className="animate-spin" /> },
};

const mockDocs: KnowledgeDoc[] = [
  {
    id: '1', title: '临床检验项目参考区间（WS/T 404）', category: '参考范围', source: '国家卫健委',
    content: '本标准规定了血液学、生化、免疫学等常见临床检验项目的参考区间，适用于各级医疗机构临床实验室。包含血常规、肝功能、肾功能、血脂、血糖、甲状腺功能、凝血功能等200+项目的参考值范围及注意事项。',
    tags: ['参考范围', '国家标准', '血常规', '生化'], status: '已发布', fileType: 'PDF', pageCount: 45,
    updatedAt: '2026-04-20', createdBy: '系统管理员',
  },
  {
    id: '2', title: '空腹血糖与糖化血红蛋白临床解读共识', category: '临床解读', source: '中华医学会内分泌学分会',
    content: '系统阐述空腹血糖（FPG）与糖化血红蛋白（HbA1c）在糖尿病诊断、疗效评估及预后判断中的临床意义，包括不同人群的达标目标、影响因素分析以及两项指标不一致时的临床处理策略。',
    tags: ['血糖', '糖化血红蛋白', '糖尿病', '诊断标准'], status: '已发布', fileType: 'PDF', pageCount: 28,
    updatedAt: '2026-04-18', createdBy: '张医生',
  },
  {
    id: '3', title: '血常规异常模式识别与鉴别诊断', category: '临床解读', source: '检验科专家组',
    content: '涵盖白细胞升高/降低、血红蛋白异常、血小板异常等常见血常规异常的模式识别方法，结合典型病例分析各类异常组合的临床意义及进一步检查方案。',
    tags: ['血常规', '白细胞', '贫血', '血小板'], status: '已发布', fileType: 'Word', pageCount: 36,
    updatedAt: '2026-04-15', createdBy: '李主任',
  },
  {
    id: '4', title: '肾功能指标与CKD分期对照表', category: '疾病关联', source: 'KDIGO指南',
    content: '基于KDIGO指南整理的肾功能分期标准，包括eGFR计算公式（CKD-EPI）、肌酐/胱抑素C联合评估方案、各期临床管理要点及转诊时机。附录包含常见肾毒性药物清单。',
    tags: ['肾功能', 'CKD分期', 'eGFR', '肌酐'], status: '已发布', fileType: 'PDF', pageCount: 22,
    updatedAt: '2026-04-12', createdBy: '孙医生',
  },
  {
    id: '5', title: '常用药物对检验结果的影响手册', category: '药物影响', source: '药学部',
    content: '系统整理了100+种常用药物对临床检验结果的影响，按药物分类（抗生素、降糖药、抗凝药、激素类等）和检验项目分类（肝功能、肾功能、血常规等）双维度索引，便于临床医师和检验人员快速查阅。',
    tags: ['药物干扰', '假阳性', '假阴性', '检验前准备'], status: '已发布', fileType: 'PDF', pageCount: 68,
    updatedAt: '2026-04-10', createdBy: '药学部王主任',
  },
  {
    id: '6', title: '肿瘤标志物联合检测策略', category: '检验指南', source: 'NCCN指南摘要',
    content: '汇总AFP、CEA、CA125、CA199、PSA等常见肿瘤标志物的临床应用场景、联合检测方案、假阳性分析及动态监测策略。强调肿瘤标志物不应单独用于筛查，需结合影像学和临床表现综合判断。',
    tags: ['肿瘤标志物', 'AFP', 'CEA', '联合检测'], status: '已发布', fileType: '网页', pageCount: undefined,
    updatedAt: '2026-04-08', createdBy: '张医生',
  },
  {
    id: '7', title: '凝血功能检测临床应用专家共识（2026）', category: '检验指南', source: '中华检验医学杂志',
    content: 'PT、APTT、INR、FIB、D-二聚体等凝血指标的标准化检测要求、临床决策阈值及常见异常模式分析。涵盖抗凝治疗监测、DIC诊断评分、围手术期凝血评估等应用场景。',
    tags: ['凝血功能', 'PT', 'APTT', 'DIC'], status: '草稿', fileType: 'Word', pageCount: 32,
    updatedAt: '2026-04-05', createdBy: '李主任',
  },
  {
    id: '8', title: '甲状腺功能检测结果解读流程图', category: '临床解读', source: 'ATA指南改编',
    content: '基于TSH、FT3、FT4的不同组合模式，提供标准化的解读流程图及后续检查建议。覆盖甲亢、甲减、亚临床甲状腺疾病、中枢性甲减等各类情况。',
    tags: ['甲状腺', 'TSH', '甲亢', '甲减'], status: '解析中', fileType: 'PDF', pageCount: 15,
    updatedAt: '2026-04-25', createdBy: '系统管理员',
  },
  {
    id: '9', title: '检验科室间质量评价操作规程', category: '质控标准', source: '卫健委临检中心',
    content: '临床实验室室间质评的参加要求、标本处理流程、结果回报规范及不合格项整改标准。包含各专业组（生化、免疫、血液、微生物）的质控指标定义及可接受范围。',
    tags: ['质控', '室间质评', 'EQA', '质量管理'], status: '已发布', fileType: 'PDF', pageCount: 40,
    updatedAt: '2026-03-28', createdBy: '质控办',
  },
  {
    id: '10', title: '血脂异常临床管理路径', category: '疾病关联', source: '中国血脂管理指南2025',
    content: 'TC、LDL-C、HDL-C、TG等血脂指标的分层管理策略，按ASCVD风险等级制定降脂目标值及药物选择方案。附录包含膳食指导及生活方式干预推荐。',
    tags: ['血脂', '胆固醇', '他汀', 'ASCVD'], status: '已发布', fileType: 'PDF', pageCount: 50,
    updatedAt: '2026-03-20', createdBy: '张医生',
  },
];

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function KnowledgePage() {
  const [docs, setDocs] = useState(mockDocs);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('全部');
  const [selectedDoc, setSelectedDoc] = useState<KnowledgeDoc | null>(null);
  const [showUploadModal, setShowUploadModal] = useState(false);

  const stats = useMemo(() => ({
    total: docs.length,
    published: docs.filter(d => d.status === '已发布').length,
    draft: docs.filter(d => d.status === '草稿').length,
    categories: new Set(docs.map(d => d.category)).size,
  }), [docs]);

  const filtered = useMemo(() => {
    return docs.filter(d => {
      if (categoryFilter !== '全部' && d.category !== categoryFilter) return false;
      if (searchKeyword) {
        const q = searchKeyword.toLowerCase();
        return d.title.toLowerCase().includes(q) || d.tags.some(t => t.includes(q)) || d.source.toLowerCase().includes(q);
      }
      return true;
    });
  }, [docs, searchKeyword, categoryFilter]);

  const handleDelete = (id: string) => {
    setDocs(prev => prev.filter(d => d.id !== id));
    if (selectedDoc?.id === id) setSelectedDoc(null);
  };

  return (
    <div className="flex h-full gap-4 p-4">
      {/* Left Panel */}
      <div className="flex flex-[55] flex-col gap-4 min-w-0">
        {/* Stats */}
        <div className="grid grid-cols-4 gap-3">
          {[
            { label: '知识文档', value: stats.total, icon: Database, color: 'text-[#1677FF]', bg: 'bg-blue-50' },
            { label: '已发布', value: stats.published, icon: CheckCircle, color: 'text-[#52C41A]', bg: 'bg-green-50' },
            { label: '草稿', value: stats.draft, icon: AlertCircle, color: 'text-[#FAAD14]', bg: 'bg-amber-50' },
            { label: '分类数', value: stats.categories, icon: Tag, color: 'text-[#722ED1]', bg: 'bg-purple-50' },
          ].map(c => (
            <div key={c.label} className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 flex items-center gap-3">
              <div className={`${c.bg} rounded-lg p-2.5`}><c.icon className={`w-5 h-5 ${c.color}`} /></div>
              <div>
                <div className="text-xl font-semibold text-slate-800">{c.value}</div>
                <div className="text-xs text-slate-500">{c.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Category Tabs + Search */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 space-y-3">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map(cat => {
              const count = cat === '全部' ? docs.length : docs.filter(d => d.category === cat).length;
              return (
                <button
                  key={cat}
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                    categoryFilter === cat ? 'bg-[#1677FF] text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {cat} {count > 0 && <span className="ml-1 opacity-70">{count}</span>}
                </button>
              );
            })}
          </div>
          <div className="flex items-center gap-3">
            <div className="relative flex-1">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                placeholder="搜索文档标题、标签或来源..."
                value={searchKeyword}
                onChange={e => setSearchKeyword(e.target.value)}
                className="w-full pl-9 pr-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20 focus:border-[#1677FF]"
              />
            </div>
            <button
              onClick={() => setShowUploadModal(true)}
              className="flex items-center gap-1.5 bg-[#1677FF] hover:bg-[#1677FF]/90 text-white text-sm font-medium px-4 py-2 rounded-lg transition"
            >
              <Plus size={16} /> 添加文档
            </button>
          </div>
        </div>

        {/* Doc List */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm flex-1 overflow-auto">
          <div className="divide-y divide-slate-100">
            {filtered.length === 0 && (
              <div className="py-16 text-center text-slate-400 text-sm">暂无匹配文档</div>
            )}
            {filtered.map(doc => {
              const st = statusStyle[doc.status];
              const isSelected = selectedDoc?.id === doc.id;
              return (
                <div
                  key={doc.id}
                  onClick={() => setSelectedDoc(doc)}
                  className={`px-4 py-3.5 cursor-pointer transition-colors ${isSelected ? 'bg-blue-50' : 'hover:bg-slate-50'}`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3 min-w-0 flex-1">
                      <div className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center shrink-0 mt-0.5">
                        <FileText size={16} className="text-slate-500" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-medium text-slate-800 truncate">{doc.title}</div>
                        <div className="flex items-center gap-2 mt-1 text-xs text-slate-400">
                          <span>{doc.source}</span>
                          <span>·</span>
                          <span>{doc.fileType}{doc.pageCount ? ` · ${doc.pageCount}页` : ''}</span>
                          <span>·</span>
                          <Clock size={11} />
                          <span>{doc.updatedAt}</span>
                        </div>
                        <div className="flex flex-wrap gap-1.5 mt-1.5">
                          <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border ${categoryColor[doc.category] || 'bg-slate-50 text-slate-600 border-slate-200'}`}>
                            {doc.category}
                          </span>
                          <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium ${st.bg} ${st.color}`}>
                            {st.icon}{doc.status}
                          </span>
                        </div>
                      </div>
                    </div>
                    <ChevronRight size={16} className="text-slate-300 shrink-0 mt-2" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Right Panel */}
      <div className="flex flex-[45] flex-col min-w-0 border-l border-slate-200 pl-4">
        {!selectedDoc ? (
          <div className="flex-1 flex flex-col items-center justify-center text-slate-400 gap-3">
            <BookOpen className="w-12 h-12 stroke-[1.2]" />
            <span className="text-sm">选择文档查看详情</span>
          </div>
        ) : (
          <div className="flex-1 overflow-auto space-y-4">
            {/* Header */}
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-slate-800 leading-snug">{selectedDoc.title}</h2>
              <div className="flex items-center gap-1.5 shrink-0">
                <button className="p-1.5 rounded-lg text-slate-400 hover:text-[#1677FF] hover:bg-blue-50 transition"><Pencil size={15} /></button>
                <button className="p-1.5 rounded-lg text-slate-400 hover:text-[#1677FF] hover:bg-blue-50 transition"><Download size={15} /></button>
                <button onClick={() => handleDelete(selectedDoc.id)} className="p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 transition"><Trash2 size={15} /></button>
              </div>
            </div>

            {/* Meta */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4">
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div><span className="text-slate-400">来源：</span><span className="text-slate-700">{selectedDoc.source}</span></div>
                <div><span className="text-slate-400">分类：</span><span className={`inline-flex px-2 py-0.5 rounded text-xs font-medium border ${categoryColor[selectedDoc.category] || ''}`}>{selectedDoc.category}</span></div>
                <div><span className="text-slate-400">格式：</span><span className="text-slate-700">{selectedDoc.fileType}{selectedDoc.pageCount ? ` · ${selectedDoc.pageCount}页` : ''}</span></div>
                <div><span className="text-slate-400">状态：</span><span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium ${statusStyle[selectedDoc.status].bg} ${statusStyle[selectedDoc.status].color}`}>{statusStyle[selectedDoc.status].icon}{selectedDoc.status}</span></div>
                <div><span className="text-slate-400">创建人：</span><span className="text-slate-700">{selectedDoc.createdBy}</span></div>
                <div><span className="text-slate-400">更新时间：</span><span className="text-slate-700">{selectedDoc.updatedAt}</span></div>
              </div>
            </div>

            {/* Tags */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4">
              <div className="flex items-center gap-2 mb-2.5">
                <Tag size={14} className="text-slate-500" />
                <span className="text-sm font-medium text-slate-700">标签</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {selectedDoc.tags.map(tag => (
                  <span key={tag} className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 text-xs border border-slate-200">{tag}</span>
                ))}
              </div>
            </div>

            {/* Content */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4">
              <div className="flex items-center gap-2 mb-2.5">
                <FileText size={14} className="text-slate-500" />
                <span className="text-sm font-medium text-slate-700">内容摘要</span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">{selectedDoc.content}</p>
            </div>
          </div>
        )}
      </div>

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-lg">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
              <h2 className="text-lg font-semibold text-slate-800">添加知识文档</h2>
              <button onClick={() => setShowUploadModal(false)} className="text-slate-400 hover:text-slate-600"><X size={20} /></button>
            </div>
            <div className="px-6 py-5 space-y-4">
              <div>
                <label className="block text-xs text-slate-500 mb-1">文档标题</label>
                <input className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20 focus:border-[#1677FF]" placeholder="输入文档标题" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-slate-500 mb-1">分类</label>
                  <select className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20">
                    {CATEGORIES.filter(c => c !== '全部').map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-slate-500 mb-1">来源</label>
                  <input className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20" placeholder="如：国家卫健委" />
                </div>
              </div>
              <div>
                <label className="block text-xs text-slate-500 mb-1">标签（逗号分隔）</label>
                <input className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20" placeholder="血糖, 糖尿病, 诊断" />
              </div>
              <div>
                <label className="block text-xs text-slate-500 mb-2">上传文件</label>
                <div className="border-2 border-dashed border-slate-200 rounded-xl p-8 text-center hover:border-[#1677FF]/50 hover:bg-blue-50/30 transition cursor-pointer">
                  <Upload size={28} className="mx-auto text-slate-400 mb-2" />
                  <p className="text-sm text-slate-500">拖拽文件到此处或<span className="text-[#1677FF] font-medium"> 点击上传</span></p>
                  <p className="text-xs text-slate-400 mt-1">支持 PDF、Word、TXT 格式，最大 50MB</p>
                </div>
              </div>
            </div>
            <div className="px-6 py-4 border-t border-slate-200 flex justify-end gap-3">
              <button onClick={() => setShowUploadModal(false)} className="px-4 py-2 text-sm border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 transition">取消</button>
              <button onClick={() => setShowUploadModal(false)} className="px-4 py-2 text-sm bg-[#1677FF] hover:bg-[#1677FF]/90 text-white rounded-lg font-medium transition">添加</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
