"use client";

import { createContext, useContext, useState, useCallback, ReactNode } from "react";
import { Notification } from "@/types/notifications";

interface NotificationContextType {
  notifications: Notification[];
  addNotification: (notification: Omit<Notification, 'id' | 'createdAt'>) => void;
  markAsRead: (notificationId: string) => void;
  markAllAsRead: () => void;
  removeNotification: (notificationId: string) => void;
  clearAllNotifications: () => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export function useNotifications() {
  const context = useContext(NotificationContext);
  if (context === undefined) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
}

interface NotificationProviderProps {
  children: ReactNode;
}

export function NotificationProvider({ children }: NotificationProviderProps) {
  // Mock initial notifications for demonstration
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: "1",
      type: "course_enrolled",
      title: "Course Enrollment Successful",
      message: "You have successfully enrolled in 'Advanced React Development'. Start learning now!",
      priority: "medium",
      isRead: false,
      createdAt: new Date(Date.now() - 5 * 60 * 1000), // 5 minutes ago
      actionUrl: "/my-courses"
    },
    {
      id: "2",
      type: "assignment_due",
      title: "Assignment Due Soon",
      message: "Your assignment for 'JavaScript Fundamentals' is due in 2 days. Don't forget to submit!",
      priority: "high",
      isRead: false,
      createdAt: new Date(Date.now() - 30 * 60 * 1000), // 30 minutes ago
      expiresAt: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 days from now
      actionUrl: "/my-courses/javascript-fundamentals"
    },
    {
      id: "3",
      type: "payment_success",
      title: "Payment Confirmed",
      message: "Your payment of $99.00 for the Web Development Bundle has been processed successfully.",
      priority: "medium",
      isRead: true,
      createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
      metadata: {
        amount: "$99.00",
        bundle: "Web Development Bundle",
        transactionId: "TXN-12345"
      }
    },
    {
      id: "4",
      type: "discount_offer",
      title: "Special Discount Available!",
      message: "Get 30% off on all courses this weekend. Limited time offer!",
      priority: "low",
      isRead: false,
      createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
      expiresAt: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days from now
      actionUrl: "/courses"
    }
  ]);

  const addNotification = useCallback((notification: Omit<Notification, 'id' | 'createdAt'>) => {
    const newNotification: Notification = {
      ...notification,
      id: Date.now().toString(),
      createdAt: new Date()
    };
    setNotifications(prev => [newNotification, ...prev]);
  }, []);

  const markAsRead = useCallback((notificationId: string) => {
    setNotifications(prev => 
      prev.map(notification => 
        notification.id === notificationId 
          ? { ...notification, isRead: true }
          : notification
      )
    );
  }, []);

  const markAllAsRead = useCallback(() => {
    setNotifications(prev => 
      prev.map(notification => ({ ...notification, isRead: true }))
    );
  }, []);

  const removeNotification = useCallback((notificationId: string) => {
    setNotifications(prev => 
      prev.filter(notification => notification.id !== notificationId)
    );
  }, []);

  const clearAllNotifications = useCallback(() => {
    setNotifications([]);
  }, []);

  const value: NotificationContextType = {
    notifications,
    addNotification,
    markAsRead,
    markAllAsRead,
    removeNotification,
    clearAllNotifications
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
}