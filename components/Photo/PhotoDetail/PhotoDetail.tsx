"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import { ImageData } from "@/lib/ImageData";

const getDriveImage = (id: string) =>
  `https://drive.google.com/uc?export=view&id=${id}`;

export default function PhotoDetail({ params }: { params: { slug: string } }) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  // 👉 tìm album theo slug (sync, rất nhanh)
  const photo = useMemo(
    () => ImageData.find((item) => item.slug === params.slug),
    [params.slug]
  );

  // 👉 fallback (slug sai)
  if (!photo) {
    return (
      <div className="flex justify-center items-center h-96">
        <p>Không tìm thấy album</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4">
      {/* Title */}
      <h2 className="text-2xl font-semibold mb-4 text-center py-10">
        {photo.title}
      </h2>

      {/* Grid ảnh */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {photo.subImage.map((id, index) => {
          const imgUrl = getDriveImage(id);

          return (
            <div
              key={index}
              className="relative group overflow-hidden rounded-lg shadow-lg"
              onClick={() => setSelectedImage(imgUrl)}
            >
              <Image
                src={imgUrl}
                alt={photo.title}
                width={500}
                height={500}
                loading="lazy"
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-300 cursor-pointer"
              />

              <div className="absolute inset-0 bg-black bg-opacity-30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center text-white text-lg font-semibold">
                {photo.title}
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal zoom */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative p-4" onClick={(e) => e.stopPropagation()}>
            <Image
              src={selectedImage}
              alt="Zoomed Image"
              width={1200}
              height={800}
              className="max-w-full max-h-screen object-contain rounded-xl"
            />
          </div>
        </div>
      )}
    </div>
  );
}
