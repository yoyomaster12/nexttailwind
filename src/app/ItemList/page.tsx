import ItemList from "./components/ItemList";

const Page = async () => {
  // Example API call
  const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
    cache: "no-store", 
  });

  if (!res.ok) {
    throw new Error("Failed to fetch data");
  }

  const items = await res.json();

  return <ItemList items={items} />;
};

export default Page;
