import { getTranslations } from "next-intl/server";
import Link from "next/link";
import ReportsSection from "@/components/ReportsSection";

type Props = {
  params: { locale: string };
};

export default async function DashboardPage({ params: { locale } }: Props) {
  const t = await getTranslations("dashboard");

  return (
    <div className="min-h-screen bg-gray-50 rtl:text-right ltr:text-left">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {t("title")}
          </h1>
          <p className="text-gray-600">{t("subtitle")}</p>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {/* Course Progress Card */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">
                {t("myProgress")}
              </h3>
              <i className="fas fa-chart-line text-blue-600 text-xl"></i>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">{t("completedCourses")}</span>
                <span className="font-semibold">12</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">{t("inProgress")}</span>
                <span className="font-semibold">5</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">{t("certificates")}</span>
                <span className="font-semibold">8</span>
              </div>
            </div>
          </div>

          {/* Quick Actions Card */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">
                {t("quickActions")}
              </h3>
              <i className="fas fa-bolt text-yellow-600 text-xl"></i>
            </div>
            <div className="space-y-3">
              <Link
                href={`/${locale}/my-courses`}
                className="flex items-center text-blue-600 hover:text-blue-800 transition-colors">
                <i className="fas fa-play-circle me-2"></i>
                {t("continueLearning")}
              </Link>
              <Link
                href={`/${locale}/courses`}
                className="flex items-center text-blue-600 hover:text-blue-800 transition-colors">
                <i className="fas fa-search me-2"></i>
                {t("browseCourses")}
              </Link>
              <Link
                href={`/${locale}/profile`}
                className="flex items-center text-blue-600 hover:text-blue-800 transition-colors">
                <i className="fas fa-user me-2"></i>
                {t("editProfile")}
              </Link>
            </div>
          </div>

          {/* Certificate Verification Card */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">
                {t("certificateVerification")}
              </h3>
              <i className="fas fa-certificate text-green-600 text-xl"></i>
            </div>
            <p className="text-gray-600 text-sm mb-4">
              {t("verifyDescription")}
            </p>
            <Link
              href={`/${locale}/cert-verify`}
              className="inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
              <i className="fas fa-check-circle me-2"></i>
              {t("verifyCertificate")}
            </Link>
          </div>
        </div>

        {/* Reports Section */}
        <div className="mb-8">
          <ReportsSection />
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">
            {t("recentActivity")}
          </h3>
          <div className="space-y-4">
            <div className="flex items-center p-3 bg-gray-50 rounded-lg">
              <i className="fas fa-play-circle text-blue-600 text-xl me-3"></i>
              <div className="flex-1">
                <p className="font-medium text-gray-900">
                  {t("completedLesson")}
                </p>
                <p className="text-sm text-gray-600">
                  {t("courseTitle")} - {t("timeAgo")}
                </p>
              </div>
            </div>
            <div className="flex items-center p-3 bg-gray-50 rounded-lg">
              <i className="fas fa-certificate text-green-600 text-xl me-3"></i>
              <div className="flex-1">
                <p className="font-medium text-gray-900">
                  {t("earnedCertificate")}
                </p>
                <p className="text-sm text-gray-600">
                  {t("advancedCourse")} - {t("daysAgo")}
                </p>
              </div>
            </div>
            <div className="flex items-center p-3 bg-gray-50 rounded-lg">
              <i className="fas fa-book text-purple-600 text-xl me-3"></i>
              <div className="flex-1">
                <p className="font-medium text-gray-900">
                  {t("enrolledCourse")}
                </p>
                <p className="text-sm text-gray-600">
                  {t("newCourse")} - {t("weekAgo")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
