import { NotificationBaseDto } from "./notificationBaseDto";

export interface NotificationUnicastDto extends NotificationBaseDto {
  usuarioId: number | undefined;
  usuarioNome?: string;
  subTitle?: string;
  body: string;
}
