"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { NewsData } from "@/lib/NewsData";
import { ImageData } from "@/lib/ImageData";
import { VideoData } from "@/lib/VideoData";

// ===== DATA =====

// ===== TYPE =====
interface SearchResult {
  id: string | number;
  title: string;
  imageUrl: string;
  url: string;
  slug: string;
  createdAt?: string;
  type: string;
}

const Find = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isDropdownVisible, setIsDropdownVisible] = useState(false);
  const [loading, setLoading] = useState(false);

  const searchRef = useRef<HTMLDivElement>(null);
  const locale = useLocale();
  const t = useTranslations("Link");
  const searchParams = useSearchParams();

  const currentSearchTerm = searchParams.get("searchTerm") || "";

  // ===== INIT FROM URL =====
  useEffect(() => {
    setSearchTerm(currentSearchTerm);
    if (currentSearchTerm) handleSearch(currentSearchTerm);
  }, [currentSearchTerm]);

  // ===== SEARCH =====
  const handleSearch = (term: string) => {
    if (!term) {
      setResults([]);
      setIsDropdownVisible(false);
      setLoading(false);
      return;
    }

    setLoading(true);
    const keyword = term.toLowerCase();

    // ===== NEWS =====
    const newsResults: SearchResult[] = NewsData.filter((item) =>
      item.title.toLowerCase().includes(keyword)
    ).map((item) => ({
      id: item.id,
      title: item.title,
      imageUrl: `https://drive.google.com/uc?id=${item.mainImage}`,
      slug: item.slug,
      createdAt: item.time,
      type: t("News"),
      url: `/${locale}/news`,
    }));

    // ===== IMAGE =====
    const imageResults: SearchResult[] = ImageData.filter((item) =>
      item.title.toLowerCase().includes(keyword)
    ).map((item) => ({
      id: item.id,
      title: item.title,
      imageUrl: `https://drive.google.com/uc?id=${item.mainImageId}`,
      slug: item.slug,
      createdAt: item.time,
      type: t("Photo"),
      url: `/${locale}/photo`,
    }));

    // ===== VIDEO =====
    const videoResults: SearchResult[] = VideoData.filter((item) =>
      item.title.toLowerCase().includes(keyword)
    ).map((item) => ({
      id: item.id,
      title: item.title,
      imageUrl: `https://drive.google.com/uc?id=${item.imageId}`,
      slug: item.slug,
      createdAt: item.time,
      type: t("Video"),
      url: `/${locale}/video`,
    }));

    const allResults = [...newsResults, ...imageResults, ...videoResults];

    setResults(allResults);
    setIsDropdownVisible(true);
    setLoading(false);
  };

  // ===== DEBOUNCE + URL =====
  useEffect(() => {
    const delay = setTimeout(() => {
      const url = new URL(window.location.href);

      if (searchTerm) {
        url.searchParams.set("searchTerm", searchTerm);
      } else {
        url.searchParams.delete("searchTerm");
      }

      window.history.pushState({}, "", url.toString());
      handleSearch(searchTerm);
    }, 300);

    return () => clearTimeout(delay);
  }, [searchTerm]);

  // ===== CLICK OUTSIDE =====
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setIsDropdownVisible(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative font-mainR" ref={searchRef}>
      {/* INPUT */}
      <input
        className="py-2 px-5 pr-10 text-[18px] text-black w-[440px] rounded-[34px]
          max-md:w-[200px] max-lg:w-[200px] max-xl:w-[250px] max-2xl:w-[300px]
          max-xl:py-0 max-2xl:py-1
          max-md:text-[10px] max-lg:text-[12px] max-xl:text-[14px] max-2xl:text-[16px]"
        placeholder="Search"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {/* RESULT */}
      {!loading && isDropdownVisible && (
        <>
          {results.length > 0 ? (
            <div className="absolute top-12 h-[400px] w-[550px] z-50 text-black bg-white overflow-y-auto rounded-[10px] shadow-xl">
              {results.map((item) => (
                <Link
                  key={`${item.type}-${item.id}`}
                  href={`${item.url}/${item.slug}`}
                >
                  <div className="p-4 hover:bg-gray-700 hover:text-white cursor-pointer flex items-center space-x-5">
                    <Image
                      src={item.imageUrl}
                      alt={item.title}
                      width={45}
                      height={45}
                      className="rounded-full w-[25px] h-[25px] lg:w-[35px] lg:h-[35px] xl:w-[45px] xl:h-[45px]"
                    />

                    <div className="w-[70%]">
                      <p className="font-mainB text-[12px] lg:text-[12px] xl:text-[17px] 2xl:text-[20px]">
                        {item.title}
                      </p>
                      <p className="text-[10px] lg:text-[10px] xl:text-[12px] text-gray-500">
                        {item.createdAt}
                      </p>
                    </div>

                    <div className="text-right text-[10px] lg:text-[12px] xl:text-[14px]">
                      ({item.type})
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="absolute top-12 h-[100px] z-50 text-black bg-white w-full rounded-[10px] font-mainB shadow-xl flex items-center justify-center">
              Không tìm thấy dữ liệu nào
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Find;
