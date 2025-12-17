import { getPiActions, getInitialState } from "../../app/store/baseActions";
import {
  createEntitySlice,
  customAsyncAction,
} from "../../app/store/baseSlice";
import { NotificationBaseDto } from "../../model/notification/notificationBaseDto";
import { NotificationBroadcastDto } from "../../model/notification/notificationBroadcastDto";
import { CustomEndpoint } from "../../model/pi/baseDto";

const controllerName = "Notificacao";

const piActions = getPiActions<
  NotificationBaseDto,
  NotificationBroadcastDto,
  NotificationBroadcastDto,
  NotificationBroadcastDto
>(controllerName);

const customEndPoints: CustomEndpoint[] = [
  {
    name: "send",
    path: "Send",
    method: "post",
    type: "string",
  },
];

const send = customAsyncAction<{ id: number }, string>(
  controllerName,
  customEndPoints[0]
);

const initialState = getInitialState<
  NotificationBaseDto,
  NotificationBroadcastDto,
  NotificationBroadcastDto,
  NotificationBroadcastDto
>(customEndPoints);

const slice = createEntitySlice<
  NotificationBaseDto,
  NotificationBroadcastDto,
  NotificationBroadcastDto,
  NotificationBroadcastDto
>(controllerName, customEndPoints, piActions, initialState);

const reducer = slice.reducer;
const actions = {
  ...slice.actions,
  ...piActions,
  send,
};

export { actions, reducer };
