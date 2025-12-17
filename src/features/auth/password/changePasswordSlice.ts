import { getPiActions, getInitialState } from "../../../app/store/baseActions";
import {
  createEntitySlice,
  customAsyncAction,
} from "../../../app/store/baseSlice";
import { ChangePasswordBindingModel } from "../../../model/account/changePasswordDto";
import { CustomEndpoint } from "../../../model/pi/baseDto";

const controllerName = "Account";

const customEndPoints: CustomEndpoint[] = [
  {
    name: "changePassword",
    path: "ChangePassword",
    method: "post",
    type: "object",
  },
];

const changePassword = customAsyncAction<ChangePasswordBindingModel, undefined>(
  controllerName,
  customEndPoints[0]
);

const piActions = getPiActions<
  ChangePasswordBindingModel,
  ChangePasswordBindingModel,
  ChangePasswordBindingModel,
  ChangePasswordBindingModel
>(controllerName);

const initialState = getInitialState<
  ChangePasswordBindingModel,
  ChangePasswordBindingModel,
  ChangePasswordBindingModel,
  ChangePasswordBindingModel
>([]);

const slice = createEntitySlice<
  ChangePasswordBindingModel,
  ChangePasswordBindingModel,
  ChangePasswordBindingModel,
  ChangePasswordBindingModel
>(controllerName, [], piActions, initialState);

const reducer = slice.reducer;
const actions = { ...slice.actions, ...piActions, changePassword };

export { actions, reducer };
