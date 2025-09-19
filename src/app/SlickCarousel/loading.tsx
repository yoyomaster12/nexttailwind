export default function Loading() {
  return (
    <div className="w-full p-8">
      <h1 className="text-2xl font-bold mb-4">Home</h1>
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
        <span className="ml-3 text-lg">Loading carousel...</span>
      </div>
      {/* Skeleton for carousel */}
      <div className="mt-8 space-y-4">
        <div className="flex gap-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex-1 animate-pulse">
              <div className="bg-gray-200 h-32 rounded-lg"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
