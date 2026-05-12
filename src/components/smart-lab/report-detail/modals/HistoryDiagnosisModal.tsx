'use client';

import { Clock, Building2 } from 'lucide-react';
import Modal from '../shared/Modal';
import { HistoryDiagnosis } from '@/lib/mock-report-data';

interface HistoryDiagnosisModalProps {
  open: boolean;
  onClose: () => void;
  diagnoses: HistoryDiagnosis[];
}

export default function HistoryDiagnosisModal({ open, onClose, diagnoses }: HistoryDiagnosisModalProps) {
  return (
    <Modal open={open} onClose={onClose} title="院内历史诊断" maxWidth="max-w-md">
      <div className="max-h-80 overflow-y-auto">
        {diagnoses.length === 0 ? (
          <p className="text-center text-xs text-slate-400 py-8">暂无历史诊断记录</p>
        ) : (
          <div className="relative pl-4">
            {/* Timeline line */}
            <div className="absolute left-[7px] top-2 bottom-2 w-px bg-slate-200" />

            <div className="space-y-4">
              {diagnoses.map((d, idx) => (
                <div key={idx} className="relative">
                  {/* Dot */}
                  <div className="absolute -left-4 top-1 w-[9px] h-[9px] rounded-full border-2 border-[#1677FF] bg-white" />

                  <div className="bg-slate-50 rounded-lg p-3">
                    <div className="flex items-center gap-3 mb-1">
                      <div className="flex items-center gap-1 text-[11px] text-slate-500">
                        <Clock className="w-3 h-3" />
                        <span>{d.date}</span>
                      </div>
                      <div className="flex items-center gap-1 text-[11px] text-slate-500">
                        <Building2 className="w-3 h-3" />
                        <span>{d.dept}</span>
                      </div>
                    </div>
                    <p className="text-xs font-medium text-slate-800">{d.diagnosis}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
}
