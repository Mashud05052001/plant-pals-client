"use client";
import Image from "next/image";
import { useState } from "react";
import PhotoLightbox from "../../UI/PhotoLightbox";

type TProps = {
  imgUrl: string;
  idx: number;
};

export default function SinglePhotoShow({ idx, imgUrl }: TProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  return (
    <>
      <button
        type="button"
        onClick={() => setOpenIndex(0)}
        aria-label={`Open gallery photo ${idx + 1}`}
        className="block w-full cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-common-400"
      >
        <Image
          src={imgUrl}
          alt={`Gallery photo ${idx + 1}`}
          width={500}
          height={500}
          className="w-full transition-transform duration-500 hover:scale-[1.04]"
        />
      </button>
      <PhotoLightbox images={[imgUrl]} index={openIndex} onChange={setOpenIndex} altPrefix="Gallery photo" />
    </>
  );
}
