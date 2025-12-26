"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { NewsData } from "@/lib/NewsData";

const News: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const dataPerPage = 2;

  const locale = useLocale();
  const t = useTranslations("Home");

  const totalPages = Math.ceil(NewsData.length / dataPerPage);

  // ===== PHÂN TRANG =====
  const startIndex = (currentPage - 1) * dataPerPage;
  const endIndex = startIndex + dataPerPage;
  const currentData = NewsData.slice(startIndex, endIndex);

  return (
    <div className="px-5 md:px-10 lg:px-20 xl:px-32 w-full py-10 lg:py-20 space-y-4 text-[12px] font-mainR">
      <p className="text-center md:text-start text-[16px] md:text-[24px] lg:text-[34px] xl:text-[40px] font-mainB py-3">
        {t("News")}
      </p>

      <div>
        {/* ===== LIST NEWS ===== */}
        <div className="flex justify-center space-x-5 pb-10">
          {currentData.map((item) => (
            <Link href={`/${locale}/news/${item.slug}`} key={item.id}>
              <Image
                src={`https://drive.google.com/uc?export=view&id=${item.mainImage}`}
                alt={item.title}
                width={1000}
                height={1000}
                className="h-[130px] md:h-[280px] rounded-[10px] md:max-w-[600px] transition duration-300 ease-in-out"
              />
              <p className="text-[12px] lg:text-[16px] text-[#969696] px-2">
                {item.time}
              </p>
              <div className="text-[12px] lg:text-[20px] px-2 font-mainB">
                {item.title}
              </div>
            </Link>
          ))}
        </div>

        {/* ===== PAGINATION ===== */}
        <div className="flex justify-center gap-2">
          {/* Prev */}
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => p - 1)}
            className="px-3 py-1 border rounded disabled:opacity-40"
          >
            Prev
          </button>

          {/* Pages */}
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
    </div>
  );
};

export default News;
