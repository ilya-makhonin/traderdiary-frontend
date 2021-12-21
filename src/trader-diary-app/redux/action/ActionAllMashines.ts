/**
 * Actions of All Mashines container.
 *
 * @author Makhonin I.V.
 */

import { Enums } from 'trader-diary-enums'
import { Models } from 'trader-diary-models'

export const CALL_GET_SPRINKLER: string = 'CONTAINER_ALL_MASHINES_CALL_GET_SPRINKLER'
export const CALL_GET_SPRINKLER_SUCCESS: string = 'CONTAINER_ALL_MASHINES_CALL_GET_SPRINKLER_SUCCESS'
export const CALL_GET_SPRINKLER_FAILURE: string = 'CONTAINER_ALL_MASHINES_CALL_GET_SPRINKLER_FAILURE'
export const PERFORM_CONTAINER_INIT: string = 'CONTAINER_ALL_MASHINES_PERFORM_CONTAINER_INIT'

export type CALL_GET_SPRINKLER_PAYLOAD = {}
export const callGetSprinkler = (): Models.IAction<CALL_GET_SPRINKLER_PAYLOAD> => ({
    type: CALL_GET_SPRINKLER,
    payload: {},
})

export type CALL_GET_SPRINKLER_SUCCESS_PAYLOAD = {machineUuidList: Models.ISprinklerResponse[], }
export const callGetSprinklerSuccess = (machineUuidList: Models.ISprinklerResponse[], ): Models.IAction<CALL_GET_SPRINKLER_SUCCESS_PAYLOAD> => ({
    type: CALL_GET_SPRINKLER_SUCCESS,
    payload: {
        machineUuidList: machineUuidList,
    },
})

export type CALL_GET_SPRINKLER_FAILURE_PAYLOAD = {error: Models.IError, }
export const callGetSprinklerFailure = (error: Models.IError): Models.IAction<CALL_GET_SPRINKLER_FAILURE_PAYLOAD> => ({
    type: CALL_GET_SPRINKLER_FAILURE,
    payload: {
        error: error,
    },
})

export type PERFORM_CONTAINER_INIT_PAYLOAD = { /** TYPING */ }
export const performContainerInit = (): Models.IAction<PERFORM_CONTAINER_INIT_PAYLOAD> => ({
    type: PERFORM_CONTAINER_INIT,
    payload: { /** DATA WHILE INITIAL */ },
})
