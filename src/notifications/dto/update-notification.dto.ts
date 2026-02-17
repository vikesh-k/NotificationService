import { IsEnum } from 'class-validator';
import { NotificationStatus } from '../interfaces/notification.interface';

export class UpdateNotificationDto {
  @IsEnum(NotificationStatus)
  status: NotificationStatus;
}
