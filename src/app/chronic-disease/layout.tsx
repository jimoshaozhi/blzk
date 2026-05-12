import Sidebar from '@/components/layout/Sidebar';

export default function ChronicDiseaseLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen bg-[var(--background)]">
      <Sidebar module="chronic-disease" />
      <main className="flex-1 overflow-auto">
        {children}
      </main>
    </div>
  );
}
