export enum NotificationStatus {
  UNREAD = 'unread',
  READ = 'read',
  ARCHIVED = 'archived',
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  userId: string;
  status: NotificationStatus;
  createdAt: Date;
  updatedAt: Date;
}
