"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Footer from "@/components/Footer";
import { Course, getCourseById } from "@/services/courses";
import Loading from "../../loading";

const mockCurriculum = [
  {
    title: "الوحدة الأولى: مقدمة",
    duration: "تطوير استراتيجيات التسويق والحصول على العملاء",
    lessons: [],
    expanded: false,
  },
  {
    title: "الوحدة الثانية: مقدمة",
    duration: "تحليل احتياجات السوق وخصائص العملاء",
    lessons: [],
    expanded: false,
  },
  {
    title: "تطبيق مبادئ الإدارة والتمويل الأساسية",
    duration: "",
    lessons: [],
    expanded: false,
  },
  {
    title: "تطوير استراتيجيات التسويق والحصول على العملاء",
    duration: "",
    lessons: [],
    expanded: false,
  },
];

const mockSpecifications = [
  "تحديد تحديات بدء العمل والأشكال القانونية للمشاريع",
  "تحليل احتياجات السوق وخصائص العملاء",
  "تطبيق مبادئ الإدارة والتمويل الأساسية",
  "تطوير استراتيجيات التسويق والحصول على العملاء",
  "إعداد خطة عمل شاملة للمشروع التجاري",
];

interface ClientCourseDetailProps {
  courseId: number;
  locale: string;
}

