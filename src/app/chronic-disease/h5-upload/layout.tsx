export default function H5Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="h-screen w-screen overflow-hidden bg-[#F0F2F5] flex items-center justify-center">
      <div className="w-full h-full max-w-[430px] bg-white shadow-xl overflow-hidden relative">
        {children}
      </div>
    </div>
  );
}
