import { NotificationBaseDto } from "./notificationBaseDto";

export interface NotificationBroadcastDto extends NotificationBaseDto {
  subTitle?: string;
  body: string;
}
