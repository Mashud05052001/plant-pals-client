"use server";

import SinglePhotoShow from "@/src/components/modules/gallery/SinglePhotoShow";
import nexiosInstance from "@/src/lib/nexiosInstance";
import { TGallery, TSuccessWithMeta } from "@/src/types";
import Link from "next/link";
import { LuImage } from "react-icons/lu";
import modules from "./gallery.module.css";

export default async function Page() {
  const response = await nexiosInstance.get("/posts?fields=gallery_images", {
    next: {
      tags: ["galleryPhotos"],
      revalidate: 30,
    },
  });
  const data = (response.data as TSuccessWithMeta<TGallery[]>).data;
  const allPhotos = data.data.map((item) => item.images).flat();

  return (
    <div className="space-y-10">
      <header className="text-center">
        <span className="eyebrow">
          <LuImage className="size-3.5" /> Community gallery
        </span>
        <h1 className="section-title mt-4 sm:text-5xl">
          A garden of <span className="text-gradient-leaf italic">shared moments</span>
        </h1>
        <p className="section-subtitle mx-auto max-w-2xl">
          Every photo here was shared by a Plant Pals member. Tap any picture to see it up close.
        </p>
      </header>

      {allPhotos.length > 0 ? (
        <div className={modules.gallery}>
          {allPhotos.map((img, idx) => (
            <div className={`${modules.pics} p-2`} key={idx}>
              <div className="overflow-hidden rounded-2xl shadow-leaf ring-1 ring-common-100 transition duration-300 hover:-translate-y-1 hover:shadow-leaf-lg dark:ring-gray-800">
                <SinglePhotoShow idx={idx} imgUrl={img} />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="leaf-card mx-auto flex max-w-lg flex-col items-center px-6 py-16 text-center">
          <span className="text-5xl" aria-hidden="true">🪴</span>
          <h2 className="mt-4 text-2xl font-semibold text-common-900 dark:text-common-100">
            No photos yet
          </h2>
          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            Photos from posts will bloom here. Share yours to start the gallery!
          </p>
          <Link
            href="/profile"
            className="mt-6 inline-flex rounded-full bg-common-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-common-700 dark:bg-common-500 dark:text-common-950"
          >
            Share a photo
          </Link>
        </div>
      )}
    </div>
  );
}
