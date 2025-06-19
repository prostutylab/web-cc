// app/components/LoadingScreen.tsx or src/components/LoadingScreen.tsx

export default function LoadingScreen() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white bg-opacity-80">
      <div className="flex flex-col items-center gap-4">
        {/* Text */}
        <p className="text-black text-lg font-semibold animate-pulse">
          Loading...
        </p>
      </div>
    </div>
  );
}
