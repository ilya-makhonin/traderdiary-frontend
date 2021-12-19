/**
 * Actions of All Mashines container.
 *
 * @author Makhonin I.V.
 */

import {Enums} from 'trader-diary-app'
import {Models} from 'trader-diary-app'

export const CALL_GET_SPRINKLER: string = 'CONTAINER_ALL_MASHINES_CALL_GET_SPRINKLER'
export const CALL_GET_SPRINKLER_SUCCESS: string = 'CONTAINER_ALL_MASHINES_CALL_GET_SPRINKLER_SUCCESS'
export const CALL_GET_SPRINKLER_FAILURE: string = 'CONTAINER_ALL_MASHINES_CALL_GET_SPRINKLER_FAILURE'
export const CALL_GET_MACHINE_INFO_LIST: string = 'CONTAINER_ALL_MASHINES_CALL_GET_MACHINE_INFO_LIST'
export const CALL_GET_MACHINE_INFO_LIST_SUCCESS: string = 'CONTAINER_ALL_MASHINES_CALL_GET_MACHINE_INFO_LIST_SUCCESS'
export const CALL_GET_MACHINE_INFO_LIST_FAILURE: string = 'CONTAINER_ALL_MASHINES_CALL_GET_MACHINE_INFO_LIST_FAILURE'
export const PERFORM_CONTAINER_INIT: string = 'CONTAINER_ALL_MASHINES_PERFORM_CONTAINER_INIT'

/**
 * Thunk dispatched to change mode all mashines container.
 */
export type CALL_GET_SPRINKLER_PAYLOAD = {}
export const callGetSprinkler = (): Models.IAction<CALL_GET_SPRINKLER_PAYLOAD> => ({
    type: CALL_GET_SPRINKLER,
    payload: {},
})

/**
 * Thunk dispatched to change mode all mashines container.
 */
export type CALL_GET_SPRINKLER_SUCCESS_PAYLOAD = {machineUuidList: Models.ISprinklerResponse[], }
export const callGetSprinklerSuccess = (machineUuidList: Models.ISprinklerResponse[], ): Models.IAction<CALL_GET_SPRINKLER_SUCCESS_PAYLOAD> => ({
    type: CALL_GET_SPRINKLER_SUCCESS,
    payload: {
        machineUuidList: machineUuidList,
    },
})

/**
 * Thunk dispatched to change mode all mashines container.
 */
export type CALL_GET_SPRINKLER_FAILURE_PAYLOAD = {error: Models.IError, }
export const callGetSprinklerFailure = (error: Models.IError): Models.IAction<CALL_GET_SPRINKLER_FAILURE_PAYLOAD> => ({
    type: CALL_GET_SPRINKLER_FAILURE,
    payload: {
        error: error,
    },
})

export type CALL_GET_MACHINE_INFO_LIST_PAYLOAD = {}
export const callGetMachineInfoList = (): Models.IAction<CALL_GET_MACHINE_INFO_LIST_PAYLOAD> => ({
    type: CALL_GET_MACHINE_INFO_LIST,
    payload: {},
})

export type CALL_GET_MACHINE_INFO_LIST_SUCCESS_PAYLOAD = {machineInfoList: Models.IMachineInfoUuidResponse[], }
export const callGetMachineInfoListSuccess = (machineInfoList: Models.IMachineInfoUuidResponse[]): Models.IAction<CALL_GET_MACHINE_INFO_LIST_SUCCESS_PAYLOAD> => ({
    type: CALL_GET_MACHINE_INFO_LIST_SUCCESS,
    payload: {
        machineInfoList,
    },
})

export type CALL_GET_MACHINE_INFO_LIST_FAILURE_PAYLOAD = {error: Models.IError, }
export const callGetMachineInfoListFailure = (error: Models.IError): Models.IAction<CALL_GET_MACHINE_INFO_LIST_FAILURE_PAYLOAD> => ({
    type: CALL_GET_MACHINE_INFO_LIST_FAILURE,
    payload: {
        error,
    },
})

/**
 * Thunk dispatched to init container state.
 */
export type PERFORM_CONTAINER_INIT_PAYLOAD = { /** TYPING */ }
export const performContainerInit = (): Models.IAction<PERFORM_CONTAINER_INIT_PAYLOAD> => ({
    type: PERFORM_CONTAINER_INIT,
    payload: { /** DATA WHILE INITIAL */ },
})