export default function ClientCourseDetail({
  courseId,
  locale,
}: ClientCourseDetailProps) {
  const isRTL = locale === "ar";
  const router = useRouter();
  const [expandedUnits, setExpandedUnits] = useState<number[]>([]);
  const [course, setCourse] = useState<Course>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    getCourseById(courseId, locale)
      .then((res) => setCourse(res.data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [courseId, locale]);

  const toggleUnit = (index: number) => {
    setExpandedUnits((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  // Format price display
  const priceDisplay = course?.isFree
    ? isRTL
      ? "مجاني"
      : "Free"
    : `${course?.price} ${isRTL ? "ريال" : "SAR"}`;

  // ✅ Conditionally render later (after hooks)
  if (loading) return <Loading />;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div dir={isRTL ? "rtl" : "ltr"} className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-[#066B87] to-[#2A99B8] text-white py-20">
        <div className="w-[90%] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl font-bold mb-6">{course?.name}</h1>
              <p className="text-xl mb-8 leading-relaxed">
                {course?.description}
              </p>
              <div className="flex flex-wrap gap-4 mb-8">
                <div className="flex items-center gap-2">
                  <i className="fas fa-clock"></i>
                  <span>
                    {course?.duration || (isRTL ? "غير محدد" : "Not specified")}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <i className="fas fa-signal"></i>
                  <span>
                    {course?.difficulty_degree ||
                      (isRTL ? "مبتدئ" : "Beginner")}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <i className="fas fa-users"></i>
                  <span>
                    {10}
                    {isRTL ? "طالب" : "students"}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <i className="fas fa-star text-yellow-400"></i>
                  <span>{"0.0"}</span>
                </div>
                {/* {categoryName && ( */}
                <div className="flex items-center gap-2">
                  <i className="fas fa-tag"></i>
                  <span>{"web development"}</span>
                </div>
                {/* )} */}
              </div>
              <div className="flex gap-4">
                <button className="bg-[#D7B13A] hover:bg-[#c49d2f] text-white px-8 py-3 rounded-lg font-bold text-lg transition-colors">
                  {isRTL
                    ? `اشترك الآن - ${priceDisplay}`
                    : `Enroll Now - ${priceDisplay}`}
                </button>
                <button
                  onClick={() =>
                    router.push(`/${locale}/course/${course?.id}/player`)
                  }
                  className="border-2 border-white text-white hover:bg-white hover:text-[#066B87] px-8 py-3 rounded-lg font-bold text-lg transition-colors">
                  {isRTL ? "معاينة مجانية" : "Free Preview"}
                </button>
              </div>
            </div>
            <div className="relative">
              <Image
                src={course?.thumbnail || ""}
                alt={course?.name || ""}
                width={600}
                height={400}
                className="w-full h-auto rounded-lg shadow-2xl"
              />
              <div className="absolute inset-0 bg-black bg-opacity-30 rounded-lg flex items-center justify-center">
                <button
                  onClick={() =>
                    router.push(`/${locale}/course/${course?.id}/player`)
                  }
                  className="bg-white bg-opacity-90 hover:bg-opacity-100 rounded-full p-4 text-[#066B87] text-4xl transition-all">
                  <i className="fas fa-play"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="w-[90%] mx-auto py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Left Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg p-6 shadow-md mb-6">
              <div className="bg-[#4A5E8A] text-white p-4 rounded-lg mb-4">
                <div className="flex items-center mb-2">
                  <i className="fas fa-award mr-2"></i>
                  <span className="text-sm">
                    {isRTL ? "درجة معتمدة" : "Certified Course"}
                  </span>
                </div>
                <div className="w-full bg-white bg-opacity-20 rounded-full h-2">
                  <div className="bg-white h-2 rounded-full w-3/4"></div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="text-center">
                  <div className="text-[#066B87] text-sm mb-1">
                    {isRTL ? "المدة" : "Duration"}
                  </div>
                  <div className="font-bold text-lg">
                    {course?.duration || (isRTL ? "غير محدد" : "TBD")}
                  </div>
                </div>

                <div className="text-center">
                  <div className="text-[#066B87] text-sm mb-1">
                    {isRTL ? "الوحدات" : "Modules"}
                  </div>
                  <div className="font-bold text-lg">
                    {mockCurriculum.length}
                  </div>
                </div>

                <div className="text-center">
                  <div className="text-[#066B87] text-sm mb-1">
                    {isRTL ? "الطلاب" : "Students"}
                  </div>
                  <div className="font-bold text-lg">{0}</div>
                </div>

                <div className="text-center">
                  <div className="text-[#066B87] text-sm mb-1">
                    {isRTL ? "تاريخ الإنشاء" : "Created"}
                  </div>
                  <div className="font-bold text-lg">{course?.created_at}</div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-md">
              <h3 className="text-lg font-bold text-[#066B87] mb-4">
                {isRTL ? "مواصفات الدورة" : "Course Features"}
              </h3>
              <div className="space-y-3">
                {course?.objectives.map((spec, index) => (
                  <div key={index} className="flex items-start gap-2">
                    <i className="fas fa-arrow-left text-[#066B87] mt-1 text-sm"></i>
                    <span className="text-sm text-gray-700">{spec}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Course Description */}
            <div className="bg-white rounded-lg p-6 shadow-md mb-6">
              <h2 className="text-2xl font-bold text-[#066B87] mb-4">
                {isRTL ? "الوصف" : "Description"}
              </h2>
              <p className="text-gray-700 leading-relaxed">
                {course?.description}
              </p>
            </div>

            {/* Course Units */}
            <div className="bg-white rounded-lg p-6 shadow-md mb-6">
              <h2 className="text-2xl font-bold text-[#066B87] mb-4">
                {isRTL ? "أقسام الدورة" : "Course Curriculum"}
              </h2>
              <div className="space-y-3">
                {mockCurriculum.map((unit, index) => (
                  <div
                    key={index}
                    className="border border-gray-200 rounded-lg">
                    <div
                      className="p-4 cursor-pointer hover:bg-gray-50 flex justify-between items-center"
                      onClick={() => toggleUnit(index)}>
                      <div>
                        <h3 className="font-semibold text-gray-800">
                          {unit.title}
                        </h3>
                        {unit.duration && (
                          <p className="text-sm text-gray-600 mt-1">
                            {unit.duration}
                          </p>
                        )}
                      </div>
                      <i
                        className={`fas fa-chevron-${
                          expandedUnits.includes(index) ? "up" : "down"
                        } text-gray-400`}></i>
                    </div>
                    {expandedUnits.includes(index) && (
                      <div className="px-4 pb-4 border-t border-gray-200">
                        <div className="pt-4 text-gray-600">
                          <p>
                            {isRTL
                              ? "محتوى الوحدة التعليمية..."
                              : "Module content coming soon..."}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Enrollment Button */}
            <div className="bg-white rounded-lg p-6 shadow-md text-center">
              <button className="bg-[#D7B13A] hover:bg-[#c49d2f] text-white px-8 py-3 rounded-lg font-bold text-lg transition-colors">
                {isRTL ? "اشترك الآن" : "Enroll Now"}
              </button>
            </div>
          </div>
        </div>

        {/* Instructor Section */}
        {/* {instructorName && (
          <div className="mt-12 bg-white rounded-lg p-8 shadow-md">
            <h2 className="text-2xl font-bold text-[#066B87] mb-6 text-center">
              {isRTL ? "مقدم البرنامج" : "Instructor"}
            </h2>
            <div className="max-w-md mx-auto text-center">
              <div className="relative mb-4">
                <Image
                  src={
                    courseData.instructorProfileImg ||
                    "/images/instructor-placeholder.jpg"
                  }
                  alt={instructorName}
                  width={120}
                  height={120}
                  className="w-24 h-24 rounded-full object-cover mx-auto border-4 border-gray-200"
                />
                <div className="absolute -bottom-2 -right-2 bg-[#066B87] text-white rounded-full w-8 h-8 flex items-center justify-center">
                  <i className="fas fa-check text-sm"></i>
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                {instructorName}
              </h3>
              {instructorTitle && (
                <div className="bg-[#D7B13A] text-white px-4 py-1 rounded-full text-sm font-semibold mb-4">
                  {instructorTitle}
                </div>
              )}
              <div className="flex justify-center items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <i
                    key={i}
                    className={`fas fa-star ${
                      i < Math.floor(Number(courseData.instructorRating) || 0)
                        ? "text-yellow-400"
                        : "text-gray-300"
                    }`}></i>
                ))}
                <span className="text-gray-600 mr-2">
                  {courseData.instructorRating || "0.0"}
                </span>
              </div>
            </div>
          </div>
        )} */}

        {/* Comments Section */}
        <div className="mt-8 bg-white rounded-lg p-8 shadow-md">
          <h2 className="text-2xl font-bold text-[#066B87] mb-6">
            {isRTL ? "تعليقات" : "Comments"}
          </h2>
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
            <p className="text-gray-500 mb-4">
              {isRTL ? "لا توجد تعليقات بعد" : "No comments yet"}
            </p>
            <button className="bg-[#D7B13A] hover:bg-[#c49d2f] text-white px-6 py-2 rounded-lg font-semibold transition-colors">
              {isRTL ? "نشر" : "Post"}
            </button>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
