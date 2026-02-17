import { Injectable, NotFoundException } from '@nestjs/common';
import { Notification, NotificationStatus } from './interfaces/notification.interface';
import { CreateNotificationDto } from './dto/create-notification.dto';
import { UpdateNotificationDto } from './dto/update-notification.dto';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class NotificationsService {
  private notifications: Map<string, Notification> = new Map();

  create(createNotificationDto: CreateNotificationDto): Notification {
    const notification: Notification = {
      id: uuidv4(),
      ...createNotificationDto,
      status: NotificationStatus.UNREAD,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this.notifications.set(notification.id, notification);
    return notification;
  }

  findAll(status?: NotificationStatus): Notification[] {
    const allNotifications = Array.from(this.notifications.values());

    if (status) {
      return allNotifications.filter((notification) => notification.status === status);
    }

    return allNotifications;
  }

  findOne(id: string): Notification {
    const notification = this.notifications.get(id);

    if (!notification) {
      throw new NotFoundException(`Notification with ID ${id} not found`);
    }

    return notification;
  }

  update(id: string, updateNotificationDto: UpdateNotificationDto): Notification {
    const notification = this.findOne(id);

    const updatedNotification: Notification = {
      ...notification,
      status: updateNotificationDto.status,
      updatedAt: new Date(),
    };

    this.notifications.set(id, updatedNotification);
    return updatedNotification;
  }

  remove(id: string): void {
    const notification = this.findOne(id);
    this.notifications.delete(id);
  }

  // Helper method to get statistics
  getStats() {
    const allNotifications = Array.from(this.notifications.values());
    return {
      total: allNotifications.length,
      unread: allNotifications.filter((n) => n.status === NotificationStatus.UNREAD).length,
      read: allNotifications.filter((n) => n.status === NotificationStatus.READ).length,
      archived: allNotifications.filter((n) => n.status === NotificationStatus.ARCHIVED).length,
    };
  }
}
