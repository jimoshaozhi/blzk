import Sidebar from '@/components/layout/Sidebar';

export default function AiDecisionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen bg-[var(--background)]">
      <Sidebar module="ai-decision" />
      <main className="flex-1 overflow-hidden">
        {children}
      </main>
    </div>
  );
}
