"use client";

import { useState, useRef, useEffect } from "react";
import { useLocale } from "next-intl";
import { Notification } from "@/types/notifications";
import NotificationDropdown from "./NotificationDropdown";

interface NotificationIconProps {
  notifications: Notification[];
  onNotificationRead: (notificationId: string) => void;
  onNotificationClick: (notification: Notification) => void;
}

export default function NotificationIcon({ 
  notifications, 
  onNotificationRead, 
  onNotificationClick 
}: NotificationIconProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const locale = useLocale();
  const isRTL = locale === "ar";

  // Count unread notifications
  const unreadCount = notifications.filter(n => !n.isRead).length;

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleIconClick = () => {
    setDropdownOpen(!dropdownOpen);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Notification Icon Button */}
      <button
        onClick={handleIconClick}
        className="relative p-2 rounded-full hover:bg-gray-100 transition-colors text-[#066B87]"
        aria-label={isRTL ? "الإشعارات" : "Notifications"}
      >
        <i className="fas fa-bell text-xl"></i>
        
        {/* Notification Badge */}
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full min-w-[20px] h-5 flex items-center justify-center px-1 font-semibold">
            {unreadCount > 99 ? "99+" : unreadCount}
          </span>
        )}
      </button>

      {/* Notification Dropdown */}
      {dropdownOpen && (
        <NotificationDropdown
          notifications={notifications}
          onClose={() => setDropdownOpen(false)}
          onNotificationRead={onNotificationRead}
          onNotificationClick={onNotificationClick}
          isRTL={isRTL}
        />
      )}
    </div>
  );
}