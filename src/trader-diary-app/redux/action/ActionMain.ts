/**
 * Actions of Main container.
 *
 * @author Makhonin I.V.
 */

import { Enums } from 'trader-diary-enums'
import { Models } from 'trader-diary-models'

export const PERFORM_INPUT_MAIN_GOAL: string = 'CONTAINER_MAIN_PERFORM_INPUT_MAIN_GOAL'
export const PERFORM_INPUT_MAIN_IMAGE: string = 'CONTAINER_MAIN_PERFORM_INPUT_MAIN_IMAGE'
export const PERFORM_INPUT_NEW_BILL_NAME: string = 'CONTAINER_MAIN_PERFORM_INPUT_NEW_BILL_NAME'

export const PERFORM_CALL_GET_MAIN: string = 'CONTAINER_MAIN_PERFORM_CALL_GET_MAIN'
export const PERFORM_CALL_GET_MAIN_SUCCESS: string = 'CONTAINER_MAIN_PERFORM_CALL_GET_MAIN_SUCCESS'
export const PERFORM_CALL_GET_MAIN_FAILURE: string = 'CONTAINER_MAIN_PERFORM_CALL_GET_MAIN_FAILURE'

export const PERFORM_CONTAINER_INIT: string = 'CONTAINER_MAIN_PERFORM_CONTAINER_INIT'

export type PERFORM_INPUT_MAIN_GOAL_PAYLOAD = { goal: string }
export const performInputMainGoal = (goal: string): Models.IAction<PERFORM_INPUT_MAIN_GOAL_PAYLOAD> => ({
    type: PERFORM_INPUT_MAIN_GOAL,
    payload: {
        goal: goal,
    },
})

export type PERFORM_INPUT_MAIN_IMAGE_PAYLOAD = { image: File | string }
export const performInputMainImage = (image: File| string): Models.IAction<PERFORM_INPUT_MAIN_IMAGE_PAYLOAD> => ({
    type: PERFORM_INPUT_MAIN_IMAGE,
    payload: {
        image: image,
    },
})

export type PERFORM_INPUT_NEW_BILL_NAME_PAYLOAD = { billName: string }
export const performInputNewBillName = (billName: string): Models.IAction<PERFORM_INPUT_NEW_BILL_NAME_PAYLOAD> => ({
    type: PERFORM_INPUT_NEW_BILL_NAME,
    payload: {
        billName: billName,
    },
})

export type PERFORM_CALL_GET_MAIN_PAYLOAD = {}
export const performCallGetMain = (): Models.IAction<PERFORM_CALL_GET_MAIN_PAYLOAD> => ({
    type: PERFORM_CALL_GET_MAIN,
    payload: {},
})

export type PERFORM_CALL_GET_MAIN_SUCCESS_PAYLOAD = { data: Models.IMainResponse }
export const performCallGetMainSuccess = (data: Models.IMainResponse): Models.IAction<PERFORM_CALL_GET_MAIN_SUCCESS_PAYLOAD> => ({
    type: PERFORM_CALL_GET_MAIN_SUCCESS,
    payload: {
        data: data,
    },
})

export type PERFORM_CALL_GET_MAIN_FAILURE_PAYLOAD = { error: Models.IError }
export const performCallGetMainFailure = (error: Models.IError): Models.IAction<PERFORM_CALL_GET_MAIN_FAILURE_PAYLOAD> => ({
    type: PERFORM_CALL_GET_MAIN_FAILURE,
    payload: {
        error: error,
    },
})

export type PERFORM_CONTAINER_INIT_PAYLOAD = { /** TYPING */ }
export const performContainerInit = (): Models.IAction<PERFORM_CONTAINER_INIT_PAYLOAD> => ({
    type: PERFORM_CONTAINER_INIT,
    payload: { /** DATA WHILE INITIAL */ },
})
