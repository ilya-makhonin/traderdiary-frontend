/**
 * Actions of Watch container.
 *
 * @author Makhonin I.V.
 */

import { Enums } from 'trader-diary-enums'
import { Models } from 'trader-diary-models'

export const PERFORM_CALL_GET_WATCH: string = 'CONTAINER_WATCH_PERFORM_CALL_GET_WATCH'
export const PERFORM_CALL_GET_WATCH_SUCCESS: string = 'CONTAINER_WATCH_PERFORM_CALL_GET_WATCH_SUCCESS'
export const PERFORM_CALL_GET_WATCH_FAILURE: string = 'CONTAINER_WATCH_PERFORM_CALL_GET_WATCH_FAILURE'

export const PERFORM_CONTAINER_INIT: string = 'CONTAINER_WATCH_PERFORM_CONTAINER_INIT'

export type PERFORM_CALL_GET_WATCH_PAYLOAD = {}
export const callGetWatch = (): Models.IAction<PERFORM_CALL_GET_WATCH_PAYLOAD> => ({
    type: PERFORM_CALL_GET_WATCH,
    payload: {},
})

export type PERFORM_CALL_GET_WATCH_SUCCESS_PAYLOAD = { data: Models.IWatchResponse }
export const callGetWatchSuccess = (data: Models.IWatchResponse): Models.IAction<PERFORM_CALL_GET_WATCH_SUCCESS_PAYLOAD> => ({
    type: PERFORM_CALL_GET_WATCH_SUCCESS,
    payload: {
        data: data,
    },
})

export type PERFORM_CALL_GET_WATCH_FAILURE_PAYLOAD = { error: Models.IError }
export const callGetWatchFailure = (error: Models.IError): Models.IAction<PERFORM_CALL_GET_WATCH_FAILURE_PAYLOAD> => ({
    type: PERFORM_CALL_GET_WATCH_FAILURE,
    payload: {
        error: error,
    },
})

export type PERFORM_CONTAINER_INIT_PAYLOAD = { /** TYPING */ }
export const performContainerInit = (): Models.IAction<PERFORM_CONTAINER_INIT_PAYLOAD> => ({
    type: PERFORM_CONTAINER_INIT,
    payload: { /** DATA WHILE INITIAL */ },
})
