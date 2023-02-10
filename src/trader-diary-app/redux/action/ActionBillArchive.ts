/**
 * Actions of BillArchive container.
 *
 * @author Makhonin I.V.
 */

import { Enums } from 'trader-diary-enums'
import { Models } from 'trader-diary-models'
import { Service } from 'trader-diary-service'

export const PERFORM_INPUT_ARCHIVE_BILL_ID: string = 'CONTAINER_BILL_ARCHIVE_PERFORM_INPUT_ARCHIVE_BILL_ID'

export const PERFORM_INPUT_MODALE_DELETE_BILL_ON: string = 'CONTAINER_BILL_ARCHIVE_PERFORM_INPUT_MODALE_DELETE_BILL_ON'
export const PERFORM_INPUT_MODALE_DELETE_BILL_OFF: string = 'CONTAINER_BILL_ARCHIVE_PERFORM_INPUT_MODALE_DELETE_BILL_OFF'

export const PERFORM_CALL_GET_ARCHIVE_LIST: string = 'CONTAINER_BILL_ARCHIVE_PERFORM_CALL_GET_ARCHIVE_LIST'
export const PERFORM_CALL_GET_ARCHIVE_LIST_SUCCESS: string = 'CONTAINER_BILL_ARCHIVE_PERFORM_CALL_GET_ARCHIVE_LIST_SUCCESS'
export const PERFORM_CALL_GET_ARCHIVE_LIST_FAILURE: string = 'CONTAINER_BILL_ARCHIVE_PERFORM_CALL_GET_ARCHIVE_LIST_FAILURE'

export const PERFORM_CALL_POST_ARCHIVE_CREATE: string = 'CONTAINER_BILL_ARCHIVE_PERFORM_CALL_POST_ARCHIVE_CREATE'
export const PERFORM_CALL_POST_ARCHIVE_CREATE_SUCCESS: string = 'CONTAINER_BILL_ARCHIVE_PERFORM_CALL_POST_ARCHIVE_CREATE_SUCCESS'
export const PERFORM_CALL_POST_ARCHIVE_CREATE_FAILURE: string = 'CONTAINER_BILL_ARCHIVE_PERFORM_CALL_POST_ARCHIVE_CREATE_FAILURE'

export const PERFORM_CALL_GET_ARCHIVE_ITEM: string = 'CONTAINER_BILL_ARCHIVE_PERFORM_CALL_GET_ARCHIVE_ITEM'
export const PERFORM_CALL_GET_ARCHIVE_ITEM_SUCCESS: string = 'CONTAINER_BILL_ARCHIVE_PERFORM_CALL_GET_ARCHIVE_ITEM_SUCCESS'
export const PERFORM_CALL_GET_ARCHIVE_ITEM_FAILURE: string = 'CONTAINER_BILL_ARCHIVE_PERFORM_CALL_GET_ARCHIVE_ITEM_FAILURE'

export const PERFORM_CALL_DELETE_ARCHIVE_DELETE: string = 'CONTAINER_BILL_ARCHIVE_PERFORM_CALL_DELETE_ARCHIVE_DELETE'
export const PERFORM_CALL_DELETE_ARCHIVE_DELETE_SUCCESS: string = 'CONTAINER_BILL_ARCHIVE_PERFORM_CALL_DELETE_ARCHIVE_DELETE_SUCCESS'
export const PERFORM_CALL_DELETE_ARCHIVE_DELETE_FAILURE: string = 'CONTAINER_BILL_ARCHIVE_PERFORM_CALL_DELETE_ARCHIVE_DELETE_FAILURE'

export const PERFORM_INPUT_MODAL_EXCHANGE: string = 'CONTAINER_BILL_ARCHIVE_PERFORM_INPUT_MODAL_EXCHANGE'
export const PERFORM_INPUT_ARCHIVE_BILL: string = 'CONTAINER_BILL_ARCHIVE_PERFORM_INPUT_ARCHIVE_BILL'

export const PERFORM_CONTAINER_INIT: string = 'CONTAINER_BILL_ARCHIVE_PERFORM_CONTAINER_INIT'

