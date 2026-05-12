'use client';

import { useState, useMemo } from 'react';
import {
  Search,
  FileText,
  BookOpen,
  Clock,
  Tag,
  CheckCircle,
  AlertCircle,
  Loader2,
  ChevronRight,
  Stethoscope,
  FlaskConical,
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

export default function KnowledgeSearchPage() {
  const [keyword, setKeyword] = useState('');
  const [searched, setSearched] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState('全部');
  const [selectedDoc, setSelectedDoc] = useState<KnowledgeDoc | null>(null);

  const stats = useMemo(() => ({
    total: mockDocs.length,
    published: mockDocs.filter(d => d.status === '已发布').length,
    categories: new Set(mockDocs.map(d => d.category)).size,
  }), []);

  const filtered = useMemo(() => {
    return mockDocs.filter(d => {
      if (categoryFilter !== '全部' && d.category !== categoryFilter) return false;
      if (keyword) {
        const q = keyword.toLowerCase();
        return d.title.toLowerCase().includes(q) || d.tags.some(t => t.includes(q)) || d.source.toLowerCase().includes(q);
      }
      return true;
    });
  }, [keyword, categoryFilter]);

  const doSearch = (q: string) => {
    setKeyword(q);
    setSearched(true);
    setCategoryFilter('全部');
    setSelectedDoc(null);
  };

  const reset = () => {
    setKeyword('');
    setSearched(false);
    setCategoryFilter('全部');
    setSelectedDoc(null);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center gap-3">
          {searched && (
            <button onClick={reset} className="text-slate-500 hover:text-slate-700">
              <ChevronRight className="w-5 h-5 rotate-180" />
            </button>
          )}
          <h1 className="text-xl font-semibold text-slate-800">知识库检索</h1>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8">
        {!searched ? (
          <div className="flex flex-col items-center pt-8">
            {/* Logo */}
            <div className="flex flex-col items-center mb-8">
              <div className="w-20 h-20 rounded-2xl bg-[#1677FF] flex items-center justify-center mb-4 shadow-lg shadow-blue-200">
                <BookOpen className="w-10 h-10 text-white" />
              </div>
              <span className="text-2xl font-bold text-slate-800">知识库</span>
              <span className="text-sm text-slate-400 mt-1">Medical Knowledge Base</span>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              {[
                { label: '知识文档', value: stats.total, icon: FileText, color: 'text-[#1677FF]', bg: 'bg-blue-50' },
                { label: '已发布', value: stats.published, icon: CheckCircle, color: 'text-[#52C41A]', bg: 'bg-green-50' },
                { label: '分类数', value: stats.categories, icon: Tag, color: 'text-[#722ED1]', bg: 'bg-purple-50' },
              ].map(c => (
                <div key={c.label} className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 flex items-center gap-3 min-w-32">
                  <div className={`${c.bg} rounded-lg p-2.5`}><c.icon className={`w-5 h-5 ${c.color}`} /></div>
                  <div>
                    <div className="text-xl font-semibold text-slate-800">{c.value}</div>
                    <div className="text-xs text-slate-500">{c.label}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Search */}
            <div className="w-full max-w-2xl flex gap-2 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && doSearch(keyword)}
                  placeholder="搜索文档标题、标签或来源..."
                  className="w-full pl-12 pr-4 h-12 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#1677FF] focus:ring-2 focus:ring-blue-100 transition"
                />
              </div>
              <button
                onClick={() => doSearch(keyword)}
                className="h-12 px-8 rounded-lg bg-[#1677FF] text-white text-sm font-medium hover:bg-blue-600 transition shrink-0"
              >
                搜索
              </button>
            </div>

            {/* Categories */}
            <div className="w-full max-w-2xl mb-8">
              <h3 className="text-base font-semibold text-slate-700 mb-3">知识分类</h3>
              <div className="grid grid-cols-3 gap-3">
                {CATEGORIES.filter(c => c !== '全部').map(cat => {
                  const count = mockDocs.filter(d => d.category === cat).length;
                  return (
                    <button
                      key={cat}
                      onClick={() => { setCategoryFilter(cat); setSearched(true); }}
                      className="flex items-center gap-3 px-4 py-3 bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md hover:border-[#1677FF]/50 transition text-left group"
                    >
                      <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border ${categoryColor[cat] || 'bg-slate-50 text-slate-600 border-slate-200'}`}>
                        {cat}
                      </span>
                      <span className="text-sm text-slate-500 group-hover:text-[#1677FF]">{count} 篇</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Hot Docs */}
            <div className="w-full max-w-2xl">
              <h3 className="text-base font-semibold text-slate-700 mb-3">热门文档</h3>
              <div className="space-y-3">
                {mockDocs.slice(0, 6).map(doc => {
                  const st = statusStyle[doc.status];
                  return (
                    <button
                      key={doc.id}
                      onClick={() => { setSelectedDoc(doc); setSearched(true); }}
                      className="w-full flex items-center gap-4 px-4 py-3 bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md hover:border-[#1677FF]/50 transition text-left"
                    >
                      <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center shrink-0">
                        <FileText size={18} className="text-slate-500" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-slate-800 truncate">{doc.title}</div>
                        <div className="flex items-center gap-2 mt-1 text-xs text-slate-400">
                          <span>{doc.source}</span>
                          <span>·</span>
                          <span>{doc.updatedAt}</span>
                        </div>
                      </div>
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium shrink-0 ${st.bg} ${st.color}`}>
                        {st.icon}{doc.status}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        ) : (
          /* Results */
          <div className="flex gap-6">
            {/* Left: List */}
            <div className="flex-1 min-w-0">
              {/* Category Tabs */}
              <div className="flex flex-wrap gap-2 mb-4">
                {CATEGORIES.map(cat => {
                  const count = cat === '全部' ? filtered.length : filtered.filter(d => d.category === cat).length;
                  return (
                    <button
                      key={cat}
                      onClick={() => setCategoryFilter(cat)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                        categoryFilter === cat ? 'bg-[#1677FF] text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {cat} {count > 0 && <span className="ml-1 opacity-70">{count}</span>}
                    </button>
                  );
                })}
              </div>

              {/* Search bar */}
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && doSearch(keyword)}
                  placeholder="搜索文档标题、标签或来源..."
                  className="w-full pl-9 pr-3 h-10 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#1677FF] focus:ring-2 focus:ring-blue-100 transition"
                />
              </div>

              <p className="text-sm text-slate-500 mb-4">
                共找到 <span className="text-[#1677FF] font-medium">{filtered.length}</span> 条结果
              </p>

              {/* Doc Cards */}
              <div className="space-y-3">
                {filtered.length === 0 && (
                  <div className="py-16 text-center text-slate-400 text-sm bg-white rounded-xl border border-slate-200">暂无匹配文档</div>
                )}
                {filtered.map(doc => {
                  const st = statusStyle[doc.status];
                  const isSelected = selectedDoc?.id === doc.id;
                  return (
                    <div
                      key={doc.id}
                      onClick={() => setSelectedDoc(isSelected ? null : doc)}
                      className={`bg-white rounded-xl border shadow-sm p-5 cursor-pointer transition-all ${
                        isSelected ? 'border-[#1677FF] shadow-md ring-2 ring-blue-100' : 'border-slate-200 hover:shadow-md hover:border-[#1677FF]/50'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3 min-w-0 flex-1">
                          <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center shrink-0 mt-0.5">
                            <FileText size={18} className="text-slate-500" />
                          </div>
                          <div className="min-w-0">
                            <div className="text-sm font-semibold text-slate-800">{doc.title}</div>
                            <div className="flex items-center gap-2 mt-1 text-xs text-slate-400">
                              <span>{doc.source}</span>
                              <span>·</span>
                              <Clock size={11} />
                              <span>{doc.updatedAt}</span>
                            </div>
                            <div className="flex flex-wrap gap-1.5 mt-2">
                              <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border ${categoryColor[doc.category] || 'bg-slate-50 text-slate-600 border-slate-200'}`}>
                                {doc.category}
                              </span>
                              {doc.tags.slice(0, 3).map(tag => (
                                <span key={tag} className="px-2 py-0.5 rounded bg-slate-100 text-slate-500 text-xs">{tag}</span>
                              ))}
                            </div>
                          </div>
                        </div>
                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium shrink-0 ${st.bg} ${st.color}`}>
                          {st.icon}{doc.status}
                        </span>
                      </div>
                      {isSelected && (
                        <div className="mt-4 pt-4 border-t border-slate-100">
                          <p className="text-sm text-slate-600 leading-relaxed">{doc.content}</p>
                          <div className="flex flex-wrap gap-2 mt-3">
                            {doc.tags.map(tag => (
                              <span key={tag} className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 text-xs border border-slate-200">{tag}</span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right: Detail */}
            {selectedDoc && (
              <div className="w-80 shrink-0 bg-white rounded-xl border border-slate-200 shadow-sm p-5 h-fit sticky top-6">
                <h3 className="text-base font-semibold text-slate-800 leading-snug mb-3">{selectedDoc.title}</h3>
                <div className="grid grid-cols-2 gap-3 text-sm mb-4">
                  <div><span className="text-slate-400">来源：</span><span className="text-slate-700">{selectedDoc.source}</span></div>
                  <div><span className="text-slate-400">格式：</span><span className="text-slate-700">{selectedDoc.fileType}{selectedDoc.pageCount ? ` · ${selectedDoc.pageCount}页` : ''}</span></div>
                  <div><span className="text-slate-400">创建人：</span><span className="text-slate-700">{selectedDoc.createdBy}</span></div>
                  <div><span className="text-slate-400">更新：</span><span className="text-slate-700">{selectedDoc.updatedAt}</span></div>
                </div>
                <div className="mb-4">
                  <span className={`inline-flex items-center px-2.5 py-1 rounded text-xs font-medium border ${categoryColor[selectedDoc.category] || 'bg-slate-50 text-slate-600 border-slate-200'}`}>
                    {selectedDoc.category}
                  </span>
                </div>
                <div className="mb-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Tag size={13} className="text-slate-400" />
                    <span className="text-sm font-medium text-slate-700">标签</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selectedDoc.tags.map(tag => (
                      <span key={tag} className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 text-xs border border-slate-200">{tag}</span>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <FileText size={13} className="text-slate-400" />
                    <span className="text-sm font-medium text-slate-700">内容摘要</span>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">{selectedDoc.content}</p>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}