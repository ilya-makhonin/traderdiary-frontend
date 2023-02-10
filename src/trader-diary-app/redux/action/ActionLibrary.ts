/**
 * Actions of Library container.
 *
 * @author Makhonin I.V.
 */

import { Enums } from 'trader-diary-enums'
import { Models } from 'trader-diary-models'
import { Service } from 'trader-diary-service'

export const PERFORM_INPUT_LIBRARY_ROW: string = 'CONTAINER_LIBRARY_PERFORM_INPUT_LIBRARY_ROW'

export const PERFORM_LIBRARY_TOTAL_DATA: string = 'CONTAINER_NOTE_PERFORM_LIBRARY_TOTAL_DATA'
export const PERFORM_LIBRARY_TOTAL_DATA_RESET: string = 'CONTAINER_NOTE_PERFORM_LIBRARY_TOTAL_DATA_RESET'
export const PERFORM_LIBRARY_TOTAL_DATA_CREATE: string = 'CONTAINER_NOTE_PERFORM_LIBRARY_TOTAL_DATA_CREATE'
export const PERFORM_LIBRARY_TOTAL_DATA_UPDATE: string = 'CONTAINER_NOTE_PERFORM_LIBRARY_TOTAL_DATA_UPDATE'
export const PERFORM_LIBRARY_TOTAL_DATA_DELETE: string = 'CONTAINER_NOTE_PERFORM_LIBRARY_TOTAL_DATA_DELETE'

export const PERFORM_CALL_GET_LIBRARY_LIST: string = 'CONTAINER_LIBRARY_PERFORM_CALL_GET_LIBRARY_LIST'
export const PERFORM_CALL_GET_LIBRARY_LIST_SUCCESS: string = 'CONTAINER_LIBRARY_PERFORM_CALL_GET_LIBRARY_LIST_SUCCESS'
export const PERFORM_CALL_GET_LIBRARY_LIST_FAILURE: string = 'CONTAINER_LIBRARY_PERFORM_CALL_GET_LIBRARY_LIST_FAILURE'

export const PERFORM_CALL_POST_BOOK_CREATE: string = 'CONTAINER_LIBRARY_PERFORM_CALL_POST_BOOK_CREATE'
export const PERFORM_CALL_POST_BOOK_CREATE_SUCCESS: string = 'CONTAINER_LIBRARY_PERFORM_CALL_POST_BOOK_CREATE_SUCCESS'
export const PERFORM_CALL_POST_BOOK_CREATE_FAILURE: string = 'CONTAINER_LIBRARY_PERFORM_CALL_POST_BOOK_CREATE_FAILURE'

export const PERFORM_CALL_GET_BOOK_ITEM: string = 'CONTAINER_LIBRARY_PERFORM_CALL_GET_BOOK_ITEM'
export const PERFORM_CALL_GET_BOOK_ITEM_SUCCESS: string = 'CONTAINER_LIBRARY_PERFORM_CALL_GET_BOOK_ITEM_SUCCESS'
export const PERFORM_CALL_GET_BOOK_ITEM_FAILURE: string = 'CONTAINER_LIBRARY_PERFORM_CALL_GET_BOOK_ITEM_FAILURE'

export const PERFORM_CALL_PUT_BOOK_UPDATE: string = 'CONTAINER_LIBRARY_PERFORM_CALL_PUT_BOOK_UPDATE'
export const PERFORM_CALL_PUT_BOOK_UPDATE_SUCCESS: string = 'CONTAINER_LIBRARY_PERFORM_CALL_PUT_BOOK_UPDATE_SUCCESS'
export const PERFORM_CALL_PUT_BOOK_UPDATE_FAILURE: string = 'CONTAINER_LIBRARY_PERFORM_CALL_PUT_BOOK_UPDATE_FAILURE'

