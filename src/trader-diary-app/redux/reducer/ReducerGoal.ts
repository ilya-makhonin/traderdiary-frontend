/**
 * Reducer of Goal container.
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

import * as actionsGoal from '../action/ActionGoal'
import * as ModelsGoal from '../../models/ModelsGoal'

const isDev: boolean = Config.getIsDevelopmentMode()

const handleActionsCustom = handleActions as any

const reducerAuthorized = handleActionsCustom({

    [actionsGoal.PERFORM_CALL_GET_GOAL]: (state: State.IGoalState, action: Models.IAction<actionsGoal.PERFORM_CALL_GET_GOAL_PAYLOAD>): State.IGoalState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsGoal.PERFORM_CALL_GET_GOAL)

        let result: State.IGoalState = {
            ...state,
            goal: {
                ...state.goal,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsGoal.PERFORM_CALL_GET_GOAL, 100, isDev)

        return result
    },

    [actionsGoal.PERFORM_CALL_GET_GOAL_SUCCESS]: (state: State.IGoalState, action: Models.IAction<actionsGoal.PERFORM_CALL_GET_GOAL_SUCCESS_PAYLOAD>): State.IGoalState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsGoal.PERFORM_CALL_GET_GOAL_SUCCESS)

        let result: State.IGoalState = {
            ...state,
            goal: {
                ...state.goal,
                phase: 'Success',
                date: new Date(),
                data: action.payload.data,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsGoal.PERFORM_CALL_GET_GOAL_SUCCESS, 100, isDev)

        return result
    },

    [actionsGoal.PERFORM_CALL_GET_GOAL_FAILURE]: (state: State.IGoalState, action: Models.IAction<actionsGoal.PERFORM_CALL_GET_GOAL_FAILURE_PAYLOAD>): State.IGoalState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsGoal.PERFORM_CALL_GET_GOAL_FAILURE)

        let result: State.IGoalState = {
            ...state,
            goal: {
                ...state.goal,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsGoal.PERFORM_CALL_GET_GOAL_FAILURE, 100, isDev)

        return result
    },

    [actionsGoal.PERFORM_CONTAINER_INIT]: (state: State.IGoalState, action: Models.IAction<actionsGoal.PERFORM_CONTAINER_INIT_PAYLOAD>): State.IGoalState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsGoal.PERFORM_CONTAINER_INIT)

        let result: State.IGoalState = {
            ...ModelsGoal.initialState.state,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsGoal.PERFORM_CONTAINER_INIT, 100, isDev)

        return result
    },

}, ModelsGoal.initialState.state)

export default reducerAuthorized
