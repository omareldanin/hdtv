export type NotificationType = 
  | 'course_enrolled'
  | 'course_completed'
  | 'assignment_due'
  | 'payment_success'
  | 'payment_failed'
  | 'system_maintenance'
  | 'new_course_available'
  | 'discount_offer'
  | 'general';

export type NotificationPriority = 'low' | 'medium' | 'high' | 'urgent';

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  priority: NotificationPriority;
  isRead: boolean;
  createdAt: Date;
  expiresAt?: Date;
  actionUrl?: string;
  metadata?: Record<string, any>;
}

export interface NotificationModalData {
  notification: Notification;
  isOpen: boolean;
}