export const PERFORM_CALL_DELETE_BOOK_DELETE: string = 'CONTAINER_LIBRARY_PERFORM_CALL_DELETE_BOOK_DELETE'
export const PERFORM_CALL_DELETE_BOOK_DELETE_SUCCESS: string = 'CONTAINER_LIBRARY_PERFORM_CALL_DELETE_BOOK_DELETE_SUCCESS'
export const PERFORM_CALL_DELETE_BOOK_DELETE_FAILURE: string = 'CONTAINER_LIBRARY_PERFORM_CALL_DELETE_BOOK_DELETE_FAILURE'

export const PERFORM_CALL_PUT_BOOK_MARK_READ: string = 'CONTAINER_LIBRARY_PERFORM_CALL_PUT_BOOK_MARK_READ'
export const PERFORM_CALL_PUT_BOOK_MARK_READ_SUCCESS: string = 'CONTAINER_LIBRARY_PERFORM_CALL_PUT_BOOK_MARK_READ_SUCCESS'
export const PERFORM_CALL_PUT_BOOK_MARK_READ_FAILURE: string = 'CONTAINER_LIBRARY_PERFORM_CALL_PUT_BOOK_MARK_READ_FAILURE'

export const PERFORM_CONTAINER_INIT: string = 'CONTAINER_LIBRARY_PERFORM_CONTAINER_INIT'

export type PERFORM_INPUT_LIBRARY_ROW_PAYLOAD = { inputLibraryRow: Models.ILibraryOnChangeData | null, }
export const performInputLibraryRow = (inputLibraryRow: Models.ILibraryOnChangeData | null): Models.IAction<PERFORM_INPUT_LIBRARY_ROW_PAYLOAD> => ({
    type: PERFORM_INPUT_LIBRARY_ROW,
    payload: {
        inputLibraryRow: inputLibraryRow,
    },
})

export type PERFORM_LIBRARY_TOTAL_DATA_PAYLOAD = { newLibraryTotalData: Service.ILibraryListResponse | null }
export const performLibraryTotalData = (newLibraryTotalData: Service.ILibraryListResponse | null): Models.IAction<PERFORM_LIBRARY_TOTAL_DATA_PAYLOAD> => ({
    type: PERFORM_LIBRARY_TOTAL_DATA,
    payload: {
        newLibraryTotalData: newLibraryTotalData,
    },
})

export type PERFORM_LIBRARY_TOTAL_DATA_RESET_PAYLOAD = {}
export const performLibraryTotalDataReset = (): Models.IAction<PERFORM_LIBRARY_TOTAL_DATA_RESET_PAYLOAD> => ({
    type: PERFORM_LIBRARY_TOTAL_DATA_RESET,
    payload: {},
})

export type PERFORM_LIBRARY_TOTAL_DATA_CREATE_PAYLOAD = { newLibraryTotalDataCreate: Service.ILibraryListResponseItem | null }
export const performLibraryTotalDataCreate = (newLibraryTotalDataCreate: Service.ILibraryListResponseItem | null): Models.IAction<PERFORM_LIBRARY_TOTAL_DATA_CREATE_PAYLOAD> => ({
    type: PERFORM_LIBRARY_TOTAL_DATA_CREATE,
    payload: {
        newLibraryTotalDataCreate: newLibraryTotalDataCreate,
    },
})

export type PERFORM_LIBRARY_TOTAL_DATA_UPDATE_PAYLOAD = { newLibraryTotalDataUpdate: Service.ILibraryListResponseItem | null }
export const performLibraryTotalDataUpdate = (newLibraryTotalDataUpdate: Service.ILibraryListResponseItem | null): Models.IAction<PERFORM_LIBRARY_TOTAL_DATA_UPDATE_PAYLOAD> => ({
    type: PERFORM_LIBRARY_TOTAL_DATA_UPDATE,
    payload: {
        newLibraryTotalDataUpdate: newLibraryTotalDataUpdate,
    },
})

export type PERFORM_LIBRARY_TOTAL_DATA_DELETE_PAYLOAD = { newLibraryTotalDataDelete: Service.ILibraryListResponseItem | null }
export const performLibraryTotalDataDelete = (newLibraryTotalDataDelete: Service.ILibraryListResponseItem | null): Models.IAction<PERFORM_LIBRARY_TOTAL_DATA_DELETE_PAYLOAD> => ({
    type: PERFORM_LIBRARY_TOTAL_DATA_DELETE,
    payload: {
        newLibraryTotalDataDelete: newLibraryTotalDataDelete,
    },
})

