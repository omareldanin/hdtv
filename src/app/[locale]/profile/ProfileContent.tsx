"use client";

import { useTranslations, useLocale } from "next-intl";
import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

interface StatCardProps {
  icon: string;
  title: string;
  value: number;
  color: string;
}

function StatCard({ icon, title, value, color }: StatCardProps) {
  return (
    <div className="bg-white rounded-lg p-6 shadow-md border border-gray-100">
      <div className="flex flex-col items-center text-center gap-4">
        <div
          className={`w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl`}
          style={{ backgroundColor: color }}>
          <i className={icon}></i>
        </div>
        <div>
          <div className="text-3xl font-bold text-gray-800 mb-1">{value}</div>
          <div className="text-sm text-gray-600">{title}</div>
        </div>
      </div>
    </div>
  );
}

function ProgressCircle({ percentage }: { percentage: number }) {
  const locale = useLocale();
  const isRTL = locale === "ar";

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative w-32 h-32">
        <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 36 36">
          <path
            className="text-gray-200"
            d="M18 2.0845
              a 15.9155 15.9155 0 0 1 0 31.831
              a 15.9155 15.9155 0 0 1 0 -31.831"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path
            className="text-green-500"
            strokeDasharray={`${percentage}, 100`}
            d="M18 2.0845
              a 15.9155 15.9155 0 0 1 0 31.831
              a 15.9155 15.9155 0 0 1 0 -31.831"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-2xl font-bold text-gray-800">
            {percentage}%
          </span>
        </div>
      </div>
      <div className="text-sm text-gray-600 text-center">
        {isRTL ? "الإشارة التالية:" : "Next Signal:"}
        <br />
        <span className="text-green-600 font-medium">
          {isRTL ? "غير محدد" : "Not Specified"}
        </span>
      </div>
    </div>
  );
}

function ChartSection() {
  const locale = useLocale();
  const isRTL = locale === "ar";

  return (
    <div className="bg-white rounded-lg p-6 shadow-md border border-gray-100">
      <h3 className="text-lg font-bold text-gray-800 mb-6">
        {isRTL ? "إحصائيات التعلم" : "Learning Statistics"}
      </h3>
      <div className="h-64 flex items-center justify-center border-2 border-dashed border-gray-200 rounded-lg">
        <div className="text-center text-gray-500">
          <i className="fas fa-chart-line text-4xl mb-4"></i>
          <p>{isRTL ? "لا توجد بيانات للعرض" : "No data to display"}</p>
          <p className="text-sm mt-2">{isRTL ? "أغسطس 2025" : "August 2025"}</p>
        </div>
      </div>
    </div>
  );
}

function AdsPanel() {
  const locale = useLocale();
  const isRTL = locale === "ar";

  return (
    <div className="bg-white rounded-lg p-6 shadow-md border border-gray-100">
      <h3 className="text-lg font-bold text-gray-800 mb-6">
        {isRTL ? "لوحة الإعلانات" : "Ads Panel"}
      </h3>
      <div className="h-64 flex items-center justify-center border-2 border-dashed border-gray-200 rounded-lg">
        <div className="text-center text-gray-500">
          <i className="fas fa-bullhorn text-4xl mb-4"></i>
          <p>
            {isRTL ? "لا توجد إعلانات حالياً" : "No ads currently available"}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function ProfileContent() {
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

  const getDisplayName = () => {
    if (user?.first_name && user?.last_name) {
      return `${user.first_name} ${user.last_name}`;
    }
    if (user?.first_name) {
      return user.first_name;
    }
    if (user?.email) {
      return user.email;
    }
    return isRTL ? "المستخدم" : "User";
  };

  const getInitials = () => {
    if (user?.first_name && user?.last_name) {
      return `${user.first_name[0]}${user.last_name[0]}`.toUpperCase();
    }
    if (user?.first_name) {
      return user.first_name[0].toUpperCase();
    }
    if (user?.email) {
      return user.email[0].toUpperCase();
    }
    return "U";
  };

  const stats = [
    {
      icon: "fas fa-calendar-check",
      title: isRTL ? "استشارات الأعمال" : "Business Consultations",
      value: 0,
      color: "#E91E63",
    },
    {
      icon: "fas fa-comments",
      title: isRTL ? "تعليقات" : "Comments",
      value: 0,
      color: "#2196F3",
    },
    {
      icon: "fas fa-envelope",
      title: isRTL ? "رسائل الدعم" : "Support Messages",
      value: 0,
      color: "#F44336",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="bg-white rounded-lg p-6 mb-6 shadow-md border border-gray-100">
          <div className="flex flex-col md:flex-row items-center gap-6">
            {/* User Avatar and Info */}
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 bg-[#066B87] text-white rounded-full flex items-center justify-center font-bold text-2xl">
                {getInitials()}
              </div>
              <div className="text-center md:text-left">
                <h1 className="text-2xl font-bold text-gray-800 mb-1">
                  {getDisplayName()}
                </h1>
                <p className="text-sm text-gray-600">
                  {isRTL ? "نريده حقاً جديداً" : "Wants it really new"}
                </p>
              </div>
            </div>

            {/* Progress Circle */}
            <div className="flex-1 flex justify-center md:justify-end">
              <ProgressCircle percentage={0} />
            </div>

            {/* Account Balance */}
            <div className="bg-gray-50 rounded-lg p-4 text-center min-w-[140px]">
              <div className="flex items-center justify-center gap-2 mb-2">
                <div className="w-8 h-8 bg-[#066B87] rounded flex items-center justify-center">
                  <i className="fas fa-dollar-sign text-white text-sm"></i>
                </div>
              </div>
              <div className="text-2xl font-bold text-gray-800 mb-1">0</div>
              <div className="text-sm text-gray-600">
                {isRTL ? "رصيد الحساب" : "Account Balance"}
              </div>
            </div>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          {stats.map((stat, index) => (
            <StatCard
              key={index}
              icon={stat.icon}
              title={stat.title}
              value={stat.value}
              color={stat.color}
            />
          ))}
        </div>

        {/* Chart and Ads Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ChartSection />
          <AdsPanel />
        </div>
      </div>
    </div>
  );
}
