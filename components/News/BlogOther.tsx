"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLocale } from "next-intl";
import { NewsData } from "@/lib/NewsData";

const BlogOther = () => {
  const locale = useLocale();
  const [currentPage, setCurrentPage] = useState(1);
  const dataPerPage = 2;

  const totalPages = Math.ceil(NewsData.length / dataPerPage);

  // ✅ Cắt data theo trang
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * dataPerPage;
    return NewsData.slice(start, start + dataPerPage);
  }, [currentPage]);

  return (
    <div className="py-5 md:py-10">
      <div className="flex">
        <p className="text-[18px] font-mainB md:text-[24px] lg:text-[30px] border-b lg:border-b-4 pb-0 lg:pb-2 border-black">
          Tin tức gần đây
        </p>
      </div>

      {/* LIST */}
      <div className="flex justify-center space-x-5 py-10">
        {paginatedData.map((item) => (
          <Link
            href={`/${locale}/news/${item.slug}`}
            key={item.id}
            className="block max-w-[500px]"
          >
            <Image
              src={`https://drive.google.com/uc?export=view&id=${item.mainImage}`}
              alt={item.title}
              width={1000}
              height={1000}
              className="h-[130px] max-w-[180px] md:max-w-[500px] md:h-[280px] rounded-[10px] object-cover"
            />
            <p className="text-[12px] lg:text-[16px] text-[#969696] px-2 mt-1">
              {item.time}
            </p>
            <div className="text-[14px] lg:text-[20px] px-2 font-mainB">
              {item.title}
            </div>
          </Link>
        ))}
      </div>

      {/* PAGINATION */}
      <div className="flex justify-center mt-6 gap-2">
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

export default BlogOther;