export type PERFORM_CALL_GET_LIBRARY_LIST_PAYLOAD = {}
export const callGetLibraryList = (): Models.IAction<PERFORM_CALL_GET_LIBRARY_LIST_PAYLOAD> => ({
    type: PERFORM_CALL_GET_LIBRARY_LIST,
    payload: {},
})

export type PERFORM_CALL_GET_LIBRARY_LIST_SUCCESS_PAYLOAD = { data: Service.ILibraryListResponse }
export const callGetLibraryListSuccess = (data: Service.ILibraryListResponse): Models.IAction<PERFORM_CALL_GET_LIBRARY_LIST_SUCCESS_PAYLOAD> => ({
    type: PERFORM_CALL_GET_LIBRARY_LIST_SUCCESS,
    payload: {
        data: data,
    },
})

export type PERFORM_CALL_GET_LIBRARY_LIST_FAILURE_PAYLOAD = { error: Service.IError }
export const callGetLibraryListFailure = (error: Service.IError): Models.IAction<PERFORM_CALL_GET_LIBRARY_LIST_FAILURE_PAYLOAD> => ({
    type: PERFORM_CALL_GET_LIBRARY_LIST_FAILURE,
    payload: {
        error: error,
    },
})

export type PERFORM_CALL_POST_BOOK_CREATE_PAYLOAD = {}
export const callPostBookCreate = (): Models.IAction<PERFORM_CALL_POST_BOOK_CREATE_PAYLOAD> => ({
    type: PERFORM_CALL_POST_BOOK_CREATE,
    payload: {},
})

export type PERFORM_CALL_POST_BOOK_CREATE_SUCCESS_PAYLOAD = { data: Service.ILibraryListResponseItem }
export const callPostBookCreateSuccess = (data: Service.ILibraryListResponseItem): Models.IAction<PERFORM_CALL_POST_BOOK_CREATE_SUCCESS_PAYLOAD> => ({
    type: PERFORM_CALL_POST_BOOK_CREATE_SUCCESS,
    payload: {
        data: data,
    },
})

export type PERFORM_CALL_POST_BOOK_CREATE_FAILURE_PAYLOAD = { error: Service.IError }
export const callPostBookCreateFailure = (error: Service.IError): Models.IAction<PERFORM_CALL_POST_BOOK_CREATE_FAILURE_PAYLOAD> => ({
    type: PERFORM_CALL_POST_BOOK_CREATE_FAILURE,
    payload: {
        error: error,
    },
})

export type PERFORM_CALL_GET_BOOK_ITEM_PAYLOAD = {}
export const callGetBookItem = (): Models.IAction<PERFORM_CALL_GET_BOOK_ITEM_PAYLOAD> => ({
    type: PERFORM_CALL_GET_BOOK_ITEM,
    payload: {},
})

export type PERFORM_CALL_GET_BOOK_ITEM_SUCCESS_PAYLOAD = { data: Service.ILibraryListResponseItem }
export const callGetBookItemSuccess = (data: Service.ILibraryListResponseItem): Models.IAction<PERFORM_CALL_GET_BOOK_ITEM_SUCCESS_PAYLOAD> => ({
    type: PERFORM_CALL_GET_BOOK_ITEM_SUCCESS,
    payload: {
        data: data,
    },
})

export type PERFORM_CALL_GET_BOOK_ITEM_FAILURE_PAYLOAD = { error: Service.IError }
export const callGetBookItemFailure = (error: Service.IError): Models.IAction<PERFORM_CALL_GET_BOOK_ITEM_FAILURE_PAYLOAD> => ({
    type: PERFORM_CALL_GET_BOOK_ITEM_FAILURE,
    payload: {
        error: error,
    },
})

