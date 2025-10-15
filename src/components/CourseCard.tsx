"use client";

import Image from "next/image";
import { useState } from "react";
import { useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";

interface CourseCardProps {
  id: string;
  title: string;
  duration: string;
  image: string;
  isFavorite?: boolean;
}

export default function CourseCard({
  id,
  title,
  duration,
  image,
  isFavorite = false,
}: CourseCardProps) {
  const [favorite, setFavorite] = useState(isFavorite);
  const locale = useLocale();
  const isRTL = locale === "ar";

  const toggleFavorite = () => {
    setFavorite(!favorite);
  };

  return (
    <div
      className="bg-white rounded-lg shadow-lg overflow-hidden relative hover:shadow-xl transition-shadow"
      dir={isRTL ? "rtl" : "ltr"}
    >
      <Link href={`/course/${id}`} className="block">
        <div className="relative">
          <Image
            src={image}
            alt={title}
            width={300}
            height={200}
            className="w-full h-48 object-cover"
          />
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleFavorite();
            }}
            className={`absolute top-3 ${
              isRTL ? "right-3" : "left-3"
            } w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md hover:shadow-lg transition-shadow z-10`}
          >
            <i
              className={`fas fa-heart ${
                favorite ? "text-red-500" : "text-gray-400"
              }`}
            ></i>
          </button>
        </div>
        <div className="p-4">
          <h3 className="font-semibold text-lg mb-2 text-gray-800">{title}</h3>
          <div className="flex items-center justify-between">
            <span className="text-[#066B87] font-bold text-lg">{duration}</span>
            <div className="flex items-center gap-1">
              <i className="fas fa-clock text-gray-500"></i>
              <span className="text-sm text-gray-500">مدة الدورة</span>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
}
