"use client";

import { useState } from "react";
import Image from "next/image";
import { ProductImage } from "@/data/products";

export default function ProductGallery({
  images,
  title,
}: {
  images: ProductImage[];
  title: string;
}) {
  const [active, setActive] = useState(0);

  return (
    <div className="flex flex-col-reverse md:flex-row gap-4">
      {/* Thumbnails */}
      <div className="flex md:flex-col gap-3 md:w-20 overflow-x-auto no-scrollbar">
        {images.map((img, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            aria-label={`画像 ${i + 1} を表示`}
            className={`relative shrink-0 w-16 h-16 md:w-20 md:h-20 bg-white border overflow-hidden transition-colors ${
              active === i ? "border-pharma-ink" : "border-pharma-line"
            }`}
          >
            <Image
              src={img.url}
              alt={img.altText}
              fill
              sizes="80px"
              className="object-cover"
            />
          </button>
        ))}
      </div>

      {/* Main */}
      <div className="relative flex-1 aspect-square bg-[#fbfbf9] border border-pharma-line overflow-hidden">
        <Image
          key={active}
          src={images[active].url}
          alt={images[active].altText}
          fill
          priority
          sizes="(max-width:768px) 100vw, 45vw"
          className="object-cover animate-fade-up"
        />
      </div>
    </div>
  );
}
