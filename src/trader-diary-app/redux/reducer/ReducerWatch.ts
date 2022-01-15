/**
 * Reducer of Watch container.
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

import * as actionsWatch from '../action/ActionWatch'
import * as ModelsWatch from '../../models/ModelsWatch'

const isDev: boolean = Config.getIsDevelopmentMode()

const handleActionsCustom = handleActions as any

const reducerAuthorized = handleActionsCustom({

    [actionsWatch.PERFORM_CALL_GET_WATCH]: (state: State.IWatchState, action: Models.IAction<actionsWatch.PERFORM_CALL_GET_WATCH_PAYLOAD>): State.IWatchState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsWatch.PERFORM_CALL_GET_WATCH)

        let result: State.IWatchState = {
            ...state,
            watch: {
                ...state.watch,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsWatch.PERFORM_CALL_GET_WATCH, 100, isDev)

        return result
    },

    [actionsWatch.PERFORM_CALL_GET_WATCH_SUCCESS]: (state: State.IWatchState, action: Models.IAction<actionsWatch.PERFORM_CALL_GET_WATCH_SUCCESS_PAYLOAD>): State.IWatchState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsWatch.PERFORM_CALL_GET_WATCH_SUCCESS)

        let result: State.IWatchState = {
            ...state,
            watch: {
                ...state.watch,
                phase: 'Success',
                date: new Date(),
                data: action.payload.data,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsWatch.PERFORM_CALL_GET_WATCH_SUCCESS, 100, isDev)

        return result
    },

    [actionsWatch.PERFORM_CALL_GET_WATCH_FAILURE]: (state: State.IWatchState, action: Models.IAction<actionsWatch.PERFORM_CALL_GET_WATCH_FAILURE_PAYLOAD>): State.IWatchState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsWatch.PERFORM_CALL_GET_WATCH_FAILURE)

        let result: State.IWatchState = {
            ...state,
            watch: {
                ...state.watch,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsWatch.PERFORM_CALL_GET_WATCH_FAILURE, 100, isDev)

        return result
    },

    [actionsWatch.PERFORM_CONTAINER_INIT]: (state: State.IWatchState, action: Models.IAction<actionsWatch.PERFORM_CONTAINER_INIT_PAYLOAD>): State.IWatchState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsWatch.PERFORM_CONTAINER_INIT)

        let result: State.IWatchState = {
            ...ModelsWatch.initialState.state,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsWatch.PERFORM_CONTAINER_INIT, 100, isDev)

        return result
    },

}, ModelsWatch.initialState.state)

export default reducerAuthorized
