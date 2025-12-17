import { IBaseDto } from "../pi/baseDto";

export interface ChangePasswordBindingModel extends IBaseDto<number> {
  OldPassword: string;
  NewPassword: string;
}
