'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import PageHeader from '@/components/smart-lab/report-detail/sections/PageHeader';
import TopTabs from '@/components/smart-lab/report-detail/sections/TopTabs';
import InterpretView from '@/components/smart-lab/report-detail/interpret/InterpretView';
import ReportView from '@/components/smart-lab/report-detail/report/ReportView';
import KnowledgeView from '@/components/smart-lab/report-detail/knowledge/KnowledgeView';
import SpecialtyView from '@/components/smart-lab/report-detail/specialty/SpecialtyView';
import BloodGasView from '@/components/smart-lab/report-detail/specialty/BloodGasView';
import { specialtyTabsData } from '@/lib/mock-report-data';

const SPECIALTY_IDS = ['grace', 'adrenal', 'bloodgas', 'ckd', 'gastric', 'light', 'thyroid-med', 'aldosterone', 'covid', 'thyroid-func'];

export default function ReportDetailPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-100" />}>
      <ReportDetailContent />
    </Suspense>
  );
}

function ReportDetailContent() {
  const searchParams = useSearchParams();
  const tab = searchParams.get('tab') || 'interpret';

  const renderContent = () => {
    if (tab === 'interpret') return <InterpretView />;
    if (tab === 'report') return <ReportView />;
    if (tab === 'knowledge') return <KnowledgeView />;
    if (SPECIALTY_IDS.includes(tab)) {
      if (tab === 'bloodgas') return <BloodGasView />;
      const data = specialtyTabsData[tab];
      if (data) return <SpecialtyView data={data} />;
    }
    return (
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-12 text-center">
        <p className="text-slate-400 text-sm">{tab} — 功能建设中</p>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <PageHeader />
      <TopTabs />

      <div className="max-w-7xl mx-auto px-4 py-4">
        {renderContent()}
      </div>

      <div className="text-center py-3 text-xs text-slate-400">
        AI解读，仅供参考。如有疑问，请咨询专业医务人员。
      </div>
    </div>
  );
}
