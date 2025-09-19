import CarouselWrapper from "./SlickWrappper";

export default async function CarouselPage() {
  // Server-side API call
  const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Failed to fetch data");
  const items = await res.json();

  return (
    <div>
      <h1 className="text-2xl font-bold">Home</h1>
      <CarouselWrapper items={items.slice(0, 10)} />
    </div>
  );
}