export type PERFORM_INPUT_ARCHIVE_BILL_ID_PAYLOAD = {
    inputArchiveBillId: string | null,
}
export const performInputArchiveBillId = (inputArchiveBillId: string | null): Models.IAction<PERFORM_INPUT_ARCHIVE_BILL_ID_PAYLOAD> => ({
    type: PERFORM_INPUT_ARCHIVE_BILL_ID,
    payload: {
        inputArchiveBillId: inputArchiveBillId,
    },
})

export type PERFORM_INPUT_MODALE_DELETE_BILL_ON_PAYLOAD = {
    inputModalDeleteBill: boolean,
}
export const performInputModalDeleteBillOn = (): Models.IAction<PERFORM_INPUT_MODALE_DELETE_BILL_ON_PAYLOAD> => ({
    type: PERFORM_INPUT_MODALE_DELETE_BILL_ON,
    payload: {
        inputModalDeleteBill: true,
    },
})

export type PERFORM_INPUT_MODALE_DELETE_BILL_OFF_PAYLOAD = {
    inputModalDeleteBill: boolean,
}
export const performInputModalDeleteBillOff = (): Models.IAction<PERFORM_INPUT_MODALE_DELETE_BILL_OFF_PAYLOAD> => ({
    type: PERFORM_INPUT_MODALE_DELETE_BILL_OFF,
    payload: {
        inputModalDeleteBill: false,
    },
})

export type PERFORM_CALL_GET_ARCHIVE_LIST_PAYLOAD = {}
export const callGetArchiveList = (): Models.IAction<PERFORM_CALL_GET_ARCHIVE_LIST_PAYLOAD> => ({
    type: PERFORM_CALL_GET_ARCHIVE_LIST,
    payload: {},
})

export type PERFORM_CALL_GET_ARCHIVE_LIST_SUCCESS_PAYLOAD = { data: Service.IArchiveListResponse }
export const callGetArchiveListSuccess = (data: Service.IArchiveListResponse): Models.IAction<PERFORM_CALL_GET_ARCHIVE_LIST_SUCCESS_PAYLOAD> => ({
    type: PERFORM_CALL_GET_ARCHIVE_LIST_SUCCESS,
    payload: {
        data: data,
    },
})

export type PERFORM_CALL_GET_ARCHIVE_LIST_FAILURE_PAYLOAD = { error: Service.IError }
export const callGetArchiveListFailure = (error: Service.IError): Models.IAction<PERFORM_CALL_GET_ARCHIVE_LIST_FAILURE_PAYLOAD> => ({
    type: PERFORM_CALL_GET_ARCHIVE_LIST_FAILURE,
    payload: {
        error: error,
    },
})

export type PERFORM_CALL_POST_ARCHIVE_CREATE_PAYLOAD = {}
export const callPostArchiveCreate = (): Models.IAction<PERFORM_CALL_POST_ARCHIVE_CREATE_PAYLOAD> => ({
    type: PERFORM_CALL_POST_ARCHIVE_CREATE,
    payload: {},
})

export type PERFORM_CALL_POST_ARCHIVE_CREATE_SUCCESS_PAYLOAD = { data: Service.IArchiveResponse }
export const callPostArchiveCreateSuccess = (data: Service.IArchiveResponse): Models.IAction<PERFORM_CALL_POST_ARCHIVE_CREATE_SUCCESS_PAYLOAD> => ({
    type: PERFORM_CALL_POST_ARCHIVE_CREATE_SUCCESS,
    payload: {
        data: data,
    },
})

export type PERFORM_CALL_POST_ARCHIVE_CREATE_FAILURE_PAYLOAD = { error: Service.IError }
export const callPostArchiveCreateFailure = (error: Service.IError): Models.IAction<PERFORM_CALL_POST_ARCHIVE_CREATE_FAILURE_PAYLOAD> => ({
    type: PERFORM_CALL_POST_ARCHIVE_CREATE_FAILURE,
    payload: {
        error: error,
    },
})

