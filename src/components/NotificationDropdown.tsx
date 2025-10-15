"use client";

import { useTranslations } from "next-intl";
import { Notification, NotificationType } from "@/types/notifications";

interface NotificationDropdownProps {
  notifications: Notification[];
  onClose: () => void;
  onNotificationRead: (notificationId: string) => void;
  onNotificationClick: (notification: Notification) => void;
  isRTL: boolean;
}

export default function NotificationDropdown({
  notifications,
  onClose,
  onNotificationRead,
  onNotificationClick,
  isRTL
}: NotificationDropdownProps) {
  const t = useTranslations("notifications");

  const getNotificationIcon = (type: NotificationType) => {
    const iconMap: Record<NotificationType, string> = {
      course_enrolled: "fas fa-book-open",
      course_completed: "fas fa-graduation-cap",
      assignment_due: "fas fa-clock",
      payment_success: "fas fa-check-circle",
      payment_failed: "fas fa-exclamation-triangle",
      system_maintenance: "fas fa-tools",
      new_course_available: "fas fa-plus-circle",
      discount_offer: "fas fa-tag",
      general: "fas fa-info-circle"
    };
    return iconMap[type] || "fas fa-bell";
  };

  const getNotificationColor = (type: NotificationType) => {
    const colorMap: Record<NotificationType, string> = {
      course_enrolled: "text-blue-500",
      course_completed: "text-green-500",
      assignment_due: "text-orange-500",
      payment_success: "text-green-500",
      payment_failed: "text-red-500",
      system_maintenance: "text-gray-500",
      new_course_available: "text-purple-500",
      discount_offer: "text-yellow-500",
      general: "text-blue-500"
    };
    return colorMap[type] || "text-blue-500";
  };

  const formatTimeAgo = (date: Date) => {
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 1) {
      return isRTL ? "الآن" : "Now";
    } else if (diffInMinutes < 60) {
      return isRTL ? `منذ ${diffInMinutes} دقيقة` : `${diffInMinutes}m ago`;
    } else if (diffInMinutes < 1440) {
      const hours = Math.floor(diffInMinutes / 60);
      return isRTL ? `منذ ${hours} ساعة` : `${hours}h ago`;
    } else {
      const days = Math.floor(diffInMinutes / 1440);
      return isRTL ? `منذ ${days} يوم` : `${days}d ago`;
    }
  };

  const handleNotificationClick = (notification: Notification) => {
    if (!notification.isRead) {
      onNotificationRead(notification.id);
    }
    onNotificationClick(notification);
    onClose();
  };

  const markAllAsRead = () => {
    notifications.filter(n => !n.isRead).forEach(n => onNotificationRead(n.id));
  };

  // Sort notifications: unread first, then by creation date
  const sortedNotifications = [...notifications].sort((a, b) => {
    if (a.isRead !== b.isRead) {
      return a.isRead ? 1 : -1;
    }
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });

  return (
    <div 
      className={`absolute top-full mt-2 w-80 bg-white rounded-lg shadow-lg border border-gray-200 z-50 ${
        isRTL ? 'right-0' : 'left-0'
      }`}
      dir={isRTL ? "rtl" : "ltr"}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-100">
        <h3 className="text-lg font-semibold text-gray-900">
          {isRTL ? "الإشعارات" : "Notifications"}
        </h3>
        {notifications.filter(n => !n.isRead).length > 0 && (
          <button
            onClick={markAllAsRead}
            className="text-sm text-[#066B87] hover:text-[#044d61] font-medium"
          >
            {isRTL ? "تحديد الكل كمقروء" : "Mark all read"}
          </button>
        )}
      </div>

      {/* Notifications List */}
      <div className="max-h-96 overflow-y-auto">
        {sortedNotifications.length === 0 ? (
          <div className="p-6 text-center text-gray-500">
            <i className="fas fa-bell-slash text-3xl mb-2"></i>
            <p>{isRTL ? "لا توجد إشعارات" : "No notifications"}</p>
          </div>
        ) : (
          <div className="py-2">
            {sortedNotifications.map((notification) => (
              <div
                key={notification.id}
                onClick={() => handleNotificationClick(notification)}
                className={`flex items-start gap-3 p-3 hover:bg-gray-50 cursor-pointer transition-colors border-b border-gray-50 last:border-b-0 ${
                  !notification.isRead ? 'bg-blue-50' : ''
                }`}
              >
                {/* Icon */}
                <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                  !notification.isRead ? 'bg-blue-100' : 'bg-gray-100'
                }`}>
                  <i className={`${getNotificationIcon(notification.type)} ${getNotificationColor(notification.type)} text-sm`}></i>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className={`text-sm font-medium truncate ${
                      !notification.isRead ? 'text-gray-900' : 'text-gray-700'
                    }`}>
                      {notification.title}
                    </h4>
                    {!notification.isRead && (
                      <div className="flex-shrink-0 w-2 h-2 bg-blue-500 rounded-full mt-1"></div>
                    )}
                  </div>
                  <p className="text-xs text-gray-600 mt-1 line-clamp-2">
                    {notification.message}
                  </p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-xs text-gray-500">
                      {formatTimeAgo(notification.createdAt)}
                    </span>
                    {notification.priority === 'urgent' && (
                      <span className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded-full">
                        {isRTL ? "عاجل" : "Urgent"}
                      </span>
                    )}
                    {notification.priority === 'high' && (
                      <span className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded-full">
                        {isRTL ? "مهم" : "High"}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      {sortedNotifications.length > 0 && (
        <div className="p-3 border-t border-gray-100 text-center">
          <button
            onClick={onClose}
            className="text-sm text-[#066B87] hover:text-[#044d61] font-medium"
          >
            {isRTL ? "عرض جميع الإشعارات" : "View all notifications"}
          </button>
        </div>
      )}
    </div>
  );
}