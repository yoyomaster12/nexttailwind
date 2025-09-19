"use client";

import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export default function Carousel({ items }: { items: any[] }) {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
  };

  return (
    <div className="w-full">
      <Slider {...settings}>
        {items.map((item, idx) => (
          <div key={idx} className="p-4">
            <div className="bg-gray-200 p-6 rounded-lg text-center">
              {item.title}
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
}
