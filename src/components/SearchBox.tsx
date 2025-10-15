"use client";

import { useState, useEffect, useRef } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

interface Course {
  id: number;
  titleAr: string;
  titleEn: string;
  descriptionAr?: string;
  descriptionEn?: string;
  duration?: string;
  level?: string;
  price?: string;
  isFree?: boolean;
  rating?: string;
  thumbnailImage?: string;
}

interface SearchBoxProps {
  className?: string;
}

export default function SearchBox({ className = "" }: SearchBoxProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Course[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  
  const locale = useLocale();
  const t = useTranslations("navigation");
  const isRTL = locale === "ar";

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const searchCourses = async () => {
      if (query.length < 2) {
        setResults([]);
        setIsOpen(false);
        return;
      }

      setIsLoading(true);
      try {
        const response = await fetch(`/api/search/courses?q=${encodeURIComponent(query)}&locale=${locale}`);
        const data = await response.json();
        setResults(data);
        setIsOpen(true);
      } catch (error) {
        console.error("Search error:", error);
        setResults([]);
      } finally {
        setIsLoading(false);
      }
    };

    const debounceTimer = setTimeout(searchCourses, 300);
    return () => clearTimeout(debounceTimer);
  }, [query, locale]);

  const handleInputFocus = () => {
    if (results.length > 0) {
      setIsOpen(true);
    }
  };

  const handleResultClick = () => {
    setIsOpen(false);
    setQuery("");
    inputRef.current?.blur();
  };

  return (
    <div ref={searchRef} className={`relative ${className}`}>
      <div className="relative">
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={handleInputFocus}
          placeholder={t("search")}
          className={`w-full bg-[#2A99B8FC] rounded-[15px] py-[10px] px-[15px] text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/20 ${
            isRTL ? "pr-12 text-right" : "pl-12 text-left"
          }`}
          dir={isRTL ? "rtl" : "ltr"}
        />
        <i 
          className={`fa-solid fa-magnifying-glass absolute top-1/2 transform -translate-y-1/2 text-white ${
            isRTL ? "right-4" : "left-4"
          }`}
        />
        {isLoading && (
          <i 
            className={`fa-solid fa-spinner fa-spin absolute top-1/2 transform -translate-y-1/2 text-white ${
              isRTL ? "left-4" : "right-4"
            }`}
          />
        )}
      </div>

      {isOpen && (
        <div className={`absolute top-full mt-2 w-full bg-white rounded-lg shadow-lg border border-gray-200 max-h-96 overflow-y-auto z-50 ${
          isRTL ? "right-0" : "left-0"
        }`}>
          {results.length > 0 ? (
            <>
              <div className="px-4 py-2 text-sm text-gray-500 border-b">
                {results.length} {locale === "ar" ? "نتائج" : "results"}
              </div>
              {results.map((course) => (
                <Link
                  key={course.id}
                  href={`/course/${course.id}`}
                  onClick={handleResultClick}
                  className="block px-4 py-3 hover:bg-gray-50 border-b last:border-b-0"
                >
                  <div className={`flex items-center gap-3 ${isRTL ? "text-right" : "text-left"}`} dir={isRTL ? "rtl" : "ltr"}>
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-[#066B87] rounded-lg flex items-center justify-center">
                        <i className="fa-solid fa-book text-white text-lg"></i>
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-gray-900 truncate">
                        {locale === "ar" ? course.titleAr : course.titleEn}
                      </h4>
                      {course.duration && (
                        <p className="text-sm text-gray-500">
                          {course.duration}
                        </p>
                      )}
                    </div>
                    {course.isFree && (
                      <span className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded">
                        {locale === "ar" ? "مجانية" : "Free"}
                      </span>
                    )}
                  </div>
                </Link>
              ))}
            </>
          ) : query.length >= 2 && !isLoading ? (
            <div className="px-4 py-8 text-center text-gray-500">
              <i className="fa-solid fa-search text-3xl mb-2 opacity-50"></i>
              <p>{locale === "ar" ? "لا توجد نتائج" : "No results found"}</p>
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}