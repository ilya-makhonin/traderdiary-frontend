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

import { Models } from 'trader-diary-models'
import { State } from 'trader-diary-app'

import * as actionsAllMashines from '../action/ActionAllMashines'
import * as ModelsAllMashines from '../../models/ModelsAllMashines'

const isDev: boolean = Config.getIsDevelopmentMode()

const handleActionsCustom = handleActions as any

const reducerAuthorized = handleActionsCustom({

    [actionsAllMashines.CALL_GET_SPRINKLER]: (state: State.IAllMashinesState, action: Models.IAction<actionsAllMashines.CALL_GET_SPRINKLER_PAYLOAD>): State.IAllMashinesState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsAllMashines.CALL_GET_SPRINKLER)

        let result: State.IAllMashinesState = {
            ...state,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsAllMashines.CALL_GET_SPRINKLER, 100, isDev)

        return result
    },

    [actionsAllMashines.CALL_GET_SPRINKLER_SUCCESS]: (state: State.IAllMashinesState, action: Models.IAction<actionsAllMashines.CALL_GET_SPRINKLER_SUCCESS_PAYLOAD>): State.IAllMashinesState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsAllMashines.CALL_GET_SPRINKLER_SUCCESS)

        let result: State.IAllMashinesState = {
            ...state,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsAllMashines.CALL_GET_SPRINKLER_SUCCESS, 100, isDev)

        return result
    },

    [actionsAllMashines.CALL_GET_SPRINKLER_FAILURE]: (state: State.IAllMashinesState, action: Models.IAction<actionsAllMashines.CALL_GET_SPRINKLER_FAILURE_PAYLOAD>): State.IAllMashinesState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsAllMashines.CALL_GET_SPRINKLER_FAILURE)

        let result: State.IAllMashinesState = {
            ...state,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsAllMashines.CALL_GET_SPRINKLER_FAILURE, 100, isDev)

        return result
    },

    [actionsAllMashines.PERFORM_CONTAINER_INIT]: (state: State.IAllMashinesState, action: Models.IAction<actionsAllMashines.PERFORM_CONTAINER_INIT_PAYLOAD>): State.IAllMashinesState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsAllMashines.PERFORM_CONTAINER_INIT)

        let result: State.IAllMashinesState = {
            ...ModelsAllMashines.initialState.state,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsAllMashines.PERFORM_CONTAINER_INIT, 100, isDev)

        return result
    },

}, ModelsAllMashines.initialState.state)

export default reducerAuthorized
