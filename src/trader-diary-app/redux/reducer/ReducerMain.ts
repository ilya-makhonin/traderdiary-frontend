/**
 * Reducer of Main container.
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

import * as actionsMain from '../action/ActionMain'
import * as ModelsMain from '../../models/ModelsMain'

const isDev: boolean = Config.getIsDevelopmentMode()

const handleActionsCustom = handleActions as any

const reducerAuthorized = handleActionsCustom({

    [actionsMain.PERFORM_INPUT_MAIN_GOAL]: (state: State.IMainState, action: Models.IAction<actionsMain.PERFORM_INPUT_MAIN_GOAL_PAYLOAD>): State.IMainState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsMain.PERFORM_INPUT_MAIN_GOAL)

        let result: State.IMainState = {
            ...state,
            inputMainGoal: action.payload.goal,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsMain.PERFORM_INPUT_MAIN_GOAL, 100, isDev)

        return result
    },

    [actionsMain.PERFORM_INPUT_MAIN_IMAGE]: (state: State.IMainState, action: Models.IAction<actionsMain.PERFORM_INPUT_MAIN_IMAGE_PAYLOAD>): State.IMainState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsMain.PERFORM_INPUT_MAIN_IMAGE)

        let result: State.IMainState = {
            ...state,
            inputMainImage: action.payload.image,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsMain.PERFORM_INPUT_MAIN_IMAGE, 100, isDev)

        return result
    },

    [actionsMain.PERFORM_INPUT_NEW_BILL_NAME]: (state: State.IMainState, action: Models.IAction<actionsMain.PERFORM_INPUT_NEW_BILL_NAME_PAYLOAD>): State.IMainState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsMain.PERFORM_INPUT_NEW_BILL_NAME)

        let result: State.IMainState = {
            ...state,
            inputNewBillName: action.payload.billName,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsMain.PERFORM_INPUT_NEW_BILL_NAME, 100, isDev)

        return result
    },

    [actionsMain.PERFORM_CALL_GET_MAIN]: (state: State.IMainState, action: Models.IAction<actionsMain.PERFORM_CALL_GET_MAIN_PAYLOAD>): State.IMainState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsMain.PERFORM_CALL_GET_MAIN)

        let result: State.IMainState = {
            ...state,
            main: {
                ...state.main,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsMain.PERFORM_CALL_GET_MAIN, 100, isDev)

        return result
    },

    [actionsMain.PERFORM_CALL_GET_MAIN_SUCCESS]: (state: State.IMainState, action: Models.IAction<actionsMain.PERFORM_CALL_GET_MAIN_SUCCESS_PAYLOAD>): State.IMainState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsMain.PERFORM_CALL_GET_MAIN_SUCCESS)

        let result: State.IMainState = {
            ...state,
            main: {
                ...state.main,
                phase: 'Success',
                date: new Date(),
                data: action.payload.data,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsMain.PERFORM_CALL_GET_MAIN_SUCCESS, 100, isDev)

        return result
    },

    [actionsMain.PERFORM_CALL_GET_MAIN_FAILURE]: (state: State.IMainState, action: Models.IAction<actionsMain.PERFORM_CALL_GET_MAIN_FAILURE_PAYLOAD>): State.IMainState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsMain.PERFORM_CALL_GET_MAIN_FAILURE)

        let result: State.IMainState = {
            ...state,
            main: {
                ...state.main,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsMain.PERFORM_CALL_GET_MAIN_FAILURE, 100, isDev)

        return result
    },

    [actionsMain.PERFORM_INPUT_MAIN_GOAL_EDIT_ON]: (state: State.IMainState, action: Models.IAction<actionsMain.PERFORM_INPUT_MAIN_GOAL_EDIT_ON_PAYLOAD>): State.IMainState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsMain.PERFORM_INPUT_MAIN_GOAL_EDIT_ON)

        let result: State.IMainState = {
            ...state,
            inputMainGoalEdit: action.payload.inputMainGoalEdit,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsMain.PERFORM_INPUT_MAIN_GOAL_EDIT_ON, 100, isDev)

        return result
    },

    [actionsMain.PERFORM_INPUT_MAIN_GOAL_EDIT_OFF]: (state: State.IMainState, action: Models.IAction<actionsMain.PERFORM_INPUT_MAIN_GOAL_EDIT_OFF_PAYLOAD>): State.IMainState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsMain.PERFORM_INPUT_MAIN_GOAL_EDIT_OFF)

        let result: State.IMainState = {
            ...state,
            inputMainGoalEdit: action.payload.inputMainGoalEdit,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsMain.PERFORM_INPUT_MAIN_GOAL_EDIT_OFF, 100, isDev)

        return result
    },

    [actionsMain.PERFORM_INPUT_NEW_BILL_ON]: (state: State.IMainState, action: Models.IAction<actionsMain.PERFORM_INPUT_NEW_BILL_ON_PAYLOAD>): State.IMainState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsMain.PERFORM_INPUT_NEW_BILL_ON)

        let result: State.IMainState = {
            ...state,
            inputNewBill: action.payload.inputNewBill,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsMain.PERFORM_INPUT_NEW_BILL_ON, 100, isDev)

        return result
    },

    [actionsMain.PERFORM_INPUT_NEW_BILL_OFF]: (state: State.IMainState, action: Models.IAction<actionsMain.PERFORM_INPUT_NEW_BILL_OFF_PAYLOAD>): State.IMainState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsMain.PERFORM_INPUT_NEW_BILL_OFF)

        let result: State.IMainState = {
            ...state,
            inputNewBill: action.payload.inputNewBill,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsMain.PERFORM_INPUT_NEW_BILL_OFF, 100, isDev)

        return result
    },

    [actionsMain.PERFORM_CONTAINER_INIT]: (state: State.IMainState, action: Models.IAction<actionsMain.PERFORM_CONTAINER_INIT_PAYLOAD>): State.IMainState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsMain.PERFORM_CONTAINER_INIT)

        let result: State.IMainState = {
            ...ModelsMain.initialState.state,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsMain.PERFORM_CONTAINER_INIT, 100, isDev)

        return result
    },

}, ModelsMain.initialState.state)

export default reducerAuthorized