export type PERFORM_CALL_PUT_BOOK_UPDATE_PAYLOAD = {}
export const callPutBookUpdate = (): Models.IAction<PERFORM_CALL_PUT_BOOK_UPDATE_PAYLOAD> => ({
    type: PERFORM_CALL_PUT_BOOK_UPDATE,
    payload: {},
})

export type PERFORM_CALL_PUT_BOOK_UPDATE_SUCCESS_PAYLOAD = { data: Service.ILibraryListResponseItem }
export const callPutBookUpdateSuccess = (data: Service.ILibraryListResponseItem): Models.IAction<PERFORM_CALL_PUT_BOOK_UPDATE_SUCCESS_PAYLOAD> => ({
    type: PERFORM_CALL_PUT_BOOK_UPDATE_SUCCESS,
    payload: {
        data: data,
    },
})

export type PERFORM_CALL_PUT_BOOK_UPDATE_FAILURE_PAYLOAD = { error: Service.IError }
export const callPutBookUpdateFailure = (error: Service.IError): Models.IAction<PERFORM_CALL_PUT_BOOK_UPDATE_FAILURE_PAYLOAD> => ({
    type: PERFORM_CALL_PUT_BOOK_UPDATE_FAILURE,
    payload: {
        error: error,
    },
})

export type PERFORM_CALL_DELETE_BOOK_DELETE_PAYLOAD = {}
export const callDeleteBookDelete = (): Models.IAction<PERFORM_CALL_DELETE_BOOK_DELETE_PAYLOAD> => ({
    type: PERFORM_CALL_DELETE_BOOK_DELETE,
    payload: {},
})

export type PERFORM_CALL_DELETE_BOOK_DELETE_SUCCESS_PAYLOAD = { data: Service.ILibraryListResponseItem }
export const callDeleteBookDeleteSuccess = (data: Service.ILibraryListResponseItem): Models.IAction<PERFORM_CALL_DELETE_BOOK_DELETE_SUCCESS_PAYLOAD> => ({
    type: PERFORM_CALL_DELETE_BOOK_DELETE_SUCCESS,
    payload: {
        data: data,
    },
})

export type PERFORM_CALL_DELETE_BOOK_DELETE_FAILURE_PAYLOAD = { error: Service.IError }
export const callDeleteBookDeleteFailure = (error: Service.IError): Models.IAction<PERFORM_CALL_DELETE_BOOK_DELETE_FAILURE_PAYLOAD> => ({
    type: PERFORM_CALL_DELETE_BOOK_DELETE_FAILURE,
    payload: {
        error: error,
    },
})

export type PERFORM_CALL_PUT_BOOK_MARK_READ_PAYLOAD = {}
export const callPutBookMarkRead = (): Models.IAction<PERFORM_CALL_PUT_BOOK_MARK_READ_PAYLOAD> => ({
    type: PERFORM_CALL_PUT_BOOK_MARK_READ,
    payload: {},
})

export type PERFORM_CALL_PUT_BOOK_MARK_READ_SUCCESS_PAYLOAD = { data: Service.IDetail }
export const callPutBookMarkReadSuccess = (data: Service.IDetail): Models.IAction<PERFORM_CALL_PUT_BOOK_MARK_READ_SUCCESS_PAYLOAD> => ({
    type: PERFORM_CALL_PUT_BOOK_MARK_READ_SUCCESS,
    payload: {
        data: data,
    },
})

export type PERFORM_CALL_PUT_BOOK_MARK_READ_FAILURE_PAYLOAD = { error: Service.IError }
export const callPutBookMarkReadFailure = (error: Service.IError): Models.IAction<PERFORM_CALL_PUT_BOOK_MARK_READ_FAILURE_PAYLOAD> => ({
    type: PERFORM_CALL_PUT_BOOK_MARK_READ_FAILURE,
    payload: {
        error: error,
    },
})

export type PERFORM_CONTAINER_INIT_PAYLOAD = { /** TYPING */ }
export const performContainerInit = (): Models.IAction<PERFORM_CONTAINER_INIT_PAYLOAD> => ({
    type: PERFORM_CONTAINER_INIT,
    payload: { /** DATA WHILE INITIAL */ },
})
