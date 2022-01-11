/**
 * Reducer of Library container.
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

import * as actionsLibrary from '../action/ActionLibrary'
import * as ModelsLibrary from '../../models/ModelsLibrary'

const isDev: boolean = Config.getIsDevelopmentMode()

const handleActionsCustom = handleActions as any

const reducerAuthorized = handleActionsCustom({

    [actionsLibrary.PERFORM_CALL_GET_LIBRARY]: (state: State.ILibraryState, action: Models.IAction<actionsLibrary.PERFORM_CALL_GET_LIBRARY_PAYLOAD>): State.ILibraryState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsLibrary.PERFORM_CALL_GET_LIBRARY)

        let result: State.ILibraryState = {
            ...state,
            library: {
                ...state.library,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsLibrary.PERFORM_CALL_GET_LIBRARY, 100, isDev)

        return result
    },

    [actionsLibrary.PERFORM_CALL_GET_LIBRARY_SUCCESS]: (state: State.ILibraryState, action: Models.IAction<actionsLibrary.PERFORM_CALL_GET_LIBRARY_SUCCESS_PAYLOAD>): State.ILibraryState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsLibrary.PERFORM_CALL_GET_LIBRARY_SUCCESS)

        let result: State.ILibraryState = {
            ...state,
            library: {
                ...state.library,
                phase: 'Success',
                date: new Date(),
                data: action.payload.data,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsLibrary.PERFORM_CALL_GET_LIBRARY_SUCCESS, 100, isDev)

        return result
    },

    [actionsLibrary.PERFORM_CALL_GET_LIBRARY_FAILURE]: (state: State.ILibraryState, action: Models.IAction<actionsLibrary.PERFORM_CALL_GET_LIBRARY_FAILURE_PAYLOAD>): State.ILibraryState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsLibrary.PERFORM_CALL_GET_LIBRARY_FAILURE)

        let result: State.ILibraryState = {
            ...state,
            library: {
                ...state.library,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsLibrary.PERFORM_CALL_GET_LIBRARY_FAILURE, 100, isDev)

        return result
    },

    [actionsLibrary.PERFORM_CONTAINER_INIT]: (state: State.ILibraryState, action: Models.IAction<actionsLibrary.PERFORM_CONTAINER_INIT_PAYLOAD>): State.ILibraryState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsLibrary.PERFORM_CONTAINER_INIT)

        let result: State.ILibraryState = {
            ...ModelsLibrary.initialState.state,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsLibrary.PERFORM_CONTAINER_INIT, 100, isDev)

        return result
    },

}, ModelsLibrary.initialState.state)

export default reducerAuthorized
