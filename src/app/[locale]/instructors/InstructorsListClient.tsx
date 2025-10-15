"use client";
import { useEffect, useState } from "react";
import { getInstructors, Instructor } from "@/services/instructors";
import Image from "next/image";
import Link from "next/link";
import { directusAssetUrl } from "@/lib/app-utils";
import Loading from "../loading";

export default function InstructorsListClient({
  locale,
  isRTL,
}: {
  locale: string;
  isRTL: boolean;
}) {
  const [data, setData] = useState<Instructor[]>([]);
  const [filteredData, setFilteredData] = useState<Instructor[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    getInstructors(locale)
      .then((res) => {
        setData(res.data);
        setFilteredData(res.data);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [locale]);

  useEffect(() => {
    const timeout = setTimeout(() => {
      const s = searchTerm.toLowerCase();
      setFilteredData(
        data.filter((inst) => inst.name.toLowerCase().includes(s))
      );
    }, 300);
    return () => clearTimeout(timeout);
  }, [searchTerm, data]);

  if (loading) return <Loading />;
  if (error) return <p className="text-red-500 text-center">Error: {error}</p>;

  return (
    <>
      {/* Search Section */}
      <div className="section-search w-full max-w-7xl mx-auto mt-20">
        <div className="flex justify-center mb-10">
          <div
            className={`bg-[#2A99B8FC] rounded-[15px] py-[15px] px-[25px] flex items-center gap-4 w-full max-w-[400px] ${
              isRTL ? "flex-row-reverse" : "flex-row"
            }`}>
            <i className="fa-solid fa-magnifying-glass text-white text-xl"></i>
            <input
              type="text"
              placeholder={
                isRTL ? "البحث عن محاضر..." : "Search for instructor..."
              }
              className={`bg-transparent text-white placeholder-white/70 border-none outline-none flex-1 ${
                isRTL ? "text-right" : "text-left"
              }`}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Instructors Grid */}
      <div
        className="section-2 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10"
        dir={isRTL ? "rtl" : "ltr"}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {filteredData.map((instructor) => (
            <Link
              key={instructor.id}
              href={`/${locale}/instructor/${instructor.id}`}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 w-full max-w-sm mx-auto transform hover:scale-105 cursor-pointer">
              <div className="relative h-[200px] sm:h-[250px] bg-gradient-to-t from-[#066B87] to-[#D7B13A]">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full overflow-hidden">
                    <Image
                      src={
                        instructor.user.avatar
                          ? directusAssetUrl(
                              instructor.user.avatar || "/images/img-home.jpg"
                            )
                          : "/images/img-home.jpg"
                      }
                      alt={instructor.name}
                      width={128}
                      height={128}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>

              <div className="p-4 sm:p-6">
                <h3 className="text-lg sm:text-xl font-bold text-[#066B87] mb-2 text-center">
                  {instructor.name}
                </h3>
                <p className="text-[#D7B13A] font-semibold text-center mb-3 text-sm sm:text-base">
                  {instructor.education}
                </p>
                <p className="text-gray-600 text-center mb-4 text-sm leading-relaxed">
                  {instructor.bio}
                </p>

                <div
                  className={`flex flex-wrap justify-between items-center mb-4 gap-2 ${
                    isRTL ? "flex-row-reverse" : "flex-row"
                  }`}>
                  <div className="flex items-center gap-1">
                    <i className="fa-solid fa-star text-yellow-400"></i>
                    <span className="text-xs sm:text-sm font-semibold">
                      {instructor.rate}
                    </span>
                  </div>
                  <div className="text-xs sm:text-sm text-gray-600">
                    {instructor.experience}
                    {locale === "ar" ? "دورة" : "courses"}
                  </div>
                  <div className="text-xs sm:text-sm text-gray-600">
                    {instructor.experience}
                    {locale === "ar" ? "طالب" : "students"}
                  </div>
                </div>

                <div className="block w-full bg-[#066B87] text-white py-2 sm:py-3 rounded-lg font-semibold hover:bg-[#055a6b] transition-colors duration-300 text-sm sm:text-base text-center">
                  {locale === "ar" ? "عرض الملف الشخصي" : "View Profile"}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Statistics Section */}
      <div
        className="section-stats w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20 mb-20"
        dir={isRTL ? "rtl" : "ltr"}>
        <div className="bg-gradient-to-r from-[#066B87] to-[#D7B13A] rounded-2xl p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 text-center text-white">
            <div>
              <div className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2">
                150+
              </div>
              <div className="text-sm sm:text-base lg:text-lg">
                {locale === "ar" ? "محاضر معتمد" : "Certified Instructors"}
              </div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2">
                500+
              </div>
              <div className="text-sm sm:text-base lg:text-lg">
                {locale === "ar" ? "دورة تدريبية" : "Training Courses"}
              </div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2">
                25,000+
              </div>
              <div className="text-sm sm:text-base lg:text-lg">
                {locale === "ar" ? "طالب مسجل" : "Registered Students"}
              </div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2">
                95%
              </div>
              <div className="text-sm sm:text-base lg:text-lg">
                {locale === "ar" ? "معدل الرضا" : "Satisfaction Rate"}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
