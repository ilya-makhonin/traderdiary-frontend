/**
 * Actions of Bill container.
 *
 * @author Makhonin I.V.
 */

import { Enums } from 'trader-diary-enums'
import { Models } from 'trader-diary-models'

export const PERFORM_CALL_GET_BILL: string = 'CONTAINER_BILL_PERFORM_CALL_GET_BILL'
export const PERFORM_CALL_GET_BILL_SUCCESS: string = 'CONTAINER_BILL_PERFORM_CALL_GET_BILL_SUCCESS'
export const PERFORM_CALL_GET_BILL_FAILURE: string = 'CONTAINER_BILL_PERFORM_CALL_GET_BILL_FAILURE'

export const PERFORM_CONTAINER_INIT: string = 'CONTAINER_BILL_PERFORM_CONTAINER_INIT'

export type PERFORM_CALL_GET_BILL_PAYLOAD = {}
export const callGetBill = (): Models.IAction<PERFORM_CALL_GET_BILL_PAYLOAD> => ({
    type: PERFORM_CALL_GET_BILL,
    payload: {},
})

export type PERFORM_CALL_GET_BILL_SUCCESS_PAYLOAD = { data: Models.IBillResponse }
export const callGetBillSuccess = (data: Models.IBillResponse): Models.IAction<PERFORM_CALL_GET_BILL_SUCCESS_PAYLOAD> => ({
    type: PERFORM_CALL_GET_BILL_SUCCESS,
    payload: {
        data: data,
    },
})

export type PERFORM_CALL_GET_BILL_FAILURE_PAYLOAD = { error: Models.IError }
export const callGetBillFailure = (error: Models.IError): Models.IAction<PERFORM_CALL_GET_BILL_FAILURE_PAYLOAD> => ({
    type: PERFORM_CALL_GET_BILL_FAILURE,
    payload: {
        error: error,
    },
})

export type PERFORM_CONTAINER_INIT_PAYLOAD = { /** TYPING */ }
export const performContainerInit = (): Models.IAction<PERFORM_CONTAINER_INIT_PAYLOAD> => ({
    type: PERFORM_CONTAINER_INIT,
    payload: { /** DATA WHILE INITIAL */ },
})
