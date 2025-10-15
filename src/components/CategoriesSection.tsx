"use client";

import Link from "next/link";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Category } from "@/services/categories";

export default function CategoriesSection({
  locale,
  categories,
}: {
  locale: string;
  categories: Category[];
}) {
  const t = useTranslations("home");

  return (
    <div className="section-2 my-5 py-5">
      <div className="container mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center">
          <p className="md:text-[40px] text-[25px] font-bold text-[#066B87]">
            {t("programs.title")}
          </p>

          <Link
            href={`/${locale}/courses`}
            className="px-5 py-2 font-bold rounded-lg md:text-[40px] text-[25px] text-[#066B87] border-2 border-[#066B87] w-fit hover:bg-[#066B87] hover:text-white transition-colors duration-300">
            {t("programs.discoverMore")}
          </Link>
        </div>

        {/* Cards grid */}
        <div
          className="cards my-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 justify-items-center text-center"
          dir={locale === "ar" ? "rtl" : "ltr"}>
          {categories.slice(0, 6).map((category) => {
            return (
              <Link
                key={category.id}
                href={`/${locale}/category/${category.id}`}
                className="card w-full px-3 py-4 bg-gradient-to-t to-[#D7B13A87] from-[#066B8799] rounded-lg flex flex-col items-center transition-transform hover:scale-105 duration-300 cursor-pointer">
                <Image
                  src={category.image}
                  alt={category.name}
                  width={50}
                  height={50}
                  className="mb-8 w-[50px] h-[50px]"
                />
                <p className="text-sm md:text-base lg:text-lg text-white font-bold leading-tight text-center">
                  {category.name}
                </p>
                <p className="text-xs md:text-sm lg:text-base text-white font-bold">
                  23
                  {locale === "ar" ? "دورة" : "courses"}
                </p>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