export type PERFORM_CALL_GET_ARCHIVE_ITEM_PAYLOAD = {}
export const callGetArchiveItem = (): Models.IAction<PERFORM_CALL_GET_ARCHIVE_ITEM_PAYLOAD> => ({
    type: PERFORM_CALL_GET_ARCHIVE_ITEM,
    payload: {},
})

export type PERFORM_CALL_GET_ARCHIVE_ITEM_SUCCESS_PAYLOAD = { data: Service.IArchiveResponse }
export const callGetArchiveItemSuccess = (data: Service.IArchiveResponse): Models.IAction<PERFORM_CALL_GET_ARCHIVE_ITEM_SUCCESS_PAYLOAD> => ({
    type: PERFORM_CALL_GET_ARCHIVE_ITEM_SUCCESS,
    payload: {
        data: data,
    },
})

export type PERFORM_CALL_GET_ARCHIVE_ITEM_FAILURE_PAYLOAD = { error: Service.IError }
export const callGetArchiveItemFailure = (error: Service.IError): Models.IAction<PERFORM_CALL_GET_ARCHIVE_ITEM_FAILURE_PAYLOAD> => ({
    type: PERFORM_CALL_GET_ARCHIVE_ITEM_FAILURE,
    payload: {
        error: error,
    },
})

export type PERFORM_CALL_DELETE_ARCHIVE_DELETE_PAYLOAD = {}
export const callDeleteArchiveDelete = (): Models.IAction<PERFORM_CALL_DELETE_ARCHIVE_DELETE_PAYLOAD> => ({
    type: PERFORM_CALL_DELETE_ARCHIVE_DELETE,
    payload: {},
})

export type PERFORM_CALL_DELETE_ARCHIVE_DELETE_SUCCESS_PAYLOAD = { data: Service.IArchiveResponse }
export const callDeleteArchiveDeleteSuccess = (data: Service.IArchiveResponse): Models.IAction<PERFORM_CALL_DELETE_ARCHIVE_DELETE_SUCCESS_PAYLOAD> => ({
    type: PERFORM_CALL_DELETE_ARCHIVE_DELETE_SUCCESS,
    payload: {
        data: data,
    },
})

export type PERFORM_CALL_DELETE_ARCHIVE_DELETE_FAILURE_PAYLOAD = { error: Service.IError }
export const callDeleteArchiveDeleteFailure = (error: Service.IError): Models.IAction<PERFORM_CALL_DELETE_ARCHIVE_DELETE_FAILURE_PAYLOAD> => ({
    type: PERFORM_CALL_DELETE_ARCHIVE_DELETE_FAILURE,
    payload: {
        error: error,
    },
})

export type PERFORM_INPUT_MODAL_EXCHANGE_PAYLOAD = { inputModalExchange: Service.IArchiveExchangeResponseItem[] | null }
export const performInputModalExchange = (inputModalExchange: Service.IArchiveExchangeResponseItem[] | null): Models.IAction<PERFORM_INPUT_MODAL_EXCHANGE_PAYLOAD> => ({
    type: PERFORM_INPUT_MODAL_EXCHANGE,
    payload: {
        inputModalExchange: inputModalExchange,
    },
})

export type PERFORM_INPUT_ARCHIVE_BILL_PAYLOAD = { inputArchiveBill: Models.IArchiveRequestData | null }
export const performInputArchiveBill = (inputArchiveBill: Models.IArchiveRequestData | null): Models.IAction<PERFORM_INPUT_ARCHIVE_BILL_PAYLOAD> => ({
    type: PERFORM_INPUT_ARCHIVE_BILL,
    payload: {
        inputArchiveBill: inputArchiveBill,
    },
})

export type PERFORM_CONTAINER_INIT_PAYLOAD = { /** TYPING */ }
export const performContainerInit = (): Models.IAction<PERFORM_CONTAINER_INIT_PAYLOAD> => ({
    type: PERFORM_CONTAINER_INIT,
    payload: { /** DATA WHILE INITIAL */ },
})
