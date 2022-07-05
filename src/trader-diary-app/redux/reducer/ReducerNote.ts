/**
 * Reducer of Note container.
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

import * as actionsNote from '../action/ActionNote'
import * as ModelsNote from '../../models/ModelsNote'

const isDev: boolean = Config.getIsDevelopmentMode()

const handleActionsCustom = handleActions as any

const reducerAuthorized = handleActionsCustom({

    [actionsNote.PERFORM_CALL_GET_NOTE]: (state: State.INoteState, action: Models.IAction<actionsNote.PERFORM_CALL_GET_NOTE_PAYLOAD>): State.INoteState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsNote.PERFORM_CALL_GET_NOTE)

        let result: State.INoteState = {
            ...state,
            note: {
                ...state.note,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsNote.PERFORM_CALL_GET_NOTE, 100, isDev)

        return result
    },

    [actionsNote.PERFORM_CALL_GET_NOTE_SUCCESS]: (state: State.INoteState, action: Models.IAction<actionsNote.PERFORM_CALL_GET_NOTE_SUCCESS_PAYLOAD>): State.INoteState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsNote.PERFORM_CALL_GET_NOTE_SUCCESS)

        const oldData: Models.INoteResponseItem[] = state.note.data ? state.note.data.data : []
        const newData: Models.INoteResponseItem[] = action.payload.data.data

        let result: State.INoteState = {
            ...state,
            note: {
                ...state.note,
                phase: 'Success',
                date: new Date(),
                data: { data: oldData.concat(newData) },
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsNote.PERFORM_CALL_GET_NOTE_SUCCESS, 100, isDev)

        return result
    },

    [actionsNote.PERFORM_CALL_GET_NOTE_FAILURE]: (state: State.INoteState, action: Models.IAction<actionsNote.PERFORM_CALL_GET_NOTE_FAILURE_PAYLOAD>): State.INoteState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsNote.PERFORM_CALL_GET_NOTE_FAILURE)

        let result: State.INoteState = {
            ...state,
            note: {
                ...state.note,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsNote.PERFORM_CALL_GET_NOTE_FAILURE, 100, isDev)

        return result
    },

    [actionsNote.PERFORM_CONTAINER_INIT]: (state: State.INoteState, action: Models.IAction<actionsNote.PERFORM_CONTAINER_INIT_PAYLOAD>): State.INoteState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsNote.PERFORM_CONTAINER_INIT)

        let result: State.INoteState = {
            ...ModelsNote.initialState.state,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsNote.PERFORM_CONTAINER_INIT, 100, isDev)

        return result
    },

    [actionsNote.PERFORM_INPUT_NEW_ROW_DATA]: (state: State.INoteState, action: Models.IAction<actionsNote.PERFORM_INPUT_NEW_ROW_DATA_PAYLOAD>): State.INoteState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsNote.PERFORM_INPUT_NEW_ROW_DATA)

        let result: State.INoteState = {
            ...state,
            inputNewRow: action.payload.data,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsNote.PERFORM_INPUT_NEW_ROW_DATA, 100, isDev)

        return result
    },

}, ModelsNote.initialState.state)

export default reducerAuthorized
