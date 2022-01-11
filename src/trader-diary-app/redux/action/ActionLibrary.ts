/**
 * Actions of Library container.
 *
 * @author Makhonin I.V.
 */

import { Enums } from 'trader-diary-enums'
import { Models } from 'trader-diary-models'

export const PERFORM_CALL_GET_LIBRARY: string = 'CONTAINER_LIBRARY_PERFORM_CALL_GET_LIBRARY'
export const PERFORM_CALL_GET_LIBRARY_SUCCESS: string = 'CONTAINER_LIBRARY_PERFORM_CALL_GET_LIBRARY_SUCCESS'
export const PERFORM_CALL_GET_LIBRARY_FAILURE: string = 'CONTAINER_LIBRARY_PERFORM_CALL_GET_LIBRARY_FAILURE'

export const PERFORM_CONTAINER_INIT: string = 'CONTAINER_LIBRARY_PERFORM_CONTAINER_INIT'

export type PERFORM_CALL_GET_LIBRARY_PAYLOAD = {}
export const callGetLibrary = (): Models.IAction<PERFORM_CALL_GET_LIBRARY_PAYLOAD> => ({
    type: PERFORM_CALL_GET_LIBRARY,
    payload: {},
})

export type PERFORM_CALL_GET_LIBRARY_SUCCESS_PAYLOAD = { data: Models.ILibraryResponse }
export const callGetLibrarySuccess = (data: Models.ILibraryResponse): Models.IAction<PERFORM_CALL_GET_LIBRARY_SUCCESS_PAYLOAD> => ({
    type: PERFORM_CALL_GET_LIBRARY_SUCCESS,
    payload: {
        data: data,
    },
})

export type PERFORM_CALL_GET_LIBRARY_FAILURE_PAYLOAD = { error: Models.IError }
export const callGetLibraryFailure = (error: Models.IError): Models.IAction<PERFORM_CALL_GET_LIBRARY_FAILURE_PAYLOAD> => ({
    type: PERFORM_CALL_GET_LIBRARY_FAILURE,
    payload: {
        error: error,
    },
})

export type PERFORM_CONTAINER_INIT_PAYLOAD = { /** TYPING */ }
export const performContainerInit = (): Models.IAction<PERFORM_CONTAINER_INIT_PAYLOAD> => ({
    type: PERFORM_CONTAINER_INIT,
    payload: { /** DATA WHILE INITIAL */ },
})
