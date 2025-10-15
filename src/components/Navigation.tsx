"use client";

import { useState } from "react";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { useTranslations, useLocale } from "next-intl";
import LanguageSwitcher from "./LanguageSwitcher";
import SearchBox from "./SearchBox";
import UserAvatar from "./UserAvatar";
import NotificationIcon from "./NotificationIcon";
import NotificationModal from "./NotificationModal";
import { useAuth } from "@/contexts/AuthContext";
import { useNotifications } from "@/contexts/NotificationContext";
import { Notification } from "@/types/notifications";

export default function Navigation() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedNotification, setSelectedNotification] = useState<Notification | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const t = useTranslations("navigation");
  const locale = useLocale();
  const isRTL = locale === "ar";
  const { isAuthenticated, loading } = useAuth();
  const { notifications, markAsRead } = useNotifications();

  const handleNotificationClick = (notification: Notification) => {
    setSelectedNotification(notification);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedNotification(null);
  };

  return (
    <nav className="justify-between p-5 items-center flex">
      {/* Menu section - positioned based on RTL/LTR */}
      <div
        className={`flex ${
          isRTL ? "order-1" : "order-2"
        } items-center gap-x-3 ${isRTL ? "flex-row" : "flex-row-reverse"}`}
      >
        <button
          type="button"
          className="text-[#066B87] text-3xl"
          aria-label="open menu"
          onClick={() => setDrawerOpen(true)}
        >
          <i className="fa-solid fa-bars" />
        </button>
        <div className="hidden lg:block">
          <LanguageSwitcher />
        </div>
        {!loading && isAuthenticated && (
          <div className="hidden lg:block">
            <NotificationIcon
              notifications={notifications}
              onNotificationRead={markAsRead}
              onNotificationClick={handleNotificationClick}
            />
          </div>
        )}
        {!loading && (
          isAuthenticated ? (
            <div className="hidden lg:block">
              <UserAvatar />
            </div>
          ) : (
            <>
              <button className="bg-[#D7B13A] px-[20px] py-[10px] hidden lg:block w-[171px] rounded-[20px] text-white font-bold">
                <Link href="/sign-in">{t("login")}</Link>
              </button>
              <button className="bg-[#066B87] px-[20px] py-[10px] hidden lg:block w-[171px] rounded-[20px] text-white font-bold">
                <Link href="/subscribe">{t("subscribe")}</Link>
              </button>
            </>
          )
        )}
      </div>
      {/* Logo section - positioned based on RTL/LTR */}
      <div
        className={`flex gap-x-3 ${
          isRTL ? "order-2" : "order-1"
        } items-center ${isRTL ? "flex-row" : "flex-row-reverse"}`}
      >
        <div className="hidden lg:block w-[230px]">
          <SearchBox />
        </div>
        <Link href="/" className="inline-block">
          <Image
            src="/images/HDTCon.png"
            alt="HDTCON Logo"
            width={200}
            height={40}
            className="w-[200px] h-[40px]"
          />
        </Link>
      </div>
      {/* Mobile Drawer Overlay */}
      {drawerOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/50 z-40"
            onClick={() => setDrawerOpen(false)}
          ></div>
          <aside
            className={`fixed top-0 ${
              isRTL ? "right-0" : "left-0"
            } h-full w-64 bg-white shadow-lg z-50 transform transition-transform duration-300 ${
              drawerOpen
                ? "translate-x-0"
                : isRTL
                ? "translate-x-full"
                : "-translate-x-full"
            } flex flex-col p-6 gap-y-4`}
            dir={isRTL ? "rtl" : "ltr"}
          >
            <button
              type="button"
              className={`${
                isRTL ? "self-end" : "self-start"
              } mb-4 text-2xl text-[#066B87]`}
              aria-label="close menu"
              onClick={() => setDrawerOpen(false)}
            >
              <i className="fa-solid fa-xmark"></i>
            </button>
            <div className="mb-4">
              <LanguageSwitcher />
            </div>
            <div className="mb-4">
              <SearchBox className="w-full" />
            </div>
            <Link
              href="/"
              className="py-2 font-bold text-[#066B87]"
              onClick={() => setDrawerOpen(false)}
            >
              {t("home")}
            </Link>
            <Link
              href="/courses"
              className="py-2 font-bold text-[#066B87]"
              onClick={() => setDrawerOpen(false)}
            >
              {t("courses")}
            </Link>
            <Link
              href="/instructors"
              className="py-2 font-bold text-[#066B87]"
              onClick={() => setDrawerOpen(false)}
            >
              {t("instructors")}
            </Link>
            {!loading && (
              isAuthenticated ? (
                <>
                  <Link
                    href="/dashboard"
                    className="py-2 font-bold text-[#066B87]"
                    onClick={() => setDrawerOpen(false)}
                  >
                    <i className="fas fa-tachometer-alt me-2"></i>
                    {t("dashboard")}
                  </Link>
                </>
              ) : (
                <>
                  <Link
                    href="/sign-in"
                    className="py-2 font-bold text-[#066B87]"
                    onClick={() => setDrawerOpen(false)}
                  >
                    {t("login")}
                  </Link>
                  <Link
                    href="/subscribe"
                    className="py-2 font-bold text-[#066B87]"
                    onClick={() => setDrawerOpen(false)}
                  >
                    {t("subscribe")}
                  </Link>
                </>
              )
            )}
          </aside>
        </>
      )}
      
      {/* Notification Modal */}
      <NotificationModal
        notification={selectedNotification}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onMarkAsRead={markAsRead}
      />
    </nav>
  );
}
