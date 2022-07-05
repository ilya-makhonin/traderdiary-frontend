/**
 * Actions of Note container.
 *
 * @author Makhonin I.V.
 */

import { Enums } from 'trader-diary-enums'
import { Models } from 'trader-diary-models'

export const PERFORM_CALL_GET_NOTE: string = 'CONTAINER_NOTE_PERFORM_CALL_GET_NOTE'
export const PERFORM_CALL_GET_NOTE_SUCCESS: string = 'CONTAINER_NOTE_PERFORM_CALL_GET_NOTE_SUCCESS'
export const PERFORM_CALL_GET_NOTE_FAILURE: string = 'CONTAINER_NOTE_PERFORM_CALL_GET_NOTE_FAILURE'

export const PERFORM_INPUT_NEW_ROW_DATA: string = 'CONTAINER_NOTE_PERFORM_INPUT_NEW_ROW_DATA'

export const PERFORM_CONTAINER_INIT: string = 'CONTAINER_NOTE_PERFORM_CONTAINER_INIT'

export type PERFORM_CALL_GET_NOTE_PAYLOAD = {}
export const callGetNote = (): Models.IAction<PERFORM_CALL_GET_NOTE_PAYLOAD> => ({
    type: PERFORM_CALL_GET_NOTE,
    payload: {},
})

export type PERFORM_CALL_GET_NOTE_SUCCESS_PAYLOAD = { data: Models.INoteResponse }
export const callGetNoteSuccess = (data: Models.INoteResponse): Models.IAction<PERFORM_CALL_GET_NOTE_SUCCESS_PAYLOAD> => ({
    type: PERFORM_CALL_GET_NOTE_SUCCESS,
    payload: {
        data: data,
    },
})

export type PERFORM_CALL_GET_NOTE_FAILURE_PAYLOAD = { error: Models.IError }
export const callGetNoteFailure = (error: Models.IError): Models.IAction<PERFORM_CALL_GET_NOTE_FAILURE_PAYLOAD> => ({
    type: PERFORM_CALL_GET_NOTE_FAILURE,
    payload: {
        error: error,
    },
})

export type PERFORM_INPUT_NEW_ROW_DATA_PAYLOAD = { data: Models.IRowNoteData }
export const performInputNewRowData = (data: Models.IRowNoteData): Models.IAction<PERFORM_INPUT_NEW_ROW_DATA_PAYLOAD> => ({
    type: PERFORM_INPUT_NEW_ROW_DATA,
    payload: {
        data: data,
    },
})

export type PERFORM_CONTAINER_INIT_PAYLOAD = { /** TYPING */ }
export const performContainerInit = (): Models.IAction<PERFORM_CONTAINER_INIT_PAYLOAD> => ({
    type: PERFORM_CONTAINER_INIT,
    payload: { /** DATA WHILE INITIAL */ },
})
