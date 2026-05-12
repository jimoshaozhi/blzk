export default function StubPage({ title }: { title: string }) {
  return (
    <div className="rounded-lg flex items-center justify-center" style={{ background: '#fff', border: '1px solid #e8e8e8', minHeight: 400 }}>
      <div className="text-center">
        <div className="text-5xl mb-4">🏗️</div>
        <h2 className="text-lg font-semibold mb-2" style={{ color: '#333' }}>{title}</h2>
        <p className="text-sm" style={{ color: '#999' }}>功能建设中，敬请期待</p>
      </div>
    </div>
  );
}
