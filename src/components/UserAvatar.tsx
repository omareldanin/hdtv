"use client";

import { useState, useRef, useEffect } from "react";
import { useTranslations, useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "next/navigation";

export default function UserAvatar() {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { user, logout } = useAuth();
  const t = useTranslations("navigation");
  const locale = useLocale();
  const isRTL = locale === "ar";
  const router = useRouter();

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleLogout = () => {
    logout();
    setDropdownOpen(false);
    router.push(`/${locale}`);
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
    return "User";
  };

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Avatar Button */}
      <button
        onClick={() => setDropdownOpen(!dropdownOpen)}
        className="flex items-center gap-2 p-2 rounded-full hover:bg-gray-100 transition-colors">
        <div className="w-10 h-10 bg-[#066B87] text-white rounded-full flex items-center justify-center font-semibold text-sm">
          {getInitials()}
        </div>
        <span className="hidden lg:block text-[#066B87] font-medium max-w-[120px] truncate">
          {getDisplayName()}
        </span>
        <i
          className={`fas fa-chevron-down text-[#066B87] text-xs transition-transform ${
            dropdownOpen ? "rotate-180" : ""
          }`}></i>
      </button>

      {/* Dropdown Menu */}
      {dropdownOpen && (
        <div
          className={`absolute top-full mt-2 w-64 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50 ${
            isRTL ? "right-0" : "left-0"
          }`}
          dir={isRTL ? "rtl" : "ltr"}>
          {/* User Info Section */}
          <div className="px-4 py-3 border-b border-gray-100">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-[#066B87] text-white rounded-full flex items-center justify-center font-semibold">
                {getInitials()}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">
                  {getDisplayName()}
                </p>
                <p className="text-sm text-gray-500 truncate">{user?.email}</p>
              </div>
            </div>
          </div>

          {/* Menu Items */}
          <div className="py-1">
            <Link
              href="/profile"
              className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
              onClick={() => setDropdownOpen(false)}>
              <i className="fas fa-user w-4 text-[#066B87]"></i>
              {isRTL ? "الملف الشخصي" : "Profile"}
            </Link>

            <Link
              href="/dashboard"
              className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
              onClick={() => setDropdownOpen(false)}>
              <i className="fas fa-tachometer-alt w-4 text-[#066B87]"></i>
              {isRTL ? "لوحة التحكم" : "Dashboard"}
            </Link>

            <Link
              href="/my-courses"
              className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
              onClick={() => setDropdownOpen(false)}>
              <i className="fas fa-book w-4 text-[#066B87]"></i>
              {isRTL ? "دوراتي" : "My Courses"}
            </Link>

            <Link
              href="/my-bundles"
              className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
              onClick={() => setDropdownOpen(false)}>
              <i className="fas fa-layer-group w-4 text-[#066B87]"></i>
              {isRTL ? "حزم التعلم" : "My Bundles"}
            </Link>

            <Link
              href="/my-settings"
              className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
              onClick={() => setDropdownOpen(false)}>
              <i className="fas fa-cog w-4 text-[#066B87]"></i>
              {t("userMenu.settings")}
            </Link>

            {/* Divider */}
            <div className="border-t border-gray-100 my-1"></div>

            {/* Logout */}
            <button
              onClick={handleLogout}
              className="flex items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors w-full text-left">
              <i className="fas fa-sign-out-alt w-4"></i>
              {isRTL ? "تسجيل الخروج" : "Logout"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
