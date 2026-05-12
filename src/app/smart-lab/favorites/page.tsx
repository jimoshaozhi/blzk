'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Search, RotateCcw, Trash2, ArrowLeft, Star } from 'lucide-react';

interface FavoritePatient {
  id: string;
  name: string;
  gender: string;
  age: number;
  department: string;
  reportDate: string;
}

const mockFavorites: FavoritePatient[] = [
  { id: 'P20260401001', name: '张伟', gender: '男', age: 54, department: '泌尿外科', reportDate: '2026-04-20' },
  { id: 'P20260401003', name: '王磊', gender: '男', age: 67, department: '重症医学科', reportDate: '2026-04-18' },
  { id: 'P20260401004', name: '赵敏', gender: '女', age: 45, department: '心内科', reportDate: '2026-04-18' },
  { id: 'P20260401005', name: '陈刚', gender: '男', age: 72, department: '肾内科', reportDate: '2026-04-17' },
  { id: 'P20260401008', name: '周洁', gender: '女', age: 50, department: '风湿免疫科', reportDate: '2026-04-14' },
];

const departments = ['全部', '泌尿外科', '重症医学科', '心内科', '肾内科', '风湿免疫科'];

export default function FavoritesPage() {
  const [filters, setFilters] = useState({ id: '', name: '', department: '全部' });
  const [data, setData] = useState(mockFavorites);

  const handleSearch = () => {
    setData(
      mockFavorites.filter((p) => {
        if (filters.id && !p.id.includes(filters.id)) return false;
        if (filters.name && !p.name.includes(filters.name)) return false;
        if (filters.department !== '全部' && p.department !== filters.department) return false;
        return true;
      }),
    );
  };

  const handleReset = () => {
    setFilters({ id: '', name: '', department: '全部' });
    setData(mockFavorites);
  };

  const handleRemove = (id: string) => {
    setData((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <Link href="/smart-lab" className="text-slate-400 hover:text-[#1677FF] transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <Star className="w-5 h-5 text-[#FAAD14]" />
          <h1 className="text-2xl font-bold text-slate-900">重点监测</h1>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 mb-6">
          <div className="flex flex-wrap items-end gap-4">
            <div>
              <label className="block text-sm text-slate-500 mb-1">患者编号</label>
              <input
                className="h-9 px-3 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-[#1677FF]"
                placeholder="请输入患者编号"
                value={filters.id}
                onChange={(e) => setFilters({ ...filters, id: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm text-slate-500 mb-1">患者姓名</label>
              <input
                className="h-9 px-3 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-[#1677FF]"
                placeholder="请输入患者姓名"
                value={filters.name}
                onChange={(e) => setFilters({ ...filters, name: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm text-slate-500 mb-1">送检科室</label>
              <select
                className="h-9 px-3 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-[#1677FF] bg-white"
                value={filters.department}
                onChange={(e) => setFilters({ ...filters, department: e.target.value })}
              >
                {departments.map((d) => (
                  <option key={d}>{d}</option>
                ))}
              </select>
            </div>
            <div className="flex gap-2">
              <button
                onClick={handleSearch}
                className="h-9 px-4 bg-[#1677FF] text-white rounded-lg text-sm font-medium hover:bg-[#4096ff] transition-colors inline-flex items-center gap-1"
              >
                <Search className="w-4 h-4" /> 搜索
              </button>
              <button
                onClick={handleReset}
                className="h-9 px-4 border border-slate-300 rounded-lg text-sm text-slate-600 hover:bg-slate-50 transition-colors inline-flex items-center gap-1"
              >
                <RotateCcw className="w-4 h-4" /> 重置
              </button>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                {['患者编号', '患者姓名', '性别', '年龄', '送检科室', '报告日期', '操作'].map((h) => (
                  <th key={h} className="px-4 py-3 text-left font-medium text-slate-600">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.map((p) => (
                <tr key={p.id} className="border-b border-slate-100 hover:bg-slate-50/50">
                  <td className="px-4 py-3 text-slate-700">{p.id}</td>
                  <td className="px-4 py-3 text-slate-900 font-medium">{p.name}</td>
                  <td className="px-4 py-3 text-slate-600">{p.gender}</td>
                  <td className="px-4 py-3 text-slate-600">{p.age}</td>
                  <td className="px-4 py-3 text-slate-600">{p.department}</td>
                  <td className="px-4 py-3 text-slate-500">{p.reportDate}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <Link
                        href={`/smart-lab/ai-interpret/${p.id}`}
                        className="text-[#1677FF] hover:text-[#4096ff] text-sm"
                      >
                        查看详情
                      </Link>
                      <button
                        onClick={() => handleRemove(p.id)}
                        className="text-[#FF4D4F] hover:text-[#ff7875] inline-flex items-center gap-1 text-sm"
                      >
                        <Trash2 className="w-4 h-4" /> 取消收藏
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {data.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-4 py-16 text-center text-slate-400">
                    暂无收藏数据
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
