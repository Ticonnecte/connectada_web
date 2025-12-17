import { useCallback, useRef } from 'react';
import { useAppSelector, useAppDispatch } from '../../app/store/hooks';
import { RootState,actions } from '../../app/store/rootReducer';


const TIMER_MILLISECONDS = 400;

interface DebounceFunction {
    nameState: string;
    value: unknown;
    //timerId: NodeJS.Timeout;
    timerId: number
}

export const useUpdateState = (): [(nameState: string, value: unknown, action: any | undefined) => void] => {
    const dispatch = useAppDispatch();
    const debounceFunctions = useRef<{ list: DebounceFunction[] }>({ list: [] }).current;

    const synchronized = useAppSelector((state: RootState) => state.app?.synchronized);

    const updateEntityState = useCallback(
        (nameState: string, value: unknown, _action: any | undefined) => {
            let currentFunc = debounceFunctions.list.find(f => f.nameState === nameState);
            let currentStatus = debounceFunctions.list.length === 0;

            if (currentStatus !== synchronized) {
                dispatch(actions.app.update(currentStatus));
            }

            if (currentFunc) {
                clearTimeout(currentFunc.timerId);
                debounceFunctions.list = debounceFunctions.list.filter(f => f.nameState !== nameState);
            }

            const timerId = setTimeout(() => {
              //  dispatch(action.updateEntityState(nameState, value));
                clearTimeout(timerId);
                debounceFunctions.list = debounceFunctions.list.filter(f => f.nameState !== nameState);
                dispatch(actions.app.update(debounceFunctions.list.length === 0));
            }, TIMER_MILLISECONDS);

            debounceFunctions.list.push({ nameState, value, timerId });
        },
        [debounceFunctions, dispatch, synchronized]
    );

    return [updateEntityState];
};