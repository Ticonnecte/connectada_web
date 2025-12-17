import { getPiActions, getInitialState } from "../../app/store/baseActions";
import { createEntitySlice } from "../../app/store/baseSlice";

import { NotificationUnicastDto } from "../../model/notification/notificationUnicastDto";

const controllerName = "NotificacaoUnicast";

const piActions = getPiActions<
  NotificationUnicastDto,
  NotificationUnicastDto,
  NotificationUnicastDto,
  NotificationUnicastDto
>(controllerName);

const initialState = getInitialState<
  NotificationUnicastDto,
  NotificationUnicastDto,
  NotificationUnicastDto,
  NotificationUnicastDto
>([]);
const slice = createEntitySlice<
  NotificationUnicastDto,
  NotificationUnicastDto,
  NotificationUnicastDto,
  NotificationUnicastDto
>(controllerName, [], piActions, initialState);

const reducer = slice.reducer;
const actions = {
  ...slice.actions,
  ...piActions,
};

export { actions, reducer };
