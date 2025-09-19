"use client";

import dynamic from "next/dynamic";

// Dynamically import Carousel
const Carousel = dynamic(() => import("./SlickCarousels/SlickCarousel"), {
  ssr: false,
  loading: () => (
    <div className="w-full p-4">
      <div className="animate-pulse bg-gray-200 h-48 rounded-lg flex items-center justify-center">
        <span className="text-gray-500">Loading carousel...</span>
      </div>
    </div>
  ),
});

export default function CarouselWrapper({ items }: { items: any[] }) {
  return <Carousel items={items} />;
}
