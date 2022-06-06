/**
 * Actions of BillArchive container.
 *
 * @author Makhonin I.V.
 */

import { Enums } from 'trader-diary-enums'
import { Models } from 'trader-diary-models'

export const PERFORM_CALL_GET_BILL_ARCHIVE: string = 'CONTAINER_BILL_ARCHIVE_PERFORM_CALL_GET_BILL'
export const PERFORM_CALL_GET_BILL_ARCHIVE_SUCCESS: string = 'CONTAINER_BILL_ARCHIVE_PERFORM_CALL_GET_BILL_SUCCESS'
export const PERFORM_CALL_GET_BILL_ARCHIVE_FAILURE: string = 'CONTAINER_BILL_ARCHIVE_PERFORM_CALL_GET_BILL_FAILURE'

export const PERFORM_INPUT_ARCHIVE_BILL_ID: string = 'CONTAINER_BILL_ARCHIVE_PERFORM_INPUT_ARCHIVE_BILL_ID'

export const PERFORM_INPUT_MODALE_DELETE_BILL_ON: string = 'CONTAINER_BILL_ARCHIVE_PERFORM_INPUT_MODALE_DELETE_BILL_ON'
export const PERFORM_INPUT_MODALE_DELETE_BILL_OFF: string = 'CONTAINER_BILL_ARCHIVE_PERFORM_INPUT_MODALE_DELETE_BILL_OFF'

export const PERFORM_CONTAINER_INIT: string = 'CONTAINER_BILL_PERFORM_CONTAINER_INIT'

export type PERFORM_CALL_GET_BILL_PAYLOAD = {}
export const callGetBillArchive = (): Models.IAction<PERFORM_CALL_GET_BILL_PAYLOAD> => ({
    type: PERFORM_CALL_GET_BILL_ARCHIVE,
    payload: {},
})

export type PERFORM_CALL_GET_BILL_SUCCESS_PAYLOAD = { data: Models.IBillArchiveResponse }
export const callGetBillArchiveSuccess = (data: Models.IBillArchiveResponse): Models.IAction<PERFORM_CALL_GET_BILL_SUCCESS_PAYLOAD> => ({
    type: PERFORM_CALL_GET_BILL_ARCHIVE_SUCCESS,
    payload: {
        data: data,
    },
})

export type PERFORM_CALL_GET_BILL_FAILURE_PAYLOAD = { error: Models.IError }
export const callGetBillArchiveFailure = (error: Models.IError): Models.IAction<PERFORM_CALL_GET_BILL_FAILURE_PAYLOAD> => ({
    type: PERFORM_CALL_GET_BILL_ARCHIVE_FAILURE,
    payload: {
        error: error,
    },
})

export type PERFORM_INPUT_ARCHIVE_BILL_ID_PAYLOAD = {
    inputArchiveBillId: string,
}
export const performInputArchiveBillId = (inputArchiveBillId: string): Models.IAction<PERFORM_INPUT_ARCHIVE_BILL_ID_PAYLOAD> => ({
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

export type PERFORM_CONTAINER_INIT_PAYLOAD = { /** TYPING */ }
export const performContainerInit = (): Models.IAction<PERFORM_CONTAINER_INIT_PAYLOAD> => ({
    type: PERFORM_CONTAINER_INIT,
    payload: { /** DATA WHILE INITIAL */ },
})
