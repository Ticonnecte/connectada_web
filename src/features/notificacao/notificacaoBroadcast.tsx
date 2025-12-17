import { getPiActions, getInitialState } from "../../app/store/baseActions";
import { createEntitySlice } from "../../app/store/baseSlice";
import { NotificationBroadcastDto } from "../../model/notification/notificationBroadcastDto";

const controllerName = "NotificacaoBroadcast";

const piActions = getPiActions<
  NotificationBroadcastDto,
  NotificationBroadcastDto,
  NotificationBroadcastDto,
  NotificationBroadcastDto
>(controllerName);

const initialState = getInitialState<
  NotificationBroadcastDto,
  NotificationBroadcastDto,
  NotificationBroadcastDto,
  NotificationBroadcastDto
>([]);
const slice = createEntitySlice<
  NotificationBroadcastDto,
  NotificationBroadcastDto,
  NotificationBroadcastDto,
  NotificationBroadcastDto
>(controllerName, [], piActions, initialState);

const reducer = slice.reducer;
const actions = {
  ...slice.actions,
  ...piActions,
};

export { actions, reducer };
