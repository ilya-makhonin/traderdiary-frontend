/**
 * Reducer of All Mashines container.
 *
 * @author Makhonin I.V.
 */

import { handleActions } from 'redux-actions'

import {
    Config,
    GlobalUtil,
} from 'trader-diary-app'
import { Models } from 'trader-diary-app'

import * as actionsAllMashines from '../action/ActionAllMashines'
import * as ModelsAllMashines from '../../models/ModelsAllMashines'

const isDev: boolean = Config.getIsDevelopmentMode()

const handleActionsCustom = handleActions as any

const reducerAuthorized = handleActionsCustom({

    [actionsAllMashines.CALL_GET_SPRINKLER]: (state: Models.IAllMashinesState, action: Models.IAction<actionsAllMashines.CALL_GET_SPRINKLER_PAYLOAD>): Models.IAllMashinesState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ALL_MASHINES_CALL_GET_SPRINKLER')

        let result: Models.IAllMashinesState = {
            ...state,
            machineUuidListStatus: {
                ...state.machineUuidListStatus,
                phase: 'InProgress',
            },
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ALL_MASHINES_CALL_GET_SPRINKLER', 100, isDev)

        return result
    },

    [actionsAllMashines.CALL_GET_SPRINKLER_SUCCESS]: (state: Models.IAllMashinesState, action: Models.IAction<actionsAllMashines.CALL_GET_SPRINKLER_SUCCESS_PAYLOAD>): Models.IAllMashinesState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ALL_MASHINES_CALL_GET_SPRINKLER_SUCCESS')

        let result: Models.IAllMashinesState = {
            ...state,
            machineUuidList: action.payload.machineUuidList,
            machineUuidListStatus: {
                ...state.machineUuidListStatus,
                phase: 'Success',
                date: new Date(),
            },
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ALL_MASHINES_CALL_GET_SPRINKLER_SUCCESS', 100, isDev)

        return result
    },

    [actionsAllMashines.CALL_GET_SPRINKLER_FAILURE]: (state: Models.IAllMashinesState, action: Models.IAction<actionsAllMashines.CALL_GET_SPRINKLER_FAILURE_PAYLOAD>): Models.IAllMashinesState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ALL_MASHINES_CALL_GET_SPRINKLER_FAILURE')

        let result: Models.IAllMashinesState = {
            ...state,
            machineUuidListStatus: {
                ...state.machineUuidListStatus,
                phase: 'Failure',
                error: action.payload.error,
                date: new Date(),
            },
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ALL_MASHINES_CALL_GET_SPRINKLER_FAILURE', 100, isDev)

        return result
    },

    [actionsAllMashines.PERFORM_CONTAINER_INIT]: (state: Models.IAllMashinesState, action: Models.IAction<actionsAllMashines.PERFORM_CONTAINER_INIT_PAYLOAD>): Models.IAllMashinesState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ALL_MASHINES_PERFORM_CONTAINER_INIT')

        let result: Models.IAllMashinesState = {
            ...ModelsAllMashines.initialState.state,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ALL_MASHINES_PERFORM_CONTAINER_INIT', 100, isDev)

        return result
    },

}, ModelsAllMashines.initialState.state)

export default reducerAuthorized
