// components/Loading.tsx
export default function Loading() {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-white z-50">
      <div className="text-xl font-semibold animate-pulse">Loading...</div>
    </div>
  );
}
