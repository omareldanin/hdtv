"use client";

import { useState, useMemo, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import Footer from "@/components/Footer";
import { Category, getCategoryById } from "@/services/categories";
import Loading from "../../loading";
import { Course, getCoursesByCategory } from "@/services/courses";

interface ClientCategoryPageProps {
  coursesData: Course[];
  categoryId: number;
  locale: string;
  searchParams: {
    level?: string;
    duration?: string;
    price?: string;
    rating?: string;
    sort?: string;
  };
}

export default function ClientCategoryPage({
  locale,
  searchParams,
  categoryId,
}: ClientCategoryPageProps) {
  const t = useTranslations();
  const isArabic = locale === "ar";

  // ✅ Hooks first — always the same order
  const [categoryData, setCategoryData] = useState<Category | null>(null);
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [filters, setFilters] = useState({
    level: searchParams.level || "",
    duration: searchParams.duration || "",
    price: searchParams.price || "",
    rating: searchParams.rating || "",
    sort: searchParams.sort || "newest",
  });

  // ✅ Fetch category and courses together
  useEffect(() => {
    setLoading(true);
    Promise.all([
      getCategoryById(categoryId, locale),
      getCoursesByCategory(categoryId, locale),
    ])
      .then(([catRes, coursesRes]) => {
        setCategoryData(catRes.data);
        setCourses(coursesRes.data || []); // safe even if []
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to load category or courses");
      })
      .finally(() => setLoading(false));
  }, [categoryId, locale]);

  // ✅ Filter + sort logic
  const filteredAndSortedCourses = useMemo(() => {
    let filtered = [...courses];
    if (filters.level)
      filtered = filtered.filter((c) => c.level === filters.level);
    if (filters.price) {
      filtered = filtered.filter((c) =>
        filters.price === "free" ? c.isFree : !c.isFree
      );
    }
    if (filters.rating) {
      const minRating = parseFloat(filters.rating);
      filtered = filtered.filter(
        (c) => parseFloat(c.rating || "0") >= minRating
      );
    }
    switch (filters.sort) {
      case "oldest":
        filtered.sort((a, b) => a.id - b.id);
        break;
      case "highestRated":
        filtered.sort(
          (a, b) => parseFloat(b.rating || "0") - parseFloat(a.rating || "0")
        );
        break;
      case "lowestPrice":
        filtered.sort((a, b) => {
          if (a.isFree && !b.isFree) return -1;
          if (!a.isFree && b.isFree) return 1;
          return parseFloat(a.price || "0") - parseFloat(b.price || "0");
        });
        break;
      default:
        filtered.sort((a, b) => b.id - a.id);
    }
    return filtered;
  }, [courses, filters]);

  // ✅ Conditional render
  if (loading) return <Loading />;
  if (error)
    return <p className="text-center text-red-500 text-lg mt-10">{error}</p>;

  const handleFilterChange = (key: string, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section with Illustration */}
      <div className="relative bg-gradient-to-br from-blue-50 via-white to-orange-50 pb-16 pt-24">
        {/* Decorative Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-10 left-10 w-20 h-20 bg-blue-100 rounded-full opacity-60"></div>
          <div className="absolute top-32 right-16 w-16 h-16 bg-orange-200 rounded-full opacity-40"></div>
          <div className="absolute bottom-10 left-1/4 w-12 h-12 bg-green-100 rounded-full opacity-50"></div>

          {/* Business/Tech Illustration Elements */}
          <div className="absolute top-20 right-1/3 w-6 h-6 border-2 border-blue-300 rotate-45 opacity-60"></div>
          <div className="absolute bottom-20 right-10 w-8 h-8 border-2 border-orange-300 rotate-12 opacity-50"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Category Info */}
              <div
                className={`${
                  isArabic ? "text-right" : "text-left"
                } space-y-6`}>
                <div className="space-y-4">
                  <div className="inline-block bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
                    {categoryData?.name}
                  </div>
                  <h1
                    className={`text-4xl lg:text-5xl font-bold text-gray-900 ${
                      isArabic ? "font-arabic" : ""
                    }`}>
                    {categoryData?.description}
                  </h1>
                  <p
                    className={`text-lg text-gray-600 ${
                      isArabic ? "font-arabic" : ""
                    }`}>
                    {t("categories.showingResults")}{" "}
                    {filteredAndSortedCourses.length} {t("categories.of")} {0}{" "}
                    {t("categories.courses")}
                  </p>
                </div>
              </div>

              {/* Illustration */}
              <div className="flex justify-center lg:justify-end">
                <div className="relative">
                  {/* Business illustration container */}
                  <div className="relative w-80 h-80 bg-gradient-to-br from-blue-100 to-orange-100 rounded-2xl p-8 shadow-xl">
                    {/* Computer/Analytics illustration */}
                    <div className="w-full h-full flex items-center justify-center">
                      <div className="relative">
                        {/* Computer screen */}
                        <div className="w-48 h-32 bg-blue-600 rounded-lg shadow-lg relative">
                          <div className="absolute inset-2 bg-white rounded">
                            {/* Charts and graphs */}
                            <div className="p-3 space-y-2">
                              <div className="flex space-x-2">
                                <div className="w-4 h-4 bg-blue-400 rounded-full"></div>
                                <div className="w-4 h-4 bg-green-400 rounded-full"></div>
                                <div className="w-4 h-4 bg-orange-400 rounded-full"></div>
                              </div>
                              <div className="space-y-1">
                                <div className="w-full h-2 bg-gray-200 rounded"></div>
                                <div className="w-3/4 h-2 bg-blue-400 rounded"></div>
                                <div className="w-1/2 h-2 bg-green-400 rounded"></div>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Briefcase */}
                        <div className="absolute -bottom-8 -left-8 w-16 h-12 bg-gray-700 rounded-lg shadow-lg">
                          <div className="w-full h-2 bg-gray-600 rounded-t-lg"></div>
                          <div className="mt-2 mx-2 w-2 h-2 bg-gray-600 rounded"></div>
                        </div>

                        {/* Documents */}
                        <div className="absolute -top-4 -right-8 w-12 h-16 bg-yellow-400 rounded shadow-lg">
                          <div className="p-1 space-y-1">
                            <div className="w-full h-1 bg-yellow-600 rounded"></div>
                            <div className="w-full h-1 bg-yellow-600 rounded"></div>
                            <div className="w-3/4 h-1 bg-yellow-600 rounded"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters Section */}
      <div className="bg-white py-8 shadow-sm">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div
              className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 ${
                isArabic ? "text-right" : "text-left"
              }`}>
              {/* Level Filter */}
              <div>
                <label
                  className={`block text-sm font-medium text-gray-700 mb-2 ${
                    isArabic ? "font-arabic" : ""
                  }`}>
                  {t("categories.level")}
                </label>
                <select
                  value={filters.level}
                  onChange={(e) => handleFilterChange("level", e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  <option value="">{t("categories.allCourses")}</option>
                  <option value="beginner">{t("courses.beginner")}</option>
                  <option value="intermediate">
                    {t("courses.intermediate")}
                  </option>
                  <option value="advanced">{t("courses.advanced")}</option>
                </select>
              </div>

              {/* Price Filter */}
              <div>
                <label
                  className={`block text-sm font-medium text-gray-700 mb-2 ${
                    isArabic ? "font-arabic" : ""
                  }`}>
                  {t("categories.price")}
                </label>
                <select
                  value={filters.price}
                  onChange={(e) => handleFilterChange("price", e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  <option value="">{t("categories.allCourses")}</option>
                  <option value="free">{t("categories.free")}</option>
                  <option value="paid">{t("categories.paid")}</option>
                </select>
              </div>

              {/* Rating Filter */}
              <div>
                <label
                  className={`block text-sm font-medium text-gray-700 mb-2 ${
                    isArabic ? "font-arabic" : ""
                  }`}>
                  {t("categories.rating")}
                </label>
                <select
                  value={filters.rating}
                  onChange={(e) => handleFilterChange("rating", e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  <option value="">{t("categories.allCourses")}</option>
                  <option value="4.5">4.5+ ⭐</option>
                  <option value="4.0">4.0+ ⭐</option>
                  <option value="3.5">3.5+ ⭐</option>
                </select>
              </div>

              {/* Sort */}
              <div>
                <label
                  className={`block text-sm font-medium text-gray-700 mb-2 ${
                    isArabic ? "font-arabic" : ""
                  }`}>
                  {t("categories.sort")}
                </label>
                <select
                  value={filters.sort}
                  onChange={(e) => handleFilterChange("sort", e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  <option value="newest">{t("categories.newest")}</option>
                  <option value="oldest">{t("categories.oldest")}</option>
                  <option value="highestRated">
                    {t("categories.highestRated")}
                  </option>
                  <option value="lowestPrice">
                    {t("categories.lowestPrice")}
                  </option>
                </select>
              </div>

              {/* Search Button */}
              <div className="flex items-end">
                <button className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-white px-4 py-2 rounded-lg font-semibold transition-all duration-300">
                  {t("categories.search")}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Courses Grid */}
      <div className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {courses.length === 0 ? (
              <div className="text-center py-16">
                <div className="text-6xl mb-4">📚</div>
                <h3
                  className={`text-2xl font-bold text-gray-900 mb-2 ${
                    isArabic ? "font-arabic" : ""
                  }`}>
                  {t("categories.noCoursesFound")}
                </h3>
                <p className={`text-gray-600 ${isArabic ? "font-arabic" : ""}`}>
                  Try adjusting your filters to see more results
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {courses.map((course) => {
                  return (
                    <Link
                      key={course.id}
                      href={`/${locale}/course/${course.id}`}
                      className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                      <div className="relative h-48">
                        <Image
                          src={course.cover || "/images/course-placeholder.jpg"}
                          alt={course.name}
                          fill
                          className="object-cover"
                          unoptimized
                        />
                        <div className="absolute top-4 left-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm">
                          {course.level || "Beginner"}
                        </div>
                        {course.isFree && (
                          <div className="absolute top-4 right-4 bg-green-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                            {t("categories.free")}
                          </div>
                        )}
                      </div>

                      <div className="p-6">
                        <h3
                          className={`text-xl font-bold text-gray-900 mb-3 line-clamp-2 ${
                            isArabic ? "text-right font-arabic" : "text-left"
                          }`}>
                          {course.name}
                        </h3>

                        <p
                          className={`text-gray-600 text-sm mb-4 line-clamp-3 ${
                            isArabic ? "text-right font-arabic" : "text-left"
                          }`}>
                          {course.description}
                        </p>

                        <div className="flex justify-between items-center mb-4">
                          <div className="flex items-center space-x-2">
                            <div className="flex text-yellow-400">
                              {[...Array(5)].map((_, i) => (
                                <svg
                                  key={i}
                                  className="w-4 h-4 fill-current"
                                  viewBox="0 0 20 20">
                                  <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                                </svg>
                              ))}
                            </div>
                            <span className="text-sm text-gray-600">
                              ({course.rating || "4.8"})
                            </span>
                          </div>
                          <div
                            className={`text-sm text-gray-600 ${
                              isArabic ? "font-arabic" : ""
                            }`}>
                            33
                            {t("instructors.students")}
                          </div>
                        </div>

                        <div className="flex justify-between items-center">
                          <span
                            className={`text-sm text-blue-600 ${
                              isArabic ? "font-arabic" : ""
                            }`}>
                            {course.duration || "12 hours"}
                          </span>
                          {!course.isFree && (
                            <span className="text-lg font-bold text-green-600">
                              ${course.price || "99"}
                            </span>
                          )}
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
