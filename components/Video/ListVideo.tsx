"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLocale } from "next-intl";
import { VideoData } from "@/lib/VideoData";

const ITEMS_PER_PAGE = 6;

const ListVideo: React.FC = () => {
  const locale = useLocale();
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(VideoData.length / ITEMS_PER_PAGE);

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentItems = VideoData.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  return (
    <div>
      {/* LIST */}
      <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-5">
        {currentItems.map((video) => (
          <div key={video.id} className="w-full py-4">
            <div className="flex justify-center md:block">
              <Image
                src={`https://drive.google.com/uc?export=view&id=${video.imageId}`}
                alt={video.title}
                width={1000}
                height={1000}
                className="w-[400px] max-h-[200px] xl:w-[600px] xl:max-h-[380px] rounded-[10px]"
              />
            </div>

            <div className="text-[16px] md:text-[20px] xl:text-[24px] font-mainB w-full md:w-[85%] xl:w-[80%] text-center md:text-start md:px-2">
              {video.title}
            </div>

            <div className="text-[#525252] text-[11px] md:text-[14px] py-2 text-center md:text-start md:px-2">
              <p>Bởi HIGLANDBP</p>
              <p>{video.time}</p>
            </div>

            <div className="text-center md:text-start md:px-2">
              <Link href={`/${locale}/video/${video.slug}`}>
                <button className="border-2 border-[#39444D] px-5 py-1.5 md:px-10 md:py-2 rounded-full font-mainB hover:bg-[#E1E1E1]">
                  Xem thêm
                </button>
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* PAGINATION */}
      <div className="flex justify-center mt-8 gap-2 flex-wrap">
        {/* Prev */}
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage((p) => p - 1)}
          className="px-3 py-1 border rounded disabled:opacity-40"
        >
          Prev
        </button>

        {/* Page numbers */}
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
          <button
            key={page}
            onClick={() => setCurrentPage(page)}
            className={`px-3 py-1 border rounded ${
              page === currentPage
                ? "bg-[#39444D] text-white"
                : "hover:bg-gray-100"
            }`}
          >
            {page}
          </button>
        ))}

        {/* Next */}
        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage((p) => p + 1)}
          className="px-3 py-1 border rounded disabled:opacity-40"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default ListVideo;
