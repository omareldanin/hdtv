"use client";

import { useTranslations, useLocale } from "next-intl";
import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Image from "next/image";

interface CourseStatProps {
  icon: string;
  value: string;
  label: string;
  color: string;
}

function CourseStat({ icon, value, label, color }: CourseStatProps) {
  return (
    <div className="flex flex-col items-center text-center p-6">
      <div 
        className="w-16 h-16 rounded-full flex items-center justify-center mb-4"
        style={{ backgroundColor: color }}
      >
        <i className={`${icon} text-white text-2xl`}></i>
      </div>
      <div className="text-3xl font-bold text-gray-800 mb-2">{value}</div>
      <div className="text-sm text-gray-600">{label}</div>
    </div>
  );
}

interface EnrolledCourse {
  id: string;
  title: string;
  instructor: string;
  category: string;
  courseNumber: string;
  enrollmentDate: string;
  progress: number;
  thumbnail: string;
  isLive?: boolean;
}

function CourseCard({ course }: { course: EnrolledCourse }) {
  const locale = useLocale();
  const isRTL = locale === "ar";
  const router = useRouter();

  const handleContinueLearning = () => {
    router.push(`/${locale}/course/${course.id}/player`);
  };

  return (
    <div className="bg-white rounded-lg shadow-md border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow">
      <div className="p-6">
        <div className="flex items-start gap-4">
          {/* Course Thumbnail */}
          <div className="relative flex-shrink-0">
            <div className="w-24 h-24 bg-gray-200 rounded-lg overflow-hidden">
              <Image
                src={course.thumbnail}
                alt={course.title}
                width={96}
                height={96}
                className="w-full h-full object-cover"
              />
            </div>
            {course.isLive && (
              <div className="absolute -top-2 -right-2">
                <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full">
                  {isRTL ? "مباشر" : "Live"}
                </span>
              </div>
            )}
          </div>

          {/* Course Details */}
          <div className="flex-1">
            <div className="flex justify-between items-start mb-2">
              <h3 className="text-lg font-bold text-gray-800 line-clamp-2">
                {course.title}
              </h3>
              <button className="text-gray-400 hover:text-gray-600">
                <i className="fas fa-ellipsis-v"></i>
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm text-gray-600 mb-4">
              <div>
                <span className="font-medium">
                  {isRTL ? "المدرب:" : "Instructor:"}
                </span>
                <br />
                {course.instructor}
              </div>
              <div>
                <span className="font-medium">
                  {isRTL ? "الفئة:" : "Category:"}
                </span>
                <br />
                {course.category}
              </div>
              <div>
                <span className="font-medium">
                  {isRTL ? "رقم الدورة:" : "Course #:"}
                </span>
                <br />
                {course.courseNumber}
              </div>
              <div>
                <span className="font-medium">
                  {isRTL ? "تاريخ التسجيل:" : "Enrollment:"}
                </span>
                <br />
                {course.enrollmentDate}
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mb-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-700">
                  {isRTL ? "التقدم:" : "Progress:"}
                </span>
                <span className="text-sm text-gray-600">{course.progress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-[#D7B13A] h-2 rounded-full transition-all duration-300"
                  style={{ width: `${course.progress}%` }}
                ></div>
              </div>
            </div>

            {/* Action Button */}
            <button 
              onClick={handleContinueLearning}
              className="w-full bg-[#066B87] hover:bg-[#055a73] text-white py-2 px-4 rounded-lg transition-colors"
            >
              {isRTL ? "متابعة التعلم" : "Continue Learning"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function MyCoursesContent() {
  const { user, isAuthenticated, loading } = useAuth();
  const router = useRouter();
  const locale = useLocale();
  const isRTL = locale === "ar";
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted && !loading && !isAuthenticated) {
      router.push(`/${locale}/sign-in`);
    }
  }, [isAuthenticated, loading, router, locale, mounted]);

  if (!mounted || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-[#066B87]"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  // Mock data - in real app, this would come from API
  const stats = [
    {
      icon: "fas fa-video",
      value: "0",
      label: isRTL ? "قادمة" : "Upcoming",
      color: "#066B87"
    },
    {
      icon: "fas fa-clock",
      value: "2:04",
      label: isRTL ? "ساعة" : "Hours",
      color: "#066B87"
    },
    {
      icon: "fas fa-desktop",
      value: "2",
      label: isRTL ? "الدورات المسجلة" : "Registered Courses",
      color: "#066B87"
    }
  ];

  const enrolledCourses: EnrolledCourse[] = [
    {
      id: "1",
      title: isRTL ? "إدارة التغيير والتحسين المستمر" : "Change Management and Continuous Improvement",
      instructor: isRTL ? "عبد الحميد الرمحي" : "Abdul Hamid Al-Ramhi",
      category: isRTL ? "القيادة والإدارة" : "Leadership & Management",
      courseNumber: "2149",
      enrollmentDate: isRTL ? "4 أغسطس 2025" : "August 4, 2025",
      progress: 75,
      thumbnail: "/images/course-placeholder.jpg",
      isLive: true
    },
    {
      id: "2",
      title: isRTL ? "اللمسة الأخيرة في المبيعات" : "Final Touch in Sales",
      instructor: isRTL ? "سامح عادل" : "Sameh Adel",
      category: isRTL ? "زيادة الأعمال" : "Business Growth",
      courseNumber: "2281",
      enrollmentDate: isRTL ? "31 يوليو 2025" : "July 31, 2025",
      progress: 45,
      thumbnail: "/images/course-placeholder.jpg"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            {isRTL ? "دوراتي" : "My Courses"}
          </h1>
          <p className="text-gray-600">
            {isRTL ? "تتبع تقدمك في الدورات المسجل بها" : "Track your progress in enrolled courses"}
          </p>
        </div>

        {/* Statistics Section */}
        <div className="bg-white rounded-lg shadow-md border border-gray-100 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-200">
            {stats.map((stat, index) => (
              <CourseStat
                key={index}
                icon={stat.icon}
                value={stat.value}
                label={stat.label}
                color={stat.color}
              />
            ))}
          </div>
        </div>

        {/* Enrolled Courses Section */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">
              {isRTL ? "الدورات المسجلة" : "Enrolled Courses"}
            </h2>
            <div className="flex gap-2">
              <button className="text-gray-500 hover:text-gray-700 p-2">
                <i className="fas fa-th-large"></i>
              </button>
              <button className="text-gray-500 hover:text-gray-700 p-2">
                <i className="fas fa-list"></i>
              </button>
            </div>
          </div>

          {enrolledCourses.length > 0 ? (
            <div className="space-y-6">
              {enrolledCourses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow-md border border-gray-100 p-12 text-center">
              <div className="text-gray-500 mb-4">
                <i className="fas fa-graduation-cap text-6xl"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                {isRTL ? "لا توجد دورات مسجلة" : "No Enrolled Courses"}
              </h3>
              <p className="text-gray-600 mb-6">
                {isRTL ? "ابدأ رحلة التعلم الخاصة بك عن طريق التسجيل في دورة" : "Start your learning journey by enrolling in a course"}
              </p>
              <button 
                onClick={() => router.push(`/${locale}/courses`)}
                className="bg-[#066B87] hover:bg-[#055a73] text-white py-3 px-6 rounded-lg transition-colors"
              >
                {isRTL ? "تصفح الدورات" : "Browse Courses"}
              </button>
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-lg shadow-md border border-gray-100 p-6">
          <h3 className="text-lg font-bold text-gray-800 mb-4">
            {isRTL ? "إجراءات سريعة" : "Quick Actions"}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <button className="flex items-center gap-3 p-4 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors">
              <i className="fas fa-search text-[#066B87]"></i>
              <span className="text-gray-700">
                {isRTL ? "البحث عن دورات" : "Search Courses"}
              </span>
            </button>
            <button className="flex items-center gap-3 p-4 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors">
              <i className="fas fa-certificate text-[#D7B13A]"></i>
              <span className="text-gray-700">
                {isRTL ? "شهاداتي" : "My Certificates"}
              </span>
            </button>
            <button className="flex items-center gap-3 p-4 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors">
              <i className="fas fa-heart text-red-500"></i>
              <span className="text-gray-700">
                {isRTL ? "قائمة الأمنيات" : "Wishlist"}
              </span>
            </button>
            <button className="flex items-center gap-3 p-4 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors">
              <i className="fas fa-history text-gray-500"></i>
              <span className="text-gray-700">
                {isRTL ? "سجل التعلم" : "Learning History"}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}