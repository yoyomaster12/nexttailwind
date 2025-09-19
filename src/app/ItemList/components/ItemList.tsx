// components/ItemListPage.jsx
"use client"; // only if you need hooks like useState/useEffect

export default function ItemList({ items }:any) {
  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">Item List</h1>
      <ul className="space-y-2">
        {items.map((item:any) => (
          <li key={item.id} className="p-2 border rounded">
            <h2 className="font-semibold">{item.title}</h2>
            <p className="text-sm text-gray-600">{item.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
