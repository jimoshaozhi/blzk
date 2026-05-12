'use client';

import { useState, useRef, useEffect } from 'react';
import { Calendar, ChevronDown, User } from 'lucide-react';
import { HistoricalReport } from '@/lib/mock-report-data';

interface PatientCardProps {
  patient: {
    name: string;
    age: number;
    gender: string;
    patientId: string;
  };
  reportDate: string;
  historicalReports: HistoricalReport[];
  selectedIndex: number;
  onDateChange: (index: number) => void;
}

export default function PatientCard({ patient, reportDate, historicalReports, selectedIndex, onDateChange }: PatientCardProps) {
  const [dateOpen, setDateOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDateOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
      {/* Avatar + name */}
      <div className="flex items-center gap-2">
        <div className="w-7 h-7 rounded-full bg-[#1677FF]/10 flex items-center justify-center shrink-0">
          <User className="w-3.5 h-3.5 text-[#1677FF]" />
        </div>
        <span className="text-sm font-semibold text-slate-800">{patient.name}</span>
      </div>

      {/* Inline info */}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
        <span>年龄: <span className="text-slate-700 font-medium">{patient.age}岁</span></span>
        <span>性别: <span className="text-slate-700 font-medium">{patient.gender}</span></span>
        <span className="hidden sm:inline text-[10px] text-slate-400 truncate max-w-48">编号: {patient.patientId.slice(0, 20)}...</span>
      </div>

      {/* Report date selector */}
      <div className="relative" ref={dropdownRef}>
        <button
          onClick={() => setDateOpen((v) => !v)}
          className="flex items-center gap-1.5 px-2.5 py-1 text-[11px] text-slate-600 bg-slate-50 border border-slate-200 rounded-lg hover:border-[#1677FF] transition-colors"
        >
          <Calendar className="w-3 h-3 text-slate-400" />
          <span>{reportDate}</span>
          <ChevronDown className={`w-3 h-3 text-slate-400 transition-transform ${dateOpen ? 'rotate-180' : ''}`} />
        </button>
        {dateOpen && historicalReports.length > 0 && (
          <div className="absolute left-0 top-full mt-1 bg-white border border-slate-200 rounded-lg shadow-lg py-1 z-20 min-w-56">
            {historicalReports.map((report, idx) => (
              <button
                key={report.reportId}
                className={`block w-full text-left px-3 py-1.5 text-[11px] transition-colors ${
                  idx === selectedIndex ? 'text-[#1677FF] bg-blue-50' : 'text-slate-600 hover:bg-slate-50'
                }`}
                onClick={() => { onDateChange(idx); setDateOpen(false); }}
              >
                {report.dateLabel}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
