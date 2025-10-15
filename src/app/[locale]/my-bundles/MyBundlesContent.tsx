"use client";

import { useTranslations, useLocale } from "next-intl";
import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Image from "next/image";

interface BundleStatProps {
  icon: string;
  value: string;
  label: string;
  color: string;
}

function BundleStat({ icon, value, label, color }: BundleStatProps) {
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

interface BundleCourse {
  id: number;
  titleAr: string;
  titleEn: string;
  duration: string;
  progress: number;
  completed: boolean;
  thumbnail: string;
}

interface Bundle {
  id: string;
  title: string;
  description: string;
  instructor: string;
  category: string;
  courseCount: number;
  totalHours: number;
  purchaseDate: string;
  progress: number;
  thumbnail: string;
  originalPrice: number;
  discountedPrice: number;
  isActive?: boolean;
  deadline: string;
  courses: BundleCourse[];
}

// Deadline Counter Component with color coding
interface DeadlineCounterProps {
  deadline: string;
  locale: string;
  isRTL: boolean;
}

function DeadlineCounter({ deadline, locale, isRTL }: DeadlineCounterProps) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0 });
  const [urgencyLevel, setUrgencyLevel] = useState<'safe' | 'warning' | 'danger' | 'expired'>('safe');

  useEffect(() => {
    const calculateTimeLeft = () => {
      const deadlineDate = new Date(deadline);
      const now = new Date();
      const difference = deadlineDate.getTime() - now.getTime();

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        setTimeLeft({ days, hours });

        // Set urgency level based on time remaining
        if (days <= 1) {
          setUrgencyLevel('danger');
        } else if (days <= 7) {
          setUrgencyLevel('warning');
        } else {
          setUrgencyLevel('safe');
        }
      } else {
        setTimeLeft({ days: 0, hours: 0 });
        setUrgencyLevel('expired');
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, [deadline]);

  const getColorScheme = () => {
    switch (urgencyLevel) {
      case 'safe':
        return {
          bg: 'bg-green-50',
          border: 'border-green-200',
          text: 'text-green-800',
          icon: 'text-green-600'
        };
      case 'warning':
        return {
          bg: 'bg-yellow-50',
          border: 'border-yellow-200',
          text: 'text-yellow-800',
          icon: 'text-yellow-600'
        };
      case 'danger':
        return {
          bg: 'bg-red-50',
          border: 'border-red-200',
          text: 'text-red-800',
          icon: 'text-red-600'
        };
      case 'expired':
        return {
          bg: 'bg-gray-50',
          border: 'border-gray-200',
          text: 'text-gray-800',
          icon: 'text-gray-600'
        };
      default:
        return {
          bg: 'bg-gray-50',
          border: 'border-gray-200',
          text: 'text-gray-800',
          icon: 'text-gray-600'
        };
    }
  };

  const colors = getColorScheme();

  if (urgencyLevel === 'expired') {
    return (
      <div className={`${colors.bg} ${colors.border} border rounded-lg p-3 mb-4`}>
        <div className="flex items-center gap-2">
          <i className={`fas fa-exclamation-triangle ${colors.icon}`}></i>
          <span className={`text-sm font-medium ${colors.text}`}>
            {isRTL ? "انتهت المهلة" : "Deadline Expired"}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex items-center gap-3 ${colors.bg} ${colors.border} border rounded-lg px-4 py-2 mb-4 shadow-sm`} style={{minWidth:'fit-content', maxWidth:220}}>
      <i className={`fas fa-clock ${colors.icon} text-xl`} />
      <div className="flex flex-col items-start flex-1">
        <span className={`text-xs font-medium ${colors.text} mb-1`}>
          {isRTL ? "ينتهي خلال" : "Ends In"}
        </span>
        <div className="flex items-center gap-2">
          <div className="flex flex-col items-center">
            <span className={`text-lg font-bold ${colors.text}`}>{timeLeft.days}</span>
            <span className={`text-[10px] ${colors.text} opacity-70 leading-none`}>{isRTL ? "يوم" : "days"}</span>
          </div>
          <span className={`text-lg font-bold ${colors.text}`}>:</span>
          <div className="flex flex-col items-center">
            <span className={`text-lg font-bold ${colors.text}`}>{timeLeft.hours}</span>
            <span className={`text-[10px] ${colors.text} opacity-70 leading-none`}>{isRTL ? "ساعة" : "hrs"}</span>
          </div>
        </div>
      </div>
      {urgencyLevel === 'danger' && (
        <i className={`fas fa-exclamation-triangle ${colors.icon} animate-pulse text-lg`} />
      )}
    </div>
  );
}

function BundleCard({ bundle }: { bundle: Bundle }) {
  const locale = useLocale();
  const isRTL = locale === "ar";
  const router = useRouter();
  const [showCourses, setShowCourses] = useState(false);

  const handleContinueCourse = (course: BundleCourse) => {
    router.push(`/${locale}/course/${course.id}/player`);
  };

  const getNextCourse = () => {
    return bundle.courses.find(course => !course.completed) || bundle.courses[0];
  };

  return (
    <div className="bg-white rounded-lg shadow-md border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow">
      <div className="p-6">
        <div className="flex items-start gap-4">
          {/* Bundle Thumbnail */}
          <div className="relative flex-shrink-0">
            <div className="w-24 h-24 bg-gray-200 rounded-lg overflow-hidden">
              <Image
                src={bundle.thumbnail}
                alt={bundle.title}
                width={96}
                height={96}
                className="w-full h-full object-cover"
              />
            </div>
            {bundle.isActive && (
              <div className="absolute -top-2 -right-2">
                <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full">
                  {isRTL ? "نشط" : "Active"}
                </span>
              </div>
            )}
          </div>

          {/* Bundle Details */}
          <div className="flex-1">
            <div className="flex justify-between items-start mb-2">
              <h3 className="text-lg font-bold text-gray-800 line-clamp-2">
                {bundle.title}
              </h3>
              <button 
                onClick={() => setShowCourses(!showCourses)}
                className="text-gray-400 hover:text-gray-600"
              >
                <i className={`fas ${showCourses ? 'fa-chevron-up' : 'fa-chevron-down'}`}></i>
              </button>
            </div>

            <p className="text-sm text-gray-600 mb-4 line-clamp-2">
              {bundle.description}
            </p>

            <div className="grid grid-cols-2 gap-4 text-sm text-gray-600 mb-4">
              <div>
                <span className="font-medium">
                  {isRTL ? "المدرب:" : "Instructor:"}
                </span>
                <br />
                {bundle.instructor}
              </div>
              <div>
                <span className="font-medium">
                  {isRTL ? "الفئة:" : "Category:"}
                </span>
                <br />
                {bundle.category}
              </div>
              <div>
                <span className="font-medium">
                  {isRTL ? "عدد الدورات:" : "Courses:"}
                </span>
                <br />
                {bundle.courseCount} {isRTL ? "دورات" : "courses"}
              </div>
              <div>
                <span className="font-medium">
                  {isRTL ? "إجمالي الساعات:" : "Total Hours:"}
                </span>
                <br />
                {bundle.totalHours} {isRTL ? "ساعة" : "hours"}
              </div>
            </div>

            {/* Deadline Counter */}
            <DeadlineCounter 
              deadline={bundle.deadline}
              locale={locale}
              isRTL={isRTL}
            />

            {/* Progress Bar */}
            <div className="mb-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-700">
                  {isRTL ? "التقدم الإجمالي:" : "Overall Progress:"}
                </span>
                <span className="text-sm text-gray-600">{bundle.progress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-[#D7B13A] h-2 rounded-full transition-all duration-300"
                  style={{ width: `${bundle.progress}%` }}
                ></div>
              </div>
            </div>

            {/* Action Button */}
            <button 
              onClick={() => handleContinueCourse(getNextCourse())}
              className="w-full bg-[#066B87] hover:bg-[#055a73] text-white py-2 px-4 rounded-lg transition-colors"
            >
              {isRTL ? "متابعة التعلم" : "Continue Learning"}
            </button>
          </div>
        </div>

        {/* Courses List */}
        {showCourses && (
          <div className="mt-6 pt-6 border-t border-gray-100">
            <h4 className="text-md font-semibold text-gray-800 mb-4">
              {isRTL ? "الدورات في هذه الحزمة:" : "Courses in this bundle:"}
            </h4>
            <div className="space-y-3">
              {bundle.courses.map((course) => (
                <div key={course.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="relative w-12 h-12 bg-gray-200 rounded overflow-hidden flex-shrink-0">
                    <Image
                      src={course.thumbnail}
                      alt={isRTL ? course.titleAr : course.titleEn}
                      width={48}
                      height={48}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h5 className="text-sm font-medium text-gray-800 line-clamp-1">
                      {isRTL ? course.titleAr : course.titleEn}
                    </h5>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-gray-500">{course.duration}</span>
                      <div className="flex-1 bg-gray-200 rounded-full h-1">
                        <div
                          className={`h-1 rounded-full transition-all duration-300 ${
                            course.completed ? 'bg-green-500' : 'bg-[#D7B13A]'
                          }`}
                          style={{ width: `${course.progress}%` }}
                        ></div>
                      </div>
                      <span className="text-xs text-gray-500">{course.progress}%</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {course.completed ? (
                      <div className="flex items-center gap-1 text-green-600">
                        <i className="fas fa-check-circle text-sm"></i>
                        <span className="text-xs">{isRTL ? "مكتمل" : "Completed"}</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1 text-orange-600">
                        <i className="fas fa-play-circle text-sm"></i>
                        <span className="text-xs">{isRTL ? "جاري" : "In Progress"}</span>
                      </div>
                    )}
                    <button
                      onClick={() => handleContinueCourse(course)}
                      className="bg-[#066B87] hover:bg-[#055a73] text-white px-3 py-1 rounded text-xs transition-colors"
                    >
                      {course.completed 
                        ? (isRTL ? "مراجعة" : "Review")
                        : (isRTL ? "متابعة" : "Continue")
                      }
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function MyBundlesContent() {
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
      icon: "fas fa-layer-group",
      value: "3",
      label: isRTL ? "الحزم النشطة" : "Active Bundles",
      color: "#066B87"
    },
    {
      icon: "fas fa-book-open",
      value: "12",
      label: isRTL ? "إجمالي الدورات" : "Total Courses",
      color: "#D7B13A"
    },
    {
      icon: "fas fa-clock",
      value: "48:30",
      label: isRTL ? "ساعات التعلم" : "Learning Hours",
      color: "#066B87"
    }
  ];

  const bundles: Bundle[] = [
    {
      id: "1",
      title: isRTL ? "حزمة القيادة الشاملة" : "Complete Leadership Bundle",
      description: isRTL 
        ? "مجموعة شاملة من الدورات التدريبية في مجال القيادة والإدارة لتطوير مهاراتك القيادية"
        : "Comprehensive collection of leadership and management courses to develop your leadership skills",
      instructor: isRTL ? "عبد الحميد الرمحي" : "Abdul Hamid Al-Ramhi",
      category: isRTL ? "القيادة والإدارة" : "Leadership & Management",
      courseCount: 5,
      totalHours: 20,
      purchaseDate: isRTL ? "1 أغسطس 2025" : "August 1, 2025",
      progress: 85,
      thumbnail: "/images/course-placeholder.jpg",
      originalPrice: 299,
      discountedPrice: 199,
      isActive: true,
      deadline: "2025-12-31T23:59:59",
      courses: [
        {
          id: 1,
          titleAr: "كيف تبدأ وتدير مشروعاً ناجحاً",
          titleEn: "How to Start and Manage a Successful Project",
          duration: "4 ساعات",
          progress: 100,
          completed: true,
          thumbnail: "/images/course-placeholder.jpg"
        },
        {
          id: 6,
          titleAr: "إدارة المشاريع الاحترافية",
          titleEn: "Professional Project Management",
          duration: "6 ساعات",
          progress: 75,
          completed: false,
          thumbnail: "/images/course-placeholder.jpg"
        },
        {
          id: 4,
          titleAr: "إدارة الأبحاث والتطوير",
          titleEn: "Research and Development Management",
          duration: "5 ساعات",
          progress: 90,
          completed: false,
          thumbnail: "/images/course-placeholder.jpg"
        },
        {
          id: 101,
          titleAr: "التخطيط الاستراتيجي",
          titleEn: "Strategic Planning",
          duration: "3 ساعات",
          progress: 0,
          completed: false,
          thumbnail: "/images/course-placeholder.jpg"
        },
        {
          id: 102,
          titleAr: "إدارة الفرق",
          titleEn: "Team Management",
          duration: "2 ساعة",
          progress: 0,
          completed: false,
          thumbnail: "/images/course-placeholder.jpg"
        }
      ]
    },
    {
      id: "2",
      title: isRTL ? "حزمة التسويق الرقمي المتقدمة" : "Advanced Digital Marketing Bundle",
      description: isRTL
        ? "دورات متخصصة في التسويق الرقمي ووسائل التواصل الاجتماعي والتجارة الإلكترونية"
        : "Specialized courses in digital marketing, social media, and e-commerce",
      instructor: isRTL ? "سامح عادل" : "Sameh Adel",
      category: isRTL ? "التسويق الرقمي" : "Digital Marketing",
      courseCount: 4,
      totalHours: 16,
      purchaseDate: isRTL ? "25 يوليو 2025" : "July 25, 2025",
      progress: 60,
      thumbnail: "/images/course-placeholder.jpg",
      originalPrice: 249,
      discountedPrice: 149,
      isActive: true,
      deadline: "2025-08-10T23:59:59",
      courses: [
        {
          id: 201,
          titleAr: "أساسيات التسويق الرقمي",
          titleEn: "Digital Marketing Fundamentals",
          duration: "4 ساعات",
          progress: 100,
          completed: true,
          thumbnail: "/images/course-placeholder.jpg"
        },
        {
          id: 202,
          titleAr: "التسويق عبر وسائل التواصل الاجتماعي",
          titleEn: "Social Media Marketing",
          duration: "5 ساعات",
          progress: 60,
          completed: false,
          thumbnail: "/images/course-placeholder.jpg"
        },
        {
          id: 203,
          titleAr: "إعلانات جوجل المتقدمة",
          titleEn: "Advanced Google Ads",
          duration: "4 ساعات",
          progress: 0,
          completed: false,
          thumbnail: "/images/course-placeholder.jpg"
        },
        {
          id: 204,
          titleAr: "التجارة الإلكترونية",
          titleEn: "E-Commerce",
          duration: "3 ساعات",
          progress: 0,
          completed: false,
          thumbnail: "/images/course-placeholder.jpg"
        }
      ]
    },
    {
      id: "3",
      title: isRTL ? "حزمة تطوير الأعمال" : "Business Development Bundle",
      description: isRTL
        ? "مجموعة من الدورات المتخصصة في تطوير الأعمال واستراتيجيات النمو والتوسع"
        : "Collection of specialized courses in business development, growth strategies, and expansion",
      instructor: isRTL ? "أحمد محمد" : "Ahmed Mohamed",
      category: isRTL ? "تطوير الأعمال" : "Business Development",
      courseCount: 3,
      totalHours: 12,
      purchaseDate: isRTL ? "15 يوليو 2025" : "July 15, 2025",
      progress: 30,
      thumbnail: "/images/course-placeholder.jpg",
      originalPrice: 199,
      discountedPrice: 129,
      isActive: false,
      deadline: "2025-08-06T23:59:59",
      courses: [
        {
          id: 301,
          titleAr: "استراتيجيات النمو",
          titleEn: "Growth Strategies",
          duration: "5 ساعات",
          progress: 90,
          completed: false,
          thumbnail: "/images/course-placeholder.jpg"
        },
        {
          id: 302,
          titleAr: "تحليل السوق",
          titleEn: "Market Analysis",
          duration: "4 ساعات",
          progress: 0,
          completed: false,
          thumbnail: "/images/course-placeholder.jpg"
        },
        {
          id: 303,
          titleAr: "إدارة المبيعات",
          titleEn: "Sales Management",
          duration: "3 ساعات",
          progress: 0,
          completed: false,
          thumbnail: "/images/course-placeholder.jpg"
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            {isRTL ? "حزم التعلم الخاصة بي" : "My Learning Bundles"}
          </h1>
          <p className="text-gray-600">
            {isRTL ? "إدارة ومتابعة حزم الدورات التدريبية التي قمت بشرائها" : "Manage and track your purchased course bundles"}
          </p>
        </div>

        {/* Statistics Section */}
        <div className="bg-white rounded-lg shadow-md border border-gray-100 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-200">
            {stats.map((stat, index) => (
              <BundleStat
                key={index}
                icon={stat.icon}
                value={stat.value}
                label={stat.label}
                color={stat.color}
              />
            ))}
          </div>
        </div>

        {/* My Bundles Section */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">
              {isRTL ? "الحزم المشتراة" : "Purchased Bundles"}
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

          {bundles.length > 0 ? (
            <div className="space-y-6">
              {bundles.map((bundle) => (
                <BundleCard key={bundle.id} bundle={bundle} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow-md border border-gray-100 p-12 text-center">
              <div className="text-gray-500 mb-4">
                <i className="fas fa-layer-group text-6xl"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                {isRTL ? "لا توجد حزم مشتراة" : "No Purchased Bundles"}
              </h3>
              <p className="text-gray-600 mb-6">
                {isRTL ? "ابدأ رحلة التعلم الخاصة بك عن طريق شراء حزمة تعليمية" : "Start your learning journey by purchasing a learning bundle"}
              </p>
              <button 
                onClick={() => router.push(`/${locale}/courses`)}
                className="bg-[#066B87] hover:bg-[#055a73] text-white py-3 px-6 rounded-lg transition-colors"
              >
                {isRTL ? "تصفح الحزم" : "Browse Bundles"}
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
                {isRTL ? "البحث عن حزم" : "Search Bundles"}
              </span>
            </button>
            <button className="flex items-center gap-3 p-4 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors">
              <i className="fas fa-download text-[#D7B13A]"></i>
              <span className="text-gray-700">
                {isRTL ? "تحميل المواد" : "Download Materials"}
              </span>
            </button>
            <button className="flex items-center gap-3 p-4 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors">
              <i className="fas fa-star text-orange-500"></i>
              <span className="text-gray-700">
                {isRTL ? "تقييم الحزم" : "Rate Bundles"}
              </span>
            </button>
            <button className="flex items-center gap-3 p-4 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors">
              <i className="fas fa-share-alt text-blue-500"></i>
              <span className="text-gray-700">
                {isRTL ? "مشاركة" : "Share"}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}