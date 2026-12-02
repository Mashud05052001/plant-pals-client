"use client";
import Image from "next/image";
import { useState } from "react";
import PhotoLightbox from "../../UI/PhotoLightbox";

export default function PostGallery({ images }: { images: string[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  if (!images?.length) return null;

  return (
    <div>
      <div
        className={`mt-2 grid place-items-center gap-2 ${
          images.length === 1 ? "grid-cols-1" : "grid-cols-2"
        }`}
      >
        {images.map((image, idx) => (
          <button
            type="button"
            key={idx + 1}
            onClick={() => setOpenIndex(idx)}
            aria-label={`Open photo ${idx + 1} of ${images.length}`}
            className={`${
              images.length === 3 && idx === 0 ? "col-span-2" : "col-span-1"
            } w-full cursor-zoom-in overflow-hidden rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-common-400`}
          >
            <Image
              className={`w-full ${
                images.length === 4 || images.length === 3
                  ? "h-[220px]"
                  : "h-[300px]"
              } rounded-lg object-cover object-center transition-transform duration-500 hover:scale-[1.03]`}
              src={image}
              height={500}
              width={500}
              alt={`Post photo ${idx + 1}`}
            />
          </button>
        ))}
      </div>
      <PhotoLightbox images={images} index={openIndex} onChange={setOpenIndex} altPrefix="Post photo" />
    </div>
  );
}
