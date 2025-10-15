"use client";

import { useEffect } from "react";
import { useTranslations, useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Notification, NotificationType } from "@/types/notifications";

interface NotificationModalProps {
  notification: Notification | null;
  isOpen: boolean;
  onClose: () => void;
  onMarkAsRead?: (notificationId: string) => void;
}

export default function NotificationModal({
  notification,
  isOpen,
  onClose,
  onMarkAsRead
}: NotificationModalProps) {
  const t = useTranslations("notifications");
  const locale = useLocale();
  const isRTL = locale === "ar";

  // Close modal on escape key
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  if (!isOpen || !notification) {
    return null;
  }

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
      course_enrolled: "text-blue-500 bg-blue-100",
      course_completed: "text-green-500 bg-green-100",
      assignment_due: "text-orange-500 bg-orange-100",
      payment_success: "text-green-500 bg-green-100",
      payment_failed: "text-red-500 bg-red-100",
      system_maintenance: "text-gray-500 bg-gray-100",
      new_course_available: "text-purple-500 bg-purple-100",
      discount_offer: "text-yellow-600 bg-yellow-100",
      general: "text-blue-500 bg-blue-100"
    };
    return colorMap[type] || "text-blue-500 bg-blue-100";
  };

  const formatDateTime = (date: Date) => {
    return new Intl.DateTimeFormat(locale, {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  const handleMarkAsRead = () => {
    if (!notification.isRead && onMarkAsRead) {
      onMarkAsRead(notification.id);
    }
  };

  const getPriorityBadge = () => {
    if (notification.priority === 'urgent') {
      return (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
          <i className="fas fa-exclamation-circle mr-1"></i>
          {isRTL ? "عاجل" : "Urgent"}
        </span>
      );
    }
    if (notification.priority === 'high') {
      return (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-orange-100 text-orange-800">
          <i className="fas fa-exclamation-triangle mr-1"></i>
          {isRTL ? "مهم" : "High Priority"}
        </span>
      );
    }
    return null;
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
        onClick={onClose}
      ></div>

      {/* Modal */}
      <div className="flex min-h-full items-center justify-center p-4">
        <div 
          className="relative bg-white rounded-lg shadow-xl max-w-lg w-full mx-auto"
          dir={isRTL ? "rtl" : "ltr"}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${getNotificationColor(notification.type)}`}>
                <i className={`${getNotificationIcon(notification.type)} text-lg`}></i>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  {notification.title}
                </h3>
                <p className="text-sm text-gray-500">
                  {formatDateTime(notification.createdAt)}
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <i className="fas fa-times text-gray-500"></i>
            </button>
          </div>

          {/* Content */}
          <div className="p-6">
            {/* Priority Badge */}
            {getPriorityBadge() && (
              <div className="mb-4">
                {getPriorityBadge()}
              </div>
            )}

            {/* Message */}
            <div className="text-gray-700 leading-relaxed mb-4">
              {notification.message}
            </div>

            {/* Metadata */}
            {notification.metadata && (
              <div className="bg-gray-50 rounded-lg p-4 mb-4">
                <h4 className="text-sm font-medium text-gray-900 mb-2">
                  {isRTL ? "تفاصيل إضافية" : "Additional Details"}
                </h4>
                <div className="space-y-1 text-sm text-gray-600">
                  {Object.entries(notification.metadata).map(([key, value]) => (
                    <div key={key} className="flex justify-between">
                      <span className="font-medium">{key}:</span>
                      <span>{String(value)}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Expiration Notice */}
            {notification.expiresAt && new Date(notification.expiresAt) > new Date() && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mb-4">
                <div className="flex items-center gap-2 text-yellow-800">
                  <i className="fas fa-clock text-sm"></i>
                  <span className="text-sm">
                    {isRTL 
                      ? `تنتهي صلاحية هذا الإشعار في ${formatDateTime(notification.expiresAt)}`
                      : `This notification expires on ${formatDateTime(notification.expiresAt)}`
                    }
                  </span>
                </div>
              </div>
            )}

            {/* Read Status */}
            {!notification.isRead && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-blue-800">
                    <i className="fas fa-envelope text-sm"></i>
                    <span className="text-sm">
                      {isRTL ? "إشعار غير مقروء" : "Unread notification"}
                    </span>
                  </div>
                  <button
                    onClick={handleMarkAsRead}
                    className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                  >
                    {isRTL ? "تحديد كمقروء" : "Mark as read"}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-200">
            <button
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
            >
              {isRTL ? "إغلاق" : "Close"}
            </button>
            {notification.actionUrl && (
              <Link
                href={notification.actionUrl}
                onClick={onClose}
                className="px-4 py-2 text-sm font-medium text-white bg-[#066B87] hover:bg-[#044d61] rounded-lg transition-colors"
              >
                {isRTL ? "عرض التفاصيل" : "View Details"}
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}