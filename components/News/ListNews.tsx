"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLocale } from "next-intl";
import { NewsData } from "@/lib/NewsData";

const ITEMS_PER_PAGE = 6;

const ListNews = () => {
  const locale = useLocale();
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(NewsData.length / ITEMS_PER_PAGE);

  // ✅ Cắt data theo trang
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    const end = start + ITEMS_PER_PAGE;
    return NewsData.slice(start, end);
  }, [currentPage]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div>
      {/* News list */}
      <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-5">
        {paginatedData.map((news) => (
          <div key={news.id} className="w-full py-4">
            <div className="flex justify-center md:block">
              <Image
                src={`https://drive.google.com/uc?export=view&id=${news.mainImage}`}
                alt={news.title}
                width={1000}
                height={1000}
                className="w-[400px] max-h-[200px] xl:w-[600px] xl:max-h-[300px] rounded-[10px] object-cover"
              />
            </div>

            <div className="text-[16px] md:text-[20px] xl:text-[24px] font-mainB w-full md:w-[85%] xl:w-[80%] text-center md:text-start md:px-2">
              {news.title}
            </div>

            <div className="text-[#525252] text-[11px] md:text-[14px] py-2 text-center md:text-start md:px-2">
              <p>Bởi HIGLANDBP</p>
              <p>{news.time}</p>
            </div>

            <div className="text-center md:text-start md:px-2">
              <Link href={`/${locale}/news/${news.slug}`}>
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
          onClick={() => handlePageChange(currentPage - 1)}
          className="px-3 py-1 border rounded disabled:opacity-40"
        >
          Prev
        </button>

        {/* Page numbers */}
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
          <button
            key={page}
            onClick={() => handlePageChange(page)}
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
          onClick={() => handlePageChange(currentPage + 1)}
          className="px-3 py-1 border rounded disabled:opacity-40"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default ListNews;
