// app/items/loading.tsx
export default function Loading() {
  return (
    <div className="p-4">
      <h1 className="text-lg font-bold">Loading items...</h1>
      <div className="space-y-2 mt-4">
        <div className="h-6 bg-gray-200 rounded animate-pulse"></div>
        <div className="h-6 bg-gray-200 rounded animate-pulse"></div>
        <div className="h-6 bg-gray-200 rounded animate-pulse"></div>
      </div>
    </div>
  );
}
