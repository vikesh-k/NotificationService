import { IsString, IsNotEmpty, MinLength } from 'class-validator';

export class CreateNotificationDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(3)
  title: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(5)
  message: string;

  @IsString()
  @IsNotEmpty()
  userId: string;
}
