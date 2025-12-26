"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { NewsData } from "@/lib/NewsData";
import { ImageData } from "@/lib/ImageData";
import { VideoData } from "@/lib/VideoData";

// ===== IMPORT DATA =====

// ===== TYPE =====
interface SearchResult {
  id: string | number;
  title: string;
  slug: string;
  imageUrl: string;
  createdAt?: string;
  type: string;
  url: string;
}

const FindMenu = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [isDropdownVisible, setIsDropdownVisible] = useState(false);

  const searchRef = useRef<HTMLDivElement>(null);
  const searchParams = useSearchParams();

  const locale = useLocale();
  const t = useTranslations("Link");

  // ===== LẤY SEARCH TERM TỪ URL =====
  const currentSearchTerm = searchParams.get("searchTerm") || "";

  useEffect(() => {
    setSearchTerm(currentSearchTerm);
    if (currentSearchTerm) handleSearch(currentSearchTerm);
  }, [currentSearchTerm]);

  // ===== SEARCH FUNCTION =====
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
      slug: item.slug,
      imageUrl: `https://drive.google.com/uc?id=${item.mainImage}`,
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
      slug: item.slug,
      imageUrl: `https://drive.google.com/uc?id=${item.mainImageId}`,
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
      slug: item.slug,
      imageUrl: `https://drive.google.com/uc?id=${item.imageId}`,
      createdAt: item.time,
      type: t("Video"),
      url: `/${locale}/video`,
    }));

    const allResults = [...newsResults, ...imageResults, ...videoResults];

    setResults(allResults);
    setIsDropdownVisible(true);
    setLoading(false);
  };

  // ===== DEBOUNCE + UPDATE URL =====
  useEffect(() => {
    const timer = setTimeout(() => {
      const url = new URL(window.location.href);

      if (searchTerm) {
        url.searchParams.set("searchTerm", searchTerm);
      } else {
        url.searchParams.delete("searchTerm");
      }

      window.history.pushState({}, "", url.toString());
      handleSearch(searchTerm);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  // ===== CLICK OUTSIDE =====
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setIsDropdownVisible(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div ref={searchRef} className="w-[65%] relative font-mainR">
      {/* INPUT */}
      <input
        className="bg-[#D9D9D9] py-1 px-5 rounded-[15px] w-[90%]"
        placeholder="Search"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {/* RESULT */}
      {!loading && isDropdownVisible && (
        <>
          {results.length > 0 ? (
            <div className="absolute top-12 h-[200px] w-full z-50 bg-white rounded-[10px] shadow-xl overflow-y-auto">
              {results.map((item) => (
                <Link
                  key={`${item.type}-${item.id}`}
                  href={`${item.url}/${item.slug}`}
                >
                  <div className="p-2 flex items-center space-x-5 hover:bg-gray-700 hover:text-white cursor-pointer">
                    <Image
                      src={item.imageUrl}
                      alt={item.title}
                      width={45}
                      height={45}
                      className="rounded-full w-[35px] h-[35px] xl:w-[45px] xl:h-[45px]"
                    />
                    <div>
                      <p className="text-[12px] font-mainB">{item.title}</p>
                      <p className="text-[10px] text-gray-500">
                        {item.createdAt}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="absolute top-12 w-full h-[100px] z-50 bg-white flex items-center justify-center shadow-xl text-[14px]">
              Không tìm thấy
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default FindMenu;
