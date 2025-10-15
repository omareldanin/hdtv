"use client";

import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { InstructorWithCourses } from "@/lib/actions/instructors";
import Footer from "@/components/Footer";
import { Instructor } from "@/services/instructors";

interface ClientInstructorDetailProps {
  instructorData?: Instructor;
  locale: string;
}

export default function ClientInstructorDetail({
  instructorData,
  locale,
}: ClientInstructorDetailProps) {
  const t = useTranslations();
  const isArabic = locale === "ar";

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section with Background Illustration */}
      <div className="relative bg-gradient-to-br from-blue-50 via-white to-orange-50 pb-16 pt-24">
        {/* Decorative Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-10 left-10 w-20 h-20 bg-blue-100 rounded-full opacity-60"></div>
          <div className="absolute top-32 right-16 w-16 h-16 bg-orange-200 rounded-full opacity-40"></div>
          <div className="absolute bottom-10 left-1/4 w-12 h-12 bg-green-100 rounded-full opacity-50"></div>

          {/* Floating shapes */}
          <div className="absolute top-20 right-1/3 w-6 h-6 border-2 border-blue-300 rotate-45 opacity-60"></div>
          <div className="absolute bottom-20 right-10 w-8 h-8 border-2 border-orange-300 rotate-12 opacity-50"></div>

          {/* Abstract geometric shapes */}
          <div className="absolute top-40 left-1/3 w-24 h-1 bg-blue-200 rotate-12 opacity-40"></div>
          <div className="absolute top-60 right-1/4 w-20 h-1 bg-orange-200 -rotate-12 opacity-40"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Instructor Info */}
              <div
                className={`${
                  isArabic ? "text-right" : "text-left"
                } space-y-6`}>
                <div className="space-y-4">
                  <h1
                    className={`text-4xl lg:text-5xl font-bold text-gray-900 ${
                      isArabic ? "font-arabic" : ""
                    }`}>
                    {instructorData?.name}
                  </h1>
                  <p
                    className={`text-xl text-blue-600 font-medium ${
                      isArabic ? "font-arabic" : ""
                    }`}>
                    {instructorData?.specialization}
                  </p>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-3 gap-4 mt-8">
                  <div className="bg-white p-4 rounded-xl shadow-sm border text-center">
                    <div className="text-2xl font-bold text-blue-600">
                      {"5,235"}
                    </div>
                    <div
                      className={`text-sm text-gray-600 ${
                        isArabic ? "font-arabic" : ""
                      }`}>
                      {t("instructors.students")}
                    </div>
                  </div>
                  <div className="bg-white p-4 rounded-xl shadow-sm border text-center">
                    <div className="text-2xl font-bold text-blue-600">
                      {"8"}
                    </div>
                    <div
                      className={`text-sm text-gray-600 ${
                        isArabic ? "font-arabic" : ""
                      }`}>
                      {t("instructors.courses")}
                    </div>
                  </div>
                  <div className="bg-white p-4 rounded-xl shadow-sm border text-center">
                    <div className="text-2xl font-bold text-blue-600">
                      {instructorData?.rate || "4.8"}
                    </div>
                    <div
                      className={`text-sm text-gray-600 ${
                        isArabic ? "font-arabic" : ""
                      }`}>
                      {t("instructors.rating")}
                    </div>
                  </div>
                </div>

                {/* Subscribe Button */}
                <div className="pt-6">
                  <button className="bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg">
                    {t("instructors.subscribeNow")}
                  </button>
                </div>
              </div>

              {/* Instructor Image with Decorative Frame */}
              <div className="flex justify-center lg:justify-end">
                <div className="relative">
                  {/* Decorative frame */}
                  <div className="absolute -inset-4 bg-gradient-to-br from-blue-100 to-orange-100 rounded-2xl rotate-3"></div>
                  <div className="relative bg-white p-6 rounded-2xl shadow-xl">
                    <div className="relative w-80 h-80 rounded-xl overflow-hidden">
                      <Image
                        src={
                          instructorData?.user.avatar || "/images/img-home.jpg"
                        }
                        alt={instructorData?.name || ""}
                        fill
                        className="object-cover"
                        unoptimized
                      />
                      {/* Badge */}
                      <div className="absolute top-4 right-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                        {t("instructors.certifiedInstructor")}
                      </div>
                    </div>

                    {/* Online indicator */}
                    <div className="absolute bottom-8 left-8 flex items-center bg-green-100 px-3 py-1 rounded-full">
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                      <span className="text-green-700 text-sm font-medium">
                        Online
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* About Section */}
      <div className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2
              className={`text-3xl font-bold text-gray-900 mb-8 ${
                isArabic ? "text-right font-arabic" : "text-left"
              }`}>
              {t("instructors.aboutInstructor")}
            </h2>
            <div
              className={`text-lg text-gray-700 leading-relaxed ${
                isArabic ? "text-right font-arabic" : "text-left"
              }`}>
              <p>{instructorData?.bio}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Training Courses Section */}
      {/* {instructorData.courses && instructorData.courses.length > 0 && (
        <div className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2
                className={`text-3xl font-bold text-gray-900 mb-12 ${
                  isArabic ? "text-right font-arabic" : "text-left"
                }`}>
                {t("instructors.trainingCourses")}
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {instructorData.courses.map((course) => {
                  const courseTitle = isArabic
                    ? course.titleAr
                    : course.titleEn;

                  return (
                    <div
                      key={course.id}
                      className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                      <div className="relative h-48">
                        <Image
                          src={
                            course.thumbnailImage ||
                            "/images/course-placeholder.jpg"
                          }
                          alt={courseTitle}
                          fill
                          className="object-cover"
                          unoptimized
                        />
                        <div className="absolute top-4 left-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm">
                          {course.level || "Beginner"}
                        </div>
                      </div>

                      <div className="p-6">
                        <h3
                          className={`text-xl font-bold text-gray-900 mb-3 line-clamp-2 ${
                            isArabic ? "text-right font-arabic" : "text-left"
                          }`}>
                          {courseTitle}
                        </h3>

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
                            {course.totalStudents?.toLocaleString()}{" "}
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
                          <Link
                            href={`/${locale}/course/${course.id}`}
                            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                            {t("instructors.viewCourse")}
                          </Link>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )} */}

      <Footer />
    </div>
  );
}
