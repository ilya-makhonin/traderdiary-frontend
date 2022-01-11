/**
 * Actions of Goal container.
 *
 * @author Makhonin I.V.
 */

import { Enums } from 'trader-diary-enums'
import { Models } from 'trader-diary-models'

export const PERFORM_CALL_GET_GOAL: string = 'CONTAINER_GOAL_PERFORM_CALL_GET_GOAL'
export const PERFORM_CALL_GET_GOAL_SUCCESS: string = 'CONTAINER_GOAL_PERFORM_CALL_GET_GOAL_SUCCESS'
export const PERFORM_CALL_GET_GOAL_FAILURE: string = 'CONTAINER_GOAL_PERFORM_CALL_GET_GOAL_FAILURE'

export const PERFORM_CONTAINER_INIT: string = 'CONTAINER_GOAL_PERFORM_CONTAINER_INIT'

export type PERFORM_CALL_GET_GOAL_PAYLOAD = {}
export const callGetGoal = (): Models.IAction<PERFORM_CALL_GET_GOAL_PAYLOAD> => ({
    type: PERFORM_CALL_GET_GOAL,
    payload: {},
})

export type PERFORM_CALL_GET_GOAL_SUCCESS_PAYLOAD = { data: Models.IGoalResponse }
export const callGetGoalSuccess = (data: Models.IGoalResponse): Models.IAction<PERFORM_CALL_GET_GOAL_SUCCESS_PAYLOAD> => ({
    type: PERFORM_CALL_GET_GOAL_SUCCESS,
    payload: {
        data: data,
    },
})

export type PERFORM_CALL_GET_GOAL_FAILURE_PAYLOAD = { error: Models.IError }
export const callGetGoalFailure = (error: Models.IError): Models.IAction<PERFORM_CALL_GET_GOAL_FAILURE_PAYLOAD> => ({
    type: PERFORM_CALL_GET_GOAL_FAILURE,
    payload: {
        error: error,
    },
})

export type PERFORM_CONTAINER_INIT_PAYLOAD = { /** TYPING */ }
export const performContainerInit = (): Models.IAction<PERFORM_CONTAINER_INIT_PAYLOAD> => ({
    type: PERFORM_CONTAINER_INIT,
    payload: { /** DATA WHILE INITIAL */ },
})
